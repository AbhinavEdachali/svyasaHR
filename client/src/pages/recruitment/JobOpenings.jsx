import React, { useState } from 'react';
import { useRecruitment } from './context/RecruitmentContext';
import JobCard from '../../components/recruitment/JobCard';
import CreateJobModal from '../../components/recruitment/modals/CreateJobModal';
import { Plus, Search, Filter, X } from 'lucide-react';

const JobOpenings = () => {
  const { jobs, createJob, updateJob, closeJob, candidates } = useRecruitment();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Augment jobs with actual applicant counts directly from candidates context
  const augmentedJobs = jobs.map(j => ({
    ...j,
    applicantsCount: candidates.filter(c => c.jobId === j.id).length,
    newApplicants: candidates.filter(c => c.jobId === j.id && c.stage === 'Applied').length
  }));

  const filteredJobs = augmentedJobs.filter((job) => {
    const matchSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        job.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchDept = deptFilter === 'All' || job.department === deptFilter;
    const matchStatus = statusFilter === 'All' || job.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  const uniqueDepartments = Array.from(new Set(jobs.map(j => j.department)));

  const handleEdit = (id) => alert('Edit job modal to be implemented (future scope)');
  const handleHold = (id) => updateJob(id, { status: 'Paused' });

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Job Openings</h1>
          <p className="text-sm text-gray-500 mt-1">Manage active roles and track applicant pipelines.</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm shadow-orange-500/20"
        >
          <Plus size={18} />
          <span>Create New Job</span>
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-8 animate-fade-in-up md:sticky md:top-4 z-10" style={{animationDelay: '0.1s'}}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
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
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all cursor-pointer outline-none"
            >
              <option value="All">All Departments</option>
              {uniqueDepartments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all cursor-pointer outline-none"
            >
              <option value="All">All Statuses</option>
              {['Open', 'Paused', 'Closed', 'Filled'].map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          
          <div className="md:col-span-1 flex items-center justify-end">
            {(searchTerm || deptFilter !== 'All' || statusFilter !== 'All') && (
              <button 
                onClick={() => { setSearchTerm(''); setDeptFilter('All'); setStatusFilter('All'); }}
                className="text-gray-400 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Clear Filters"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* JOB CARDS LIST */}
      <div className="grid gap-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard 
              key={job.id} 
              job={job}
              onEdit={handleEdit}
              onHold={handleHold}
              onClose={closeJob}
            />
          ))
        ) : (
          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 text-gray-400">
              <Search size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No jobs found</h3>
            <p className="text-sm text-gray-500 mb-6">Adjust your search or create a new job opening.</p>
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="px-5 py-2 font-bold text-sm text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
            >
              Create New Job
            </button>
          </div>
        )}
      </div>

      <CreateJobModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onSubmit={createJob}
      />
    </div>
  );
};

export default JobOpenings;
