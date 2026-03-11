/**
 * TrainingRoutes.jsx
 * 
 * Separate routing configuration for the Training module
 * Follows the same pattern as OnboardingRoutes
 * 
 * Routes:
 * /training - Training main hub (overview & navigation)
 * /training/programs - Training programs listing and management
 * /training/trainees - Trainees listing and tracking (future)
 * /training/assignments - Training assignments management (future)
 * /training/reports - Training analytics and reports (future)
 */

import React from "react";
import { Routes, Route } from "react-router-dom";
import TrainingMain from "../pages/training/TrainingMain";
import TrainingPrograms from "../pages/training/TrainingPrograms";
import Trainees from "../pages/training/Trainees";
import TraineeTrainingProfile from "../pages/training/TraineeTrainingProfile";

const TrainingRoutes = () => {
  return (
    <Routes>
      {/* Main Training Hub */}
      <Route path="/" element={<TrainingMain />} />

      {/* 
        TRAINING SUB-MODULES
        Each sub-module handles a specific part of the training workflow
      */}

      {/* Training Programs Management */}
      <Route path="/programs" element={<TrainingPrograms />} />

      {/* 
        FUTURE ROUTES - Sub-modules for training workflow
        These routes will be added as the corresponding pages are created
      */}

      {/* Trainees Management */}
      <Route path="/trainees" element={<Trainees />} />

      {/* Trainee Training Profile */}
      <Route path="/trainee/:traineeId" element={<TraineeTrainingProfile />} />

      {/* Training Assignments */}
      {/* <Route path="/assignments" element={<Assignments />} /> */}

      {/* Training Reports & Analytics */}
      {/* <Route path="/reports" element={<Reports />} /> */}
    </Routes>
  );
};

export default TrainingRoutes;
