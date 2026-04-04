/**
 * AttendanceRoutes.jsx
 * 
 * Routing configuration for the Attendance module
 * 
 * Routes:
 * /attendance - Attendance Dashboard (Main overview)
 * /attendance/table - Company-wide tabular Attendance view
 * /attendance/employee/:employeeId - Detailed individual attendance history
 */

import React from "react";
import { Routes, Route } from "react-router-dom";
import AttendanceMain from "../pages/attendance/AttendanceMain";
import AttendanceTable from "../pages/attendance/AttendanceTable";
import EmployeeAttendance from "../pages/attendance/EmployeeAttendance";

const AttendanceRoutes = () => {
  return (
    <Routes>
      {/* Main Attendance Dashboard */}
      <Route path="/" element={<AttendanceMain />} />

      {/* Company-wide tabular attendance tracking */}
      <Route path="/table" element={<AttendanceTable />} />

      {/* Individual employee attendance tracking metrics */}
      <Route path="/employee/:employeeId" element={<EmployeeAttendance />} />
    </Routes>
  );
};

export default AttendanceRoutes;
