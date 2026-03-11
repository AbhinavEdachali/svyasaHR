/**
 * TrainingPrograms.jsx
 * 
 * TRAINING MODULE - TRAINING PROGRAMS PAGE
 * ========================================
 * This page displays all available training programs that can be assigned to employees.
 * 
 * WORKFLOW CONTEXT:
 * TrainingMain (overview)
 *   ↓
 * TrainingPrograms (THIS PAGE) - Browse and manage training programs
 *   ├→ View Program Details
 *   ├→ Assign Program to Employees
 *   └→ Edit Program Content
 * 
 * PAGE ROLE:
 * - Display all available training programs
 * - Show program details (name, category, duration, modules, status)
 * - Allow HR to view program content and structure
 * - Enable quick assignment of programs to trainees
 * - Support program creation and editing
 * 
 * FEATURES:
 * - List/Table view of all training programs
 * - Category filtering
 * - Status indicators (Active/Inactive)
 * - Quick action buttons (View, Assign, Edit)
 * - Program search functionality
 * - Create new program button
 * 
 * FUTURE ENHANCEMENTS (commented):
 * - Program modules and lessons structure
 * - Assessment and quiz setup
 * - Certification requirements
 * - Program analytics and completion rates
 * - Bulk program assignments
 * - Training material uploads
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  Users,
  CheckCircle,
  XCircle,
  Edit,
  Plus,
  Zap,
  Search,
  Filter,
  ArrowRight,
} from 'lucide-react';

/**
 * MOCK DATA: Available training programs
 * These programs can be assigned to new employees during training
 */
const mockTrainingPrograms = [
  {
    id: 1,
    name: 'Product Management Fundamentals',
    category: 'Product Management',
    description: 'Core concepts of product management, strategy, and roadmapping',
    duration: '2 weeks',
    durationDays: 14,
    status: 'active', // active, inactive
    modules: 5,
    assignedEmployees: 12,
    createdDate: '2024-11-15',
    updatedDate: '2025-01-20',
    instructor: 'John Smith',
    icon: '📊',
  },
  {
    id: 2,
    name: 'Advanced JavaScript & React',
    category: 'Engineering',
    description: 'Deep dive into modern JavaScript and React framework development',
    duration: '3 weeks',
    durationDays: 21,
    status: 'active',
    modules: 8,
    assignedEmployees: 28,
    createdDate: '2024-10-05',
    updatedDate: '2025-01-18',
    instructor: 'Sarah Chen',
    icon: '⚙️',
  },
  {
    id: 3,
    name: 'HR Compliance & Benefits',
    category: 'Human Resources',
    description: 'Comprehensive HR policies, compliance regulations, and benefits administration',
    duration: '1 week',
    durationDays: 7,
    status: 'active',
    modules: 4,
    assignedEmployees: 8,
    createdDate: '2024-12-01',
    updatedDate: '2025-01-22',
    instructor: 'Maria Garcia',
    icon: '📋',
  },
  {
    id: 4,
    name: 'Digital Marketing Strategy',
    category: 'Marketing',
    description: 'Modern digital marketing tactics, SEO, SEM, and social media strategies',
    duration: '2.5 weeks',
    durationDays: 17,
    status: 'active',
    modules: 6,
    assignedEmployees: 5,
    createdDate: '2024-11-20',
    updatedDate: '2025-01-15',
    instructor: 'Robert Chang',
    icon: '📱',
  },
  {
    id: 5,
    name: 'Data Analysis & SQL',
    category: 'Analytics',
    description: 'SQL fundamentals, data manipulation, and analytical techniques',
    duration: '3 weeks',
    durationDays: 21,
    status: 'active',
    modules: 7,
    assignedEmployees: 15,
    createdDate: '2024-09-10',
    updatedDate: '2025-01-19',
    instructor: 'David Kumar',
    icon: '📊',
  },
  {
    id: 6,
    name: 'UI/UX Design Principles',
    category: 'Design',
    description: 'User-centered design, wireframing, prototyping, and design systems',
    duration: '2 weeks',
    durationDays: 14,
    status: 'active',
    modules: 5,
    assignedEmployees: 3,
    createdDate: '2024-12-15',
    updatedDate: '2025-01-21',
    instructor: 'Rachel Green',
    icon: '🎨',
  },
  {
    id: 7,
    name: 'Leadership & Management',
    category: 'Leadership',
    description: 'Leadership skills, team management, and organizational development',
    duration: '4 weeks',
    durationDays: 28,
    status: 'inactive',
    modules: 9,
    assignedEmployees: 0,
    createdDate: '2024-08-20',
    updatedDate: '2024-12-10',
    instructor: 'Lisa Wong',
    icon: '👔',
  },
];

/**
 * PROGRAM CATEGORY COLORS
 */
const CATEGORY_COLORS = {
  'Product Management': { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  'Engineering': { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' },
  'Human Resources': { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
  'Marketing': { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-300' },
  'Analytics': { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-300' },
  'Design': { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300' },
  'Leadership': { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
};

export const TrainingPrograms = () => {
  const navigate = useNavigate();
  const [programs] = useState(mockTrainingPrograms);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  /**
   * GET UNIQUE CATEGORIES
   * For filtering purposes
   */
  const categories = useMemo(
    () => ['all', ...new Set(programs.map((p) => p.category))],
    [programs]
  );

  /**
   * FILTER PROGRAMS
   * Apply search, category, and status filters
   */
  const filteredPrograms = useMemo(() => {
    return programs.filter((program) => {
      const matchesSearch =
        searchTerm === '' ||
        program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        program.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        program.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = categoryFilter === 'all' || program.category === categoryFilter;

      const matchesStatus = statusFilter === 'all' || program.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [programs, searchTerm, categoryFilter, statusFilter]);

  /**
   * CALCULATE SUMMARY STATS
   */
  const stats = {
    totalPrograms: programs.length,
    activePrograms: programs.filter((p) => p.status === 'active').length,
    totalAssignments: programs.reduce((sum, p) => sum + p.assignedEmployees, 0),
    inactivePrograms: programs.filter((p) => p.status === 'inactive').length,
  };

  /**
   * HANDLERS
   */
  const handleCreateProgram = () => {
    alert('Create Training Program - Modal will open');
    // TODO: Open create program modal
  };

  const handleViewProgram = (programId) => {
    alert(`Viewing program ID: ${programId}`);
    // TODO: Navigate to program details page
  };

  const handleAssignProgram = (programId) => {
    alert(`Assign program ID: ${programId} to employees`);
    // TODO: Open assign program modal or navigate to assignment page
  };

  const handleEditProgram = (programId) => {
    alert(`Edit program ID: ${programId}`);
    // TODO: Navigate to program edit page
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 py-8">
        {/* PAGE HEADER */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Training Programs</h1>
            <p className="text-gray-600 text-lg mt-2">
              Browse and manage training programs available for employees
            </p>
          </div>
          <button
            onClick={handleCreateProgram}
            className="px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
          >
            <Plus size={20} />
            Create Program
          </button>
        </div>

        {/* SUMMARY STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">Total Programs</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalPrograms}</p>
          </div>
          <div className="bg-white border border-green-200 rounded-lg p-4 shadow-sm">
            <p className="text-green-600 text-sm font-medium">Active Programs</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.activePrograms}</p>
          </div>
          <div className="bg-white border border-blue-200 rounded-lg p-4 shadow-sm">
            <p className="text-blue-600 text-sm font-medium">Total Assignments</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.totalAssignments}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">Inactive Programs</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.inactivePrograms}</p>
          </div>
        </div>

        {/* FILTERS AND SEARCH */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* SEARCH */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Programs
              </label>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            {/* CATEGORY FILTER */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* STATUS FILTER */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* TRAINING PROGRAMS LIST */}
        <div className="space-y-4">
          {filteredPrograms.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg p-12 text-center shadow-sm">
              <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium">No training programs found</p>
              <p className="text-gray-500 text-sm mt-1">
                Try adjusting your filters or create a new program
              </p>
            </div>
          ) : (
            filteredPrograms.map((program) => {
              const categoryColor = CATEGORY_COLORS[program.category] || CATEGORY_COLORS['Engineering'];
              const statusIcon = program.status === 'active' ? CheckCircle : XCircle;
              const StatusIcon = statusIcon;

              return (
                <div
                  key={program.id}
                  className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center mb-4">
                    {/* PROGRAM INFO */}
                    <div className="md:col-span-2">
                      <div className="flex items-start gap-3">
                        <div className="text-3xl">{program.icon}</div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900">{program.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{program.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* CATEGORY BADGE */}
                    <div>
                      <div
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${categoryColor.bg} ${categoryColor.text} border ${categoryColor.border}`}
                      >
                        {program.category}
                      </div>
                    </div>

                    {/* DURATION */}
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase">Duration</p>
                      <p className="text-sm font-medium text-gray-900 mt-1 flex items-center gap-1">
                        <Clock size={14} /> {program.duration}
                      </p>
                    </div>

                    {/* STATUS */}
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase">Status</p>
                      <div
                        className={`flex items-center gap-1 mt-1 font-medium text-sm ${
                          program.status === 'active'
                            ? 'text-green-700'
                            : 'text-gray-600'
                        }`}
                      >
                        <StatusIcon size={14} />
                        {program.status === 'active' ? 'Active' : 'Inactive'}
                      </div>
                    </div>

                    {/* ASSIGNED COUNT */}
                    <div>
                      <p className="text-xs font-semibold text-gray-600 uppercase">Assigned</p>
                      <p className="text-sm font-medium text-gray-900 mt-1 flex items-center gap-1">
                        <Users size={14} /> {program.assignedEmployees}
                      </p>
                    </div>
                  </div>

                  {/* PROGRAM DETAILS */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">
                        <strong>Modules:</strong> {program.modules}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">
                        <strong>Instructor:</strong> {program.instructor}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600">
                        <strong>Updated:</strong> {program.updatedDate}
                      </p>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleViewProgram(program.id)}
                      className="px-4 py-2 text-sm font-medium text-orange-600 border border-orange-300 rounded-lg hover:bg-orange-50 transition-colors"
                    >
                      View Program
                    </button>
                    <button
                      onClick={() => handleAssignProgram(program.id)}
                      disabled={program.status !== 'active'}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${
                        program.status === 'active'
                          ? 'bg-green-100 text-green-700 border border-green-300 hover:bg-green-200'
                          : 'bg-gray-100 text-gray-600 border border-gray-300 cursor-not-allowed'
                      }`}
                    >
                      <Zap size={14} />
                      Assign Program
                    </button>
                    <button
                      onClick={() => handleEditProgram(program.id)}
                      className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-1"
                    >
                      <Edit size={14} />
                      Edit
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* INFO BOX */}
        <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-gray-900 font-medium mb-2">📚 Training Programs Overview</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            Training programs are standardized learning paths designed for specific roles and
            departments. Each program contains structured modules, learning materials, and
            assessments. Use the "Assign Program" button to assign training to new employees or
            trainees. Edit programs to update content, modules, or requirements.
          </p>
          <div className="mt-3 text-xs text-gray-600 space-y-1">
            <p>
              ✨ <strong>Future Enhancements:</strong> Training modules and lessons builder,
              assessment and quiz setup, certification requirements, completion tracking, and
              training effectiveness analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingPrograms;
