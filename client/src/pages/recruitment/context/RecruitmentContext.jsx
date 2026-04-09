import React, { createContext, useContext, useState, useEffect } from 'react';
import { useEmployees } from '../../../context/EmployeeContext';
import { useNavigate } from 'react-router-dom';

const RecruitmentContext = createContext();

export const pipelineStages = [
  "Applied",
  "Screening",
  "Interview",
  "Shortlisted",
  "Offer",
  "Hired",
  "Rejected"
];

// Initial Mock Data
const INITIAL_JOBS = [
  { id: 1, title: 'Senior Frontend Developer', department: 'Computer Science', type: 'Full-time', location: 'Remote', salary: '$120k - $150k', status: 'Open', postedDate: '2026-03-01', vacancies: 2, description: 'Looking for react expert' },
  { id: 2, title: 'UI/UX Designer', department: 'Design', type: 'Full-time', location: 'On-site', salary: '$90k - $120k', status: 'Open', postedDate: '2026-03-05', vacancies: 1, description: 'Figma pro needed' },
  { id: 3, title: 'Backend Node.js Engineer', department: 'Engineering', type: 'Contract', location: 'Hybrid', salary: '$100k - $130k', status: 'Paused', postedDate: '2026-02-15', vacancies: 1, description: 'Nodejs backend scaling' },
];

const INITIAL_CANDIDATES = [
  { id: 101, name: 'Sarah Johnson', email: 'sarah.j@example.com', phone: '555-0101', jobApplied: 'Senior Frontend Developer', jobId: 1, appliedDate: '2026-03-08', stage: 'Interview', experience: '5 years', education: 'BS CS', source: 'LinkedIn', score: { skills: 85, experience: 90, education: 80, interview: 92 }, totalScore: 87, avatar: 'SJ' },
  { id: 102, name: 'Alex Chen', email: 'alex.c@example.com', phone: '555-0102', jobApplied: 'Senior Frontend Developer', jobId: 1, appliedDate: '2026-03-09', stage: 'Shortlisted', experience: '8 years', education: 'MS Eng', source: 'Referral', score: { skills: 95, experience: 85, education: 90, interview: 88 }, totalScore: 89, avatar: 'AC' },
  { id: 103, name: 'Emma Davis', email: 'emma.d@example.com', phone: '555-0103', jobApplied: 'UI/UX Designer', jobId: 2, appliedDate: '2026-03-10', stage: 'Offer', experience: '4 years', education: 'BA Design', source: 'Job Portal', score: { skills: 80, experience: 75, education: 85, interview: 90 }, totalScore: 82, avatar: 'ED' },
  { id: 104, name: 'Michael Rodriguez', email: 'm.rod@example.com', phone: '555-0104', jobApplied: 'Backend Node.js Engineer', jobId: 3, appliedDate: '2026-03-01', stage: 'Rejected', experience: '2 years', education: 'Bootcamp', source: 'College Website', score: { skills: 60, experience: 50, education: 70, interview: 65 }, totalScore: 61, avatar: 'MR' },
  { id: 105, name: 'Priya Patel', email: 'priya.p@example.com', phone: '555-0105', jobApplied: 'UI/UX Designer', jobId: 2, appliedDate: '2026-03-11', stage: 'Applied', experience: '6 years', education: 'BS HCI', source: 'LinkedIn', score: { skills: 0, experience: 0, education: 0, interview: 0 }, totalScore: 0, avatar: 'PP' },
];

const INITIAL_INTERVIEWS = [
  { id: 'I1', candidateId: 101, candidateName: 'Sarah Johnson', jobRole: 'Senior Frontend Developer', type: 'Technical', panel: 'Alice, Bob', date: '2026-04-10', time: '10:00 AM', status: 'Scheduled', link: 'https://meet.google.com/abc' },
  { id: 'I2', candidateId: 102, candidateName: 'Alex Chen', jobRole: 'Senior Frontend Developer', type: 'HR Round', panel: 'Eve', date: '2026-04-09', time: '02:00 PM', status: 'Completed', link: '' },
];

const INITIAL_OFFERS = [
  { id: 'O1', candidateId: 103, candidateName: 'Emma Davis', jobRole: 'UI/UX Designer', salary: '$95,000', expectedJoiningDate: '2026-05-01', status: 'Pending', sentDate: '2026-04-05', expiryDate: '2026-04-15' },
];

export const RecruitmentProvider = ({ children }) => {
  const navigate = useNavigate();
  const { addEmployee } = useEmployees() || { addEmployee: () => {} }; // graceful fallback if used outside

  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [interviews, setInterviews] = useState(INITIAL_INTERVIEWS);
  const [offers, setOffers] = useState(INITIAL_OFFERS);

  // JOB ACTIONS
  const createJob = (job) => setJobs(prev => [{ ...job, id: Date.now() }, ...prev]);
  const updateJob = (id, updates) => setJobs(prev => prev.map(j => (j.id === id ? { ...j, ...updates } : j)));
  const closeJob = (id) => updateJob(id, { status: 'Closed' });

  // CANDIDATE ACTIONS
  const moveCandidateStage = (candidateId, newStage) => {
    setCandidates(prev => prev.map(c => (c.id === candidateId ? { ...c, stage: newStage } : c)));
  };
  
  const updateCandidateScore = (candidateId, newScores) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === candidateId) {
        const score = { ...c.score, ...newScores };
        const totalScore = Math.round((score.skills + score.experience + score.education + score.interview) / 4);
        return { ...c, score, totalScore };
      }
      return c;
    }));
  };

  // INTERVIEW ACTIONS
  const scheduleInterview = (interview) => setInterviews(prev => [{ ...interview, id: `I${Date.now()}` }, ...prev]);
  const updateInterview = (id, updates) => setInterviews(prev => prev.map(i => (i.id === id ? { ...i, ...updates } : i)));

  // OFFER ACTIONS
  const sendOffer = (offer) => {
    setOffers(prev => [{ ...offer, id: `O${Date.now()}`, status: 'Pending', sentDate: new Date().toISOString() }, ...prev]);
    moveCandidateStage(offer.candidateId, "Offer");
  };
  
  const updateOfferStatus = (offerId, status) => {
    setOffers(prev => prev.map(o => (o.id === offerId ? { ...o, status } : o)));
  };

  const convertToEmployee = (candidateId, offerId, departmentFallback = "General") => {
    const candidate = candidates.find(c => c.id === candidateId);
    const offer = offers.find(o => o.id === offerId);
    
    if (!candidate || !offer) return;

    // 1. Move to Hired stage
    moveCandidateStage(candidateId, "Hired");
    
    // 2. Mark offer as accepted (if not already)
    updateOfferStatus(offerId, "Accepted");

    // 3. Map candidate to employee
    const newEmployee = {
      name: candidate.name,
      email: candidate.email,
      department: departmentFallback,
      designation: candidate.jobApplied,
      type: 'Administrative', // or Teaching based on logic
      joiningDate: offer.expectedJoiningDate,
      status: 'Active',
      avatar: candidate.avatar || candidate.name.substring(0, 2).toUpperCase(),
    };

    // 4. Create in Employee module
    addEmployee(newEmployee);

    // 5. Alert & Redirect
    alert(`Successfully converted ${candidate.name} to Employee!`);
    navigate('/employees');
  };

  // CALCULATE STATS
  const stats = {
    openPositions: jobs.filter(j => j.status === 'Open').length,
    totalApplicants: candidates.length,
    newApplicants: candidates.filter(c => c.stage === 'Applied').length,
    interviewsScheduled: interviews.filter(i => i.status === 'Scheduled').length,
    offersSent: offers.length,
    positionsFilled: candidates.filter(c => c.stage === 'Hired').length,
    hiringRate: candidates.length ? Math.round((candidates.filter(c => c.stage === 'Hired').length / candidates.length) * 100) : 0,
  };

  return (
    <RecruitmentContext.Provider value={{
      jobs, candidates, interviews, offers, stats, pipelineStages,
      createJob, updateJob, closeJob,
      moveCandidateStage, updateCandidateScore,
      scheduleInterview, updateInterview,
      sendOffer, updateOfferStatus, convertToEmployee
    }}>
      {children}
    </RecruitmentContext.Provider>
  );
};

export const useRecruitment = () => useContext(RecruitmentContext);
