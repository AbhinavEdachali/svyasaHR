/**
 * OnboardingMain.jsx
 * 
 * ONBOARDING MODULE - ENTRY POINT
 * ================================
 * This is the hub page for the entire onboarding workflow.
 * 
 * WORKFLOW CONTEXT:
 * ↳ Recruitment ends at: Offers & Joining (Offer Accepted)
 * ↳ Onboarding starts here: OnboardingMain (overview & navigation)
 * ↳ Flow: New Joiner → Documents → Verification → Induction → Training
 * 
 * PAGE ROLE:
 * - Overview of all active onboarding candidates
 * - Display onboarding progress and metrics
 * - Navigation hub to onboarding sub-modules
 * - SLA tracking and status visibility
 * 
 * FUTURE ENHANCEMENTS (commented):
 * - Real-time SLA tracking with alerts
 * - Auto-reminder system for overdue tasks
 * - Onboarding analytics and completion rates
 * - Bulk document upload
 * - Email notifications
 * - Onboarding checklists per role
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  FileCheck,
  CheckCircle,
  Briefcase,
  Clock,
  AlertCircle,
  ArrowRight,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';
import ContextualBreadcrumb from '../../components/common_components/ContextualBreadcrumb';

/**
 * MOCK DATA: New joiners who have accepted offers
 * These candidates transitioned from Recruitment → Offers & Joining → Accepted
 */
const mockNewJoiners = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1-555-0101',
    jobTitle: 'Senior Product Manager',
    department: 'Product',
    officeLocation: 'New York',
    startDate: '2025-02-15',
    onboardingStage: 'documents_submitted', // Stages: offer_accepted, documents_submitted, verified, induction_completed, training_assigned
    documentsReceived: true,
    documentsVerified: false,
    inductionScheduled: false,
    trainingScheduled: false,
    daysInStage: 2,
    profileImage: '👩‍💼',
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    phone: '+1-555-0102',
    jobTitle: 'Full Stack Developer',
    department: 'Engineering',
    officeLocation: 'San Francisco',
    startDate: '2025-02-20',
    onboardingStage: 'offer_accepted',
    documentsReceived: false,
    documentsVerified: false,
    inductionScheduled: false,
    trainingScheduled: false,
    daysInStage: 5,
    profileImage: '👨‍💻',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    phone: '+1-555-0103',
    jobTitle: 'HR Specialist',
    department: 'Human Resources',
    officeLocation: 'Chicago',
    startDate: '2025-02-10',
    onboardingStage: 'verified',
    documentsReceived: true,
    documentsVerified: true,
    inductionScheduled: true,
    trainingScheduled: false,
    daysInStage: 7,
    profileImage: '👩‍💼',
  },
  {
    id: 4,
    name: 'James Wilson',
    email: 'james.wilson@company.com',
    phone: '+1-555-0104',
    jobTitle: 'Senior Marketing Manager',
    department: 'Marketing',
    officeLocation: 'Boston',
    startDate: '2025-02-05',
    onboardingStage: 'training_assigned',
    documentsReceived: true,
    documentsVerified: true,
    inductionScheduled: true,
    trainingScheduled: true,
    daysInStage: 14,
    profileImage: '👨‍💼',
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    email: 'lisa.thompson@company.com',
    phone: '+1-555-0105',
    jobTitle: 'Data Analyst',
    department: 'Analytics',
    officeLocation: 'Seattle',
    startDate: '2025-02-18',
    onboardingStage: 'documents_submitted',
    documentsReceived: true,
    documentsVerified: false,
    inductionScheduled: false,
    trainingScheduled: false,
    daysInStage: 0,
    profileImage: '👩‍💼',
  },
  {
    id: 6,
    name: 'David Kumar',
    email: 'david.kumar@company.com',
    phone: '+1-555-0106',
    jobTitle: 'UX/UI Designer',
    department: 'Design',
    officeLocation: 'Austin',
    startDate: '2025-02-22',
    onboardingStage: 'offer_accepted',
    documentsReceived: false,
    documentsVerified: false,
    inductionScheduled: false,
    trainingScheduled: false,
    daysInStage: 2,
    profileImage: '👨‍💼',
  },
];

/**
 * ONBOARDING STAGES CONFIGURATION
 * Defines the 5 stages of the onboarding pipeline
 */
const ONBOARDING_STAGES = [
  {
    id: 'offer_accepted',
    label: 'Offer Accepted',
    description: 'Offer accepted, joining approved',
    icon: CheckCircle,
    color: 'bg-green-50',
    iconColor: 'text-green-600',
    borderColor: 'border-green-200',
    count: 2,
  },
  {
    id: 'documents_submitted',
    label: 'Documents Submitted',
    description: 'Waiting for document verification',
    icon: FileCheck,
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
    borderColor: 'border-blue-200',
    count: 2,
  },
  {
    id: 'verified',
    label: 'Verified',
    description: 'Documents verified, ready for induction',
    icon: CheckCircle,
    color: 'bg-amber-50',
    iconColor: 'text-amber-600',
    borderColor: 'border-amber-200',
    count: 1,
  },
  {
    id: 'induction_completed',
    label: 'Induction Completed',
    description: 'Induction & orientation complete',
    icon: Briefcase,
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
    borderColor: 'border-purple-200',
    count: 0,
  },
  {
    id: 'training_assigned',
    label: 'Training Assigned',
    description: 'Ready to start role-specific training',
    icon: GraduationCap,
    color: 'bg-orange-50',
    iconColor: 'text-orange-600',
    borderColor: 'border-orange-200',
    count: 1,
  },
];

/**
 * KPI CONFIGURATION
 * Defines the metrics displayed in summary cards
 */
const getKPIMetrics = (joiners) => {
  return {
    newJoiners: {
      label: 'New Joiners',
      value: joiners.length,
      icon: Users,
      color: 'bg-blue-100',
      textColor: 'text-blue-600',
      description: 'Total onboarding',
    },
    documentsPending: {
      label: 'Documents Pending',
      value: joiners.filter((j) => !j.documentsVerified && j.documentsReceived).length,
      icon: FileCheck,
      color: 'bg-amber-100',
      textColor: 'text-amber-600',
      description: 'Awaiting verification',
    },
    inProgress: {
      label: 'In Progress',
      value: joiners.filter(
        (j) =>
          j.onboardingStage !== 'offer_accepted' && j.onboardingStage !== 'training_assigned'
      ).length,
      icon: Clock,
      color: 'bg-purple-100',
      textColor: 'text-purple-600',
      description: 'Currently onboarding',
    },
    readyForTraining: {
      label: 'Ready for Training',
      value: joiners.filter((j) => j.onboardingStage === 'training_assigned').length,
      icon: GraduationCap,
      color: 'bg-green-100',
      textColor: 'text-green-600',
      description: 'Ready to start role training',
    },
  };
};

export const OnboardingMain = () => {
  const navigate = useNavigate();
  const [joiners] = useState(mockNewJoiners);
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  /**
   * COMPUTED METRICS
   * Calculate KPIs based on current joiner data
   */
  const kpiMetrics = useMemo(() => getKPIMetrics(joiners), [joiners]);

  /**
   * GET UNIQUE DEPARTMENTS
   * For filtering purposes
   */
  const departments = useMemo(
    () => ['all', ...new Set(joiners.map((j) => j.department))],
    [joiners]
  );

  /**
   * FILTER JOINERS BY DEPARTMENT
   * Used for pipeline snapshot
   */
  const filteredJoiners = useMemo(() => {
    if (selectedDepartment === 'all') return joiners;
    return joiners.filter((j) => j.department === selectedDepartment);
  }, [joiners, selectedDepartment]);

  /**
   * QUICK NAVIGATION CONFIG
   * These cards link to sub-modules (future pages)
   */
  const quickNavItems = [
    {
      id: 1,
      title: 'New Joiners',
      description: 'Manage new joiner profiles and assign mentors',
      icon: Users,
      action: 'View All', // UPDATED: Now navigates to New Joiners page
      path: '/onboarding/new-joiners',
      color: 'bg-blue-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600',
    },
    {
      id: 2,
      title: 'Document Verification',
      description: 'Verify and approve documents from new joiners',
      icon: FileCheck,
      action: 'Coming Soon', // TODO: Create DocumentVerification.jsx
      path: null,
      color: 'bg-amber-50',
      borderColor: 'border-amber-200',
      iconColor: 'text-amber-600',
    },
    {
      id: 3,
      title: 'Induction & Orientation',
      description: 'Schedule and track induction sessions',
      icon: Briefcase,
      action: 'Coming Soon', // TODO: Create Induction.jsx
      path: null,
      color: 'bg-purple-50',
      borderColor: 'border-purple-200',
      iconColor: 'text-purple-600',
    },
    {
      id: 4,
      title: 'Training Assignment',
      description: 'Assign role-specific training programs',
      icon: GraduationCap,
      action: 'Coming Soon', // TODO: Create TrainingAssignment.jsx
      path: null,
      color: 'bg-green-50',
      borderColor: 'border-green-200',
      iconColor: 'text-green-600',
    },
  ];

  /**
   * HANDLERS
   */
  const handleViewProfile = (joinerId) => {
    // TODO: Navigate to joiner profile details page
    alert(`Viewing profile for joiner ID: ${joinerId}`);
  };

  const handleQuickNavClick = (item) => {
    if (item.path) {
      navigate(item.path);
    } else {
      alert(`${item.title} - Coming Soon!`);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Contextual Breadcrumb */}

      <div className="px-6 py-8">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Onboarding</h1>
          <p className="text-gray-600 text-lg mt-2">Manage new joiners and onboarding progress</p>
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

        {/* ONBOARDING PIPELINE SNAPSHOT */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Onboarding Pipeline</h2>
            <p className="text-gray-600 mt-1">Overview of candidates at each onboarding stage</p>

            {/* DEPARTMENT FILTER */}
            <div className="mt-4">
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* PIPELINE STAGES */}
          <div className="space-y-3">
            {ONBOARDING_STAGES.map((stage, index) => {
              const IconComponent = stage.icon;
              const stageCount = filteredJoiners.filter(
                (j) => j.onboardingStage === stage.id
              ).length;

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
                      <p className="text-2xl font-bold text-gray-900">{stageCount}</p>
                      <p className="text-xs text-gray-600">candidates</p>
                    </div>

                    {/* VISUAL PROGRESS BAR */}
                    {index < ONBOARDING_STAGES.length - 1 && (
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
              <strong>Pipeline Flow:</strong> New joiners move through this pipeline from offer
              acceptance to role-specific training. Each stage requires specific actions:
              Documents must be submitted and verified before induction scheduling. Induction
              must be completed before training assignment.{' '}
              <span className="block mt-2">
                💡 Future: Auto-reminders for overdue documents, SLA tracking, and completion
                analytics.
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

        {/* RECENT JOINERS PREVIEW */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent New Joiners</h2>
            <p className="text-gray-600 mt-1">
              Candidates who recently accepted offers and started onboarding
            </p>
          </div>

          {/* QUICK LIST */}
          <div className="space-y-3">
            {filteredJoiners.slice(0, 5).map((joiner) => {
              const stage = ONBOARDING_STAGES.find((s) => s.id === joiner.onboardingStage);
              const stageBg = stage?.color || 'bg-gray-50';
              const stageIcon = stage?.iconColor || 'text-gray-600';
              const StageLogo = stage?.icon || Clock;

              return (
                <div
                  key={joiner.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-between"
                  onClick={() => handleViewProfile(joiner.id)}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-2xl">{joiner.profileImage}</div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{joiner.name}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Briefcase size={14} /> {joiner.jobTitle}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} /> {joiner.officeLocation}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={`${stageBg} border ${stage?.borderColor} rounded-lg px-4 py-2 flex items-center gap-2`}>
                    <StageLogo className={stageIcon} size={16} />
                    <span className="text-sm font-medium text-gray-900">{stage?.label}</span>
                  </div>

                  {/* SLA STATUS */}
                  {joiner.daysInStage > 7 && (
                    <div className="ml-4 text-red-600">
                      <AlertCircle size={20} title={`In stage for ${joiner.daysInStage} days`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredJoiners.length === 0 && (
            <div className="text-center py-8">
              <Users size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium">No new joiners for this department</p>
            </div>
          )}
        </div>

        {/* FOOTER CONTEXT */}
        <div className="mt-8 p-6 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-gray-900 font-medium mb-2">🚀 Onboarding Workflow Overview</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            The onboarding module is where candidates transition from recruitment to active
            employees. Each new joiner flows through five stages: accepting the offer, submitting
            documents, verification, completing induction and orientation, and finally being
            assigned to role-specific training. Use the dashboard to monitor progress, catch SLA
            issues, and ensure smooth transitions.
          </p>
          <div className="mt-3 text-xs text-gray-600 space-y-1">
            <p>
              ✨ <strong>Future Enhancements:</strong> Auto-reminders for pending tasks, SLA
              tracking with alerts, onboarding checklists per role, bulk document uploads, email
              notifications to new joiners, and onboarding analytics with completion rates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingMain;
