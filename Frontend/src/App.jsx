import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import RequestsTable from "./components/RequestsTable";
import TechniciansPanel from "./components/TechniciansPanel";
import AssignmentsTable from "./components/AssignmentsTable";
import NewRequestForm from "./components/NewRequestForm";

const pageTitles = {
  dashboard: "Dashboard",
  requests: "Requests",
  technicians: "Technicians",
  assignments: "Assignments",
};

function MainApp() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [showNewRequest, setShowNewRequest] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar currentPage={currentPage} setPage={setCurrentPage} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center">
          <h2 className="text-base font-semibold">{pageTitles[currentPage]}</h2>
          <button
            onClick={() => setShowNewRequest(true)}
            className="bg-green-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-green-700"
          >
            + New Request
          </button>
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-6">
          {currentPage === "dashboard" && <Dashboard />}
          {currentPage === "requests" && <RequestsTable />}
          {currentPage === "technicians" && <TechniciansPanel />}
          {currentPage === "assignments" && <AssignmentsTable />}
        </div>
      </div>

      {showNewRequest && <NewRequestForm onClose={() => setShowNewRequest(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}