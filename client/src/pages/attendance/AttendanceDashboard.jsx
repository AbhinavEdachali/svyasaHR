import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAttendance } from './context/AttendanceContext';
import AttendanceStats from '../../components/attendance/AttendanceStats';
import AttendanceCard from '../../components/attendance/AttendanceCard';
import { ChevronRight, Settings } from 'lucide-react';

const AttendanceDashboard = () => {
  const navigate = useNavigate();
  const { stats, attendanceRecords, attendanceCorrections } = useAttendance();

  // Get only today's records
  const todayStr = new Date().toISOString().split('T')[0];
  const todayRecords = attendanceRecords.filter(r => r.date === todayStr);
  const pendingCorrections = attendanceCorrections.filter(c => c.status === 'Pending');

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Attendance Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Real-time overview of workforce presence and availability.</p>
        </div>
        <button 
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-bold rounded-lg transition-colors shadow-sm"
        >
          <Settings size={18} />
          <span>Rules & Policies</span>
        </button>
      </div>

      <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <AttendanceStats stats={stats} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* TODAY'S FEED */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Today's Activity</h2>
            <button onClick={() => navigate('/attendance/records')} className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View All <ChevronRight size={16} />
            </button>
          </div>
          {todayRecords.length === 0 ? (
            <p className="text-sm text-gray-400 py-4 text-center">No attendance logged today yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {todayRecords.slice(0, 6).map(record => (
                <AttendanceCard key={record.id} record={record} />
              ))}
            </div>
          )}
        </div>

        {/* ALERTS & CORRECTIONS */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Action Required</h2>
            {pendingCorrections.length > 0 && (
              <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {pendingCorrections.length} New
              </span>
            )}
          </div>
          
          {pendingCorrections.length === 0 ? (
            <p className="text-sm text-gray-400 py-4 text-center">No pending corrections or alerts.</p>
          ) : (
            <div className="space-y-4">
              {pendingCorrections.slice(0, 4).map(correction => (
                <div 
                  key={correction.id} 
                  onClick={() => navigate('/attendance/corrections')}
                  className="p-4 bg-orange-50/50 rounded-xl border border-orange-100 hover:bg-orange-50 transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-gray-900">{correction.employeeName}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 bg-orange-100 px-2 py-0.5 rounded">Correction</span>
                  </div>
                  <p className="text-xs text-gray-600 font-medium mb-1">Date: {correction.date}</p>
                  <p className="text-xs text-gray-500 line-clamp-2 italic">"{correction.requestedChange}"</p>
                </div>
              ))}
            </div>
          )}
          <button 
            onClick={() => navigate('/attendance/corrections')} 
            className="w-full mt-4 py-2 text-sm font-bold text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-100"
          >
            Manage Corrections
          </button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceDashboard;
