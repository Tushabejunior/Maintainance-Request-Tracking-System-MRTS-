import { useApp } from "../context/AppContext";

const navItems = [
  { label: "Dashboard", page: "dashboard" },
  { label: "Requests", page: "requests" },
  { label: "Technicians", page: "technicians", adminOnly: true },
  { label: "Assignments", page: "assignments", adminOnly: true },
];

export default function Sidebar({ currentPage, setPage }) {
  const { currentRole, setCurrentRole } = useApp();

  return (
    <div className="w-52 bg-gray-900 text-white flex flex-col h-full">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-sm font-semibold leading-tight">Maintenance Tracker</h1>
        <p className="text-xs text-gray-400 mt-1">{currentRole} Panel</p>
      </div>

      <nav className="flex-1 py-3">
        {navItems.map((item) => {
          if (item.adminOnly && currentRole !== "Admin") return null;
          return (
            <button
              key={item.page}
              onClick={() => setPage(item.page)}
              className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                currentPage === item.page
                  ? "bg-green-700 text-white font-medium"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <label className="text-xs text-gray-400 block mb-1">Viewing as</label>
        <select
          value={currentRole}
          onChange={(e) => setCurrentRole(e.target.value)}
          className="w-full text-xs bg-gray-800 text-white border border-gray-600 rounded px-2 py-1"
        >
          <option>Admin</option>
          <option>User</option>
        </select>
      </div>
    </div>
  );
}