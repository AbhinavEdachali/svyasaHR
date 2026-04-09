import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { TrainingProvider } from '../pages/training/context/TrainingContext';

// Pages
import TrainingDashboard from '../pages/training/TrainingDashboard';
import TrainingPrograms from '../pages/training/TrainingPrograms';
import ProgramDetails from '../pages/training/ProgramDetails';
import TrainingEnrollments from '../pages/training/TrainingEnrollments';
import Certifications from '../pages/training/Certifications';
import SkillManagement from '../pages/training/SkillManagement';
import TrainingAnalytics from '../pages/training/TrainingAnalytics';

const TrainingRoutes = () => {
  return (
    <TrainingProvider>
      <Routes>
        <Route path="/" element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<TrainingDashboard />} />
        <Route path="programs" element={<TrainingPrograms />} />
        <Route path="program/:programId" element={<ProgramDetails />} />
        <Route path="enrollments" element={<TrainingEnrollments />} />
        <Route path="certifications" element={<Certifications />} />
        <Route path="skills" element={<SkillManagement />} />
        <Route path="analytics" element={<TrainingAnalytics />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </TrainingProvider>
  );
};

export default TrainingRoutes;
