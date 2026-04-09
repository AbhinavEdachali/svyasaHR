import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RecruitmentProvider } from '../pages/recruitment/context/RecruitmentContext';

import RecruitmentDashboard from '../pages/recruitment/RecruitmentMain';
import JobOpenings from '../pages/recruitment/JobOpenings';
import JobDetails from '../pages/recruitment/JobDetails';
import CandidatePipeline from '../pages/recruitment/CandidatePipeline';
import CandidateProfile from '../pages/recruitment/CandidateProfile';
import Interviews from '../pages/recruitment/Interviews';
import Offers from '../pages/recruitment/Offers';
import RecruitmentAnalytics from '../pages/recruitment/RecruitmentAnalytics';
import TalentPool from '../pages/recruitment/TalentPool';

const RecruitmentRoutes = () => {
  return (
    <RecruitmentProvider>
      <Routes>
        <Route path="/" element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<RecruitmentDashboard />} />
        
        <Route path="jobs" element={<JobOpenings />} />
        <Route path="job/:jobId" element={<JobDetails />} />
        
        <Route path="candidates" element={<CandidatePipeline />} />
        <Route path="candidate/:candidateId" element={<CandidateProfile />} />
        
        <Route path="interviews" element={<Interviews />} />
        <Route path="offers" element={<Offers />} />
        <Route path="analytics" element={<RecruitmentAnalytics />} />
        <Route path="talent-pool" element={<TalentPool />} />
        
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </RecruitmentProvider>
  );
};

export default RecruitmentRoutes;
