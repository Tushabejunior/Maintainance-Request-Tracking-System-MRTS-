import { useApp } from "../context/AppContext";
import { users, technicians } from "../data/mockData";

export default function Dashboard() {
  const { requests, assignments } = useApp();

  const stats = [
    { label: "Total Requests", value: requests.length, color: "text-gray-800" },
    { label: "Pending", value: requests.filter((r) => r.Status === "Pending").length, color: "text-yellow-600" },
    { label: "In Progress", value: requests.filter((r) => r.Status === "In Progress").length, color: "text-blue-600" },
    { label: "Completed", value: requests.filter((r) => r.Status === "Completed").length, color: "text-green-600" },
  ];

  return (
    <div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-3xl font-semibold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100">
          <h3 className="text-sm font-medium">Recent Requests</h3>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="text-left px-4 py-2">Title</th>
              <th className="text-left px-4 py-2">Submitted By</th>
              <th className="text-left px-4 py-2">Date</th>
              <th className="text-left px-4 py-2">Status</th>
              <th className="text-left px-4 py-2">Assigned To</th>
            </tr>
          </thead>
          <tbody>
            {requests.slice(0, 5).map((r) => {
              const assignment = assignments.find((a) => a.RequestID === r.RequestID);
              const tech = assignment ? technicians.find((t) => t.TechID === assignment.TechID) : null;
              const user = users.find((u) => u.UserId === r.SubmittedBy);
              return (
                <tr key={r.RequestID} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-2">{r.Title}</td>
                  <td className="px-4 py-2">{user?.UserName}</td>
                  <td className="px-4 py-2">{r.DateSubmitted}</td>
                  <td className="px-4 py-2">
                    <StatusBadge status={r.Status} />
                  </td>
                  <td className="px-4 py-2 text-gray-400">{tech?.Name || "Unassigned"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Completed: "bg-green-100 text-green-700",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}