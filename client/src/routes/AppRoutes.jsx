import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/dashboard/Dashboard";
import RecruitmentMain from "../pages/recruitment/RecruitmentMain";
import JobOpenings from "../pages/recruitment/JobOpenings";
import ApplicantsForJob from "../pages/recruitment/ApplicantsForJob";
import CandidateProfile from "../pages/recruitment/CandidateProfile";
import InterviewPipeline from "../pages/recruitment/InterviewPipeline";
import OffersAndJoining from "../pages/recruitment/OffersAndJoining";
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
      <Route path="/recruitment" element={<RecruitmentMain />} />
      <Route path="/recruitment/jobs" element={<JobOpenings />} />
      <Route path="/recruitment/jobs/:jobId/applicants" element={<ApplicantsForJob />} />
      <Route path="/recruitment/candidates/:candidateId" element={<CandidateProfile />} />
      <Route path="/recruitment/pipeline" element={<InterviewPipeline />} />
      <Route path="/recruitment/offers-joining" element={<OffersAndJoining />} />
      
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
