import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import InternshipModal from "../components/InternshipModal";
import ConfirmDialog from "../components/ConfirmDialog";

const STATUS_OPTIONS = ["All", "Applied", "Ongoing", "Completed", "Rejected"];

const STAT_CONFIG = [
  { key: "Applied", label: "Applied", color: "bg-primary-500", text: "text-primary-700", bg: "bg-primary-50" },
  { key: "Ongoing", label: "Ongoing", color: "bg-signal-500", text: "text-signal-700", bg: "bg-signal-50" },
  { key: "Completed", label: "Completed", color: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50" },
  { key: "Rejected", label: "Rejected", color: "bg-red-500", text: "text-red-600", bg: "bg-red-50" },
];

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [internships, setInternships] = useState([]);
  const [stats, setStats] = useState({ Applied: 0, Ongoing: 0, Completed: 0, Rejected: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.get("/internships/stats");
      setStats(res.data.data);
    } catch (err) {
      // Non-critical - fail silently, stats are supplementary
    }
  }, []);

  const fetchInternships = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/internships", {
        params: { page, limit, search: debouncedSearch, status },
      });
      setInternships(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to load internship records";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, status]);

  useEffect(() => {
    fetchInternships();
  }, [fetchInternships]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const openAddModal = () => {
    setEditingRecord(null);
    setModalOpen(true);
  };

  const openEditModal = (record) => {
    setEditingRecord(record);
    setModalOpen(true);
  };

  const refreshAll = () => {
    fetchInternships();
    fetchStats();
  };

  const handleSave = async (payload) => {
    setSaving(true);
    try {
      if (editingRecord) {
        await api.put(`/internships/${editingRecord._id}`, payload);
        toast.success("Record updated successfully");
      } else {
        await api.post("/internships", payload);
        toast.success("Record added successfully");
      }
      setModalOpen(false);
      refreshAll();
    } catch (err) {
      const message = err.response?.data?.message || "Something went wrong";
      const fieldErrors = err.response?.data?.errors;
      if (fieldErrors && fieldErrors.length) {
        toast.error(fieldErrors[0].message);
      } else {
        toast.error(message);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.delete(`/internships/${deleteTarget._id}`);
      toast.success("Record deleted successfully");
      setDeleteTarget(null);
      if (internships.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        refreshAll();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete record");
    } finally {
      setDeleting(false);
    }
  };

  const totalStats = Object.values(stats).reduce((a, b) => a + b, 0) || 1;

  return (
    <div className="min-h-screen bg-[#f4f5fb]">
      {/* Top navbar */}
      <header className="bg-ink-900 sticky top-0 z-10 shadow-lg shadow-black/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white font-display font-bold flex items-center justify-center shadow-md shadow-primary-900/40">
              IM
            </div>
            <div>
              <h1 className="font-display font-semibold text-white leading-tight">
                Internship Management
              </h1>
              <p className="text-xs text-gray-400">Welcome, {user?.name}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="text-sm text-gray-300 hover:text-white border border-white/15 hover:border-white/30 px-4 py-2 rounded-lg transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 animate-fade-in-up">
          <div>
            <h2 className="font-display text-xl font-bold text-gray-900">
              Internship Records
            </h2>
            <p className="text-sm text-gray-500">
              {pagination.total} total record{pagination.total !== 1 ? "s" : ""}
            </p>
          </div>
          <button onClick={openAddModal} className="btn-primary whitespace-nowrap">
            + Add Record
          </button>
        </div>

        {/* Stat cards - signature pipeline summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {STAT_CONFIG.map((s, i) => (
            <div
              key={s.key}
              className={`card card-hover p-4 animate-fade-in-up`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`h-2 w-2 rounded-full ${s.color}`} />
                <span className="text-xs text-gray-400 font-medium">
                  {totalStats > 1 ? Math.round((stats[s.key] / totalStats) * 100) : 0}%
                </span>
              </div>
              <p className="font-display text-2xl font-bold text-gray-900">
                {stats[s.key] || 0}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              <div className="mt-2 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${s.color} rounded-full transition-all duration-700 ease-out`}
                  style={{
                    width: `${totalStats > 1 ? (stats[s.key] / totalStats) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="card p-4 mb-6 flex flex-col sm:flex-row gap-3 animate-fade-in-up">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student name, company, or role..."
              className="input-field pl-9"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="input-field sm:w-48"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s === "All" ? "All Statuses" : s}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="card overflow-hidden animate-fade-in-up">
          {loading ? (
            <div className="p-12 flex justify-center">
              <div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" />
            </div>
          ) : error ? (
            <div className="p-12 text-center text-red-500 text-sm">{error}</div>
          ) : internships.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500 font-medium">No records found</p>
              <p className="text-gray-400 text-sm mt-1">
                Try adjusting your search or filter, or add a new record.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50/80 text-left text-gray-500 text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 font-medium">Student</th>
                    <th className="px-4 py-3 font-medium">Company</th>
                    <th className="px-4 py-3 font-medium">Role</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Start Date</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {internships.map((item, i) => (
                    <tr
                      key={item._id}
                      className="hover:bg-primary-50/40 transition-colors duration-150 animate-fade-in-up"
                      style={{ animationDelay: `${i * 40}ms` }}
                    >
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {item.studentName}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{item.company}</td>
                      <td className="px-4 py-3 text-gray-600">{item.role}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {new Date(item.startDate).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                        <button
                          onClick={() => openEditModal(item)}
                          className="text-primary-600 hover:text-primary-800 hover:underline font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget(item)}
                          className="text-red-500 hover:text-red-700 hover:underline font-medium transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {!loading && internships.length > 0 && (
          <div className="flex items-center justify-between mt-4 animate-fade-in-up">
            <p className="text-sm text-gray-500">
              Page {pagination.page || page} of {pagination.totalPages}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={!pagination.hasPrevPage}
                className="btn-secondary text-sm disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!pagination.hasNextPage}
                className="btn-secondary text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </main>

      <InternshipModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initialData={editingRecord}
        saving={saving}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Internship Record"
        message={`Are you sure you want to delete the record for "${deleteTarget?.studentName}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default Dashboard;
