import { useApp } from "../context/AppContext";
import { technicians } from "../data/mockData";

export default function AssignmentsTable() {
  const { assignments, requests, markComplete } = useApp();

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100">
        <h3 className="text-sm font-medium">All Assignments</h3>
      </div>
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-xs text-gray-500">
          <tr>
            <th className="text-left px-4 py-2">#</th>
            <th className="text-left px-4 py-2">Request</th>
            <th className="text-left px-4 py-2">Technician</th>
            <th className="text-left px-4 py-2">Date Assigned</th>
            <th className="text-left px-4 py-2">Completed</th>
            <th className="text-left px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((a) => {
            const request = requests.find((r) => r.RequestID === a.RequestID);
            const tech = technicians.find((t) => t.TechID === a.TechID);
            return (
              <tr key={a.AssignmentID} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-2 text-gray-400">{a.AssignmentID}</td>
                <td className="px-4 py-2 font-medium">{request?.Title}</td>
                <td className="px-4 py-2">{tech?.Name}</td>
                <td className="px-4 py-2">{a.DateAssigned}</td>
                <td className="px-4 py-2">
                  {a.Completed ? (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Yes</span>
                  ) : (
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">No</span>
                  )}
                </td>
                <td className="px-4 py-2">
                  {!a.Completed && (
                    <button
                      onClick={() => markComplete(a.AssignmentID)}
                      className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                    >
                      Mark Done
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}