import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiBriefcase,
  FiPlus,
  FiUsers,
  FiEdit2,
  FiPause,
  FiX,
  FiSearch,
  FiFilter,
  FiChevronRight,
  FiMoreVertical,
  FiMapPin,
  FiClock,
  FiDollarSign,
  FiPlay
} from 'react-icons/fi';

const JobOpenings = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [activeDropdown, setActiveDropdown] = useState(null);

  // --- MOCK DATA ---
  // To be replaced with actual API calls via useEffect
  const [jobsData, setJobsData] = useState([]);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setJobsData([
        {
          id: 1,
          title: 'Senior Frontend Developer',
          department: 'Engineering',
          type: 'Full-time',
          location: 'Remote',
          salary: '₹12L - ₹15L',
          status: 'Open',
          applicants: 45,
          newApplicants: 12,
          postedDate: '2 days ago',
        },
        {
          id: 2,
          title: 'UI/UX Designer',
          department: 'Design',
          type: 'Full-time',
          location: 'New York, NY',
          salary: '₹9L - ₹11L',
          status: 'Open',
          applicants: 128,
          newApplicants: 34,
          postedDate: '1 week ago',
        },
        {
          id: 3,
          title: 'Backend Node.js Engineer',
          department: 'Engineering',
          type: 'Full-time',
          location: 'San Francisco, CA',
          salary: '₹13L - ₹16L',
          status: 'Open',
          applicants: 22,
          newApplicants: 5,
          postedDate: '3 days ago',
        },
        {
          id: 4,
          title: 'Technical Content Writer',
          department: 'Marketing',
          type: 'Contract',
          location: 'Remote',
          salary: '₹500/hr',
          status: 'On Hold',
          applicants: 85,
          newApplicants: 0,
          postedDate: '2 weeks ago',
        },
        {
          id: 5,
          title: 'HR Business Partner',
          department: 'Human Resources',
          type: 'Full-time',
          location: 'Chicago, IL',
          salary: '₹8.5L - ₹10.5L',
          status: 'Closed',
          applicants: 215,
          newApplicants: 0,
          postedDate: '1 month ago',
        },
      ]);
      setLoading(false);
    }, 600);
  }, []);

  const departments = ['All', 'Engineering', 'Design', 'Marketing', 'Human Resources'];
  const statuses = ['All', 'Open', 'On Hold', 'Closed'];

  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'All' || job.department === filterDepartment;
    const matchesStatus = filterStatus === 'All' || job.status === filterStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const StatusBadge = ({ status }) => {
    const styles = {
      'Open': 'bg-green-50 text-green-700 border-green-200',
      'On Hold': 'bg-yellow-50 text-yellow-700 border-yellow-200',
      'Closed': 'bg-gray-50 text-gray-600 border-gray-200',
    };
    return (
      <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center animate-pulse min-h-screen bg-gray-50/50">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <FiBriefcase size={32} className="animate-pulse" />
          <p className="text-sm font-medium text-gray-500">Loading Jobs Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Job Openings</h1>
          <p className="text-sm text-gray-500 mt-1">Manage active roles and track applicant pipelines.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm shadow-orange-500/20">
          <FiPlus size={18} />
          <span>Create New Job</span>
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          <div className="md:col-span-6 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by job title or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all cursor-pointer appearance-none"
              style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em', paddingRight: '2.5rem' }}
            >
              <option value="All" disabled className="text-gray-400">Filter by Department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept === 'All' ? 'All Departments' : dept}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all cursor-pointer appearance-none"
              style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em', paddingRight: '2.5rem' }}
            >
              <option value="All" disabled className="text-gray-400">Filter by Status</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{status === 'All' ? 'All Statuses' : status}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* JOB CARDS LIST */}
      {filteredJobs.length > 0 ? (
        <div className="grid gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-orange-200 transition-all group relative overflow-hidden"
            >
              {/* Left Accent Bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${job.status === 'Open' ? 'bg-green-400' : job.status === 'On Hold' ? 'bg-yellow-400' : 'bg-gray-300'}`}></div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pl-4">
                
                {/* Left: Primary Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors cursor-pointer">
                      {job.title}
                    </h3>
                    <StatusBadge status={job.status} />
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <FiBriefcase className="text-gray-400" />
                      <span className="font-medium text-gray-700">{job.department}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiMapPin className="text-gray-400" />
                      <span>{job.location} <span className="text-gray-300 mx-1">•</span> {job.type}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiDollarSign className="text-gray-400" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <FiClock />
                      <span>Posted {job.postedDate}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Metrics & Actions */}
                <div className="flex items-center gap-8 border-t md:border-t-0 pt-4 md:pt-0 border-gray-100">
                  
                  {/* Applicant Stats */}
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 text-2xl font-bold text-gray-900">
                      <FiUsers className="text-gray-400" size={20} />
                      {job.applicants}
                    </div>
                    <span className="text-xs font-medium text-gray-500">Total Applicants</span>
                    {job.newApplicants > 0 && (
                      <span className="mt-1 inline-block px-2 text-[10px] font-bold uppercase tracking-wider text-white bg-orange-500 rounded-md">
                        {job.newApplicants} New
                      </span>
                    )}
                  </div>

                  {/* Actions Divider */}
                  <div className="hidden md:block w-px h-12 bg-gray-100"></div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/recruitment/jobs/${job.id}/applicants`)}
                      className="px-4 py-2 bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white rounded-lg transition-colors text-sm font-semibold flex items-center gap-2"
                    >
                      View Candidates
                      <FiChevronRight size={16} />
                    </button>
                    
                    {/* Options Menu */}
                    <div className="relative">
                      <button 
                        onClick={() => setActiveDropdown(activeDropdown === job.id ? null : job.id)}
                        onBlur={() => setTimeout(() => setActiveDropdown(null), 150)}
                        className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      >
                        <FiMoreVertical size={20} />
                      </button>

                      {activeDropdown === job.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg shadow-gray-200/50 py-2 z-20">
                          <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
                            <FiEdit2 size={14} className="text-gray-400" /> Edit Job Details
                          </button>
                          <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
                            <FiPause size={14} className="text-gray-400" /> Put on Hold
                          </button>
                          <div className="h-px bg-gray-100 my-1 text-gray-300"></div>
                          <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium transition-colors">
                            <FiX size={14} className="text-red-500" /> Close Job
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 text-gray-400">
            <FiSearch size={32} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No jobs matched your search</h3>
          <p className="text-sm text-gray-500 mb-6 max-w-sm">
            We couldn't find any job openings matching "{searchTerm}" in the selected filters.
          </p>
          <button 
            onClick={() => { setSearchTerm(''); setFilterDepartment('All'); setFilterStatus('All'); }}
            className="px-4 py-2 font-medium text-sm text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}

    </div>
  );
};

export default JobOpenings;
