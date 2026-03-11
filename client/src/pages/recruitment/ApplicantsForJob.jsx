import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Search, Filter, MapPin, User, Users, Mail, Briefcase, Calendar, ChevronRight, Download, MoreVertical, X } from 'lucide-react';

const ApplicantsForJob = () => {
  const navigate = useNavigate();
  const { jobId } = useParams();
  
  const [loading, setLoading] = useState(true);
  
  // MOCK: Job Details
  const [jobData, setJobData] = useState(null);
  
  // MOCK: Applicants
  const [applicants, setApplicants] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); 
  const [experienceFilter, setExperienceFilter] = useState('all'); 

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setJobData({
        id: parseInt(jobId) || 1,
        title: 'Senior Frontend Developer',
        department: 'Engineering',
        location: 'Remote',
        status: 'Active',
      });
      
      setApplicants([
         {
          id: 101,
          name: 'Sarah Johnson',
          email: 'sarah.j@example.com',
          experience: '5 years',
          experienceYears: 5,
          appliedDate: '2026-03-08',
          status: 'new',
          matchScore: 92,
          skills: ['React', 'TypeScript', 'Tailwind']
        },
        {
          id: 102,
          name: 'Alex Chen',
          email: 'alex.chen@example.com',
          experience: '8 years',
          experienceYears: 8,
          appliedDate: '2026-03-07',
          status: 'shortlisted',
          matchScore: 88,
          skills: ['Vue', 'JavaScript', 'Node.js']
        },
        {
          id: 103,
          name: 'Emma Davis',
          email: 'edavis@example.com',
          experience: '2 years',
          experienceYears: 2,
          appliedDate: '2026-03-05',
          status: 'rejected',
          matchScore: 45,
          skills: ['HTML', 'CSS', 'jQuery']
        },
        {
          id: 104,
          name: 'Michael Rodriguez',
          email: 'm.rodriguez@example.com',
          experience: '4 years',
          experienceYears: 4,
          appliedDate: '2026-03-09',
          status: 'new',
          matchScore: 78,
          skills: ['React', 'Redux', 'SASS']
        },
        {
          id: 105,
          name: 'Priya Patel',
          email: 'priya.p@example.com',
          experience: '6 years',
          experienceYears: 6,
          appliedDate: '2026-03-10',
          status: 'shortlisted',
          matchScore: 95,
          skills: ['React', 'Next.js', 'Framer Motion']
        }
      ]);
      setLoading(false);
    }, 600);
  }, [jobId]);

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      const matchesSearch = searchTerm === '' || 
        applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        applicant.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || applicant.status === statusFilter;

      let matchesExperience = true;
      if (experienceFilter !== 'all') {
        if (experienceFilter === '0-2') matchesExperience = applicant.experienceYears <= 2;
        if (experienceFilter === '3-5') matchesExperience = applicant.experienceYears > 2 && applicant.experienceYears <= 5;
        if (experienceFilter === '5+') matchesExperience = applicant.experienceYears > 5;
      }

      return matchesSearch && matchesStatus && matchesExperience;
    });
  }, [applicants, searchTerm, statusFilter, experienceFilter]);

  const handleBackToJobs = () => navigate('/recruitment/jobs');
  const handleViewProfile = (applicantId) => navigate(`/recruitment/candidates/${applicantId}`);

  const handleStatusChange = (applicantId, newStatus) => {
    setApplicants(applicants.map(app =>
      app.id === applicantId ? { ...app, status: newStatus } : app
    ));
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'new':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'shortlisted':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setExperienceFilter('all');
  };

  if (loading) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center min-h-screen bg-gray-50/50">
        <div className="flex flex-col items-center gap-4 text-orange-500 animate-pulse">
          <Users size={32} />
          <p className="text-sm font-medium text-gray-500">Loading Candidates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen">
      
      {/* HEADER SECTION */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 sticky top-0 z-10">
        <button
          onClick={handleBackToJobs}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-orange-600 transition-colors mb-4"
        >
          <ArrowLeft size={16} />
          Back to Job Openings
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{jobData?.title}</h1>
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-green-50 text-green-700 border border-green-200 rounded-full">
                {jobData?.status}
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-1.5">
                <Briefcase size={16} className="text-gray-400" />
                {jobData?.department}
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={16} className="text-gray-400" />
                {jobData?.location}
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-7xl mx-auto">
        
        {/* METRICS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Applicants', value: applicants.length, color: 'text-gray-900' },
            { label: 'New Reviews', value: applicants.filter(a => a.status === 'new').length, color: 'text-blue-600' },
            { label: 'Shortlisted', value: applicants.filter(a => a.status === 'shortlisted').length, color: 'text-green-600' },
            { label: 'Rejected', value: applicants.filter(a => a.status === 'rejected').length, color: 'text-gray-400' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col">
              <span className="text-sm font-medium text-gray-500 mb-1">{stat.label}</span>
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            </div>
          ))}
        </div>

        {/* FILTER & SEARCH */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search candidates by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all appearance-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                className="w-full px-4 py-2 bg-gray-50/50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all appearance-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
              >
                <option value="all">All Experience Levels</option>
                <option value="0-2">0 - 2 Years</option>
                <option value="3-5">3 - 5 Years</option>
                <option value="5+">5+ Years</option>
              </select>
            </div>
            <div className="md:col-span-1 flex items-center justify-end">
               {(searchTerm || statusFilter !== 'all' || experienceFilter !== 'all') && (
                 <button onClick={clearFilters} className="text-gray-400 hover:text-gray-600 transition-colors p-2" title="Clear Filters">
                   <X size={20} />
                 </button>
               )}
            </div>
          </div>
        </div>

        {/* CANDIDATES TABLE */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {filteredApplicants.length === 0 ? (
             <div className="p-16 text-center flex flex-col items-center justify-center">
               <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-400">
                 <Search size={32} />
               </div>
               <h3 className="text-lg font-bold text-gray-900 mb-2">No Candidates Found</h3>
               <p className="text-sm text-gray-500 mb-6">No applicants match your current filter criteria.</p>
               <button onClick={clearFilters} className="px-4 py-2 font-medium text-sm text-orange-600 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                 Reset Filters
               </button>
             </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Candidate Profile</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Experience</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Match Score</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredApplicants.map((applicant) => (
                  <tr key={applicant.id} className="hover:bg-orange-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-orange-700 font-bold shadow-sm">
                          {applicant.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors cursor-pointer" onClick={() => handleViewProfile(applicant.id)}>
                            {applicant.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">{applicant.email}</div>
                          <div className="flex gap-1 mt-1.5">
                            {applicant.skills.slice(0, 2).map((skill, i) => (
                              <span key={i} className="text-[10px] font-medium px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded">{skill}</span>
                            ))}
                            {applicant.skills.length > 2 && <span className="text-[10px] font-medium px-1.5 py-0.5 bg-gray-50 text-gray-400 rounded">+{applicant.skills.length - 2}</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{applicant.experience}</div>
                      <div className="text-xs text-gray-400 mt-1">Applied: {new Date(applicant.appliedDate).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${applicant.matchScore > 80 ? 'bg-green-400' : applicant.matchScore > 60 ? 'bg-yellow-400' : 'bg-red-400'}`}
                            style={{ width: `${applicant.matchScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-gray-700">{applicant.matchScore}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded border ${getStatusBadge(applicant.status)}`}>
                        {applicant.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 text-sm">
                        {applicant.status !== 'rejected' && applicant.status !== 'shortlisted' && (
                          <button 
                            onClick={() => handleStatusChange(applicant.id, 'shortlisted')}
                            className="font-semibold text-green-600 hover:bg-green-50 px-3 py-1.5 rounded-lg transition-colors"
                          >
                            Shortlist
                          </button>
                        )}
                        {applicant.status !== 'rejected' && (
                          <button 
                            onClick={() => handleStatusChange(applicant.id, 'rejected')}
                            className="font-semibold text-gray-400 hover:text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
                          >
                            Reject
                          </button>
                        )}
                        <button onClick={() => handleViewProfile(applicant.id)} className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors">
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
};

export default ApplicantsForJob;
