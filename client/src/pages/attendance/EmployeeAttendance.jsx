import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Briefcase,
  Phone,
  ArrowLeft,
  Clock,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Calendar,
  FileText,
  List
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
`;

// --- MOCK DATA ---
const mockEmployeeData = {
  id: 1, 
  employeeId: 'EMP-001', 
  name: 'Sarah Johnson', 
  email: 'sarah.johnson@company.com', 
  phone: '+1-555-0101', 
  jobTitle: 'Senior Product Manager', 
  department: 'Product', 
  avatar: 'SJ',
  stats: {
    totalWorkedHours: 142.5,
    expectedHours: 160,
    leavesTaken: 2,
    leavesRemaining: 18,
    lateArrivals: 1
  },
  recentLogs: [
    { date: 'Today, Mar 12', shift: '09:00 AM - 05:00 PM', punchIn: '08:55 AM', punchOut: '--', status: 'present', hours: '--' },
    { date: 'Yesterday, Mar 11', shift: '09:00 AM - 05:00 PM', punchIn: '08:45 AM', punchOut: '05:10 PM', status: 'present', hours: '8h 25m' },
    { date: 'Mon, Mar 10', shift: '09:00 AM - 05:00 PM', punchIn: '09:15 AM', punchOut: '05:05 PM', status: 'late', hours: '7h 50m' },
    { date: 'Fri, Mar 07', shift: '09:00 AM - 05:00 PM', punchIn: '--', punchOut: '--', status: 'leave', hours: '0' },
    { date: 'Thu, Mar 06', shift: '09:00 AM - 05:00 PM', punchIn: '08:50 AM', punchOut: '05:00 PM', status: 'present', hours: '8h 10m' },
  ]
};

const STATUS_CONFIG = {
  present: { label: 'Present', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: CheckCircle },
  late: { label: 'Late', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: Clock },
  leave: { label: 'Approved Leave', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: CalendarDays },
};

export const EmployeeAttendance = () => {
  useParams();
  const navigate = useNavigate();
  const [employee] = useState(mockEmployeeData);
  const [activeTab, setActiveTab] = useState('timesheet');

  return (
    <>
      <style>{styles}</style>
      <div className="flex-1 overflow-y-auto bg-gray-50/30 min-h-screen font-sans text-gray-900 selection:bg-orange-100 selection:text-orange-900 pb-12">
        <div className="max-w-7xl mx-auto px-6 py-10">
          
          <button onClick={() => navigate('/attendance/table')} className="group flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-orange-600 uppercase tracking-widest mb-8 transition-colors animate-slide-up" style={{ animationDelay: '0ms' }}>
            <ArrowLeft size={14} className="transform group-hover:-translate-x-1 transition-transform" /> Back to Company Records
          </button>

          {/* HEADER */}
          <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8 shadow-sm flex flex-col md:flex-row justify-between md:items-center gap-6 animate-slide-up" style={{ animationDelay: '50ms' }}>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-2xl font-bold text-orange-600 tracking-tighter shadow-sm">
                {employee.avatar}
              </div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{employee.name}</h1>
                <div className="flex items-center gap-2 text-sm text-gray-500 font-medium mt-1">
                  <Briefcase size={14} className="text-orange-400" />
                  <span>{employee.jobTitle}</span>
                  <span className="text-gray-300">•</span>
                  <span>{employee.department}</span>
                  <span className="text-gray-300">•</span>
                  <span>{employee.employeeId}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
               <button className="px-5 py-2.5 bg-white text-gray-700 border border-gray-200 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
                 <FileText size={16} /> Export Timesheet
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              
              {/* TABS */}
              <div className="bg-white border border-gray-200 rounded-xl p-1.5 shadow-sm inline-flex gap-1 animate-slide-up" style={{ animationDelay: '100ms' }}>
                 <button 
                   onClick={() => setActiveTab('timesheet')}
                   className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'timesheet' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'text-gray-500 hover:text-gray-900'}`}
                 >
                   <Clock size={16} /> Timesheet
                 </button>
                 <button 
                   onClick={() => setActiveTab('leave')}
                   className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'leave' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'text-gray-500 hover:text-gray-900'}`}
                 >
                   <Calendar size={16} /> Leave History
                 </button>
              </div>

              {/* TIMELINE VIEW (activeTab = timesheet) */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] animate-slide-up" style={{ animationDelay: '150ms' }}>
                <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 rounded-t-xl flex justify-between items-center">
                  <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2"><List size={16} className="text-gray-400" /> Attendance Logs</h2>
                  <select className="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white text-gray-700 font-bold focus:outline-none focus:border-orange-500 cursor-pointer">
                    <option>Current Month</option>
                    <option>Last Month</option>
                  </select>
                </div>
                
                <div className="divide-y divide-gray-50">
                  {employee.recentLogs.map((log, index) => {
                     const statusParams = STATUS_CONFIG[log.status];
                     const StatusIcon = statusParams.icon;

                     return (
                      <div key={index} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-orange-50/20 transition-colors gap-4">
                        <div className="flex flex-col">
                           <p className="font-bold text-sm text-gray-900">{log.date}</p>
                           <p className="text-xs text-gray-500 font-medium mt-0.5">Shift: {log.shift}</p>
                        </div>

                        {log.status === 'leave' ? (
                          <div className={`px-4 py-2 rounded-lg border flex-1 sm:max-w-xs text-center flex items-center justify-center gap-2 ${statusParams.bg} ${statusParams.border}`}>
                             <StatusIcon size={14} className={statusParams.text} />
                             <span className={`text-xs font-bold uppercase tracking-widest ${statusParams.text}`}>{statusParams.label}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-8 border border-gray-100 rounded-lg px-4 py-2 bg-gray-50/50 shadow-sm flex-1 sm:max-w-md justify-between">
                            <div className="flex items-center gap-3">
                               <div className="text-center">
                                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">In</p>
                                  <p className="text-sm font-bold text-gray-900">{log.punchIn}</p>
                               </div>
                               <div className="w-8 h-px bg-gray-200" />
                               <div className="text-center">
                                  <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mb-1">Out</p>
                                  <p className={`text-sm font-bold ${log.punchOut === '--' ? 'text-gray-400' : 'text-gray-900'}`}>{log.punchOut}</p>
                               </div>
                            </div>
                            
                            <div className="flex flex-col items-end gap-1.5">
                               <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${statusParams.bg} ${statusParams.border} border`}>
                                 <StatusIcon size={10} className={statusParams.text} />
                                 <span className={`text-[10px] font-bold uppercase tracking-wider ${statusParams.text}`}>{statusParams.label}</span>
                               </div>
                               <p className="text-xs font-bold text-gray-600 tracking-wider font-mono">{log.hours}</p>
                            </div>
                          </div>
                        )}
                      </div>
                     );
                  })}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              
              {/* MONTHLY SUMMARY METRICS */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm sticky top-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
                <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <BarChart3 size={14} className="text-orange-500" /> Current Period Summary
                </h2>

                <div className="mb-6">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold text-gray-900">Total Hours Tracked</span>
                    <div className="text-right">
                       <span className="text-3xl font-extrabold text-gray-900 tracking-tighter leading-none">{employee.stats.totalWorkedHours}</span>
                       <span className="text-sm font-bold text-gray-400 ml-1">/ {employee.stats.expectedHours}h</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden shadow-inner mt-3">
                    <div className="bg-gradient-to-r from-orange-400 to-orange-500 h-2 rounded-full transition-all duration-1000 ease-out" style={{ width: `${(employee.stats.totalWorkedHours / employee.stats.expectedHours) * 100}%` }} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                   <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-center shadow-sm">
                     <span className="block text-2xl font-black text-red-600 tracking-tighter">{employee.stats.lateArrivals}</span>
                     <span className="block text-[10px] font-bold text-red-500 uppercase tracking-widest mt-1">Late Days</span>
                   </div>
                   <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl text-center shadow-sm">
                     <span className="block text-2xl font-black text-blue-600 tracking-tighter">{employee.stats.leavesTaken}</span>
                     <span className="block text-[10px] font-bold text-blue-500 uppercase tracking-widest mt-1">Leave Days</span>
                   </div>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
                   <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Remaining Time Off</p>
                   <p className="text-xl font-black text-gray-900">{employee.stats.leavesRemaining} <span className="text-sm text-gray-400 font-bold">Days</span></p>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button className="w-full bg-white text-gray-900 font-bold py-3 rounded-lg border border-gray-200 hover:border-orange-300 hover:text-orange-600 transition-colors shadow-sm flex items-center justify-center gap-2">
                    Request Adjustment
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

export default EmployeeAttendance;
