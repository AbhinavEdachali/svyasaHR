import React, { useState } from 'react';
import { useAttendance } from './context/AttendanceContext';
import { Check, X, Search, Clock, AlertCircle } from 'lucide-react';

const AttendanceCorrections = () => {
  const { attendanceCorrections, approveCorrection, rejectCorrection } = useAttendance();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Pending');

  const filtered = attendanceCorrections.filter(c => {
    const matchSearch = c.employeeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Attendance Corrections</h1>
          <p className="text-sm text-gray-500 mt-1">Review and approve employee timesheet corrections and anomaly flags.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between bg-gray-50/50">
          <div className="relative max-w-sm w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search employee..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
            <option value="All">All Requests</option>
            {['Pending', 'Approved', 'Rejected'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-4 text-green-500 border border-green-100">
              <Check size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">You're all caught up!</h3>
            <p className="text-sm text-gray-500">No correction requests found matching your filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date Discrepancy</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Requested Change & Reason</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">HR Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(req => (
                  <tr key={req.id} className={`hover:bg-blue-50/30 transition-colors ${req.status === 'Pending' ? 'bg-orange-50/20' : ''}`}>
                    <td className="px-6 py-4 font-bold text-gray-900">{req.employeeName}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-700">{new Date(req.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-2 max-w-md">
                        <AlertCircle size={14} className="text-orange-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm font-medium text-gray-600 line-clamp-2 italic">"{req.requestedChange}"</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${
                        req.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-200' :
                        req.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                        'bg-orange-50 text-orange-700 border-orange-200'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {req.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-2">
                           <button onClick={() => approveCorrection(req.id)} className="p-1.5 text-green-600 hover:bg-green-50 border border-transparent hover:border-green-200 rounded transition" title="Approve">
                             <Check size={18} />
                           </button>
                           <button onClick={() => rejectCorrection(req.id)} className="p-1.5 text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 rounded transition" title="Reject">
                             <X size={18} />
                           </button>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400 font-bold">Processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceCorrections;
