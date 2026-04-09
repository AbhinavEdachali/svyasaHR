import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AttendanceProvider } from '../pages/attendance/context/AttendanceContext';

// Pages
import AttendanceDashboard from '../pages/attendance/AttendanceDashboard';
import AttendanceRecords from '../pages/attendance/AttendanceRecords';
import EmployeeAttendance from '../pages/attendance/EmployeeAttendance';
import AttendanceReports from '../pages/attendance/AttendanceReports';
import AttendanceCorrections from '../pages/attendance/AttendanceCorrections';
import AttendanceAnalytics from '../pages/attendance/AttendanceAnalytics';

const AttendanceRoutes = () => {
  return (
    <AttendanceProvider>
      <Routes>
        <Route path="/" element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AttendanceDashboard />} />
        <Route path="records" element={<AttendanceRecords />} />
        <Route path="employee/:employeeId" element={<EmployeeAttendance />} />
        <Route path="reports" element={<AttendanceReports />} />
        <Route path="corrections" element={<AttendanceCorrections />} />
        <Route path="analytics" element={<AttendanceAnalytics />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </AttendanceProvider>
  );
};

export default AttendanceRoutes;
