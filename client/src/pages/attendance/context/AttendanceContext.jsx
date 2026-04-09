import React, { createContext, useContext, useState } from 'react';

const AttendanceContext = createContext();

const todayStr = new Date().toISOString().split('T')[0];
const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];

const INITIAL_RECORDS = [
  { id: 'ar1', employeeId: 101, employeeName: 'Emma Davis', department: 'Engineering', date: todayStr, checkIn: '08:50', checkOut: '17:10', status: 'Present', type: 'Biometric', location: 'HQ' },
  { id: 'ar2', employeeId: 102, employeeName: 'Alex Chen', department: 'Design', date: todayStr, checkIn: '09:15', checkOut: null, status: 'Late', type: 'Web', location: 'HQ' },
  { id: 'ar3', employeeId: 103, employeeName: 'Priya Patel', department: 'Marketing', date: todayStr, checkIn: '08:55', checkOut: null, status: 'Present', type: 'Geolocation', location: 'Remote (San Francisco)' },
  { id: 'ar4', employeeId: 104, employeeName: 'Michael Rodriguez', department: 'Sales', date: todayStr, checkIn: null, checkOut: null, status: 'Absent', type: '-', location: '-' },
  
  // Yesterday's records
  { id: 'ar5', employeeId: 101, employeeName: 'Emma Davis', department: 'Engineering', date: yesterdayStr, checkIn: '08:55', checkOut: '19:30', status: 'Present', type: 'Biometric', location: 'HQ', overtime: '1.5 hrs' },
  { id: 'ar6', employeeId: 102, employeeName: 'Alex Chen', department: 'Design', date: yesterdayStr, checkIn: '09:05', checkOut: '17:00', status: 'Present', type: 'Web', location: 'HQ' },
];

const INITIAL_LEAVES = [
  { id: 'lr1', employeeId: 105, employeeName: 'Sarah Kim', department: 'HR', type: 'Sick Leave', startDate: todayStr, endDate: todayStr, status: 'Approved' }
];

const INITIAL_CORRECTIONS = [
  { id: 'cr1', employeeId: 102, employeeName: 'Alex Chen', recordId: 'ar6', date: yesterdayStr, requestedChange: 'Change check-in to 08:55 (Biometric failed)', status: 'Pending' }
];

export const AttendanceProvider = ({ children }) => {
  const [attendanceRecords, setAttendanceRecords] = useState(INITIAL_RECORDS);
  const [leaveRequests, setLeaveRequests] = useState(INITIAL_LEAVES);
  const [attendanceCorrections, setAttendanceCorrections] = useState(INITIAL_CORRECTIONS);

  // --- ACTIONS ---
  const markAttendance = (record) => {
    setAttendanceRecords(prev => [{ ...record, id: `ar${Date.now()}` }, ...prev]);
  };

  const updateAttendance = (id, updates) => {
    setAttendanceRecords(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const requestCorrection = (correction) => {
    setAttendanceCorrections(prev => [{ ...correction, id: `cr${Date.now()}`, status: 'Pending' }, ...prev]);
  };

  const approveCorrection = (id) => {
    setAttendanceCorrections(prev => prev.map(c => c.id === id ? { ...c, status: 'Approved' } : c));
  };

  const rejectCorrection = (id) => {
    setAttendanceCorrections(prev => prev.map(c => c.id === id ? { ...c, status: 'Rejected' } : c));
  };

  // --- COMPUTED STATS ---
  const todayRecords = attendanceRecords.filter(r => r.date === todayStr);
  const todaysLeaves = leaveRequests.filter(l => l.status === 'Approved' && l.startDate <= todayStr && l.endDate >= todayStr);
  
  const stats = {
    presentToday: todayRecords.filter(r => r.status === 'Present').length,
    lateArrivals: todayRecords.filter(r => r.status === 'Late').length,
    absentToday: todayRecords.filter(r => r.status === 'Absent').length,
    onLeave: todaysLeaves.length,
    attendanceRate: 92 // Mock percentage
  };

  return (
    <AttendanceContext.Provider value={{
      attendanceRecords, leaveRequests, attendanceCorrections, stats,
      markAttendance, updateAttendance, requestCorrection, approveCorrection, rejectCorrection
    }}>
      {children}
    </AttendanceContext.Provider>
  );
};

export const useAttendance = () => useContext(AttendanceContext);
