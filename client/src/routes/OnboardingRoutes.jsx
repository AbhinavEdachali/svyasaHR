import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { OnboardingProvider } from '../pages/onboarding/context/OnboardingContext';

// Pages
import OnboardingDashboard from '../pages/onboarding/OnboardingDashboard';
import NewHires from '../pages/onboarding/NewHires';
import EmployeeOnboardingProfile from '../pages/onboarding/EmployeeOnboardingProfile';
import OnboardingTasks from '../pages/onboarding/OnboardingTasks';
import DocumentCollection from '../pages/onboarding/DocumentCollection';
import OrientationSchedule from '../pages/onboarding/OrientationSchedule';
import OnboardingAnalytics from '../pages/onboarding/OnboardingAnalytics';

const OnboardingRoutes = () => {
  return (
    <OnboardingProvider>
      <Routes>
        <Route path="/" element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<OnboardingDashboard />} />
        <Route path="new-hires" element={<NewHires />} />
        <Route path="employee/:employeeId" element={<EmployeeOnboardingProfile />} />
        <Route path="tasks" element={<OnboardingTasks />} />
        <Route path="documents" element={<DocumentCollection />} />
        <Route path="orientation" element={<OrientationSchedule />} />
        <Route path="analytics" element={<OnboardingAnalytics />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </OnboardingProvider>
  );
};

export default OnboardingRoutes;
