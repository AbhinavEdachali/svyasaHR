import React from "react";
import { ToastContainer } from "react-toastify";
import "./App.css";
import "./styles/global.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/common_components/MainLayout";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { EmployeeProvider } from "./context/EmployeeContext";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// A wrapper for protected routes
const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  // If user is not logged in, redirect to login page
  return user ? children : <Navigate to="/login" replace />;
};

function AppContent() {
  return (
    <Router>
      <Routes>
        {/* Public authentication routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected ERP routes wrapped in PrivateRoute and MainLayout */}
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <EmployeeProvider>
        <AppContent />
        <ToastContainer position="top-right" />
      </EmployeeProvider>
    </AuthProvider>
  );
}

export default App;
