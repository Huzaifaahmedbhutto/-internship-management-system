const styles = {
  Applied: "bg-blue-100 text-blue-700",
  Ongoing: "bg-amber-100 text-amber-700",
  Completed: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

const StatusBadge = ({ status }) => (
  <span
    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
      styles[status] || "bg-gray-100 text-gray-700"
    }`}
  >
    {status}
  </span>
);

export default StatusBadge;
