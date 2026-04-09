import React, { createContext, useContext, useState } from 'react';

const OnboardingContext = createContext();

// Mock Initial Data
const INITIAL_NEW_HIRES = [
  { id: 201, name: 'Emma Davis', email: 'emma.d@example.com', department: 'Design', position: 'UI/UX Designer', joiningDate: '2026-05-01', status: 'Pending Documents', mentor: 'Sarah Connor', progress: 20, avatar: 'ED' },
  { id: 202, name: 'Alex Chen', email: 'alex.c@example.com', department: 'Engineering', position: 'Senior Frontend Developer', joiningDate: '2026-04-15', status: 'Orientation Scheduled', mentor: 'Dr. Alan Turing', progress: 60, avatar: 'AC' },
  { id: 203, name: 'Michael Rodriguez', email: 'm.rod@example.com', department: 'IT', position: 'System Admin', joiningDate: '2026-04-20', status: 'First Day Completed', mentor: 'Unassigned', progress: 80, avatar: 'MR' },
  { id: 204, name: 'Priya Patel', email: 'priya.p@example.com', department: 'Marketing', position: 'Content Strategist', joiningDate: '2026-05-10', status: 'Offer Accepted', mentor: 'Unassigned', progress: 5, avatar: 'PP' }
];

const INITIAL_TASKS = [
  { id: 't1', hireId: 201, title: 'Submit ID Proof', assignedBy: 'HR Team', dueDate: '2026-04-25', status: 'Pending' },
  { id: 't2', hireId: 201, title: 'Sign Employment Contract', assignedBy: 'HR Team', dueDate: '2026-04-25', status: 'Pending' },
  { id: 't3', hireId: 202, title: 'Create System Login', assignedBy: 'IT Dept', dueDate: '2026-04-14', status: 'Completed' },
  { id: 't4', hireId: 202, title: 'Complete HR Orientation', assignedBy: 'HR Team', dueDate: '2026-04-16', status: 'In Progress' },
];

const INITIAL_DOCS = [
  { id: 'd1', hireId: 201, type: 'ID Proof', uploadStatus: 'Uploaded', verificationStatus: 'Pending', fileName: 'Emma_ID.pdf' },
  { id: 'd2', hireId: 201, type: 'Educational Certificates', uploadStatus: 'Pending', verificationStatus: 'Pending', fileName: '' },
  { id: 'd3', hireId: 202, type: 'Employment Contract', uploadStatus: 'Uploaded', verificationStatus: 'Verified', fileName: 'Alex_Contract_Signed.pdf' },
  { id: 'd4', hireId: 202, type: 'Bank Details', uploadStatus: 'Uploaded', verificationStatus: 'Verified', fileName: 'Alex_Bank.pdf' },
];

const INITIAL_ORIENTATIONS = [
  { id: 'o1', sessionName: 'Engineering Onboarding', date: '2026-04-16', time: '10:00 AM', trainer: 'Sarah Connor', location: 'Conference Room B', participants: [202, 203] },
  { id: 'o2', sessionName: 'Company Induction', date: '2026-05-02', time: '09:00 AM', trainer: 'Dr. Alan Turing', location: 'Main Hall', participants: [201, 204] },
];

export const OnboardingProvider = ({ children }) => {
  const [newHires, setNewHires] = useState(INITIAL_NEW_HIRES);
  const [onboardingTasks, setOnboardingTasks] = useState(INITIAL_TASKS);
  const [documents, setDocuments] = useState(INITIAL_DOCS);
  const [orientationSchedules, setOrientationSchedules] = useState(INITIAL_ORIENTATIONS);

  // START ONBOARDING (Bridge logic placeholder from Recruitment)
  const startOnboarding = (employeeData) => {
    const newHire = {
      ...employeeData,
      id: Date.now(),
      status: 'Offer Accepted',
      progress: 0,
      mentor: 'Unassigned'
    };
    setNewHires(prev => [newHire, ...prev]);
  };

  // TASKS
  const assignTask = (task) => {
    setOnboardingTasks(prev => [{ ...task, id: `t${Date.now()}`, status: 'Pending' }, ...prev]);
  };
  const completeTask = (taskId) => {
    setOnboardingTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Completed' } : t));
  };
  const reassignTask = (taskId, newAssignee) => {
    setOnboardingTasks(prev => prev.map(t => t.id === taskId ? { ...t, assignedBy: newAssignee } : t));
  };

  // DOCUMENTS
  const uploadDocument = (docId, fileName) => {
    setDocuments(prev => prev.map(d => d.id === docId ? { ...d, uploadStatus: 'Uploaded', fileName } : d));
  };
  const verifyDocument = (docId, verified) => {
    setDocuments(prev => prev.map(d => d.id === docId ? { ...d, verificationStatus: verified ? 'Verified' : 'Rejected' } : d));
  };

  // ORIENTATION
  const scheduleOrientation = (session) => {
    setOrientationSchedules(prev => [{ ...session, id: `o${Date.now()}` }, ...prev]);
  };

  // HIRE UPDATES
  const completeOnboarding = (hireId) => {
    setNewHires(prev => prev.map(h => h.id === hireId ? { ...h, status: 'Onboarding Completed', progress: 100 } : h));
  };
  const assignMentor = (hireId, mentorName) => {
    setNewHires(prev => prev.map(h => h.id === hireId ? { ...h, mentor: mentorName } : h));
  };

  // COMPUTED STATS
  const stats = {
    totalNewHires: newHires.length,
    onboardingInProgress: newHires.filter(h => h.progress > 0 && h.progress < 100).length,
    completedOnboarding: newHires.filter(h => h.progress === 100).length,
    pendingDocuments: documents.filter(d => d.uploadStatus === 'Pending' || d.verificationStatus === 'Pending').length,
    orientationsScheduled: orientationSchedules.length
  };

  return (
    <OnboardingContext.Provider value={{
      newHires, onboardingTasks, documents, orientationSchedules, stats,
      startOnboarding, assignTask, completeTask, reassignTask,
      uploadDocument, verifyDocument, scheduleOrientation,
      completeOnboarding, assignMentor
    }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => useContext(OnboardingContext);
