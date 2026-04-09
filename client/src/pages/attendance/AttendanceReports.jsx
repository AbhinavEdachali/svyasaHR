import React, { useState } from 'react';
import { useAttendance } from './context/AttendanceContext';
import { Download, FileText, Calendar, Filter } from 'lucide-react';

const AttendanceReports = () => {
  const { attendanceRecords } = useAttendance();
  const [reportType, setReportType] = useState('Monthly Summary');
  const [department, setDepartment] = useState('All');
  const [dateRange, setDateRange] = useState('Last 30 Days');

  const handleGenerate = (format) => {
    alert(`Mocking generation: ${reportType} for ${department} (${dateRange}) exported as ${format}.`);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Attendance Reports</h1>
          <p className="text-sm text-gray-500 mt-1">Generate and export compliance reports and timesheets.</p>
        </div>
      </div>

      <div className="max-w-4xl bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-6">
            <Filter size={18} className="text-blue-500" /> Report Configuration
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Report Type</label>
              <select value={reportType} onChange={e => setReportType(e.target.value)} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer shadow-sm">
                <option>Daily Time Log</option>
                <option>Monthly Summary</option>
                <option>Leave & Absenteeism Report</option>
                <option>Overtime Analysis</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
              <select value={department} onChange={e => setDepartment(e.target.value)} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer shadow-sm">
                <option>All Departments</option>
                <option>Engineering</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Sales</option>
                <option>HR</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Date Range</label>
              <select value={dateRange} onChange={e => setDateRange(e.target.value)} className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer shadow-sm">
                <option>Today</option>
                <option>This Week</option>
                <option>Last 30 Days</option>
                <option>This Quarter</option>
                <option>Custom Range...</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-8 flex flex-col items-center justify-center bg-white text-center">
          <Calendar size={48} className="text-blue-100 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">Ready to Generate</h3>
          <p className="text-sm text-gray-500 max-w-sm mb-8">This report will compile records matching your criteria. It includes employee status, check-in variations, and accumulated hours.</p>
          
          <div className="flex gap-4 w-full md:w-auto">
            <button 
              onClick={() => handleGenerate('CSV')}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 text-sm font-bold rounded-lg transition-colors shadow-sm"
            >
              <FileText size={18} /> Export as CSV
            </button>
            <button 
              onClick={() => handleGenerate('PDF')}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm"
            >
              <Download size={18} /> Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceReports;
