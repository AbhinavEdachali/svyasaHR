/**
 * TrainingMain.jsx
 * 
 * TRAINING MODULE - ENTRY POINT
 * =============================
 * This is the hub page for the entire training workflow.
 * 
 * WORKFLOW CONTEXT:
 * ↳ Onboarding ends at: Training Assignment (Employee assigned to training)
 * ↳ Training starts here: TrainingMain (overview & navigation)
 * ↳ Flow: Training Assigned → In Progress → Completed
 * 
 * PAGE ROLE:
 * - Overview of all active training activities
 * - Display training progress and metrics
 * - Navigation hub to training sub-modules
 * - Track employee training completion
 * - Manage training programs and assignments
 * 
 * FUTURE ENHANCEMENTS (commented):
 * - Certification tracking and expiry alerts
 * - Training effectiveness analytics
 * - Automated expiry reminders
 * - Training competency assessments
 * - L&D analytics dashboard
 * - Training resource management
 */

import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  BookOpen,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowRight,
  Award,
  BarChart3,
  ListChecks,
} from 'lucide-react';

/**
 * MOCK DATA: Employees in training
 * These employees have transitioned from Onboarding → Training Assigned
 */
const mockTrainees = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    jobTitle: 'Senior Product Manager',
    department: 'Product',
    assignedProgram: 'Product Management Fundamentals',
    trainingStatus: 'in_progress', // assigned, in_progress, completed
    startDate: '2025-02-15',
    expectedCompletionDate: '2025-03-01',
    progressPercentage: 45,
    mentor: 'John Smith',
    profileImage: '👩‍💼',
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    jobTitle: 'Full Stack Developer',
    department: 'Engineering',
    assignedProgram: 'Advanced JavaScript & React',
    trainingStatus: 'assigned',
    startDate: '2025-02-20',
    expectedCompletionDate: '2025-03-06',
    progressPercentage: 0,
    mentor: 'David Kumar',
    profileImage: '👨‍💻',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    jobTitle: 'HR Specialist',
    department: 'Human Resources',
    assignedProgram: 'HR Compliance & Benefits',
    trainingStatus: 'in_progress',
    startDate: '2025-02-10',
    expectedCompletionDate: '2025-02-24',
    progressPercentage: 75,
    mentor: 'Lisa Wong',
    profileImage: '👩‍💼',
  },
  {
    id: 4,
    name: 'James Wilson',
    email: 'james.wilson@company.com',
    jobTitle: 'Senior Marketing Manager',
    department: 'Marketing',
    assignedProgram: 'Digital Marketing Strategy',
    trainingStatus: 'completed',
    startDate: '2025-02-05',
    expectedCompletionDate: '2025-02-19',
    progressPercentage: 100,
    mentor: 'Maria Garcia',
    profileImage: '👨‍💼',
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    email: 'lisa.thompson@company.com',
    jobTitle: 'Data Analyst',
    department: 'Analytics',
    assignedProgram: 'Data Analysis & SQL',
    trainingStatus: 'in_progress',
    startDate: '2025-02-18',
    expectedCompletionDate: '2025-03-04',
    progressPercentage: 30,
    mentor: 'Robert Chang',
    profileImage: '👩‍💼',
  },
  {
    id: 6,
    name: 'David Kumar',
    email: 'david.kumar@company.com',
    jobTitle: 'UX/UI Designer',
    department: 'Design',
    assignedProgram: 'UI/UX Design Principles',
    trainingStatus: 'assigned',
    startDate: '2025-02-22',
    expectedCompletionDate: '2025-03-08',
    progressPercentage: 0,
    mentor: 'Rachel Green',
    profileImage: '👨‍💼',
  },
];

/**
 * TRAINING STAGES CONFIGURATION
 * Defines the 3 stages of the training pipeline
 */
const TRAINING_STAGES = [
  {
    id: 'assigned',
    label: 'Assigned',
    description: 'Training assigned, not yet started',
    icon: ListChecks,
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
    borderColor: 'border-blue-200',
    count: 0,
  },
  {
    id: 'in_progress',
    label: 'In Progress',
    description: 'Actively undergoing training',
    icon: Clock,
    color: 'bg-amber-50',
    iconColor: 'text-amber-600',
    borderColor: 'border-amber-200',
    count: 0,
  },
  {
    id: 'completed',
    label: 'Completed',
    description: 'Training finished successfully',
    icon: CheckCircle,
    color: 'bg-green-50',
    iconColor: 'text-green-600',
    borderColor: 'border-green-200',
    count: 0,
  },
];

/**
 * GET KPI METRICS
 * Calculate metrics based on trainee data
 */
const getKPIMetrics = (trainees) => {
  return {
    trainingsAssigned: {
      label: 'Trainings Assigned',
      value: trainees.length,
      icon: BookOpen,
      color: 'bg-blue-100',
      textColor: 'text-blue-600',
      description: 'Total training assignments',
    },
    employeesInTraining: {
      label: 'Employees in Training',
      value: trainees.filter((t) => t.trainingStatus === 'in_progress').length,
      icon: Users,
      color: 'bg-amber-100',
      textColor: 'text-amber-600',
      description: 'Currently undergoing training',
    },
    trainingsCompleted: {
      label: 'Trainings Completed',
      value: trainees.filter((t) => t.trainingStatus === 'completed').length,
      icon: CheckCircle,
      color: 'bg-green-100',
      textColor: 'text-green-600',
      description: 'Successfully completed',
    },
    trainingsPending: {
      label: 'Trainings Pending',
      value: trainees.filter((t) => t.trainingStatus === 'assigned').length,
      icon: Clock,
      color: 'bg-purple-100',
      textColor: 'text-purple-600',
      description: 'Awaiting start',
    },
  };
};

export const TrainingMain = () => {
  const navigate = useNavigate();
  const [trainees, setTrainees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setTrainees(mockTrainees);
      setLoading(false);
    }, 800);
  }, []);

  /**
   * COMPUTED METRICS
   * Calculate KPIs based on current trainee data
   */
  const kpiMetrics = useMemo(() => getKPIMetrics(trainees), [trainees]);

  /**
   * UPDATE TRAINING STAGES COUNT
   * Count employees at each stage
   */
  const trainingStagesWithCount = useMemo(() => {
    return TRAINING_STAGES.map((stage) => ({
      ...stage,
      count: trainees.filter((t) => t.trainingStatus === stage.id).length,
    }));
  }, [trainees]);

  /**
   * QUICK NAVIGATION CONFIG
   * These cards link to training sub-modules
   */
  const quickNavItems = [
    {
      id: 1,
      title: 'Training Programs',
      description: 'Browse and manage training programs',
      icon: BookOpen,
      action: 'View All',
      path: '/training/programs',
      color: 'bg-blue-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600',
    },
    {
      id: 2,
      title: 'Trainees',
      description: 'View and manage employee trainees',
      icon: Users,
      action: 'View All',
      path: '/training/trainees',
      color: 'bg-amber-50',
      borderColor: 'border-amber-200',
      iconColor: 'text-amber-600',
    },
    {
      id: 3,
      title: 'Training Assignments',
      description: 'Manage and track training assignments',
      icon: ListChecks,
      action: 'View All',
      path: '/training/assignments',
      color: 'bg-purple-50',
      borderColor: 'border-purple-200',
      iconColor: 'text-purple-600',
    },
    {
      id: 4,
      title: 'Training Reports',
      description: 'View training analytics and reports',
      icon: BarChart3,
      action: 'Coming Soon',
      path: null,
      color: 'bg-green-50',
      borderColor: 'border-green-200',
      iconColor: 'text-green-600',
    },
  ];

  /**
   * HANDLERS
   */
  const handleQuickNavClick = (item) => {
    if (item.path) {
      navigate(item.path);
    } else {
      alert(`${item.title} - Coming Soon!`);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto min-h-screen bg-white p-8 flex items-center justify-center animate-pulse">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <BookOpen size={48} className="animate-bounce" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Training Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 py-8">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Training</h1>
          <p className="text-gray-600 text-lg mt-2">Manage employee training and progress</p>
        </div>

        {/* KPI SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {Object.entries(kpiMetrics).map(([key, metric]) => {
            const IconComponent = metric.icon;
            return (
              <div
                key={key}
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${metric.color} p-3 rounded-lg`}>
                    <IconComponent className={`${metric.textColor}`} size={24} />
                  </div>
                  <span className="text-3xl font-bold text-gray-900">{metric.value}</span>
                </div>
                <p className="text-gray-700 font-medium">{metric.label}</p>
                <p className="text-gray-500 text-sm mt-1">{metric.description}</p>
              </div>
            );
          })}
        </div>

        {/* TRAINING PIPELINE SNAPSHOT */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Training Pipeline</h2>
            <p className="text-gray-600 mt-1">Overview of employees at each training stage</p>
          </div>

          {/* PIPELINE STAGES */}
          <div className="space-y-3">
            {trainingStagesWithCount.map((stage, index) => {
              const IconComponent = stage.icon;

              return (
                <div
                  key={stage.id}
                  className={`${stage.color} border ${stage.borderColor} rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`${stage.iconColor} flex-shrink-0`}>
                      <IconComponent size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{stage.label}</p>
                      <p className="text-sm text-gray-600">{stage.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">{stage.count}</p>
                      <p className="text-xs text-gray-600">employees</p>
                    </div>

                    {/* VISUAL PROGRESS ARROW */}
                    {index < trainingStagesWithCount.length - 1 && (
                      <ArrowRight className={`${stage.iconColor} flex-shrink-0`} size={20} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* PIPELINE CONTEXT COMMENT */}
          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-xs text-gray-600 leading-relaxed">
              <strong>Training Pipeline Flow:</strong> Employees transition through this pipeline
              from training assignment to completion. Assigned trainees move to In Progress when
              they start their training program. Upon successful completion, they move to the
              Completed stage.{' '}
              <span className="block mt-2">
                💡 Future: Certification tracking, training effectiveness analytics, and expiry
                reminders.
              </span>
            </p>
          </div>
        </div>

        {/* QUICK NAVIGATION */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Navigation</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickNavItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => handleQuickNavClick(item)}
                  className={`${item.color} border ${item.borderColor} rounded-lg p-6 cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1`}
                >
                  <div className={`${item.iconColor} mb-4`}>
                    <IconComponent size={32} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                  <button className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 border border-orange-200 text-orange-700 font-medium rounded-lg hover:bg-orange-200 transition-colors">
                    {item.action}
                    <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* RECENT TRAINEES PREVIEW */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Trainees</h2>
            <p className="text-gray-600 mt-1">Employees currently or recently assigned to training</p>
          </div>

          {/* QUICK LIST */}
          <div className="space-y-3">
            {trainees.slice(0, 5).map((trainee) => {
              const stageBg =
                trainee.trainingStatus === 'assigned'
                  ? 'bg-blue-50'
                  : trainee.trainingStatus === 'in_progress'
                    ? 'bg-amber-50'
                    : 'bg-green-50';
              const stageText =
                trainee.trainingStatus === 'assigned'
                  ? 'text-blue-600'
                  : trainee.trainingStatus === 'in_progress'
                    ? 'text-amber-600'
                    : 'text-green-600';
              const stageBorder =
                trainee.trainingStatus === 'assigned'
                  ? 'border-blue-300'
                  : trainee.trainingStatus === 'in_progress'
                    ? 'border-amber-300'
                    : 'border-green-300';
              const stageLogo =
                trainee.trainingStatus === 'assigned'
                  ? ListChecks
                  : trainee.trainingStatus === 'in_progress'
                    ? Clock
                    : CheckCircle;
              const StageLogo = stageLogo;

              return (
                <div
                  key={trainee.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-2xl">{trainee.profileImage}</div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{trainee.name}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <BookOpen size={14} /> {trainee.assignedProgram}
                        </span>
                        <span className="flex items-center gap-1">
                          <Award size={14} /> {trainee.jobTitle}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* PROGRESS BAR */}
                    {trainee.trainingStatus === 'in_progress' && (
                      <div className="w-24">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-500"
                            style={{ width: `${trainee.progressPercentage}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-600 text-center mt-1">
                          {trainee.progressPercentage}%
                        </p>
                      </div>
                    )}

                    {/* STATUS BADGE */}
                    <div
                      className={`${stageBg} border ${stageBorder} rounded-lg px-3 py-1.5 flex items-center gap-1`}
                    >
                      <StageLogo className={`${stageText}`} size={14} />
                      <span className={`text-xs font-medium ${stageText}`}>
                        {trainee.trainingStatus === 'assigned'
                          ? 'Assigned'
                          : trainee.trainingStatus === 'in_progress'
                            ? 'In Progress'
                            : 'Completed'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {trainees.length === 0 && (
            <div className="text-center py-8">
              <Users size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium">No trainees found</p>
            </div>
          )}
        </div>

        {/* FOOTER CONTEXT */}
        <div className="mt-8 p-6 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-gray-900 font-medium mb-2">🎓 Training Module Overview</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            The training module manages employee development after onboarding is complete. Each
            new employee is assigned to a role-specific training program and tracked through their
            training journey. Use the dashboard to monitor training progress, identify employees
            at each stage, and ensure successful training completion.
          </p>
          <div className="mt-3 text-xs text-gray-600 space-y-1">
            <p>
              ✨ <strong>Future Enhancements:</strong> Certification tracking with expiry alerts,
              training effectiveness analytics, L&D competency assessments, and automated training
              reminders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingMain;
