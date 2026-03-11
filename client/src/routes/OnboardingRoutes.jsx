/**
 * OnboardingRoutes.jsx
 * 
 * Separate routing configuration for the Onboarding module
 * Follows the same pattern as RecruitmentRoutes
 * 
 * Routes:
 * /onboarding - Onboarding main hub (overview & navigation)
 * /onboarding/new-joiners - Coming Soon
 * /onboarding/documents - Document verification sub-module (future)
 * /onboarding/induction - Induction & orientation tracking (future)
 * /onboarding/training - Training assignment management (future)
 * /onboarding/joiner/:joinerId - Individual joiner profile (future)
 */

import React from "react";
import { Routes, Route } from "react-router-dom";
import OnboardingMain from "../pages/onboarding/OnboardingMain";
import NewJoiners from "../pages/onboarding/NewJoiners";
import OnboardingProfile from "../pages/onboarding/OnboardingProfile";
import OnboardingDocuments from "../pages/onboarding/OnboardingDocuments";

const OnboardingRoutes = () => {
  return (
    <Routes>
      {/* Main Onboarding Hub */}
      <Route path="/" element={<OnboardingMain />} />

      {/* 
        ONBOARDING SUB-MODULES
        Each sub-module handles a specific part of the onboarding workflow
      */}

      {/* New Joiners Management */}
      <Route path="/new-joiners" element={<NewJoiners />} />

      {/* Individual Joiner Onboarding Profile */}
      <Route path="/joiner/:joinerId" element={<OnboardingProfile />} />

      {/* Document Verification for a Joiner */}
      <Route path="/joiner/:joinerId/documents" element={<OnboardingDocuments />} />

      {/* Document Verification */}
      {/* <Route path="/documents" element={<DocumentVerification />} /> */}

      {/* Induction & Orientation */}
      {/* <Route path="/induction" element={<Induction />} /> */}

      {/* Training Assignment */}
      {/* <Route path="/training" element={<TrainingAssignment />} /> */}

      {/* Individual Joiner Profile */}
      {/* <Route path="/joiner/:joinerId" element={<JoinerProfile />} /> */}
    </Routes>
  );
};

export default OnboardingRoutes;
