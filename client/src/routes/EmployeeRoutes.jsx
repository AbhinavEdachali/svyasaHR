import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import EmployeeDashboard from "../pages/employees/Dashboard/EmployeeDashboard";
import EmployeeDirectory from "../pages/employees/Directory/EmployeeDirectory";

const EmployeeRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/employees/dashboard" replace />} />
      <Route path="dashboard" element={<EmployeeDashboard />} />
      <Route path="directory" element={<EmployeeDirectory />} />
      {/* Profiling, documents, etc. will go here */}
    </Routes>
  );
};

export default EmployeeRoutes;
