import { useApp } from "../context/AppContext";
import { technicians } from "../data/mockData";

export default function TechniciansPanel() {
  const { assignments } = useApp();

  return (
    <div className="grid grid-cols-2 gap-4">
      {technicians.map((t) => {
        const jobs = assignments.filter((a) => a.TechID === t.TechID);
        const active = jobs.filter((a) => !a.Completed).length;
        const done = jobs.filter((a) => a.Completed).length;
        const initials = t.Name.split(" ").map((n) => n[0]).join("");

        return (
          <div key={t.TechID} className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold text-sm mb-3">
              {initials}
            </div>
            <p className="font-medium text-sm">{t.Name}</p>
            <p className="text-xs text-gray-500">{t.Specialty}</p>
            <div className="mt-3 flex gap-3 text-xs text-gray-400">
              <span className="text-blue-600 font-medium">{active} active</span>
              <span>·</span>
              <span className="text-green-600 font-medium">{done} completed</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}