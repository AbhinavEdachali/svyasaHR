import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight, ChevronLeft, User, Briefcase, Filter, Clock, AlertCircle, Users
} from 'lucide-react';

const INTERVIEW_STAGES = [
  {
    id: 'screening',
    name: 'Screening',
    description: 'HR screening',
    color: 'bg-blue-50',
    borderColor: 'border-blue-100',
    badgeColor: 'bg-blue-100 text-blue-700',
    icon: '📋'
  },
  {
    id: 'technical',
    name: 'Technical Interview',
    description: 'Technical assessment',
    color: 'bg-purple-50',
    borderColor: 'border-purple-100',
    badgeColor: 'bg-purple-100 text-purple-700',
    icon: '💻'
  },
  {
    id: 'task',
    name: 'Task/Assignment',
    description: 'Practical assignment',
    color: 'bg-yellow-50',
    borderColor: 'border-yellow-100',
    badgeColor: 'bg-yellow-100 text-yellow-700',
    icon: '✍️'
  },
  {
    id: 'hr',
    name: 'HR Interview',
    description: 'HR round',
    color: 'bg-green-50',
    borderColor: 'border-green-100',
    badgeColor: 'bg-green-100 text-green-700',
    icon: '👥'
  },
  {
    id: 'final',
    name: 'Final Review',
    description: 'Management review',
    color: 'bg-orange-50',
    borderColor: 'border-orange-100',
    badgeColor: 'bg-orange-100 text-orange-700',
    icon: '⭐'
  }
];

const mockPipelineData = [
  { id: 1, name: 'Sarah Johnson', jobApplied: 'Frontend Developer', stage: 'screening', jobId: 1, daysInStage: 3, avatar: '👩‍💼' },
  { id: 4, name: 'Michael Rodriguez', jobApplied: 'Frontend Developer', stage: 'screening', jobId: 1, daysInStage: 5, avatar: '👨‍💼' },
  { id: 2, name: 'Alex Chen', jobApplied: 'Frontend Developer', stage: 'technical', jobId: 1, daysInStage: 7, avatar: '👨‍💻' },
  { id: 6, name: 'James Wilson', jobApplied: 'Frontend Developer', stage: 'technical', jobId: 1, daysInStage: 2, avatar: '👨‍💼' },
  { id: 3, name: 'Emma Davis', jobApplied: 'UI/UX Designer', stage: 'task', jobId: 2, daysInStage: 4, avatar: '👩‍🎨' },
  { id: 5, name: 'Priya Patel', jobApplied: 'Frontend Developer', stage: 'task', jobId: 1, daysInStage: 6, avatar: '👩‍💻' },
  { id: 7, name: 'David Lee', jobApplied: 'Backend Engineer', stage: 'hr', jobId: 3, daysInStage: 1, avatar: '👨‍💼' },
  { id: 8, name: 'Jessica Brown', jobApplied: 'Senior Developer', stage: 'final', jobId: 1, daysInStage: 2, avatar: '👩‍💼' },
  { id: 9, name: 'Robert Taylor', jobApplied: 'Backend Engineer', stage: 'final', jobId: 3, daysInStage: 3, avatar: '👨‍💻' }
];

const InterviewPipeline = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState(mockPipelineData);
  const [filterJob, setFilterJob] = useState('all');
  const [highlightedCandidateId, setHighlightedCandidateId] = useState(null);

  const filteredCandidates = useMemo(() => {
    if (filterJob === 'all') return candidates;
    return candidates.filter(c => c.jobId === parseInt(filterJob));
  }, [candidates, filterJob]);

  const uniqueJobs = useMemo(() => {
    return Array.from(new Set(candidates.map(c => c.jobId)));
  }, [candidates]);

  const getJobName = (jobId) => {
    const jobNames = { 1: 'Frontend Developer', 2: 'UI/UX Designer', 3: 'Backend Engineer' };
    return jobNames[jobId] || 'Unknown Role';
  };

  const handleMoveToNextStage = (candidateId) => {
    const candidate = candidates.find(c => c.id === candidateId);
    if (!candidate) return;

    const stages = INTERVIEW_STAGES.map(s => s.id);
    const currentIndex = stages.indexOf(candidate.stage);

    if (currentIndex < stages.length - 1) {
      const newStage = stages[currentIndex + 1];
      setCandidates(candidates.map(c =>
        c.id === candidateId ? { ...c, stage: newStage, daysInStage: 0 } : c
      ));
      setHighlightedCandidateId(candidateId);
      setTimeout(() => setHighlightedCandidateId(null), 2000);
    }
  };

  const handleMoveToPreviousStage = (candidateId) => {
    const candidate = candidates.find(c => c.id === candidateId);
    if (!candidate) return;

    const stages = INTERVIEW_STAGES.map(s => s.id);
    const currentIndex = stages.indexOf(candidate.stage);

    if (currentIndex > 0) {
      const newStage = stages[currentIndex - 1];
      setCandidates(candidates.map(c =>
        c.id === candidateId ? { ...c, stage: newStage, daysInStage: 0 } : c
      ));
      setHighlightedCandidateId(candidateId);
      setTimeout(() => setHighlightedCandidateId(null), 2000);
    }
  };

  const isSlaBreach = (daysInStage) => daysInStage > 7;

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen">
      {/* HEADER SECTION */}
      <div className="bg-white px-8 py-6 border-b border-gray-100 sticky top-0 z-20">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Interview Pipeline</h1>
            <p className="text-gray-500 text-sm mt-1 font-medium">Track candidates across interview stages</p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-3xl font-bold text-orange-600 tracking-tight">{filteredCandidates.length}</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Active Candidates</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-400" />
            <span className="text-sm font-semibold text-gray-700">Filter by Job:</span>
          </div>
          <select
            value={filterJob}
            onChange={(e) => setFilterJob(e.target.value)}
            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium appearance-none min-w-[200px]"
            style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.75rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.25em 1.25em' }}
          >
            <option value="all">All Roles</option>
            {uniqueJobs.map(jobId => (
              <option key={jobId} value={jobId}>{getJobName(jobId)}</option>
            ))}
          </select>
        </div>
      </div>

      {/* PIPELINE SECTION */}
      <div className="p-8">
        {filteredCandidates.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-16 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <Users size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Candidates in Pipeline</h3>
            <p className="text-sm text-gray-500 mb-6">There are no candidates matching your filter. Go to the Applicants page to move candidates into the interview pipeline.</p>
            <button
              onClick={() => navigate('/recruitment/jobs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold text-sm shadow-sm"
            >
              <Briefcase size={16} />
              Go to Job Openings
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto pb-4 hide-scrollbar">
            <div className="flex gap-6 min-w-max items-start">
              {INTERVIEW_STAGES.map((stage) => {
                const stageCandidates = filteredCandidates.filter(c => c.stage === stage.id);
                return (
                  <div key={stage.id} className="w-[320px] shrink-0 flex flex-col max-h-[calc(100vh-240px)]">

                    {/* Column Header */}
                    <div className={`${stage.color} border ${stage.borderColor} rounded-t-xl p-4 sticky top-0 z-10`}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{stage.icon}</span>
                          <h3 className="text-sm font-bold text-gray-900">{stage.name}</h3>
                        </div>
                        <div className={`${stage.badgeColor} px-2.5 py-0.5 rounded-full text-xs font-bold leading-5`}>
                          {stageCandidates.length}
                        </div>
                      </div>
                      <p className="text-xs font-medium text-gray-500">{stage.description}</p>
                    </div>

                    {/* Column Body */}
                    <div className="bg-gray-50/50 border-x border-b border-gray-100 rounded-b-xl p-3 flex-1 overflow-y-auto space-y-3 min-h-[150px]">
                      {stageCandidates.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-8">
                          <AlertCircle size={20} className="text-gray-300 mb-2" />
                          <p className="text-xs font-medium text-gray-400">No candidates</p>
                        </div>
                      ) : (
                        stageCandidates.map((candidate) => (
                          <div
                            key={candidate.id}
                            className={`bg-white p-4 rounded-lg border shadow-sm transition-all group ${highlightedCandidateId === candidate.id
                              ? 'border-orange-500 ring-2 ring-orange-500/10'
                              : 'border-gray-100 hover:border-orange-200 hover:shadow-md'
                              }`}
                          >
                            <div className="flex items-start gap-3 mb-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center shadow-sm text-lg border border-gray-100">
                                {candidate.avatar}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4
                                  onClick={() => navigate(`/recruitment/candidates/${candidate.id}`)}
                                  className="text-sm font-bold text-gray-900 truncate hover:text-orange-600 transition-colors cursor-pointer"
                                  title={candidate.name}
                                >
                                  {candidate.name}
                                </h4>
                                <p className="text-xs font-medium text-gray-500 truncate" title={candidate.jobApplied}>
                                  {candidate.jobApplied}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mb-4 px-3 py-1.5 bg-gray-50 rounded-md w-max">
                              <Clock size={12} className={isSlaBreach(candidate.daysInStage) ? 'text-red-500' : 'text-gray-400'} />
                              <span className={`text-xs font-semibold ${isSlaBreach(candidate.daysInStage) ? 'text-red-600' : 'text-gray-600'}`}>
                                {candidate.daysInStage} days
                              </span>
                              {isSlaBreach(candidate.daysInStage) && (
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500" title="SLA Breach" />
                              )}
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={() => handleMoveToPreviousStage(candidate.id)}
                                disabled={stage.id === 'screening'}
                                className={`flex-1 flex items-center justify-center py-1.5 rounded transition-colors ${stage.id === 'screening'
                                  ? 'opacity-0 cursor-default'
                                  : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600 border border-gray-100'
                                  }`}
                              >
                                <ChevronLeft size={16} />
                              </button>

                              <button
                                onClick={() => handleMoveToNextStage(candidate.id)}
                                disabled={stage.id === 'final'}
                                className={`flex-1 flex items-center justify-center py-1.5 rounded font-medium text-xs transition-colors ${stage.id === 'final'
                                  ? 'opacity-0 cursor-default'
                                  : 'bg-orange-50 text-orange-600 hover:bg-orange-100 border border-orange-100'
                                  }`}
                              >
                                Move <ChevronRight size={14} className="ml-0.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewPipeline;
