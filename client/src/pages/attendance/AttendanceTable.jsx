import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  CheckCircle,
  AlertCircle,
  Clock,
  Briefcase,
  Phone,
  ArrowLeft,
  CalendarDays,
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

const mockAttendanceData = [
  { id: 1, employeeId: 'EMP-001', name: 'Sarah Johnson', department: 'Product', jobTitle: 'Senior Product Manager', punchIn: '08:55 AM', punchOut: '--', status: 'present', totalHours: '--', avatar: 'SJ' },
  { id: 2, employeeId: 'EMP-002', name: 'Michael Chen', department: 'Engineering', jobTitle: 'Full Stack Developer', punchIn: '08:45 AM', punchOut: '--', status: 'present', totalHours: '--', avatar: 'MC' },
  { id: 3, employeeId: 'EMP-003', name: 'Emily Rodriguez', department: 'Human Resources', jobTitle: 'HR Specialist', punchIn: '09:05 AM', punchOut: '--', status: 'late', totalHours: '--', avatar: 'ER' },
  { id: 4, employeeId: 'EMP-004', name: 'James Wilson', department: 'Marketing', jobTitle: 'Senior Marketing Manager', punchIn: '--', punchOut: '--', status: 'absent', totalHours: '0', avatar: 'JW' },
  { id: 5, employeeId: 'EMP-005', name: 'Lisa Thompson', department: 'Analytics', jobTitle: 'Data Analyst', punchIn: '--', punchOut: '--', status: 'leave', totalHours: '0', avatar: 'LT' },
  { id: 6, employeeId: 'EMP-006', name: 'David Kumar', department: 'Design', jobTitle: 'UX/UI Designer', punchIn: '08:58 AM', punchOut: '--', status: 'present', totalHours: '--', avatar: 'DK' },
];

const STATUS_CONFIG = {
  present: { label: 'Present', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: CheckCircle },
  late: { label: 'Late', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: Clock },
  absent: { label: 'Absent', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', icon: AlertCircle },
  leave: { label: 'On Leave', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: CalendarDays },
};

export const AttendanceTable = () => {
  const navigate = useNavigate();
  const [records] = useState(mockAttendanceData);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentDate] = useState(new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }));

  const departments = useMemo(() => ['all', ...new Set(records.map(r => r.department))], [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchSearch = searchTerm === '' || record.name.toLowerCase().includes(searchTerm.toLowerCase()) || record.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDept = departmentFilter === 'all' || record.department === departmentFilter;
      const matchStatus = statusFilter === 'all' || record.status === statusFilter;
      return matchSearch && matchDept && matchStatus;
    });
  }, [records, searchTerm, departmentFilter, statusFilter]);

  return (
    <>
      <style>{styles}</style>
      <div className="flex-1 overflow-y-auto bg-gray-50/30 min-h-screen font-sans text-gray-900 selection:bg-orange-100 selection:text-orange-900 pb-12">
        <div className="max-w-7xl mx-auto px-6 py-10">
          
          <button onClick={() => navigate('/attendance')} className="group flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-orange-600 uppercase tracking-widest mb-8 transition-colors animate-slide-up" style={{ animationDelay: '0ms' }}>
            <ArrowLeft size={14} className="transform group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
          </button>

          {/* HEADER */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4 animate-slide-up" style={{ animationDelay: '50ms' }}>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Today's Attendance Tracking</h1>
              <p className="text-sm text-gray-500 mt-1.5 font-medium flex items-center gap-2">
                <CalendarDays size={14} className="text-orange-500" /> {currentDate}
              </p>
            </div>
            
            <div className="flex gap-3">
               <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                 Export Report
               </button>
            </div>
          </div>

          {/* FILTERS */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 mb-8 shadow-sm flex flex-col md:flex-row gap-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or Employee ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500 transition-colors"
              />
            </div>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 font-medium focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer sm:w-48 transition-colors"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept === 'all' ? 'All Departments' : dept}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 font-medium focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer sm:w-48 transition-colors"
            >
              <option value="all">All Statuses</option>
              <option value="present">Present</option>
              <option value="late">Late</option>
              <option value="absent">Absent</option>
              <option value="leave">On Leave</option>
            </select>
          </div>

          {/* TABLE DATA */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] animate-slide-up overflow-hidden" style={{ animationDelay: '150ms' }}>
             {filteredRecords.length === 0 ? (
                <div className="text-center py-16 px-6">
                  <List size={48} className="mx-auto text-gray-200 mb-4" />
                  <p className="text-gray-900 font-bold text-lg">No records found</p>
                  <p className="text-gray-500 mt-1">Try adjusting your filters.</p>
                </div>
             ) : (
                <div className="overflow-x-auto">
                   <table className="w-full text-left border-collapse">
                     <thead>
                       <tr className="bg-gray-50/50 border-b border-gray-100">
                         <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap">Employee</th>
                         <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest hidden md:table-cell">Role & Dept</th>
                         <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest hidden lg:table-cell">Status</th>
                         <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-center whitespace-nowrap">Punch In / Out</th>
                         <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-right">Actions</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                        {filteredRecords.map((record) => {
                           const statusParams = STATUS_CONFIG[record.status];
                           const StatusIcon = statusParams.icon;

                           return (
                             <tr key={record.id} onClick={() => navigate(`/attendance/employee/${record.id}`)} className="hover:bg-orange-50/20 transition-colors group cursor-pointer">
                                {/* Employee Info */}
                                <td className="px-6 py-5 whitespace-nowrap">
                                   <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-bold text-gray-600 shadow-sm group-hover:border-orange-200 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                                        {record.avatar}
                                      </div>
                                      <div>
                                        <p className="font-bold text-sm text-gray-900 group-hover:text-orange-600 transition-colors">{record.name}</p>
                                        <p className="text-xs font-medium text-gray-500 mt-0.5 tracking-wide">{record.employeeId}</p>
                                      </div>
                                   </div>
                                </td>

                                {/* Role Info */}
                                <td className="px-6 py-5 hidden md:table-cell">
                                   <p className="text-sm font-semibold text-gray-800">{record.jobTitle}</p>
                                   <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Briefcase size={12} className="text-gray-400" /> {record.department}</p>
                                </td>

                                {/* Tag Status */}
                                <td className="px-6 py-5 hidden lg:table-cell">
                                   <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${statusParams.bg} ${statusParams.border} border shadow-sm`}>
                                     <StatusIcon size={12} className={statusParams.text} />
                                     <span className={`text-[10px] font-bold uppercase tracking-wider ${statusParams.text}`}>{statusParams.label}</span>
                                   </div>
                                </td>

                                {/* Timestamps */}
                                <td className="px-6 py-5 text-center whitespace-nowrap">
                                   <div className="flex flex-col items-center justify-center gap-1">
                                      <div className="flex items-center gap-2">
                                         <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest w-6 text-right">IN</span>
                                         <span className="font-semibold text-sm text-gray-900">{record.punchIn}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                         <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest w-6 text-right">OUT</span>
                                         <span className={`font-semibold text-sm ${record.punchOut === '--' ? 'text-gray-400' : 'text-gray-900'}`}>{record.punchOut}</span>
                                      </div>
                                   </div>
                                </td>

                                {/* Action button */}
                                <td className="px-6 py-5 text-right w-24">
                                   <button onClick={(e) => { e.stopPropagation(); navigate(`/attendance/employee/${record.id}`); }} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 text-gray-700 rounded-md text-xs font-bold hover:border-orange-300 hover:text-orange-600 transition-colors shadow-sm">
                                      Details
                                   </button>
                                </td>
                             </tr>
                           )
                        })}
                     </tbody>
                   </table>
                </div>
             )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AttendanceTable;
