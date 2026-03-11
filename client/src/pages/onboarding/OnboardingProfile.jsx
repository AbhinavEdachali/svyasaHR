/**
 * OnboardingProfile.jsx
 * 
 * ONBOARDING MODULE - JOINER ONBOARDING PROFILE PAGE
 * ===================================================
 * This page displays comprehensive onboarding details for a single employee
 * who has recently joined and is in the onboarding process.
 * 
 * WORKFLOW CONTEXT:
 * OnboardingMain (overview)
 *   ↓
 * NewJoiners (list of all joiners)
 *   ↓
 * OnboardingProfile (THIS PAGE) - Individual joiner onboarding journey
 *   ├→ Document Verification (section)
 *   ├→ Induction & Orientation (section)
 *   └→ Training Assignment (section)
 * 
 * PAGE ROLE:
 * - Display complete onboarding details for ONE employee
 * - Track progress through all onboarding stages
 * - Allow HR to manage and complete onboarding steps
 * - Show document submission and verification status
 * - Schedule induction sessions
 * - Manage training assignment
 * 
 * FEATURES:
 * - Employee header with key information
 * - Document Verification section (submitted, missing, verification status)
 * - Induction & Orientation section (date, assigned HR, completion status)
 * - Training Assignment section (assigned training, status, next steps)
 * - Action buttons for each section
 * - Status indicators and progress tracking
 * 
 * FUTURE ENHANCEMENTS (commented):
 * - Buddy/Mentor assignment interface
 * - Equipment checklist and provisioning status
 * - System access provisioning workflow
 * - Email notifications to joiner
 * - Document upload functionality
 * - Multi-step onboarding checklists per role
 * - Automated task assignments
 * - Analytics and timeline tracking
 */

import React, { useState } from 'react';
import {
  Users,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  CheckCircle,
  FileCheck,
  AlertCircle,
  User,
  Edit,
  Save,
  X,
  ArrowRight,
  Award,
  Clock,
  MapPin as LocationIcon,
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import ContextualBreadcrumb from '../../components/common_components/ContextualBreadcrumb';

/**
 * MOCK DATA: Comprehensive onboarding profile for a single joiner
 * This data would typically come from an API based on the joinerId param
 */
const mockOnboardingProfiles = {
  1: {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1-555-0101',
    jobTitle: 'Senior Product Manager',
    department: 'Product',
    officeLocation: 'New York',
    joiningDate: '2025-02-15',
    daysInOnboarding: 2,
    profileImage: '👩‍💼',
    onboardingStatus: 'documents_submitted',
    mentor: 'John Smith',

    // =====================================================
    // DOCUMENT VERIFICATION SECTION
    // =====================================================
    documents: {
      submitted: [
        { id: 1, name: 'ID Proof', status: 'verified', submittedDate: '2025-02-15' },
        { id: 2, name: 'Education Certificate', status: 'verified', submittedDate: '2025-02-15' },
        { id: 3, name: 'Passport', status: 'pending', submittedDate: '2025-02-15' },
      ],
      missing: [
        { id: 4, name: 'Professional License', required: true },
      ],
      verificationStatus: 'in_progress', // pending, in_progress, completed
      verifiedBy: 'Lisa Wong',
      verificationDate: null,
    },

    // =====================================================
    // INDUCTION & ORIENTATION SECTION
    // =====================================================
    induction: {
      status: 'scheduled', // not_scheduled, scheduled, completed
      orientationDate: '2025-02-20',
      orientationTime: '10:00 AM',
      assignedHR: 'Maria Garcia',
      completionStatus: 'pending',
      topics: [
        { id: 1, topic: 'Company Overview', completed: false },
        { id: 2, topic: 'HR Policies & Procedures', completed: false },
        { id: 3, topic: 'Office Tour & Facilities', completed: false },
        { id: 4, topic: 'IT Systems & Tools', completed: false },
        { id: 5, topic: 'Team Introduction', completed: false },
      ],
      feedbackRating: null,
      notes: '',
    },

    // =====================================================
    // TRAINING ASSIGNMENT SECTION
    // =====================================================
    training: {
      status: 'not_started', // not_started, in_progress, completed
      assignedProgram: 'Product Management Fundamentals',
      programDuration: '2 weeks',
      startDate: null,
      completionDate: null,
      modules: [
        { id: 1, name: 'Module 1: Product Strategy', status: 'not_started' },
        { id: 2, name: 'Module 2: User Research', status: 'not_started' },
        { id: 3, name: 'Module 3: Product Roadmap', status: 'not_started' },
        { id: 4, name: 'Module 4: Analytics & Metrics', status: 'not_started' },
      ],
      mentor: 'John Smith',
      readyForTraining: false,
    },

    // =====================================================
    // OPTIONAL: FUTURE ENHANCEMENTS (commented)
    // =====================================================
    // buddy: { id: 1, name: 'David Kumar', email: 'david.kumar@company.com' },
    // equipment: {
    //   laptop: { status: 'assigned', model: 'MacBook Pro 16"' },
    //   phone: { status: 'pending', model: 'iPhone 14' },
    //   monitors: { status: 'assigned', count: 2 },
    // },
    // accessProvisioning: {
    //   email: { status: 'completed' },
    //   slack: { status: 'completed' },
    //   github: { status: 'pending' },
    //   jira: { status: 'pending' },
    //   vpn: { status: 'pending' },
    // },
  },
  2: {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    phone: '+1-555-0102',
    jobTitle: 'Full Stack Developer',
    department: 'Engineering',
    officeLocation: 'San Francisco',
    joiningDate: '2025-02-20',
    daysInOnboarding: 0,
    profileImage: '👨‍💻',
    onboardingStatus: 'offer_accepted',
    mentor: null,
    documents: {
      submitted: [],
      missing: [
        { id: 1, name: 'ID Proof', required: true },
        { id: 2, name: 'Education Certificate', required: true },
        { id: 3, name: 'Passport', required: true },
      ],
      verificationStatus: 'pending',
      verifiedBy: null,
      verificationDate: null,
    },
    induction: {
      status: 'not_scheduled',
      orientationDate: null,
      orientationTime: null,
      assignedHR: null,
      completionStatus: 'pending',
      topics: [],
      feedbackRating: null,
      notes: '',
    },
    training: {
      status: 'not_started',
      assignedProgram: null,
      programDuration: null,
      startDate: null,
      completionDate: null,
      modules: [],
      mentor: null,
      readyForTraining: false,
    },
  },
};

/**
 * STATUS BADGE CONFIGURATIONS
 */
const STATUS_COLORS = {
  verified: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-300',
    icon: CheckCircle,
  },
  pending: {
    bg: 'bg-gray-100',
    text: 'text-gray-800',
    border: 'border-gray-300',
    icon: Clock,
  },
  in_progress: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-300',
    icon: Clock,
  },
  completed: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-300',
    icon: CheckCircle,
  },
  scheduled: {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    border: 'border-amber-300',
    icon: Calendar,
  },
  not_started: {
    bg: 'bg-gray-100',
    text: 'text-gray-800',
    border: 'border-gray-300',
    icon: Clock,
  },
};

export const OnboardingProfile = () => {
  const { joinerId } = useParams();
  const navigate = useNavigate();

  // Get joiner data from mock data (in real app, would fetch from API)
  const joiner = mockOnboardingProfiles[joinerId] || mockOnboardingProfiles[1];

  // Local state for editing/interactions
  const [documentNotes, setDocumentNotes] = useState('');
  const [inductionFeedback, setInductionFeedback] = useState('');
  const [showMoveToTraining, setShowMoveToTraining] = useState(false);

  /**
   * HANDLERS
   */
  const handleApproveDocuments = () => {
    alert('Documents approved! ✅ Joiner can now proceed to induction.');
  };

  const handleScheduleInduction = () => {
    alert('Induction session scheduled! 📅 Calendar invite sent to joiner.');
  };

  const handleCompleteInduction = () => {
    alert('Induction marked as completed! 🎉 Joiner is ready for training.');
  };

  const handleMoveToTraining = () => {
    alert(`${joiner.name} has been moved to the Training Module! 🚀`);
    setShowMoveToTraining(false);
  };

  const handleBackToList = () => {
    navigate('/onboarding/new-joiners');
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="px-6 py-8">
        {/* PAGE HEADER - EMPLOYEE INFO */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8 shadow-sm">
          <div className="flex items-start justify-between mb-6">
            <button
              onClick={handleBackToList}
              className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2 mb-4"
            >
              ← Back to New Joiners
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* LEFT: Profile Image & Name */}
            <div className="flex flex-col items-center">
              <div className="text-7xl mb-4">{joiner.profileImage}</div>
              <h1 className="text-3xl font-bold text-gray-900 text-center">{joiner.name}</h1>
              <p className="text-gray-600 text-lg mt-2">{joiner.jobTitle}</p>
            </div>

            {/* MIDDLE: Key Info */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase">Email</p>
                <p className="text-gray-900 mt-1 flex items-center gap-2">
                  <Mail size={16} className="text-orange-600" /> {joiner.email}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase">Phone</p>
                <p className="text-gray-900 mt-1 flex items-center gap-2">
                  <Phone size={16} className="text-orange-600" /> {joiner.phone}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase">Department</p>
                <p className="text-gray-900 mt-1 flex items-center gap-2">
                  <Briefcase size={16} className="text-orange-600" /> {joiner.department}
                </p>
              </div>
            </div>

            {/* RIGHT: Dates & Status */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase">Joining Date</p>
                <p className="text-gray-900 mt-1 flex items-center gap-2">
                  <Calendar size={16} className="text-orange-600" /> {joiner.joiningDate}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase">Days in Onboarding</p>
                <p className="text-gray-900 mt-1 flex items-center gap-2">
                  <Clock size={16} className="text-orange-600" /> {joiner.daysInOnboarding} days
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase">Office Location</p>
                <p className="text-gray-900 mt-1 flex items-center gap-2">
                  <LocationIcon size={16} className="text-orange-600" /> {joiner.officeLocation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            SECTION 1: DOCUMENT VERIFICATION
            ======================================================== */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileCheck className="text-blue-600" size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Document Verification</h2>
                <p className="text-gray-600 text-sm mt-1">Upload and verify required documents</p>
              </div>
            </div>
            <div
              className={`px-4 py-2 rounded-lg font-semibold text-sm ${
                joiner.documents.verificationStatus === 'completed'
                  ? 'bg-green-100 text-green-800 border border-green-300'
                  : joiner.documents.verificationStatus === 'in_progress'
                  ? 'bg-blue-100 text-blue-800 border border-blue-300'
                  : 'bg-gray-100 text-gray-800 border border-gray-300'
              }`}
            >
              {joiner.documents.verificationStatus === 'completed'
                ? '✅ Verified'
                : joiner.documents.verificationStatus === 'in_progress'
                ? '⏳ In Progress'
                : '⏱️ Pending'}
            </div>
          </div>

          {/* SUBMITTED DOCUMENTS */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Submitted Documents</h3>
            {joiner.documents.submitted.length === 0 ? (
              <p className="text-gray-600 italic">No documents submitted yet</p>
            ) : (
              <div className="space-y-2">
                {joiner.documents.submitted.map((doc) => {
                  const statusColor =
                    STATUS_COLORS[doc.status] || STATUS_COLORS['pending'];
                  const StatusIcon = statusColor.icon;

                  return (
                    <div
                      key={doc.id}
                      className={`flex items-center justify-between p-3 border rounded-lg ${statusColor.bg} ${statusColor.border}`}
                    >
                      <div className="flex items-center gap-3">
                        <StatusIcon size={18} className={statusColor.text} />
                        <div>
                          <p className={`font-medium ${statusColor.text}`}>{doc.name}</p>
                          <p className="text-xs text-gray-600">Submitted: {doc.submittedDate}</p>
                        </div>
                      </div>
                      <span className={`text-sm font-semibold ${statusColor.text}`}>
                        {doc.status === 'verified' ? 'Verified' : 'Pending'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* MISSING DOCUMENTS */}
          {joiner.documents.missing.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Missing Documents</h3>
              <div className="space-y-2">
                {joiner.documents.missing.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3 p-3 border border-red-300 rounded-lg bg-red-50"
                  >
                    <AlertCircle size={18} className="text-red-600" />
                    <div>
                      <p className="font-medium text-red-800">{doc.name}</p>
                      {doc.required && (
                        <p className="text-xs text-red-600">⚠️ Required for verification</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NOTES */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Verification Notes
            </label>
            <textarea
              value={documentNotes}
              onChange={(e) => setDocumentNotes(e.target.value)}
              placeholder="Add any notes about document verification..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              rows="3"
            />
          </div>

          {/* ACTION BUTTON */}
          <button
            onClick={handleApproveDocuments}
            disabled={joiner.documents.verificationStatus === 'completed'}
            className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 ${
              joiner.documents.verificationStatus === 'completed'
                ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
                : 'bg-green-100 text-green-700 border border-green-300 hover:bg-green-200'
            }`}
          >
            <CheckCircle size={18} />
            {joiner.documents.verificationStatus === 'completed'
              ? 'Documents Approved ✓'
              : 'Approve Documents'}
          </button>
        </div>

        {/* ========================================================
            SECTION 2: INDUCTION & ORIENTATION
            ======================================================== */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="text-purple-600" size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Induction & Orientation</h2>
                <p className="text-gray-600 text-sm mt-1">Schedule and track orientation session</p>
              </div>
            </div>
            <div
              className={`px-4 py-2 rounded-lg font-semibold text-sm ${
                joiner.induction.status === 'completed'
                  ? 'bg-green-100 text-green-800 border border-green-300'
                  : joiner.induction.status === 'scheduled'
                  ? 'bg-amber-100 text-amber-800 border border-amber-300'
                  : 'bg-gray-100 text-gray-800 border border-gray-300'
              }`}
            >
              {joiner.induction.status === 'completed'
                ? '✅ Completed'
                : joiner.induction.status === 'scheduled'
                ? '📅 Scheduled'
                : '⏱️ Not Scheduled'}
            </div>
          </div>

          {/* INDUCTION DETAILS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm font-semibold text-gray-700 uppercase mb-2">Date & Time</p>
              <p className="text-gray-900">
                {joiner.induction.orientationDate ? (
                  <>
                    {joiner.induction.orientationDate}
                    <br />
                    <span className="text-sm text-gray-600">{joiner.induction.orientationTime}</span>
                  </>
                ) : (
                  <span className="text-gray-500 italic">Not scheduled</span>
                )}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 uppercase mb-2">Assigned HR</p>
              <p className="text-gray-900">
                {joiner.induction.assignedHR ? (
                  <span className="flex items-center gap-2">
                    <User size={16} className="text-blue-600" /> {joiner.induction.assignedHR}
                  </span>
                ) : (
                  <span className="text-gray-500 italic">Not assigned</span>
                )}
              </p>
            </div>
          </div>

          {/* TOPICS CHECKLIST */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Orientation Topics</h3>
            {joiner.induction.topics.length === 0 ? (
              <p className="text-gray-600 italic">No topics scheduled yet</p>
            ) : (
              <div className="space-y-2">
                {joiner.induction.topics.map((topic) => (
                  <div
                    key={topic.id}
                    className={`flex items-center gap-3 p-3 border rounded-lg ${
                      topic.completed
                        ? 'bg-green-50 border-green-300'
                        : 'bg-gray-50 border-gray-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={topic.completed}
                      onChange={() => {}}
                      className="w-5 h-5 accent-green-600"
                      disabled
                    />
                    <p
                      className={`font-medium ${
                        topic.completed ? 'text-green-800 line-through' : 'text-gray-900'
                      }`}
                    >
                      {topic.topic}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* FEEDBACK NOTES */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Feedback & Notes
            </label>
            <textarea
              value={inductionFeedback}
              onChange={(e) => setInductionFeedback(e.target.value)}
              placeholder="Add feedback after the induction session..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              rows="3"
            />
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4">
            <button
              onClick={handleScheduleInduction}
              disabled={joiner.induction.status !== 'not_scheduled'}
              className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 ${
                joiner.induction.status !== 'not_scheduled'
                  ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
                  : 'bg-amber-100 text-amber-700 border border-amber-300 hover:bg-amber-200'
              }`}
            >
              <Calendar size={18} />
              Schedule Induction
            </button>
            <button
              onClick={handleCompleteInduction}
              disabled={joiner.induction.status !== 'scheduled'}
              className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 ${
                joiner.induction.status !== 'scheduled'
                  ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
                  : 'bg-green-100 text-green-700 border border-green-300 hover:bg-green-200'
              }`}
            >
              <CheckCircle size={18} />
              Complete Induction
            </button>
          </div>
        </div>

        {/* ========================================================
            SECTION 3: TRAINING ASSIGNMENT
            ======================================================== */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Award className="text-orange-600" size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Training Assignment</h2>
                <p className="text-gray-600 text-sm mt-1">
                  Assign and track role-specific training programs
                </p>
              </div>
            </div>
            <div
              className={`px-4 py-2 rounded-lg font-semibold text-sm ${
                joiner.training.status === 'completed'
                  ? 'bg-green-100 text-green-800 border border-green-300'
                  : joiner.training.status === 'in_progress'
                  ? 'bg-blue-100 text-blue-800 border border-blue-300'
                  : 'bg-gray-100 text-gray-800 border border-gray-300'
              }`}
            >
              {joiner.training.status === 'completed'
                ? '✅ Completed'
                : joiner.training.status === 'in_progress'
                ? '⏳ In Progress'
                : '⏱️ Not Started'}
            </div>
          </div>

          {/* TRAINING DETAILS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm font-semibold text-gray-700 uppercase mb-2">
                Assigned Program
              </p>
              <p className="text-gray-900">
                {joiner.training.assignedProgram ? (
                  <>
                    {joiner.training.assignedProgram}
                    <br />
                    <span className="text-sm text-gray-600">{joiner.training.programDuration}</span>
                  </>
                ) : (
                  <span className="text-gray-500 italic">Not assigned yet</span>
                )}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 uppercase mb-2">Training Mentor</p>
              <p className="text-gray-900">
                {joiner.training.mentor ? (
                  <span className="flex items-center gap-2">
                    <User size={16} className="text-blue-600" /> {joiner.training.mentor}
                  </span>
                ) : (
                  <span className="text-gray-500 italic">Not assigned</span>
                )}
              </p>
            </div>
          </div>

          {/* TRAINING MODULES */}
          {joiner.training.modules.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Training Modules</h3>
              <div className="space-y-2">
                {joiner.training.modules.map((module) => {
                  const statusConfig =
                    module.status === 'completed'
                      ? { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-800' }
                      : module.status === 'in_progress'
                      ? { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-800' }
                      : { bg: 'bg-gray-50', border: 'border-gray-300', text: 'text-gray-800' };

                  return (
                    <div
                      key={module.id}
                      className={`flex items-center justify-between p-3 border rounded-lg ${statusConfig.bg} ${statusConfig.border}`}
                    >
                      <p className={`font-medium ${statusConfig.text}`}>{module.name}</p>
                      <span className={`text-xs font-semibold uppercase ${statusConfig.text}`}>
                        {module.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PREREQUISITE WARNING */}
          {joiner.documents.verificationStatus !== 'completed' && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-300 rounded-lg">
              <p className="text-amber-800 font-medium flex items-center gap-2">
                <AlertCircle size={18} />
                Documents must be verified before moving to training
              </p>
            </div>
          )}

          {joiner.induction.status !== 'completed' && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-300 rounded-lg">
              <p className="text-amber-800 font-medium flex items-center gap-2">
                <AlertCircle size={18} />
                Induction must be completed before moving to training
              </p>
            </div>
          )}

          {/* ACTION BUTTON */}
          <button
            onClick={() => setShowMoveToTraining(true)}
            disabled={
              joiner.documents.verificationStatus !== 'completed' ||
              joiner.induction.status !== 'completed'
            }
            className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 ${
              joiner.documents.verificationStatus === 'completed' &&
              joiner.induction.status === 'completed'
                ? 'bg-orange-100 text-orange-700 border border-orange-300 hover:bg-orange-200'
                : 'bg-gray-100 text-gray-600 cursor-not-allowed'
            }`}
          >
            <ArrowRight size={18} />
            Move to Training Module
          </button>
        </div>

        {/* CONFIRMATION MODAL */}
        {showMoveToTraining && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
              <div className="text-center mb-6">
                <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <ArrowRight className="text-orange-600" size={32} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Move to Training Module?
                </h2>
                <p className="text-gray-600">
                  {joiner.name} will be transitioned to the role-specific training program.
                </p>
              </div>
              <div className="space-y-3">
                <button
                  onClick={handleMoveToTraining}
                  className="w-full px-4 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors"
                >
                  Yes, Move to Training
                </button>
                <button
                  onClick={() => setShowMoveToTraining(false)}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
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

export default OnboardingProfile;
