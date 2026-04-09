import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Fingerprint, Calendar as CalIcon } from 'lucide-react';

const AttendanceCalendar = ({ employeeRecords, monthOffset = 0 }) => {
  const [offset, setOffset] = useState(monthOffset);
  
  const today = new Date();
  const targetDate = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 is Sunday
  
  const monthName = targetDate.toLocaleString('default', { month: 'long' });

  // Map records by day (1 to 31) for O(1) lookup
  const recordMap = {};
  if (employeeRecords) {
    employeeRecords.forEach(record => {
      const parts = record.date.split('-');
      if (parts.length === 3) {
        const rYear = parseInt(parts[0], 10);
        const rMonth = parseInt(parts[1], 10) - 1;
        const rDay = parseInt(parts[2], 10);
        if (rYear === year && rMonth === month) {
          recordMap[rDay] = record;
        }
      }
    });
  }

  const handlePrev = () => setOffset(o => o - 1);
  const handleNext = () => setOffset(o => o + 1);

  // Generate grid cells
  const blanks = Array(firstDayOfWeek).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const totalCells = [...blanks, ...days];

  const getDayColor = (record) => {
    if (!record) return 'bg-gray-50 border-gray-100 hover:bg-gray-100'; // No record yet (or future)
    switch(record.status) {
      case 'Present': return 'bg-green-50 border-green-200';
      case 'Late': return 'bg-orange-50 border-orange-200';
      case 'Absent': return 'bg-red-50 border-red-200';
      case 'Leave': return 'bg-purple-50 border-purple-200';
      default: return 'bg-gray-50 border-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <CalIcon size={20} className="text-blue-500" /> {monthName} {year}
        </h3>
        <div className="flex items-center gap-2">
          <button onClick={handlePrev} className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-white border hover:border-gray-200 rounded transition-colors"><ChevronLeft size={18}/></button>
          <button onClick={handleNext} disabled={offset === 0} className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-white border hover:border-gray-200 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"><ChevronRight size={18}/></button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 text-center border-b border-gray-100 bg-gray-50">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => (
          <div key={d} className={`py-2 text-xs font-bold uppercase tracking-wider ${i === 0 || i === 6 ? 'text-gray-400' : 'text-gray-600'}`}>{d}</div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 auto-rows-[80px]">
        {totalCells.map((day, idx) => {
          if (day === null) {
            return <div key={`blank-${idx}`} className="border-r border-b border-gray-50 bg-gray-50/30"></div>;
          }
          const record = recordMap[day];
          const isWeekend = idx % 7 === 0 || idx % 7 === 6;
          
          return (
            <div key={`day-${day}`} className={`border-r border-b relative p-2 transition-colors ${getDayColor(record)} ${!record && isWeekend ? 'bg-gray-50/80' : ''}`}>
              <span className={`text-xs font-bold ${!record && isWeekend ? 'text-gray-400' : 'text-gray-700'}`}>{day}</span>
              
              {record && (
                <div className="mt-1 flex flex-col items-center">
                   <span className="text-[10px] font-black uppercase tracking-wider opacity-80">{record.status}</span>
                   {record.checkIn && <span className="text-[10px] font-semibold text-gray-600 mt-0.5">{record.checkIn}</span>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AttendanceCalendar;
