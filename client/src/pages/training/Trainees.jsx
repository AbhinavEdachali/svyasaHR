/**
 * Trainees.jsx
 * 
 * TRAINING MODULE - TRAINEES PAGE
 * ==============================
 * This page displays all employees assigned to training programs
 * and tracks their training progress.
 * 
 * WORKFLOW CONTEXT:
 * TrainingMain (overview)
 *   ↓
 * Trainees (THIS PAGE) - Lists all employees in training
 *   ↓
 * Trainee Training Profile (individual detail page - future)
 * 
 * PAGE ROLE:
 * - Display all employees currently assigned to training
 * - Show training program assignments and status
 * - Track training progress per employee
 * - Provide quick access to individual training profiles
 * - Allow HR to send reminders or update progress
 * - Filter trainees by status, program, or department
 * 
 * FEATURES:
 * - List/Table view of all trainees
 * - Status badges (color-coded)
 * - Progress bars for in-progress training
 * - Search and filter capabilities
 * - Quick action buttons (View Profile, Send Reminder)
 * - Department and program filtering
 * 
 * FUTURE ENHANCEMENTS (commented):
 * - Bulk progress updates
 * - Training completion tracking
 * - Performance assessment integration
 * - Auto-reminder system for overdue training
 * - Training time tracking
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Mail,
  Phone,
  Briefcase,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  User,
  BarChart3,
  Search,
  Filter,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

/**
 * MOCK DATA: Trainees assigned to training programs
 * These employees are currently in their training journey
 */
const mockTraineesData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1-555-0101',
    jobTitle: 'Senior Product Manager',
    department: 'Product',
    assignedProgram: 'Product Management Fundamentals',
    programId: 1,
    trainingStatus: 'in_progress', // assigned, in_progress, completed, on_hold
    startDate: '2025-02-15',
    expectedCompletionDate: '2025-03-01',
    completionDate: null,
    progressPercentage: 45,
    modulesCompleted: 2,
    totalModules: 5,
    trainer: 'John Smith',
    profileImage: '👩‍💼',
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    phone: '+1-555-0102',
    jobTitle: 'Full Stack Developer',
    department: 'Engineering',
    assignedProgram: 'Advanced JavaScript & React',
    programId: 2,
    trainingStatus: 'assigned',
    startDate: '2025-02-20',
    expectedCompletionDate: '2025-03-06',
    completionDate: null,
    progressPercentage: 0,
    modulesCompleted: 0,
    totalModules: 8,
    trainer: 'David Kumar',
    profileImage: '👨‍💻',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    phone: '+1-555-0103',
    jobTitle: 'HR Specialist',
    department: 'Human Resources',
    assignedProgram: 'HR Compliance & Benefits',
    programId: 3,
    trainingStatus: 'in_progress',
    startDate: '2025-02-10',
    expectedCompletionDate: '2025-02-24',
    completionDate: null,
    progressPercentage: 75,
    modulesCompleted: 3,
    totalModules: 4,
    trainer: 'Maria Garcia',
    profileImage: '👩‍💼',
  },
  {
    id: 4,
    name: 'James Wilson',
    email: 'james.wilson@company.com',
    phone: '+1-555-0104',
    jobTitle: 'Senior Marketing Manager',
    department: 'Marketing',
    assignedProgram: 'Digital Marketing Strategy',
    programId: 4,
    trainingStatus: 'completed',
    startDate: '2025-02-05',
    expectedCompletionDate: '2025-02-19',
    completionDate: '2025-02-19',
    progressPercentage: 100,
    modulesCompleted: 6,
    totalModules: 6,
    trainer: 'Robert Chang',
    profileImage: '👨‍💼',
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    email: 'lisa.thompson@company.com',
    phone: '+1-555-0105',
    jobTitle: 'Data Analyst',
    department: 'Analytics',
    assignedProgram: 'Data Analysis & SQL',
    programId: 5,
    trainingStatus: 'in_progress',
    startDate: '2025-02-18',
    expectedCompletionDate: '2025-03-04',
    completionDate: null,
    progressPercentage: 30,
    modulesCompleted: 2,
    totalModules: 7,
    trainer: 'Robert Chang',
    profileImage: '👩‍💼',
  },
  {
    id: 6,
    name: 'David Kumar',
    email: 'david.kumar@company.com',
    phone: '+1-555-0106',
    jobTitle: 'UX/UI Designer',
    department: 'Design',
    assignedProgram: 'UI/UX Design Principles',
    programId: 6,
    trainingStatus: 'assigned',
    startDate: '2025-02-22',
    expectedCompletionDate: '2025-03-08',
    completionDate: null,
    progressPercentage: 0,
    modulesCompleted: 0,
    totalModules: 5,
    trainer: 'Rachel Green',
    profileImage: '👨‍💼',
  },
  {
    id: 7,
    name: 'Jessica Lee',
    email: 'jessica.lee@company.com',
    phone: '+1-555-0107',
    jobTitle: 'Business Analyst',
    department: 'Product',
    assignedProgram: 'Product Management Fundamentals',
    programId: 1,
    trainingStatus: 'in_progress',
    startDate: '2025-02-16',
    expectedCompletionDate: '2025-03-02',
    completionDate: null,
    progressPercentage: 55,
    modulesCompleted: 3,
    totalModules: 5,
    trainer: 'John Smith',
    profileImage: '👩‍💼',
  },
];

/**
 * TRAINING STATUS CONFIGURATION
 */
const TRAINING_STATUS = {
  assigned: {
    label: 'Assigned',
    color: 'bg-blue-100',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-300',
    icon: Clock,
    description: 'Training assigned, not yet started',
  },
  in_progress: {
    label: 'In Progress',
    color: 'bg-amber-100',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-300',
    icon: BarChart3,
    description: 'Currently undergoing training',
  },
  completed: {
    label: 'Completed',
    color: 'bg-green-100',
    textColor: 'text-green-800',
    borderColor: 'border-green-300',
    icon: CheckCircle,
    description: 'Training completed successfully',
  },
  on_hold: {
    label: 'On Hold',
    color: 'bg-red-100',
    textColor: 'text-red-800',
    borderColor: 'border-red-300',
    icon: AlertCircle,
    description: 'Training paused or on hold',
  },
};

export const Trainees = () => {
  const navigate = useNavigate();
  const [trainees, setTrainees] = useState(mockTraineesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reminderSent, setReminderSent] = useState({});

  /**
   * GET UNIQUE DEPARTMENTS
   * For filtering purposes
   */
  const departments = useMemo(
    () => ['all', ...new Set(trainees.map((t) => t.department))],
    [trainees]
  );

  /**
   * FILTER TRAINEES
   * Apply search, department, and status filters
   */
  const filteredTrainees = useMemo(() => {
    return trainees.filter((trainee) => {
      const matchesSearch =
        searchTerm === '' ||
        trainee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trainee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trainee.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trainee.assignedProgram.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment =
        departmentFilter === 'all' || trainee.department === departmentFilter;

      const matchesStatus =
        statusFilter === 'all' || trainee.trainingStatus === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [trainees, searchTerm, departmentFilter, statusFilter]);

  /**
   * CALCULATE SUMMARY STATS
   */
  const stats = {
    totalTrainees: trainees.length,
    inProgress: trainees.filter((t) => t.trainingStatus === 'in_progress').length,
    completed: trainees.filter((t) => t.trainingStatus === 'completed').length,
    assigned: trainees.filter((t) => t.trainingStatus === 'assigned').length,
  };

  /**
   * HANDLERS
   */
  const handleViewProfile = (traineeId) => {
    // Navigate to individual trainee training profile page
    // Route: /training/trainee/:traineeId
    navigate(`/training/trainee/${traineeId}`);
  };

  const handleSendReminder = (traineeId) => {
    const trainee = trainees.find((t) => t.id === traineeId);
    if (!trainee) return;

    // Mark reminder as sent
    setReminderSent({
      ...reminderSent,
      [traineeId]: true,
    });

    // Show confirmation
    alert(`Reminder sent to ${trainee.name} (${trainee.email})`);

    // Reset after 3 seconds
    setTimeout(() => {
      setReminderSent((prev) => {
        const updated = { ...prev };
        delete updated[traineeId];
        return updated;
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 py-8">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Trainees</h1>
          <p className="text-gray-600 text-lg mt-2">
            Manage and track employees assigned to training programs
          </p>
        </div>

        {/* SUMMARY STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">Total Trainees</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalTrainees}</p>
          </div>
          <div className="bg-white border border-blue-200 rounded-lg p-4 shadow-sm">
            <p className="text-blue-600 text-sm font-medium">Assigned</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.assigned}</p>
          </div>
          <div className="bg-white border border-amber-200 rounded-lg p-4 shadow-sm">
            <p className="text-amber-600 text-sm font-medium">In Progress</p>
            <p className="text-3xl font-bold text-amber-600 mt-2">{stats.inProgress}</p>
          </div>
          <div className="bg-white border border-green-200 rounded-lg p-4 shadow-sm">
            <p className="text-green-600 text-sm font-medium">Completed</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.completed}</p>
          </div>
        </div>

        {/* FILTERS AND SEARCH */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* SEARCH */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search by Name, Email, Role, or Program
              </label>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search trainees..."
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
                Training Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Status</option>
                {Object.entries(TRAINING_STATUS).map(([key, status]) => (
                  <option key={key} value={key}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* TRAINEES TABLE / LIST */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          {filteredTrainees.length === 0 ? (
            <div className="text-center py-12">
              <Users size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium">No trainees found</p>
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
                      Trainee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Role & Department
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Training Program
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Progress
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>

                {/* TABLE BODY */}
                <tbody className="divide-y divide-gray-200">
                  {filteredTrainees.map((trainee) => {
                    const statusConfig = TRAINING_STATUS[trainee.trainingStatus];
                    const StatusIcon = statusConfig?.icon || Clock;
                    const isReminderSent = reminderSent[trainee.id];

                    return (
                      <tr
                        key={trainee.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* TRAINEE NAME & CONTACT */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{trainee.profileImage}</div>
                            <div>
                              <p className="font-semibold text-gray-900">{trainee.name}</p>
                              <p className="text-sm text-gray-600">{trainee.email}</p>
                              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                <Phone size={12} /> {trainee.phone}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* ROLE & DEPARTMENT */}
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 flex items-center gap-2">
                              <Briefcase size={16} className="text-orange-600" />
                              {trainee.jobTitle}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">{trainee.department}</p>
                          </div>
                        </td>

                        {/* TRAINING PROGRAM */}
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 flex items-center gap-2">
                              <BookOpen size={16} className="text-blue-600" />
                              {trainee.assignedProgram}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              Trainer: {trainee.trainer}
                            </p>
                          </div>
                        </td>

                        {/* PROGRESS */}
                        <td className="px-6 py-4">
                          {trainee.trainingStatus === 'assigned' ? (
                            <p className="text-gray-500 text-sm italic">Not started</p>
                          ) : trainee.trainingStatus === 'completed' ? (
                            <div>
                              <p className="font-semibold text-green-700">Completed</p>
                              <p className="text-xs text-gray-600 mt-1">
                                {trainee.completionDate}
                              </p>
                            </div>
                          ) : (
                            <div>
                              <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                                <div
                                  className="bg-amber-500 h-2 rounded-full"
                                  style={{ width: `${trainee.progressPercentage}%` }}
                                />
                              </div>
                              <p className="text-xs font-medium text-gray-700">
                                {trainee.modulesCompleted}/{trainee.totalModules} modules (
                                {trainee.progressPercentage}%)
                              </p>
                            </div>
                          )}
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

                        {/* ACTIONS */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewProfile(trainee.id)}
                              className="px-3 py-1.5 text-sm font-medium text-orange-600 border border-orange-300 rounded-lg hover:bg-orange-50 transition-colors"
                              title="View training profile"
                            >
                              <User size={16} className="inline mr-1" />
                              Profile
                            </button>

                            {trainee.trainingStatus !== 'completed' && (
                              <button
                                onClick={() => handleSendReminder(trainee.id)}
                                disabled={isReminderSent}
                                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${
                                  isReminderSent
                                    ? 'bg-green-100 text-green-700 border border-green-300 cursor-default'
                                    : 'text-gray-700 border border-gray-300 hover:bg-gray-50'
                                }`}
                                title="Send training reminder"
                              >
                                <Send size={14} />
                                {isReminderSent ? 'Sent!' : 'Remind'}
                              </button>
                            )}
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
          <p className="text-gray-900 font-medium mb-2">📚 Trainees Management</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            This page displays all employees currently assigned to training programs. Track their
            progress through various training stages: assigned (not yet started), in progress, and
            completed. Click "Profile" to access detailed training information and manage individual
            trainee progress. Use "Remind" to send training reminders for active trainees.
          </p>
          <div className="mt-3 text-xs text-gray-600 space-y-1">
            <p>
              ✨ <strong>Future Enhancements:</strong> Bulk progress updates, training completion
              tracking, performance assessments, auto-reminder system, and time tracking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trainees;
