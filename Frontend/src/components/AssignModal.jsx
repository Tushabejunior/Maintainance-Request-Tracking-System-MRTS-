import { useState } from "react";
import { useApp } from "../context/AppContext";
import { technicians } from "../data/mockData";

export default function AssignModal({ requestID, onClose }) {
  const { requests, assignTechnician } = useApp();
  const [selectedTech, setSelectedTech] = useState(technicians[0].TechID);
  const request = requests.find((r) => r.RequestID === requestID);

  function handleAssign() {
    assignTechnician(requestID, Number(selectedTech));
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-80 p-6">
        <h2 className="text-base font-semibold mb-4">Assign Technician</h2>

        <div className="mb-3">
          <label className="text-xs text-gray-500 block mb-1">Request</label>
          <p className="text-sm font-medium bg-gray-50 px-3 py-2 rounded-lg">{request?.Title}</p>
        </div>

        <div className="mb-5">
          <label className="text-xs text-gray-500 block mb-1">Select Technician</label>
          <select
            value={selectedTech}
            onChange={(e) => setSelectedTech(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
          >
            {technicians.map((t) => (
              <option key={t.TechID} value={t.TechID}>
                {t.Name} — {t.Specialty}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleAssign} className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700">
            Assign
          </button>
        </div>
      </div>
    </div>
  );
}