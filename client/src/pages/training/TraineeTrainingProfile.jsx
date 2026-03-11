/**
 * TraineeTrainingProfile.jsx
 * 
 * TRAINING MODULE - TRAINEE TRAINING PROFILE PAGE
 * ===============================================
 * This page displays the training profile for a single employee.
 * Shows training program details, progress, and allows completion.
 * 
 * WORKFLOW CONTEXT:
 * Trainees (list of all trainees)
 *   ↓
 * TraineeTrainingProfile (THIS PAGE) - Individual trainee's training details
 *   ↓
 * Training Completion (mark training as complete - future)
 * 
 * PAGE ROLE:
 * - Display single trainee's training information
 * - Show assigned program and trainer details
 * - Track training progress per module
 * - Allow HR to mark training as completed
 * - Show training schedule and timeline
 * - Display training assignment dates
 * 
 * FEATURES:
 * - Employee header with key information
 * - Training program details section
 * - Progress tracking with visual indicators
 * - Module-by-module progress breakdown
 * - Trainer assignment information
 * - Actions to mark completion or view certificate
 * - Confirmation modal for critical actions
 * 
 * FUTURE ENHANCEMENTS (commented):
 * - Quiz scores and assessments
 * - Trainer feedback and notes
 * - Attendance tracking per module
 * - Download certificate
 * - Training materials access
 * - Feedback submission from trainee
 * - Schedule adjustments
 */

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  User,
  Briefcase,
  BookOpen,
  Users,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Award,
  ArrowLeft,
  FileText,
  Send,
  BarChart3,
  ListChecks,
} from 'lucide-react';

/**
 * MOCK DATA: Individual trainee profile with training details
 * Maps trainee ID to complete training information
 */
const mockTraineeProfiles = {
  1: {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1-555-0101',
    jobTitle: 'Senior Product Manager',
    department: 'Product',
    assignedProgram: 'Product Management Fundamentals',
    programId: 1,
    programDescription: 'Comprehensive training covering product strategy, market analysis, roadmapping, and team management.',
    trainingStatus: 'in_progress',
    startDate: '2025-02-15',
    expectedCompletionDate: '2025-03-01',
    completionDate: null,
    progressPercentage: 45,
    modulesCompleted: 2,
    totalModules: 5,
    trainer: 'John Smith',
    trainerEmail: 'john.smith@company.com',
    trainerPhone: '+1-555-0200',
    trainingDuration: '3 weeks',
    profileImage: '👩‍💼',
    modules: [
      {
        id: 1,
        name: 'Product Strategy & Vision',
        status: 'completed',
        completedDate: '2025-02-18',
        duration: '3 days',
        topics: ['Market Analysis', 'Competitive Landscape', 'Product Vision'],
      },
      {
        id: 2,
        name: 'Product Roadmapping',
        status: 'completed',
        completedDate: '2025-02-22',
        duration: '4 days',
        topics: ['Prioritization', 'Timeline Planning', 'Resource Allocation'],
      },
      {
        id: 3,
        name: 'User Research & Feedback',
        status: 'in_progress',
        completedDate: null,
        duration: '3 days',
        topics: ['User Interviews', 'Surveys', 'Feedback Analysis'],
      },
      {
        id: 4,
        name: 'Team Leadership & Collaboration',
        status: 'pending',
        completedDate: null,
        duration: '3 days',
        topics: ['Team Management', 'Cross-functional Collaboration', 'Communication'],
      },
      {
        id: 5,
        name: 'Product Launch & Metrics',
        status: 'pending',
        completedDate: null,
        duration: '3 days',
        topics: ['Go-to-Market Strategy', 'KPIs', 'Analytics'],
      },
    ],
  },
  2: {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    phone: '+1-555-0102',
    jobTitle: 'Full Stack Developer',
    department: 'Engineering',
    assignedProgram: 'Advanced JavaScript & React',
    programId: 2,
    programDescription: 'Advanced training on modern JavaScript frameworks with focus on React best practices, state management, and performance optimization.',
    trainingStatus: 'assigned',
    startDate: '2025-02-20',
    expectedCompletionDate: '2025-03-06',
    completionDate: null,
    progressPercentage: 0,
    modulesCompleted: 0,
    totalModules: 8,
    trainer: 'David Kumar',
    trainerEmail: 'david.kumar@company.com',
    trainerPhone: '+1-555-0201',
    trainingDuration: '4 weeks',
    profileImage: '👨‍💻',
    modules: [
      {
        id: 1,
        name: 'ES6+ Features & Modern JavaScript',
        status: 'pending',
        completedDate: null,
        duration: '3 days',
        topics: ['Arrow Functions', 'Destructuring', 'Async/Await'],
      },
      {
        id: 2,
        name: 'React Fundamentals',
        status: 'pending',
        completedDate: null,
        duration: '4 days',
        topics: ['Components', 'Hooks', 'JSX'],
      },
      {
        id: 3,
        name: 'State Management with Redux',
        status: 'pending',
        completedDate: null,
        duration: '3 days',
        topics: ['Actions', 'Reducers', 'Middleware'],
      },
      {
        id: 4,
        name: 'Performance Optimization',
        status: 'pending',
        completedDate: null,
        duration: '2 days',
        topics: ['Memoization', 'Code Splitting', 'Lazy Loading'],
      },
      {
        id: 5,
        name: 'Testing in React',
        status: 'pending',
        completedDate: null,
        duration: '3 days',
        topics: ['Unit Tests', 'Integration Tests', 'Jest & React Testing Library'],
      },
      {
        id: 6,
        name: 'Build Tools & Webpack',
        status: 'pending',
        completedDate: null,
        duration: '2 days',
        topics: ['Configuration', 'Optimization', 'Plugins'],
      },
      {
        id: 7,
        name: 'TypeScript in React',
        status: 'pending',
        completedDate: null,
        duration: '3 days',
        topics: ['Type System', 'Interfaces', 'Generics'],
      },
      {
        id: 8,
        name: 'Real-world Project & Best Practices',
        status: 'pending',
        completedDate: null,
        duration: '3 days',
        topics: ['Code Organization', 'Error Handling', 'Security'],
      },
    ],
  },
  3: {
    id: 3,
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    phone: '+1-555-0103',
    jobTitle: 'HR Specialist',
    department: 'Human Resources',
    assignedProgram: 'HR Compliance & Benefits',
    programId: 3,
    programDescription: 'Training on HR compliance requirements, employee benefits management, and company policies.',
    trainingStatus: 'in_progress',
    startDate: '2025-02-10',
    expectedCompletionDate: '2025-02-24',
    completionDate: null,
    progressPercentage: 75,
    modulesCompleted: 3,
    totalModules: 4,
    trainer: 'Maria Garcia',
    trainerEmail: 'maria.garcia@company.com',
    trainerPhone: '+1-555-0202',
    trainingDuration: '2 weeks',
    profileImage: '👩‍💼',
    modules: [
      {
        id: 1,
        name: 'Employment Law Fundamentals',
        status: 'completed',
        completedDate: '2025-02-12',
        duration: '2 days',
        topics: ['Labor Laws', 'Compliance', 'Documentation'],
      },
      {
        id: 2,
        name: 'Benefits Administration',
        status: 'completed',
        completedDate: '2025-02-15',
        duration: '3 days',
        topics: ['Health Insurance', 'Retirement Plans', 'Leave Management'],
      },
      {
        id: 3,
        name: 'Payroll & Compensation',
        status: 'completed',
        completedDate: '2025-02-18',
        duration: '2 days',
        topics: ['Salary Calculation', 'Tax Compliance', 'Deductions'],
      },
      {
        id: 4,
        name: 'Employee Relations & Disputes',
        status: 'in_progress',
        completedDate: null,
        duration: '2 days',
        topics: ['Conflict Resolution', 'Grievance Handling', 'Termination'],
      },
    ],
  },
};

/**
 * MODULE STATUS CONFIGURATION
 */
const MODULE_STATUS = {
  completed: {
    label: 'Completed',
    color: 'bg-green-100',
    textColor: 'text-green-800',
    borderColor: 'border-green-300',
    icon: CheckCircle,
  },
  in_progress: {
    label: 'In Progress',
    color: 'bg-amber-100',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-300',
    icon: Clock,
  },
  pending: {
    label: 'Pending',
    color: 'bg-gray-100',
    textColor: 'text-gray-800',
    borderColor: 'border-gray-300',
    icon: AlertCircle,
  },
};

export const TraineeTrainingProfile = () => {
  const { traineeId } = useParams();
  const navigate = useNavigate();
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [trainingMarkedComplete, setTrainingMarkedComplete] = useState(false);

  /**
   * GET TRAINEE DATA
   * Fetch trainee profile from mock data using URL parameter
   */
  const trainee = mockTraineeProfiles[parseInt(traineeId)] || mockTraineeProfiles[1];

  /**
   * CALCULATE TRAINING TIMELINE
   * Days elapsed, days remaining, etc.
   */
  const calculateTimeline = () => {
    const start = new Date(trainee.startDate);
    const end = new Date(trainee.expectedCompletionDate);
    const today = new Date();

    const daysElapsed = Math.floor((today - start) / (1000 * 60 * 60 * 24));
    const totalDays = Math.floor((end - start) / (1000 * 60 * 60 * 24));
    const daysRemaining = Math.max(0, Math.floor((end - today) / (1000 * 60 * 60 * 24)));

    return { daysElapsed, totalDays, daysRemaining };
  };

  const timeline = calculateTimeline();

  /**
   * HANDLERS
   */
  const handleMarkComplete = () => {
    setShowCompletionModal(true);
  };

  const handleConfirmCompletion = () => {
    setTrainingMarkedComplete(true);
    setShowCompletionModal(false);

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setTrainingMarkedComplete(false);
    }, 3000);
  };

  const handleViewCertificate = () => {
    alert('Certificate generation: This would download/display the training completion certificate.');
  };

  const handleBackToTrainees = () => {
    navigate('/training/trainees');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 py-8">
        {/* BACK BUTTON */}
        <button
          onClick={handleBackToTrainees}
          className="flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Trainees
        </button>

        {/* EMPLOYEE HEADER */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-lg p-6 mb-8 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="text-5xl">{trainee.profileImage}</div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{trainee.name}</h1>
                <div className="flex items-center gap-2 mt-2 text-gray-700">
                  <Briefcase size={16} className="text-orange-600" />
                  <span className="font-medium">{trainee.jobTitle}</span>
                  <span className="text-gray-500">•</span>
                  <span>{trainee.department}</span>
                </div>
                <p className="text-gray-600 mt-2">{trainee.email}</p>
              </div>
            </div>

            {/* TRAINING STATUS BADGE */}
            <div className="text-right">
              {trainee.trainingStatus === 'completed' ? (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 border border-green-300 rounded-lg font-semibold">
                  <CheckCircle size={20} />
                  Completed
                </div>
              ) : trainee.trainingStatus === 'in_progress' ? (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 border border-amber-300 rounded-lg font-semibold">
                  <Clock size={20} />
                  In Progress
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 border border-blue-300 rounded-lg font-semibold">
                  <Clock size={20} />
                  Assigned
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN: Training Program Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* TRAINING PROGRAM SECTION */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="text-blue-600" size={24} />
                Training Program
              </h2>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                    Program Name
                  </p>
                  <p className="text-lg font-semibold text-gray-900 mt-1">
                    {trainee.assignedProgram}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                    Description
                  </p>
                  <p className="text-gray-700 mt-1">{trainee.programDescription}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                      Duration
                    </p>
                    <p className="text-base font-semibold text-gray-900 mt-1">
                      {trainee.trainingDuration}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                      Total Modules
                    </p>
                    <p className="text-base font-semibold text-gray-900 mt-1">
                      {trainee.totalModules} modules
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* TRAINER INFORMATION */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="text-orange-600" size={22} />
                Trainer Information
              </h3>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="font-semibold text-gray-900">{trainee.trainer}</p>
                <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                  📧 {trainee.trainerEmail}
                </p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  📞 {trainee.trainerPhone}
                </p>
              </div>
            </div>

            {/* TRAINING SCHEDULE */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="text-purple-600" size={22} />
                Training Schedule
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <p className="text-gray-700">Start Date</p>
                  <p className="font-semibold text-gray-900">{trainee.startDate}</p>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <p className="text-gray-700">Expected Completion</p>
                  <p className="font-semibold text-gray-900">{trainee.expectedCompletionDate}</p>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <p className="text-gray-700">Days Elapsed</p>
                  <p className="font-semibold text-gray-900">{timeline.daysElapsed} days</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-700">Days Remaining</p>
                  <p className="font-semibold text-gray-900">
                    {trainee.trainingStatus === 'completed'
                      ? 'Completed'
                      : `${timeline.daysRemaining} days`}
                  </p>
                </div>
              </div>
            </div>

            {/* MODULE BREAKDOWN */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <ListChecks className="text-teal-600" size={22} />
                Training Modules
              </h3>

              <div className="space-y-3">
                {trainee.modules.map((module, index) => {
                  const statusConfig = MODULE_STATUS[module.status];
                  const StatusIcon = statusConfig?.icon || AlertCircle;

                  return (
                    <div
                      key={module.id}
                      className={`border rounded-lg p-4 ${statusConfig?.borderColor} ${statusConfig?.color}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-gray-600 bg-gray-200 px-2 py-1 rounded">
                              {index + 1}
                            </span>
                            <p className="font-semibold text-gray-900">{module.name}</p>
                          </div>
                          <p className="text-sm text-gray-600 mt-2">
                            Duration: <span className="font-medium">{module.duration}</span>
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {module.topics.map((topic) => (
                              <span
                                key={topic}
                                className="text-xs bg-white px-2 py-1 rounded border border-gray-300 text-gray-700"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                          {module.completedDate && (
                            <p className="text-xs text-green-700 mt-2">
                              ✓ Completed on {module.completedDate}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1 ml-4">
                          <StatusIcon size={18} />
                          <span className="text-sm font-semibold">{statusConfig?.label}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Progress & Actions */}
          <div className="space-y-8">
            {/* PROGRESS CARD */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BarChart3 className="text-orange-600" size={22} />
                Training Progress
              </h3>

              {/* PROGRESS PERCENTAGE */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                  <span className="text-2xl font-bold text-orange-600">
                    {trainee.progressPercentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all"
                    style={{ width: `${trainee.progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* MODULE PROGRESS */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 font-medium">Modules Completed</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {trainee.modulesCompleted}
                  <span className="text-lg text-gray-500">/{trainee.totalModules}</span>
                </p>
              </div>

              {/* STATUS SUMMARY */}
              <div className="space-y-2 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Completed</span>
                  <span className="font-semibold text-green-600">
                    {trainee.modules.filter((m) => m.status === 'completed').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">In Progress</span>
                  <span className="font-semibold text-amber-600">
                    {trainee.modules.filter((m) => m.status === 'in_progress').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Pending</span>
                  <span className="font-semibold text-gray-600">
                    {trainee.modules.filter((m) => m.status === 'pending').length}
                  </span>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="space-y-3">
                {trainee.trainingStatus !== 'completed' ? (
                  <button
                    onClick={handleMarkComplete}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-2.5 rounded-lg hover:from-green-600 hover:to-green-700 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={18} />
                    Mark as Completed
                  </button>
                ) : (
                  <div className="w-full bg-green-100 text-green-800 font-semibold py-2.5 rounded-lg border border-green-300 flex items-center justify-center gap-2">
                    <CheckCircle size={18} />
                    Training Completed
                  </div>
                )}

                <button
                  onClick={handleViewCertificate}
                  disabled={trainee.trainingStatus !== 'completed'}
                  className={`w-full font-semibold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 ${
                    trainee.trainingStatus === 'completed'
                      ? 'bg-orange-100 text-orange-700 border border-orange-300 hover:bg-orange-200'
                      : 'bg-gray-100 text-gray-400 border border-gray-300 cursor-not-allowed'
                  }`}
                >
                  <Award size={18} />
                  View Certificate
                </button>
              </div>
            </div>

            {/* OPTIONAL FEATURES SECTION */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-blue-900 mb-2">📋 Optional Features</p>
              <div className="text-xs text-blue-800 space-y-1">
                <p className="line-through opacity-60">• Quiz scores and assessments</p>
                <p className="line-through opacity-60">• Trainer feedback and notes</p>
                <p className="line-through opacity-60">• Attendance tracking per module</p>
              </div>
              <p className="text-xs text-blue-700 mt-3 font-medium">
                These features are marked for future implementation.
              </p>
            </div>
          </div>
        </div>

        {/* COMPLETION SUCCESS MESSAGE */}
        {trainingMarkedComplete && (
          <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-pulse">
            <CheckCircle size={20} />
            <span className="font-medium">Training marked as completed!</span>
          </div>
        )}

        {/* COMPLETION CONFIRMATION MODAL */}
        {showCompletionModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-xl">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 mx-auto mb-4">
                <AlertCircle className="text-amber-600" size={24} />
              </div>

              <h3 className="text-center text-xl font-bold text-gray-900 mb-2">
                Mark Training as Completed?
              </h3>

              <p className="text-center text-gray-600 mb-6">
                This will mark {trainee.name}'s training as completed. This action cannot be undone.
              </p>

              <div className="space-y-3">
                <button
                  onClick={handleConfirmCompletion}
                  className="w-full bg-green-500 text-white font-semibold py-2.5 rounded-lg hover:bg-green-600 transition-colors"
                >
                  Yes, Mark as Completed
                </button>
                <button
                  onClick={() => setShowCompletionModal(false)}
                  className="w-full bg-gray-200 text-gray-900 font-semibold py-2.5 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TraineeTrainingProfile;
