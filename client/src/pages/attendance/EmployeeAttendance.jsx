import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAttendance } from './context/AttendanceContext';
import { useAuth } from '../../context/AuthContext';
import AttendanceCalendar from '../../components/attendance/AttendanceCalendar';
import AttendanceCard from '../../components/attendance/AttendanceCard';
import AttendanceCorrectionModal from '../../components/attendance/modals/AttendanceCorrectionModal';
import { ArrowLeft, Edit3, MapPin, Clock, Calendar } from 'lucide-react';

const EmployeeAttendance = () => {
  const { employeeId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { attendanceRecords, requestCorrection } = useAttendance();

  // Determine if this is a manager viewing an employee, or an employee viewing themselves (self-service)
  const isSelfService = !employeeId;
  const targetId = isSelfService ? user?.employeeId || 101 /* Mock fallback */ : parseInt(employeeId);
  const employeeRecords = attendanceRecords.filter(r => r.employeeId === targetId);
  
  // We infer employee info from their first record for mocking purposes. In a real app we'd fetch the employee object.
  const employeeInfo = employeeRecords[0] || { employeeName: 'Unknown Employee', department: 'Unknown' };

  // Get Today's record
  const todayStr = new Date().toISOString().split('T')[0];
  const todayRecord = employeeRecords.find(r => r.date === todayStr);

  const [correctionRecord, setCorrectionRecord] = useState(null);

  // Quick stats
  const totalPresent = employeeRecords.filter(r => r.status === 'Present').length;
  const totalLate = employeeRecords.filter(r => r.status === 'Late').length;
  const totalAbsent = employeeRecords.filter(r => r.status === 'Absent').length;

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen">
      {/* HEADER */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 sticky top-0 z-10">
        {!isSelfService && (
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors mb-4 w-max">
            <ArrowLeft size={16} /> Back
          </button>
        )}

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-1">
              {isSelfService ? 'My Attendance' : `${employeeInfo.employeeName}'s Attendance`}
            </h1>
            <p className="text-sm font-semibold text-gray-500">{employeeInfo.department}</p>
            
            {!isSelfService && (
               <div className="flex items-center gap-4 mt-4">
                 <div className="flex flex-col">
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Present</span>
                   <span className="text-sm rounded font-bold text-green-700 bg-green-50 px-2 py-0.5 mt-0.5">{totalPresent}</span>
                 </div>
                 <div className="flex flex-col">
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Late</span>
                   <span className="text-sm rounded font-bold text-orange-700 bg-orange-50 px-2 py-0.5 mt-0.5">{totalLate}</span>
                 </div>
                 <div className="flex flex-col">
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Absent</span>
                   <span className="text-sm rounded font-bold text-red-700 bg-red-50 px-2 py-0.5 mt-0.5">{totalAbsent}</span>
                 </div>
               </div>
            )}
          </div>
          
          {isSelfService && (
             <div className="flex gap-2">
               <button className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg shadow-sm hover:bg-blue-700 transition">Web Check-in</button>
             </div>
          )}
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto space-y-6">
        
        {/* TODAY VIEW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
           <div>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Today</h2>
              {todayRecord ? (
                <AttendanceCard record={todayRecord} hideEmployee={true} />
              ) : (
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                   <Clock size={32} className="text-gray-300 mx-auto mb-2" />
                   <p className="text-sm font-bold text-gray-500">Not checked in today.</p>
                </div>
              )}
           </div>

           <div>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center justify-between">
                Recent Logs
                <button className="text-blue-600 hover:text-blue-700 normal-case text-xs">View All</button>
              </h2>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                 {employeeRecords.slice(0, 3).map(rec => (
                   <div key={rec.id} className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                     <div>
                       <span className="text-xs font-bold text-gray-900">{new Date(rec.date).toLocaleDateString()}</span>
                       <div className="text-xs text-gray-500 mt-0.5">In: {rec.checkIn || '--:--'} | Out: {rec.checkOut || '--:--'}</div>
                     </div>
                     <div className="flex items-center gap-2">
                       <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${
                         rec.status === 'Present' ? 'text-green-700 bg-green-50' : 
                         rec.status === 'Late' ? 'text-orange-700 bg-orange-50' : 'text-gray-700 bg-gray-50'
                       }`}>
                         {rec.status}
                       </span>
                       <button onClick={() => setCorrectionRecord(rec)} className="p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded" title="Request Correction">
                         <Edit3 size={14} />
                       </button>
                     </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* CALENDAR */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Monthly History</h2>
          <AttendanceCalendar employeeRecords={employeeRecords} />
        </div>

      </div>

      <AttendanceCorrectionModal 
        isOpen={!!correctionRecord} 
        onClose={() => setCorrectionRecord(null)} 
        onSubmit={requestCorrection} 
        record={correctionRecord} 
      />
    </div>
  );
};

export default EmployeeAttendance;
