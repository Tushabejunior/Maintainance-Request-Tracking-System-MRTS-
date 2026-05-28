import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function NewRequestForm({ onClose }) {
  const { addRequest, currentRole } = useApp();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit() {
    if (!title.trim()) return alert("Title is required");
    addRequest(title, description, currentRole === "Admin" ? 1 : 2);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-96 p-6">
        <h2 className="text-base font-semibold mb-4">New Maintenance Request</h2>

        <div className="mb-3">
          <label className="text-xs text-gray-500 block mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            placeholder="e.g. Broken AC in Room 3"
          />
        </div>

        <div className="mb-4">
          <label className="text-xs text-gray-500 block mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none h-24"
            placeholder="Describe the issue..."
          />
        </div>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleSubmit} className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}