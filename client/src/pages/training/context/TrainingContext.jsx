import React, { createContext, useContext, useState } from 'react';

const TrainingContext = createContext();

// Mock Initial Data
const INITIAL_PROGRAMS = [
  { id: 301, name: 'Advanced React Patterns', description: 'Deep dive into specialized architectural patterns for modern web applications.', department: 'Engineering', trainer: 'Dr. Alan Turing', duration: '4 Weeks', mode: 'Online', startDate: '2026-05-01', endDate: '2026-05-28', maxParticipants: 30, type: 'Technical Training', status: 'Active' },
  { id: 302, name: 'Conflict Resolution & Empathy', description: 'Enhance soft skills critical for team leaders.', department: 'All', trainer: 'Sarah Connor', duration: '1 Week', mode: 'Offline', startDate: '2026-04-10', endDate: '2026-04-17', maxParticipants: 20, type: 'Soft Skills Training', status: 'In Progress' },
  { id: 303, name: 'ISO 27001 Security Training', description: 'Mandatory annual IT compliance course.', department: 'All', trainer: 'IT Dept', duration: '2 Days', mode: 'Online', startDate: '2026-04-20', endDate: '2026-04-21', maxParticipants: 500, type: 'Compliance Training', status: 'Upcoming' },
  { id: 304, name: 'Advanced Leadership Retreat', description: 'For newly promoted senior management.', department: 'Management', trainer: 'External Agency', duration: '3 Days', mode: 'Hybrid', startDate: '2026-06-15', endDate: '2026-06-18', maxParticipants: 10, type: 'Leadership Training', status: 'Upcoming' }
];

const INITIAL_ENROLLMENTS = [
  { id: 'en1', programId: 302, employeeId: 101, employeeName: 'Emma Davis', enrollmentDate: '2026-04-05', status: 'Completed', score: 95, certified: true },
  { id: 'en2', programId: 302, employeeId: 102, employeeName: 'Alex Chen', enrollmentDate: '2026-04-05', status: 'In Progress', score: null, certified: false },
  { id: 'en3', programId: 301, employeeId: 102, employeeName: 'Alex Chen', enrollmentDate: '2026-04-29', status: 'Enrolled', score: null, certified: false },
];

const INITIAL_CERTS = [
  { id: 'c1', enrollmentId: 'en1', employeeId: 101, employeeName: 'Emma Davis', title: 'Conflict Resolution & Empathy', issuedDate: '2026-04-17', expirationDate: '2028-04-17', status: 'Active' },
  { id: 'c2', enrollmentId: null, employeeId: 104, employeeName: 'Michael Rodriguez', title: 'AWS Certified Solutions Architect', issuedDate: '2023-01-10', expirationDate: '2026-01-10', status: 'Expired' }
];

const INITIAL_SKILLS = [
  { id: 's1', employeeId: 101, employeeName: 'Emma Davis', category: 'Soft Skills', skillName: 'Conflict Resolution', level: 'Expert', lastUpdated: '2026-04-18' },
  { id: 's2', employeeId: 102, employeeName: 'Alex Chen', category: 'Technical Skills', skillName: 'React.js', level: 'Advanced', lastUpdated: '2026-03-01' },
  { id: 's3', employeeId: 102, employeeName: 'Alex Chen', category: 'Technical Skills', skillName: 'Node.js', level: 'Intermediate', lastUpdated: '2026-03-01' }
];

export const TrainingProvider = ({ children }) => {
  const [trainingPrograms, setTrainingPrograms] = useState(INITIAL_PROGRAMS);
  const [enrollments, setEnrollments] = useState(INITIAL_ENROLLMENTS);
  const [certifications, setCertifications] = useState(INITIAL_CERTS);
  const [skills, setSkills] = useState(INITIAL_SKILLS);

  // --- PROGRAMS ---
  const createTrainingProgram = (program) => {
    setTrainingPrograms(prev => [{ ...program, id: Date.now(), status: 'Upcoming' }, ...prev]);
  };
  const updateTrainingProgram = (id, updates) => {
    setTrainingPrograms(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };
  const deleteTrainingProgram = (id) => {
    setTrainingPrograms(prev => prev.filter(p => p.id !== id));
  };

  // --- ENROLLMENTS ---
  const enrollEmployee = (programId, employeeData) => {
    const newEnrollment = {
      id: `en${Date.now()}`,
      programId,
      employeeId: employeeData.id,
      employeeName: employeeData.name,
      enrollmentDate: new Date().toISOString().split('T')[0],
      status: 'Enrolled',
      score: null,
      certified: false
    };
    setEnrollments(prev => [newEnrollment, ...prev]);
  };
  
  const completeTraining = (enrollmentId, score) => {
    setEnrollments(prev => prev.map(en => en.id === enrollmentId ? { ...en, status: 'Completed', score: parseInt(score) } : en));
  };

  // --- CERTIFICATES ---
  const issueCertificate = (enrollmentId, details) => {
    const enrollment = enrollments.find(e => e.id === enrollmentId);
    if (!enrollment) return;

    // Mark enrollment as certified
    setEnrollments(prev => prev.map(en => en.id === enrollmentId ? { ...en, certified: true } : en));
    
    // Generate Certificate
    const newCert = {
      id: `c${Date.now()}`,
      enrollmentId,
      employeeId: enrollment.employeeId,
      employeeName: enrollment.employeeName,
      title: details.title,
      issuedDate: new Date().toISOString().split('T')[0],
      expirationDate: details.expirationDate,
      status: 'Active'
    };
    setCertifications(prev => [newCert, ...prev]);
  };

  const updateCertificateStatus = (certId, status) => {
    setCertifications(prev => prev.map(c => c.id === certId ? { ...c, status } : c));
  };

  // --- SKILLS ---
  const assignSkill = (skill) => {
    setSkills(prev => [{ ...skill, id: `s${Date.now()}`, lastUpdated: new Date().toISOString().split('T')[0] }, ...prev]);
  };
  
  const updateSkillProgress = (skillId, level) => {
    setSkills(prev => prev.map(s => s.id === skillId ? { ...s, level, lastUpdated: new Date().toISOString().split('T')[0] } : s));
  };

  // COMPUTED STATS
  const stats = {
    totalPrograms: trainingPrograms.length,
    activeTrainings: trainingPrograms.filter(p => ['Active', 'In Progress'].includes(p.status)).length,
    completedTrainings: enrollments.filter(e => e.status === 'Completed').length,
    totalEnrollments: enrollments.length,
    certifiedEmployees: certifications.filter(c => c.status === 'Active').length,
    averageTrainingScore: enrollments.filter(e => e.score !== null).reduce((sum, e, _, arr) => sum + (e.score / arr.length), 0)
  };

  return (
    <TrainingContext.Provider value={{
      trainingPrograms, enrollments, certifications, skills, stats,
      createTrainingProgram, updateTrainingProgram, deleteTrainingProgram,
      enrollEmployee, completeTraining, issueCertificate, updateCertificateStatus,
      assignSkill, updateSkillProgress
    }}>
      {children}
    </TrainingContext.Provider>
  );
};

export const useTraining = () => useContext(TrainingContext);
