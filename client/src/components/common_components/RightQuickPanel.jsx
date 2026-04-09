import React, { useState } from "react";
import {
  FiSettings,
  FiBell,
  FiCheck,
  FiPlay,
  FiCalendar,
  FiAlertCircle,
  FiStar
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const RightQuickPanel = () => {
  const { user } = useAuth();
  const [note, setNote] = useState("");

  const tasks = [
    { id: 1, title: 'Approve leave requests', time: '10:00 AM' },
    { id: 2, title: 'Interview candidate (UI/UX)', time: '01:30 PM' },
    { id: 3, title: 'Payroll approval', time: '04:00 PM' }
  ];

  const interviews = [
    { id: 1, name: 'Alice Walker', role: 'Frontend Eng.', time: 'Tomorrow, 10 AM', initials: 'AW', color: 'bg-indigo-100 text-indigo-600' },
    { id: 2, name: 'Bob Smith', role: 'HR Coord.', time: 'Thurs, 2 PM', initials: 'BS', color: 'bg-green-100 text-green-600' }
  ];

  const compliance = [
    { id: 1, title: 'Contract Expiring: Dr. House', due: 'In 3 days' },
    { id: 2, title: 'Visa Renewal: Sam P.', due: 'In 2 weeks' }
  ];

  return (
    <div className="w-80 h-screen bg-white shadow-lg border-l border-gray-100 flex flex-col overflow-y-auto">
      {/* Profile Area */}
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h4 className="font-bold text-gray-900 text-sm">{user?.name || "HR Admin"}</h4>
          <span className="text-xs text-orange-500 font-medium">System Command</span>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-gray-50 text-gray-400 rounded-lg hover:bg-orange-50 hover:text-orange-500 transition-colors">
            <FiBell size={16} />
          </button>
          <button className="p-2 bg-gray-50 text-gray-400 rounded-lg hover:bg-orange-50 hover:text-orange-500 transition-colors">
            <FiSettings size={16} />
          </button>
        </div>
      </div>

      {/* Today's Tasks */}
      <div className="p-6 border-b border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
          <FiCalendar className="text-orange-500" /> Today's HR Tasks
        </h3>
        <div className="space-y-3">
          {tasks.map(task => (
            <div key={task.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg hover:bg-orange-50 group cursor-pointer transition-colors">
              <div className="w-5 h-5 rounded border border-gray-300 flex items-center justify-center bg-white group-hover:border-orange-500">
                <FiCheck className="text-transparent group-hover:text-orange-500 w-3 h-3" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-800">{task.title}</p>
                <p className="text-[10px] text-gray-500">{task.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spotlights */}
      <div className="p-6 border-b border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
          <FiStar className="text-orange-500" /> Spotlight: New Hire
        </h3>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 p-4 rounded-xl border border-orange-100">
          <div className="flex items-center gap-3">
            <img src="https://i.pravatar.cc/150?img=47" alt="Profile" className="w-12 h-12 rounded-full shadow-sm ring-2 ring-white" />
            <div>
              <p className="text-sm font-bold text-gray-900">Jessica Alba</p>
              <p className="text-xs text-orange-600 font-medium">Data Scientist</p>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Interviews */}
      <div className="p-6 border-b border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
          <FiPlay className="text-orange-500" /> Upcoming Interviews
        </h3>
        <div className="space-y-3">
          {interviews.map(i => (
            <div key={i.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i.color}`}>
                  {i.initials}
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">{i.name}</p>
                  <p className="text-[10px] text-gray-500">{i.role}</p>
                </div>
              </div>
              <span className="text-[10px] font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">{i.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Reminders */}
      <div className="p-6 border-b border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
          <FiAlertCircle className="text-red-500" /> Compliance Alerts
        </h3>
        <div className="space-y-2">
          {compliance.map(c => (
            <div key={c.id} className="bg-red-50 border border-red-100 p-3 rounded-lg flex justify-between items-start">
              <p className="text-xs font-semibold text-red-800">{c.title}</p>
              <span className="text-[10px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-bold">{c.due}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Notes */}
      <div className="p-6 flex-1 bg-gray-50">
        <h3 className="font-bold text-gray-900 mb-3 text-sm">Quick Notes</h3>
        <textarea 
          className="w-full bg-white border border-gray-200 rounded-lg p-3 text-xs focus:ring-1 focus:ring-orange-500 focus:outline-none resize-none h-24"
          placeholder="Jot down a quick HR reminder..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        ></textarea>
      </div>
    </div>
  );
};

export default RightQuickPanel;
