const styles = {
  Applied: "bg-primary-50 text-primary-700 ring-1 ring-inset ring-primary-200",
  Ongoing: "bg-signal-50 text-signal-700 ring-1 ring-inset ring-signal-200",
  Completed: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200",
};

const dotStyles = {
  Applied: "bg-primary-500",
  Ongoing: "bg-signal-500 animate-pulse",
  Completed: "bg-emerald-500",
  Rejected: "bg-rose-500",
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
      styles[status] || "bg-gray-100 text-gray-700"
    }`}
  >
    <span className={`h-1.5 w-1.5 rounded-full ${dotStyles[status] || "bg-gray-400"}`} />
    {status}
  </span>
);

export default StatusBadge;
