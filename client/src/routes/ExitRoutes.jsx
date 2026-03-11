/**
 * ExitRoutes.jsx
 * 
 * Separate routing configuration for the Exit / Resignation module
 * Follows the same pattern as OnboardingRoutes and TrainingRoutes
 * 
 * Routes:
 * /exit - Exit management hub (overview & navigation)
 * /exit/employee/:exitId - Individual employee exit profile (future)
 * /exit/clearance - Exit clearance management (future)
 * /exit/interviews - Exit interview tracking (future)
 * /exit/reports - Exit analytics and reports (future)
 */

import React from "react";
import { Routes, Route } from "react-router-dom";
import ExitMain from "../pages/exit/ExitMain";

const ExitRoutes = () => {
  return (
    <Routes>
      {/* Main Exit Management Hub */}
      <Route path="/" element={<ExitMain />} />

      {/* 
        EXIT SUB-MODULES
        Each sub-module handles a specific part of the exit workflow
      */}

      {/* Individual Employee Exit Profile */}
      {/* <Route path="/employee/:exitId" element={<ExitProfile />} /> */}

      {/* Exit Clearance Management */}
      {/* <Route path="/clearance" element={<ExitClearance />} /> */}

      {/* Exit Interview Tracking */}
      {/* <Route path="/interviews" element={<ExitInterviews />} /> */}

      {/* Exit Reports & Analytics */}
      {/* <Route path="/reports" element={<ExitReports />} /> */}
    </Routes>
  );
};

export default ExitRoutes;
