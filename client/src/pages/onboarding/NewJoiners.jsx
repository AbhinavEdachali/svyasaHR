/**
 * NewJoiners.jsx
 * 
 * ONBOARDING MODULE - NEW JOINERS PAGE
 * ====================================
 * This page displays all newly joined candidates who have accepted offers
 * and transitioned to the onboarding module.
 * 
 * WORKFLOW CONTEXT:
 * Recruitment: Offers & Joining (Offer Accepted)
 *   ↓
 * Onboarding: OnboardingMain (overview)
 *   ↓
 * Onboarding: NewJoiners (THIS PAGE) - Lists all newly joined employees
 *   ↓
 * Onboarding: Joiner Onboarding Profile (individual detail page)
 * 
 * PAGE ROLE:
 * - Display all candidates who just joined
 * - Show onboarding status for each joiner
 * - Provide quick access to individual onboarding profiles
 * - Allow HR to send reminders for pending onboarding tasks
 * - Track joining date and onboarding progress
 * 
 * FEATURES:
 * - List/Table view of all new joiners
 * - Status badges (color-coded)
 * - Search and filter capabilities
 * - Quick action buttons (View Profile, Send Reminder)
 * - Department grouping (future enhancement)
 * 
 * FUTURE ENHANCEMENTS:
 * - Filter by department, location, joining date
 * - Sort by status, name, joining date
 * - Bulk actions (send reminders, assign mentors)
 * - Export joiner data
 * - Auto-reminders for overdue onboarding tasks
 * - Mentor assignment interface
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  User,
  ArrowRight,
  Search,
  Filter,
} from 'lucide-react';
import ContextualBreadcrumb from '../../components/common_components/ContextualBreadcrumb';

/**
 * MOCK DATA: New joiners from the onboarding pool
 * These candidates have accepted offers and are now in the onboarding process
 */
const mockNewJoinersData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1-555-0101',
    jobTitle: 'Senior Product Manager',
    department: 'Product',
    officeLocation: 'New York',
    joiningDate: '2025-02-15',
    onboardingStatus: 'documents_submitted', // offer_accepted, documents_submitted, verified, induction_scheduled, training_assigned
    daysInOnboarding: 2,
    mentor: 'John Smith',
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
    joiningDate: '2025-02-20',
    onboardingStatus: 'offer_accepted',
    daysInOnboarding: 5,
    mentor: null,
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
    joiningDate: '2025-02-10',
    onboardingStatus: 'verified',
    daysInOnboarding: 7,
    mentor: 'Lisa Wong',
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
    joiningDate: '2025-02-05',
    onboardingStatus: 'training_assigned',
    daysInOnboarding: 14,
    mentor: 'Maria Garcia',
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
    joiningDate: '2025-02-18',
    onboardingStatus: 'documents_submitted',
    daysInOnboarding: 0,
    mentor: null,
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
    joiningDate: '2025-02-22',
    onboardingStatus: 'offer_accepted',
    daysInOnboarding: 2,
    mentor: null,
    profileImage: '👨‍💼',
  },
];

/**
 * ONBOARDING STATUS CONFIGURATION
 * Defines status stages with colors, icons, and labels
 */
const ONBOARDING_STATUS = {
  offer_accepted: {
    label: 'Offer Accepted',
    color: 'bg-green-100',
    textColor: 'text-green-800',
    borderColor: 'border-green-300',
    icon: CheckCircle,
    description: 'Offer accepted, joining approved',
  },
  documents_submitted: {
    label: 'Documents Submitted',
    color: 'bg-blue-100',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-300',
    icon: Mail,
    description: 'Awaiting document verification',
  },
  verified: {
    label: 'Verified',
    color: 'bg-amber-100',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-300',
    icon: CheckCircle,
    description: 'Documents verified, ready for induction',
  },
  induction_scheduled: {
    label: 'Induction Scheduled',
    color: 'bg-purple-100',
    textColor: 'text-purple-800',
    borderColor: 'border-purple-300',
    icon: Briefcase,
    description: 'Induction session scheduled',
  },
  training_assigned: {
    label: 'Training Assigned',
    color: 'bg-orange-100',
    textColor: 'text-orange-800',
    borderColor: 'border-orange-300',
    icon: Users,
    description: 'Role-specific training assigned',
  },
};

export const NewJoiners = () => {
  const navigate = useNavigate();
  const [joiners, setJoiners] = useState(mockNewJoinersData);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reminderSent, setReminderSent] = useState({});

  /**
   * GET UNIQUE DEPARTMENTS
   * For filtering purposes
   */
  const departments = useMemo(
    () => ['all', ...new Set(joiners.map((j) => j.department))],
    [joiners]
  );

  /**
   * FILTER JOINERS
   * Apply search, department, and status filters
   */
  const filteredJoiners = useMemo(() => {
    return joiners.filter((joiner) => {
      const matchesSearch =
        searchTerm === '' ||
        joiner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        joiner.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        joiner.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment =
        departmentFilter === 'all' || joiner.department === departmentFilter;

      const matchesStatus =
        statusFilter === 'all' || joiner.onboardingStatus === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [joiners, searchTerm, departmentFilter, statusFilter]);

  /**
   * HANDLERS
   */
  const handleViewProfile = (joinerId) => {
    navigate(`/onboarding/joiner/${joinerId}`);
  };

  const handleSendReminder = (joinerId) => {
    const joiner = joiners.find((j) => j.id === joinerId);
    if (!joiner) return;

    // Mark reminder as sent
    setReminderSent({
      ...reminderSent,
      [joinerId]: true,
    });

    // Show confirmation
    alert(`Reminder sent to ${joiner.name} (${joiner.email})`);

    // Reset after 3 seconds
    setTimeout(() => {
      setReminderSent((prev) => {
        const updated = { ...prev };
        delete updated[joinerId];
        return updated;
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">

      <div className="px-6 py-8">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">New Joiners</h1>
          <p className="text-gray-600 text-lg mt-2">
            Manage and track newly joined employees in the onboarding process
          </p>
        </div>

        {/* SUMMARY STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">Total Joiners</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{joiners.length}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">Pending Documents</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {joiners.filter((j) => j.onboardingStatus === 'offer_accepted').length}
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">In Progress</p>
            <p className="text-3xl font-bold text-amber-600 mt-2">
              {joiners.filter(
                (j) =>
                  j.onboardingStatus !== 'offer_accepted' &&
                  j.onboardingStatus !== 'training_assigned'
              ).length}
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">Training Started</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">
              {joiners.filter((j) => j.onboardingStatus === 'training_assigned').length}
            </p>
          </div>
        </div>

        {/* FILTERS AND SEARCH */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* SEARCH */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search by Name, Email, or Role
              </label>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search joiners..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            {/* DEPARTMENT FILTER */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>

            {/* STATUS FILTER */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Onboarding Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Status</option>
                {Object.entries(ONBOARDING_STATUS).map(([key, status]) => (
                  <option key={key} value={key}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* JOINERS TABLE / LIST */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          {filteredJoiners.length === 0 ? (
            <div className="text-center py-12">
              <Users size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium">No joiners found</p>
              <p className="text-gray-500 text-sm mt-1">
                Try adjusting your filters or search term
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                {/* TABLE HEADER */}
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Joiner
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Role & Department
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Joining Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Mentor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>

                {/* TABLE BODY */}
                <tbody className="divide-y divide-gray-200">
                  {filteredJoiners.map((joiner) => {
                    const statusConfig = ONBOARDING_STATUS[joiner.onboardingStatus];
                    const StatusIcon = statusConfig?.icon || Clock;
                    const isReminderSent = reminderSent[joiner.id];

                    return (
                      <tr
                        key={joiner.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* JOINER NAME & CONTACT */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{joiner.profileImage}</div>
                            <div>
                              <p className="font-semibold text-gray-900">{joiner.name}</p>
                              <p className="text-sm text-gray-600">{joiner.email}</p>
                              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                <Phone size={12} /> {joiner.phone}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* ROLE & DEPARTMENT */}
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 flex items-center gap-2">
                              <Briefcase size={16} className="text-orange-600" />
                              {joiner.jobTitle}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              {joiner.department} • {joiner.officeLocation}
                            </p>
                          </div>
                        </td>

                        {/* JOINING DATE */}
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900">{joiner.joiningDate}</p>
                            <p className="text-xs text-gray-600 mt-1">
                              {joiner.daysInOnboarding} days in onboarding
                            </p>
                          </div>
                        </td>

                        {/* STATUS BADGE */}
                        <td className="px-6 py-4">
                          <div
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-medium text-sm ${statusConfig?.color} ${statusConfig?.textColor} border ${statusConfig?.borderColor}`}
                          >
                            <StatusIcon size={14} />
                            {statusConfig?.label || 'Unknown'}
                          </div>
                        </td>

                        {/* MENTOR */}
                        <td className="px-6 py-4">
                          {joiner.mentor ? (
                            <div>
                              <p className="font-medium text-gray-900 flex items-center gap-2">
                                <User size={14} className="text-blue-600" />
                                {joiner.mentor}
                              </p>
                            </div>
                          ) : (
                            <p className="text-gray-500 text-sm italic">Not assigned</p>
                          )}
                        </td>

                        {/* ACTIONS */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewProfile(joiner.id)}
                              className="px-3 py-1.5 text-sm font-medium text-orange-600 border border-orange-300 rounded-lg hover:bg-orange-50 transition-colors"
                              title="View onboarding profile"
                            >
                              <User size={16} className="inline mr-1" />
                              Profile
                            </button>

                            <button
                              onClick={() => handleSendReminder(joiner.id)}
                              disabled={isReminderSent}
                              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${
                                isReminderSent
                                  ? 'bg-green-100 text-green-700 border border-green-300 cursor-default'
                                  : 'text-gray-700 border border-gray-300 hover:bg-gray-50'
                              }`}
                              title="Send onboarding reminder"
                            >
                              <Send size={14} />
                              {isReminderSent ? 'Sent!' : 'Remind'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* WORKFLOW CONTEXT */}
        <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-gray-900 font-medium mb-2">📋 New Joiners Workflow</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            This page displays all employees who have accepted offers and entered the onboarding
            process. From here, HR can track their progress through various onboarding stages:
            documents submission, verification, induction scheduling, and training assignment.
            Click "Profile" to access detailed onboarding information and manage individual
            joiner workflows. Use "Remind" to send automated reminders for pending onboarding
            tasks.
          </p>
          <div className="mt-3 text-xs text-gray-600 space-y-1">
            <p>
              ✨ <strong>Future Enhancements:</strong> Mentor assignment, bulk actions, department
              grouping, onboarding checklists, auto-reminders for overdue tasks, and completion
              analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewJoiners;
