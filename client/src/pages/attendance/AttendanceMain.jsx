import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Clock,
  Calendar,
  AlertCircle,
  ArrowRight,
  CheckCircle,
  BarChart3,
  CalendarDays,
  List,
  Fingerprint,
  User
} from 'lucide-react';

const styles = `
  @keyframes slideUpFade {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-slide-up {
    animation: slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }
  
  @keyframes pulseSoft {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
  }
  .animate-pulse-soft {
    animation: pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
`;

// --- MOCK DATA ---
const mockHeadcountData = {
  total: 142,
  present: 118,
  absent: 8,
  late: 12,
  onLeave: 4
};

const mockRecentActivity = [
  { id: 101, name: 'Sarah Johnson', action: 'Punched In', time: '08:55 AM', status: 'on_time', avatar: 'SJ' },
  { id: 102, name: 'David Kumar', action: 'Punched In', time: '09:15 AM', status: 'late', avatar: 'DK' },
  { id: 103, name: 'Emily Rodriguez', action: 'Leave Request Approved', time: 'Yesterday', status: 'info', avatar: 'ER' },
  { id: 104, name: 'Michael Chen', action: 'Punched In', time: '08:45 AM', status: 'on_time', avatar: 'MC' },
  { id: 105, name: 'Lisa Thompson', action: 'Punched Out', time: '05:05 PM (Yesterday)', status: 'info', avatar: 'LT' },
];

export const AttendanceMain = () => {
  const navigate = useNavigate();
  const [currentDate] = useState(new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  const [isPunchedIn, setIsPunchedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [headcountData, setHeadcountData] = useState({
    total: 0, present: 0, absent: 0, late: 0, onLeave: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setHeadcountData(mockHeadcountData);
      setRecentActivity(mockRecentActivity);
      setLoading(false);
    }, 800);
  }, []);

  const kpiMetrics = {
    present: { label: 'Present Today', value: headcountData.present, total: headcountData.total, highlight: true, color: 'text-emerald-600', bg: 'bg-emerald-500' },
    absent: { label: 'Absent', value: headcountData.absent, total: headcountData.total, highlight: false, color: 'text-rose-600', bg: 'bg-rose-500' },
    late: { label: 'Late Arrivals', value: headcountData.late, total: headcountData.total, highlight: false, color: 'text-amber-600', bg: 'bg-amber-500' },
    onLeave: { label: 'On Leave', value: headcountData.onLeave, total: headcountData.total, highlight: false, color: 'text-blue-600', bg: 'bg-blue-500' },
  };

  const attendanceRate = headcountData.total > 0 ? Math.round((headcountData.present / headcountData.total) * 100) : 0;

  const quickLinks = [
    { title: 'Attendance Record', description: 'View company-wide tracking', icon: List, path: '/attendance/table' },
    { title: 'Leave Management', description: 'Approve or reject requests', icon: CalendarDays, path: null },
    { title: 'My Attendance', description: 'View your personal timesheet', icon: User, path: '/attendance/employee/me' },
    { title: 'Reports & Exports', description: 'Generate payroll exports', icon: BarChart3, path: null },
  ];

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto bg-gray-50/30 p-8 min-h-screen flex items-center justify-center animate-pulse">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <CalendarDays size={48} className="animate-bounce" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Attendance Data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="flex-1 overflow-y-auto bg-gray-50/30 min-h-screen font-sans text-gray-900 selection:bg-orange-100 selection:text-orange-900 pb-12">
        <div className="max-w-7xl mx-auto px-6 py-10">
          
          {/* HEADER ROW */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4 animate-slide-up" style={{ animationDelay: '0ms' }}>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Attendance</h1>
              <p className="text-sm text-gray-500 mt-1.5 font-medium flex items-center gap-2">
                 <Calendar size={14} className="text-orange-500" /> {currentDate}
              </p>
            </div>
            
            {/* SELF SERVICE PUNCH CLOCK */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-2 flex items-center gap-4 pr-4">
               <button 
                 onClick={() => setIsPunchedIn(!isPunchedIn)}
                 className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 shadow-inner ${isPunchedIn ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400 hover:bg-orange-50 hover:text-orange-500'}`}
               >
                 <Fingerprint size={24} className={isPunchedIn ? 'animate-pulse-soft' : ''} />
               </button>
               <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{isPunchedIn ? 'Currently Working' : 'Punch In Required'}</p>
                  <p className="text-sm font-bold text-gray-900">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
               </div>
            </div>
          </div>

          {/* MAIN KPI BLOCK */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] mb-8 animate-slide-up overflow-hidden relative" style={{ animationDelay: '50ms' }}>
            {/* Absolute accent line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-orange-500" />
            
            <div className="p-8 pb-6 border-b border-gray-100 flex justify-between items-end">
               <div>
                 <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Company Headcount</p>
                 <div className="flex items-baseline gap-3">
                    <span className="text-5xl font-black text-gray-900 tracking-tighter">{headcountData.total}</span>
                    <span className="text-sm font-bold text-gray-400">Employees</span>
                 </div>
               </div>
               <div className="text-right">
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Daily Attendance Rate</p>
                  <span className={`text-4xl font-black ${attendanceRate >= 95 ? 'text-emerald-500' : attendanceRate >= 80 ? 'text-amber-500' : 'text-rose-500'} tracking-tighter`}>{attendanceRate}%</span>
               </div>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-100">
               {Object.entries(kpiMetrics).map(([key, metric]) => (
                  <div key={key} className="p-6 hover:bg-gray-50/50 transition-colors">
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{metric.label}</p>
                     <div className="flex items-end gap-2 mb-3">
                       <span className={`text-3xl font-extrabold ${metric.color} leading-none`}>{metric.value}</span>
                       <span className="text-sm font-medium text-gray-400 mb-0.5">/ {metric.total}</span>
                     </div>
                     <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                       <div className={`h-full ${metric.bg} rounded-full`} style={{ width: `${(metric.value / metric.total) * 100}%` }} />
                     </div>
                  </div>
               ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              
              {/* ACTIVITY STREAM */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] animate-slide-up" style={{ animationDelay: '100ms' }}>
                <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 rounded-t-xl flex justify-between items-center">
                  <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2"><Clock size={16} className="text-gray-400" /> Recent Activity</h2>
                </div>
                <div className="divide-y divide-gray-50">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="p-5 flex items-center justify-between hover:bg-orange-50/30 transition-colors group">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-bold text-gray-600 shadow-sm group-hover:border-orange-200 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                            {activity.avatar}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-gray-900 group-hover:text-orange-600 transition-colors">{activity.name}</p>
                            <div className="flex items-center gap-2 text-xs font-medium mt-0.5">
                              <span className="text-gray-500">{activity.action}</span>
                              <span className="text-gray-300">•</span>
                              <span className={activity.status === 'late' ? 'text-rose-500' : 'text-gray-400'}>{activity.time}</span>
                            </div>
                          </div>
                       </div>
                       
                       {activity.status === 'late' && (
                         <div className="px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                           <AlertCircle size={10} /> Late
                         </div>
                       )}
                       {activity.status === 'on_time' && (
                         <div className="px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                           <CheckCircle size={10} /> Present
                         </div>
                       )}
                    </div>
                  ))}
                </div>
                <div className="px-6 py-4 border-t border-gray-50 bg-gray-50/30 rounded-b-xl text-center">
                   <button className="text-xs font-bold text-orange-600 hover:text-orange-700 uppercase tracking-wider transition-colors">Load More Activity</button>
                </div>
              </div>

            </div>

            <div className="space-y-6">
              {/* QUICK LINKS */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-4 animate-slide-up" style={{ animationDelay: '150ms' }}>
                <h2 className="px-2 py-2 text-xs font-bold text-gray-900 uppercase tracking-widest mb-2 border-b border-gray-100">Quick Navigation</h2>
                <div className="space-y-1.5">
                  {quickLinks.map((link, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => link.path ? navigate(link.path) : alert('Coming Soon!')} 
                      className="w-full text-left px-3 py-3 hover:bg-orange-50 rounded-lg transition-colors group flex items-start justify-between"
                    >
                      <div className="flex gap-3">
                         <div className="mt-0.5 text-gray-400 group-hover:text-orange-500 transition-colors">
                           <link.icon size={16} />
                         </div>
                         <div>
                           <p className="text-sm font-semibold text-gray-700 group-hover:text-orange-700 transition-colors">{link.title}</p>
                           <p className="text-xs text-gray-500 font-medium mt-0.5">{link.description}</p>
                         </div>
                      </div>
                      <ArrowRight size={14} className="text-gray-300 opacity-0 transform -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-orange-400 transition-all duration-300 mt-1" />
                    </button>
                  ))}
                </div>
              </div>

              {/* COMPLIANCE ALERT */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-xl text-white animate-slide-up" style={{ animationDelay: '200ms' }}>
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2 text-white">
                  <AlertCircle size={16} className="text-orange-400" />
                  Policy Reminders
                </h3>
                <p className="text-sm leading-relaxed mb-4 text-gray-300">
                  Standard working hours are 09:00 AM to 05:00 PM. Grace period for late arrivals ends at 09:15 AM.
                </p>
                <div className="mt-4 pt-4 border-t border-gray-700/50">
                   <button className="text-xs font-bold text-orange-400 hover:text-white transition-colors uppercase tracking-wider flex items-center gap-1">
                     View Full Policy <ArrowRight size={12} />
                   </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default AttendanceMain;
