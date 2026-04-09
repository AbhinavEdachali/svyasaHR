import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Fingerprint, Monitor, MapPin, Edit3, User } from 'lucide-react';

const AttendanceTable = ({ records, onEdit }) => {
  const navigate = useNavigate();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Present': return 'text-green-700 bg-green-50 border-green-200';
      case 'Late': return 'text-orange-700 bg-orange-50 border-orange-200';
      case 'Absent': return 'text-red-700 bg-red-50 border-red-200';
      case 'Leave': return 'text-purple-700 bg-purple-50 border-purple-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Biometric': return <Fingerprint size={14} className="text-gray-400" title="Biometric" />;
      case 'Web': return <Monitor size={14} className="text-gray-400" title="Web Check-in" />;
      case 'Geolocation': return <MapPin size={14} className="text-blue-500" title="Geolocation" />;
      default: return null;
    }
  };

  const calculateHours = (inTime, outTime) => {
    if (!inTime || !outTime) return '—';
    const [inH, inM] = inTime.split(':').map(Number);
    const [outH, outM] = outTime.split(':').map(Number);
    const diff = (outH * 60 + outM) - (inH * 60 + inM);
    if (diff < 0) return '—';
    const hrs = Math.floor(diff / 60);
    const mins = diff % 60;
    return `${hrs}h ${mins}m`;
  };

  if (!records || records.length === 0) {
    return <p className="text-sm text-gray-400 py-8 text-center">No attendance records found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">In/Out Times</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Hours & Overtime</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status & Method</th>
            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {records.map(record => (
            <tr key={record.id} className="hover:bg-blue-50/30 transition-colors">
              <td className="px-6 py-4">
                <div 
                  className="font-bold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
                  onClick={() => navigate(`/attendance/employee/${record.employeeId}`)}
                >
                  {record.employeeName}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">{record.department}</div>
              </td>
              <td className="px-6 py-4 text-sm font-medium text-gray-700">
                {new Date(record.date).toLocaleDateString()}
              </td>
              <td className="px-6 py-4">
                <div className="text-sm font-bold text-gray-900 mb-0.5 whitespace-nowrap">
                  <span className="text-green-600">IN:</span> {record.checkIn || '--:--'}
                </div>
                <div className="text-sm font-bold text-gray-900 whitespace-nowrap">
                  <span className="text-red-500">OUT:</span> {record.checkOut || '--:--'}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm font-semibold text-gray-900">
                  {calculateHours(record.checkIn, record.checkOut)}
                </div>
                {record.overtime && (
                  <div className="text-[10px] font-bold text-white bg-indigo-500 px-1.5 py-0.5 w-max rounded mt-1">
                    OT: {record.overtime}
                  </div>
                )}
              </td>
              <td className="px-6 py-4 space-y-2">
                <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusBadge(record.status)}`}>
                  {record.status}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  {getTypeIcon(record.type)} {record.type}
                </div>
              </td>
              <td className="px-6 py-4 text-right border-l-transparent">
                <div className="flex items-center justify-end gap-2">
                   <button 
                     onClick={() => navigate(`/attendance/employee/${record.employeeId}`)} 
                     className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" 
                     title="View Employee"
                   >
                     <User size={16} />
                   </button>
                   {onEdit && (
                     <button 
                       onClick={() => onEdit(record)} 
                       className="p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors" 
                       title="Edit Record"
                     >
                       <Edit3 size={16} />
                     </button>
                   )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
