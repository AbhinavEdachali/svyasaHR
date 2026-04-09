import React, { useState } from 'react';
import { useAttendance } from './context/AttendanceContext';
import AttendanceTable from '../../components/attendance/AttendanceTable';
import MarkAttendanceModal from '../../components/attendance/modals/MarkAttendanceModal';
import { Search, Filter, Plus, Calendar as CalIcon } from 'lucide-react';

const AttendanceRecords = () => {
  const { attendanceRecords, markAttendance, updateAttendance } = useAttendance();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Date filter (defaults to today)
  const todayStr = new Date().toISOString().split('T')[0];
  const [dateFilter, setDateFilter] = useState(todayStr);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);

  const filtered = attendanceRecords.filter(r => {
    const matchSearch = r.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || r.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchDate = r.date === dateFilter;
    return matchSearch && matchStatus && matchDate;
  });

  const handleSave = (data) => {
    if (editRecord) {
      updateAttendance(editRecord.id, data);
    } else {
      markAttendance(data);
    }
    setEditRecord(null);
    setIsModalOpen(false);
  };

  const openEdit = (record) => {
    setEditRecord(record);
    setIsModalOpen(true);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Daily Attendance Records</h1>
          <p className="text-sm text-gray-500 mt-1">Global view of employee check-ins, check-outs, and working hours.</p>
        </div>
        <button 
          onClick={() => { setEditRecord(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Manual Entry</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        {/* FILTERS */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between mb-6 pb-6 border-b border-gray-100">
           <div className="relative max-w-sm w-full">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
             <input type="text" placeholder="Search employee or department..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
           </div>
           <div className="flex gap-4">
             <div className="relative">
                <CalIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)} className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20" />
             </div>
             <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
               <option value="All">All Statuses</option>
               {['Present', 'Late', 'Absent', 'Leave'].map(s => <option key={s}>{s}</option>)}
             </select>
           </div>
        </div>

        {/* TABLE */}
        <AttendanceTable records={filtered} onEdit={openEdit} />
      </div>

      <MarkAttendanceModal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditRecord(null); }} 
        onSubmit={handleSave} 
      />
    </div>
  );
};

export default AttendanceRecords;
