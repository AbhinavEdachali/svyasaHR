import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import EmployeeDashboard from "../pages/employees/Dashboard/EmployeeDashboard";
import EmployeeDirectory from "../pages/employees/pages/EmployeeDirectory";
import EmployeeProfile from "../pages/employees/pages/EmployeeProfile";
import EmployeeAnalytics from "../pages/employees/pages/EmployeeAnalytics";
import { EmployeeProvider } from "../components/employees/EmployeeContext";
import AddEmployee from "../pages/employees/pages/AddEmployee";

// Placeholders for expanded routes
const EmployeeDepartments = () => <div className="p-8">Departments Module (Under Construction)</div>;
const EmployeeDocuments = () => <div className="p-8">Documents Module (Under Construction)</div>;
const EmployeeHistory = () => <div className="p-8">History Module (Under Construction)</div>;

const EmployeeRoutes = () => {
  return (
    <EmployeeProvider>
      <Routes>
        <Route index element={<EmployeeDirectory />} />
        <Route path="dashboard" element={<EmployeeDashboard />} />
        <Route path="directory" element={<EmployeeDirectory />} />
        <Route path="analytics" element={<EmployeeAnalytics />} />
        <Route path="departments" element={<EmployeeDepartments />} />
        <Route path="documents" element={<EmployeeDocuments />} />
        <Route path="history" element={<EmployeeHistory />} />
        <Route path="profile/:id" element={<EmployeeProfile />} />
        {/* Keeping old :id path without profile/ as a fallback if used elsewhere currently */}
        <Route path=":id" element={<EmployeeProfile />} />
        <Route path="add" element={<AddEmployee />} />
      </Routes>
    </EmployeeProvider>
  );
};

export default EmployeeRoutes;
