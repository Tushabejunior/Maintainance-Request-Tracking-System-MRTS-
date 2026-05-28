import { useState } from "react";
import { useApp } from "../context/AppContext";
import { users } from "../data/mockData";
import { StatusBadge } from "./Dashboard";
import AssignModal from "./AssignModal";

export default function RequestsTable() {
  const { requests, currentRole } = useApp();
  const [filterStatus, setFilterStatus] = useState("");
  const [search, setSearch] = useState("");
  const [assigningID, setAssigningID] = useState(null);

  const filtered = requests.filter((r) => {
    const matchStatus = filterStatus ? r.Status === filterStatus : true;
    const matchSearch = r.Title.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-sm font-medium">All Requests</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="text-xs border border-gray-200 rounded px-2 py-1 w-32"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="text-xs border border-gray-200 rounded px-2 py-1"
            >
              <option value="">All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="text-left px-4 py-2">#</th>
              <th className="text-left px-4 py-2">Title</th>
              <th className="text-left px-4 py-2">Description</th>
              <th className="text-left px-4 py-2">Submitted By</th>
              <th className="text-left px-4 py-2">Date</th>
              <th className="text-left px-4 py-2">Status</th>
              {currentRole === "Admin" && <th className="text-left px-4 py-2">Action</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const user = users.find((u) => u.UserId === r.SubmittedBy);
              return (
                <tr key={r.RequestID} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-2 text-gray-400">{r.RequestID}</td>
                  <td className="px-4 py-2 font-medium">{r.Title}</td>
                  <td className="px-4 py-2 text-gray-500 max-w-xs truncate">{r.Description}</td>
                  <td className="px-4 py-2">{user?.UserName}</td>
                  <td className="px-4 py-2">{r.DateSubmitted}</td>
                  <td className="px-4 py-2"><StatusBadge status={r.Status} /></td>
                  {currentRole === "Admin" && (
                    <td className="px-4 py-2">
                      {r.Status !== "Completed" && (
                        <button
                          onClick={() => setAssigningID(r.RequestID)}
                          className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                        >
                          Assign
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {assigningID && (
        <AssignModal requestID={assigningID} onClose={() => setAssigningID(null)} />
      )}
    </div>
  );
}