import { useState, useEffect } from "react";

const emptyForm = {
  studentName: "",
  company: "",
  role: "",
  status: "Applied",
  startDate: "",
  endDate: "",
  stipend: "",
  location: "",
  supervisor: "",
  notes: "",
};

const InternshipModal = ({ isOpen, onClose, onSave, initialData, saving }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        studentName: initialData.studentName || "",
        company: initialData.company || "",
        role: initialData.role || "",
        status: initialData.status || "Applied",
        startDate: initialData.startDate
          ? initialData.startDate.substring(0, 10)
          : "",
        endDate: initialData.endDate ? initialData.endDate.substring(0, 10) : "",
        stipend: initialData.stipend ?? "",
        location: initialData.location || "",
        supervisor: initialData.supervisor || "",
        notes: initialData.notes || "",
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!form.studentName.trim() || form.studentName.trim().length < 2) {
      newErrors.studentName = "Student name must be at least 2 characters";
    }
    if (!form.company.trim()) {
      newErrors.company = "Company name is required";
    }
    if (!form.role.trim()) {
      newErrors.role = "Internship role is required";
    }
    if (!form.startDate) {
      newErrors.startDate = "Start date is required";
    }
    if (form.endDate && form.startDate && form.endDate < form.startDate) {
      newErrors.endDate = "End date cannot be before start date";
    }
    if (form.stipend !== "" && (isNaN(form.stipend) || Number(form.stipend) < 0)) {
      newErrors.stipend = "Stipend must be a positive number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...form,
      stipend: form.stipend === "" ? 0 : Number(form.stipend),
      endDate: form.endDate || undefined,
    };
    onSave(payload);
  };

  return (
    <div className="fixed inset-0 bg-ink-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4 py-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="flex items-center justify-between px-6 py-4 border-b sticky top-0 bg-white rounded-t-2xl">
          <h2 className="font-display text-lg font-semibold text-gray-900">
            {initialData ? "Edit Internship Record" : "Add Internship Record"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Student Name *
              </label>
              <input
                name="studentName"
                value={form.studentName}
                onChange={handleChange}
                className={`input-field ${
                  errors.studentName ? "input-error" : ""
                }`}
                placeholder="e.g. Huzaifa Ahmed"
              />
              {errors.studentName && (
                <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company *
              </label>
              <input
                name="company"
                value={form.company}
                onChange={handleChange}
                className={`input-field ${errors.company ? "input-error" : ""}`}
                placeholder="e.g. Codiora House"
              />
              {errors.company && (
                <p className="text-red-500 text-xs mt-1">{errors.company}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role *
              </label>
              <input
                name="role"
                value={form.role}
                onChange={handleChange}
                className={`input-field ${errors.role ? "input-error" : ""}`}
                placeholder="e.g. Mobile App Dev Intern"
              />
              {errors.role && (
                <p className="text-red-500 text-xs mt-1">{errors.role}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="input-field"
              >
                <option value="Applied">Applied</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date *
              </label>
              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                className={`input-field ${
                  errors.startDate ? "input-error" : ""
                }`}
              />
              {errors.startDate && (
                <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                className={`input-field ${errors.endDate ? "input-error" : ""}`}
              />
              {errors.endDate && (
                <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stipend (PKR)
              </label>
              <input
                type="number"
                name="stipend"
                value={form.stipend}
                onChange={handleChange}
                className={`input-field ${errors.stipend ? "input-error" : ""}`}
                placeholder="0"
                min="0"
              />
              {errors.stipend && (
                <p className="text-red-500 text-xs mt-1">{errors.stipend}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g. Remote / Karachi"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Supervisor
              </label>
              <input
                name="supervisor"
                value={form.supervisor}
                onChange={handleChange}
                className="input-field"
                placeholder="Supervisor / mentor name"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                maxLength={500}
                className="input-field resize-none"
                placeholder="Any additional notes..."
              />
              <p className="text-xs text-gray-400 mt-1">
                {form.notes.length}/500
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? "Saving..." : initialData ? "Update Record" : "Add Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InternshipModal;
