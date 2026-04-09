import React from 'react';
import { User, Clock, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

const AttendanceCard = ({ record, hideEmployee = false }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Present': return <CheckCircle2 size={24} className="text-green-500" />;
      case 'Late': return <AlertTriangle size={24} className="text-orange-500" />;
      case 'Absent': return <XCircle size={24} className="text-red-500" />;
      default: return <Clock size={24} className="text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Present': return 'bg-green-50 border-green-200';
      case 'Late': return 'bg-orange-50 border-orange-200';
      case 'Absent': return 'bg-red-50 border-red-200';
      case 'Leave': return 'bg-purple-50 border-purple-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  if (!record) return null;

  return (
    <div className={`rounded-xl border shadow-sm p-5 flex items-center justify-between ${getStatusColor(record.status)}`}>
      <div className="flex items-center gap-4">
        <div className="bg-white p-2 rounded-full shadow-sm border border-black/5">
           {getStatusIcon(record.status)}
        </div>
        <div>
          {!hideEmployee && (
            <h4 className="font-bold text-gray-900 leading-tight mb-0.5">{record.employeeName}</h4>
          )}
          <div className="flex items-center gap-3 text-sm font-semibold text-gray-700">
             <span className="uppercase tracking-wider opacity-60 text-xs">{record.status} Today</span>
             {record.checkIn && (
               <span className="flex items-center gap-1"><Clock size={14} className="opacity-50"/> In: {record.checkIn}</span>
             )}
          </div>
        </div>
      </div>
      
      {record.type !== '-' && (
        <span className="bg-white px-3 py-1 rounded text-[10px] font-bold text-gray-500 uppercase tracking-wider border border-black/5 shadow-sm">
           {record.type}
        </span>
      )}
    </div>
  );
};

export default AttendanceCard;
