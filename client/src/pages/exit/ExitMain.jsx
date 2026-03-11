/**
 * ExitMain.jsx
 * 
 * EXIT / RESIGNATION MODULE - MAIN PAGE
 * ====================================
 * This is the hub page for the entire exit/resignation workflow.
 * 
 * WORKFLOW CONTEXT:
 * Employee Lifecycle: Recruitment → Onboarding → Training → Active Employee → Exit (THIS MODULE)
 * 
 * PAGE ROLE:
 * - Overview of all active resignations and exits
 * - Track employee exit processes
 * - Manage notice periods and clearances
 * - Conduct exit interviews
 * - Monitor exit completion
 * - Display exit pipeline and metrics
 * 
 * FEATURES:
 * - Real-time exit metrics (4 KPI cards)
 * - 5-stage exit pipeline with employee counts
 * - Exit records table with filtering
 * - Quick action buttons for exit management
 * - Status indicators (color-coded)
 * - Employee exit summary preview
 * 
 * FUTURE ENHANCEMENTS (commented):
 * - Knowledge transfer checklist and tracking
 * - Company asset return verification
 * - Experience letter/reference letter generation
 * - Exit interview questionnaire
 * - Final settlement calculations
 * - Exit clearance sign-off workflow
 * - Exit statistics and trends analysis
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  LogOut,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  FileText,
  TrendingUp,
  Calendar,
  Briefcase,
  Phone,
  Mail,
  Filter,
  Search,
} from 'lucide-react';

/**
 * EXIT PIPELINE STAGES
 * Defines the workflow stages for employee exit process
 */
const EXIT_STAGES = [
  {
    id: 'resignation_submitted',
    label: 'Resignation Submitted',
    description: 'Initial resignation received',
    color: 'bg-blue-100',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-300',
    icon: FileText,
  },
  {
    id: 'notice_period',
    label: 'Notice Period',
    description: 'During notice period',
    color: 'bg-amber-100',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-300',
    icon: Clock,
  },
  {
    id: 'clearance_pending',
    label: 'Clearance Pending',
    description: 'Awaiting exit clearance',
    color: 'bg-purple-100',
    textColor: 'text-purple-800',
    borderColor: 'border-purple-300',
    icon: AlertCircle,
  },
  {
    id: 'exit_interview',
    label: 'Exit Interview',
    description: 'Exit interview scheduled/completed',
    color: 'bg-cyan-100',
    textColor: 'text-cyan-800',
    borderColor: 'border-cyan-300',
    icon: Users,
  },
  {
    id: 'exit_completed',
    label: 'Exit Completed',
    description: 'All formalities completed',
    color: 'bg-green-100',
    textColor: 'text-green-800',
    borderColor: 'border-green-300',
    icon: CheckCircle,
  },
];

/**
 * MOCK DATA: Employees with exit/resignation information
 */
const mockExitRecords = [
  {
    id: 1,
    name: 'Robert Thompson',
    email: 'robert.thompson@company.com',
    phone: '+1-555-0150',
    jobTitle: 'Senior Developer',
    department: 'Engineering',
    resignationDate: '2025-02-10',
    lastWorkingDay: '2025-03-10',
    exitStatus: 'notice_period', // resignation_submitted, notice_period, clearance_pending, exit_interview, exit_completed
    reasonForExit: 'Better opportunity elsewhere',
    manager: 'David Kumar',
    severanceEligible: true,
    profileImage: '👨‍💼',
  },
  {
    id: 2,
    name: 'Patricia White',
    email: 'patricia.white@company.com',
    phone: '+1-555-0151',
    jobTitle: 'Product Manager',
    department: 'Product',
    resignationDate: '2025-02-08',
    lastWorkingDay: '2025-03-08',
    exitStatus: 'clearance_pending',
    reasonForExit: 'Pursuing further studies',
    manager: 'Sarah Johnson',
    severanceEligible: true,
    profileImage: '👩‍💼',
  },
  {
    id: 3,
    name: 'Charles Davis',
    email: 'charles.davis@company.com',
    phone: '+1-555-0152',
    jobTitle: 'Business Analyst',
    department: 'Analytics',
    resignationDate: '2025-02-02',
    lastWorkingDay: '2025-02-28',
    exitStatus: 'exit_interview',
    reasonForExit: 'Relocation to another city',
    manager: 'Emily Rodriguez',
    severanceEligible: false,
    profileImage: '👨‍💼',
  },
  {
    id: 4,
    name: 'Michelle Lewis',
    email: 'michelle.lewis@company.com',
    phone: '+1-555-0153',
    jobTitle: 'UX Designer',
    department: 'Design',
    resignationDate: '2025-01-28',
    lastWorkingDay: '2025-02-28',
    exitStatus: 'exit_completed',
    reasonForExit: 'Starting own business',
    manager: 'Jessica Lee',
    severanceEligible: true,
    profileImage: '👩‍💼',
  },
  {
    id: 5,
    name: 'James Harris',
    email: 'james.harris@company.com',
    phone: '+1-555-0154',
    jobTitle: 'QA Engineer',
    department: 'Quality Assurance',
    resignationDate: '2025-02-12',
    lastWorkingDay: '2025-03-12',
    exitStatus: 'resignation_submitted',
    reasonForExit: 'Health reasons',
    manager: 'Michael Chen',
    severanceEligible: true,
    profileImage: '👨‍💼',
  },
  {
    id: 6,
    name: 'Victoria Martinez',
    email: 'victoria.martinez@company.com',
    phone: '+1-555-0155',
    jobTitle: 'Marketing Specialist',
    department: 'Marketing',
    resignationDate: '2025-02-15',
    lastWorkingDay: '2025-03-15',
    exitStatus: 'notice_period',
    reasonForExit: 'Better compensation package',
    manager: 'James Wilson',
    severanceEligible: false,
    profileImage: '👩‍💼',
  },
];

/**
 * CALCULATE EXIT METRICS
 */
const getExitMetrics = (records) => {
  return {
    activeResignations: {
      label: 'Active Resignations',
      value: records.filter(
        (r) =>
          r.exitStatus !== 'exit_completed' &&
          r.exitStatus !== 'exit_interview'
      ).length,
      icon: LogOut,
      color: 'bg-red-100',
      textColor: 'text-red-600',
      description: 'Ongoing resignation processes',
    },
    noticePeriodOngoing: {
      label: 'Notice Period Ongoing',
      value: records.filter((r) => r.exitStatus === 'notice_period').length,
      icon: Clock,
      color: 'bg-amber-100',
      textColor: 'text-amber-600',
      description: 'Employees in notice period',
    },
    pendingClearance: {
      label: 'Pending Exit Clearance',
      value: records.filter((r) => r.exitStatus === 'clearance_pending').length,
      icon: AlertCircle,
      color: 'bg-purple-100',
      textColor: 'text-purple-600',
      description: 'Awaiting exit clearance',
    },
    exitsCompleted: {
      label: 'Exits Completed',
      value: records.filter((r) => r.exitStatus === 'exit_completed').length,
      icon: CheckCircle,
      color: 'bg-green-100',
      textColor: 'text-green-600',
      description: 'Completed exit processes',
    },
  };
};

export const ExitMain = () => {
  const navigate = useNavigate();
  const [exitRecords, setExitRecords] = useState(mockExitRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  /**
   * GET UNIQUE DEPARTMENTS
   */
  const departments = useMemo(
    () => ['all', ...new Set(exitRecords.map((r) => r.department))],
    [exitRecords]
  );

  /**
   * COMPUTE EXIT METRICS
   */
  const exitMetrics = useMemo(() => getExitMetrics(exitRecords), [exitRecords]);

  /**
   * UPDATE EXIT PIPELINE WITH COUNTS
   */
  const exitPipelineWithCount = useMemo(() => {
    return EXIT_STAGES.map((stage) => ({
      ...stage,
      count: exitRecords.filter((r) => r.exitStatus === stage.id).length,
    }));
  }, [exitRecords]);

  /**
   * FILTER EXIT RECORDS
   */
  const filteredRecords = useMemo(() => {
    return exitRecords.filter((record) => {
      const matchesSearch =
        searchTerm === '' ||
        record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment =
        departmentFilter === 'all' || record.department === departmentFilter;

      const matchesStatus =
        statusFilter === 'all' || record.exitStatus === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [exitRecords, searchTerm, departmentFilter, statusFilter]);

  /**
   * HANDLERS
   */
  const handleViewExitProfile = (recordId) => {
    // TODO: Navigate to individual exit profile page
    // Route: /exit/employee/:exitId
    alert(`Viewing exit profile for employee ID: ${recordId}`);
  };

  const handleStartClearance = (recordId) => {
    // TODO: Start exit clearance process
    alert(`Starting exit clearance for employee ID: ${recordId}`);
  };

  const handleScheduleInterview = (recordId) => {
    // TODO: Schedule exit interview
    alert(`Scheduling exit interview for employee ID: ${recordId}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 py-8">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Exit Management</h1>
          <p className="text-gray-600 text-lg mt-2">
            Manage resignations and employee exits throughout the exit process
          </p>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {Object.entries(exitMetrics).map(([key, metric]) => {
            const IconComponent = metric.icon;
            return (
              <div
                key={key}
                className={`${metric.color} border border-gray-200 rounded-lg p-4 shadow-sm`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`${metric.textColor} text-sm font-medium`}>
                      {metric.label}
                    </p>
                    <p className={`text-3xl font-bold ${metric.textColor} mt-2`}>
                      {metric.value}
                    </p>
                  </div>
                  <IconComponent size={32} className={metric.textColor} />
                </div>
                <p className="text-xs text-gray-600 mt-2">{metric.description}</p>
              </div>
            );
          })}
        </div>

        {/* EXIT PIPELINE SNAPSHOT */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp size={24} className="text-orange-600" />
            Exit Pipeline
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {exitPipelineWithCount.map((stage, index) => {
              const StageIcon = stage.icon;
              return (
                <div key={stage.id} className="relative">
                  <div
                    className={`${stage.color} border ${stage.borderColor} rounded-lg p-4 text-center`}
                  >
                    <div className={`${stage.textColor} font-bold text-2xl mb-1`}>
                      {stage.count}
                    </div>
                    <p className={`${stage.textColor} text-sm font-semibold`}>
                      {stage.label}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">{stage.description}</p>
                  </div>

                  {/* ARROW BETWEEN STAGES */}
                  {index < exitPipelineWithCount.length - 1 && (
                    <div className="hidden md:flex absolute -right-3 top-1/2 transform -translate-y-1/2 z-10">
                      <ArrowRight className="text-gray-400" size={20} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* FILTERS */}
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
                  placeholder="Search employees..."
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
                Exit Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Status</option>
                {EXIT_STAGES.map((stage) => (
                  <option key={stage.id} value={stage.id}>
                    {stage.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* EXIT RECORDS TABLE */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          {filteredRecords.length === 0 ? (
            <div className="text-center py-12">
              <LogOut size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium">No exit records found</p>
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
                      Employee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Role & Department
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Resignation Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Last Working Day
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Exit Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>

                {/* TABLE BODY */}
                <tbody className="divide-y divide-gray-200">
                  {filteredRecords.map((record) => {
                    const stageConfig = EXIT_STAGES.find(
                      (s) => s.id === record.exitStatus
                    );

                    return (
                      <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                        {/* EMPLOYEE NAME & CONTACT */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{record.profileImage}</div>
                            <div>
                              <p className="font-semibold text-gray-900">{record.name}</p>
                              <p className="text-sm text-gray-600">{record.email}</p>
                              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                <Phone size={12} /> {record.phone}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* ROLE & DEPARTMENT */}
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 flex items-center gap-2">
                              <Briefcase size={16} className="text-orange-600" />
                              {record.jobTitle}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">{record.department}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              Manager: {record.manager}
                            </p>
                          </div>
                        </td>

                        {/* RESIGNATION DATE */}
                        <td className="px-6 py-4">
                          <p className="font-medium text-gray-900">{record.resignationDate}</p>
                          <p className="text-xs text-gray-600 mt-1">
                            Reason: {record.reasonForExit}
                          </p>
                        </td>

                        {/* LAST WORKING DAY */}
                        <td className="px-6 py-4">
                          <p className="font-medium text-gray-900">{record.lastWorkingDay}</p>
                          <p className="text-xs text-gray-600 mt-1">
                            {record.severanceEligible ? '✓ Eligible for severance' : 'No severance'}
                          </p>
                        </td>

                        {/* EXIT STATUS */}
                        <td className="px-6 py-4">
                          {stageConfig && (
                            <div
                              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-medium text-sm ${stageConfig.color} ${stageConfig.textColor} border ${stageConfig.borderColor}`}
                            >
                              <stageConfig.icon size={14} />
                              {stageConfig.label}
                            </div>
                          )}
                        </td>

                        {/* ACTIONS */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 flex-wrap">
                            <button
                              onClick={() => handleViewExitProfile(record.id)}
                              className="px-3 py-1.5 text-sm font-medium text-orange-600 border border-orange-300 rounded-lg hover:bg-orange-50 transition-colors"
                              title="View exit profile"
                            >
                              View
                            </button>

                            {record.exitStatus === 'resignation_submitted' && (
                              <button
                                onClick={() => handleStartClearance(record.id)}
                                className="px-3 py-1.5 text-sm font-medium text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
                                title="Start exit clearance"
                              >
                                Clearance
                              </button>
                            )}

                            {record.exitStatus === 'clearance_pending' && (
                              <button
                                onClick={() => handleScheduleInterview(record.id)}
                                className="px-3 py-1.5 text-sm font-medium text-purple-600 border border-purple-300 rounded-lg hover:bg-purple-50 transition-colors"
                                title="Schedule exit interview"
                              >
                                Interview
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

        {/* WORKFLOW INFORMATION */}
        <div className="mt-8 p-6 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-gray-900 font-medium mb-2">👋 Exit Management Module</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            This module manages the complete employee exit process from resignation submission through
            final exit completion. Track notice periods, manage exit clearances, conduct exit interviews,
            and maintain detailed exit records. Each exit follows a 5-stage pipeline ensuring all
            formalities are completed in an organized manner.
          </p>
          <div className="mt-3 text-xs text-gray-600 space-y-1">
            <p>
              ✨ <strong>Future Enhancements:</strong> Knowledge transfer checklist, company asset
              return tracking, experience letter generation, exit interview questionnaire, final
              settlement calculations, exit clearance sign-off workflow, and exit analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExitMain;
