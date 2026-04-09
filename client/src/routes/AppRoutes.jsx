import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/dashboard/Dashboard";
import RecruitmentRoutes from "./RecruitmentRoutes";
import OnboardingRoutes from "./OnboardingRoutes";
import TrainingRoutes from "./TrainingRoutes";
import ExitRoutes from "./ExitRoutes";
import AttendanceRoutes from "./AttendanceRoutes";
import EmployeeRoutes from "./EmployeeRoutes";
import PayrollMain from "../pages/payroll/PayrollMain";
import EmployeeAttendance from "../pages/attendance/EmployeeAttendance";
import { useAuth } from "../context/AuthContext";

const AppRoutes = () => {
  const { user } = useAuth();
  
  // Isolated Routing for Basic Employees
  if (user?.role === 'employee') {
    return (
      <Routes>
        <Route path="/" element={<Navigate to="/my-attendance" replace />} />
        <Route path="/my-attendance" element={<EmployeeAttendance />} />
        {/* Further employee self-service routes can map here */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  // Master Routing for HR Managers & Admins
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      {/* Recruitment Module */}
      <Route path="/recruitment/*" element={<RecruitmentRoutes />} />
      
      {/* Onboarding Module Routes */}
      <Route path="/onboarding/*" element={<OnboardingRoutes />} />
      
      {/* Training Module Routes */}
      <Route path="/training/*" element={<TrainingRoutes />} />
      
      {/* Exit / Resignation Module Routes */}
      <Route path="/exit/*" element={<ExitRoutes />} />
      
      {/* Attendance Module */}
      <Route path="/attendance/*" element={<AttendanceRoutes />} />

      {/* Employee Module */}
      <Route path="/employees/*" element={<EmployeeRoutes />} />

      {/* Payroll Module */}
      <Route path="/payroll" element={<PayrollMain />} />

      {/* More routes will be added here */}
    </Routes>
  );
};

export default AppRoutes;
