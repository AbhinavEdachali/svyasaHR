import React, { useState } from 'react';
import { useRecruitment, pipelineStages } from './context/RecruitmentContext';
import PipelineColumn from '../../components/recruitment/PipelineColumn';
import { Filter } from 'lucide-react';

const CandidatePipeline = () => {
  const { candidates, jobs, moveCandidateStage } = useRecruitment();
  const [filterJob, setFilterJob] = useState('all');

  const filteredCandidates = filterJob === 'all' 
    ? candidates 
    : candidates.filter(c => c.jobId === parseInt(filterJob));

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen flex flex-col">
      {/* HEADER SECTION */}
      <div className="bg-white px-8 py-6 border-b border-gray-100 z-20">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 animate-fade-in-up">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Candidate Pipeline</h1>
            <p className="text-gray-500 text-sm mt-1 font-medium">Drag and drop candidates across stages.</p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-3xl font-bold text-orange-600 tracking-tight">{filteredCandidates.length}</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Active Candidates</span>
          </div>
        </div>

        <div className="flex items-center gap-4 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-400" />
            <span className="text-sm font-semibold text-gray-700">Filter by Job:</span>
          </div>
          <select
            value={filterJob}
            onChange={(e) => setFilterJob(e.target.value)}
            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium appearance-none min-w-[200px]"
          >
            <option value="all">All Roles</option>
            {jobs.map(job => (
              <option key={job.id} value={job.id}>{job.title}</option>
            ))}
          </select>
        </div>
      </div>

      {/* PIPELINE SECTION */}
      <div className="px-8 py-6 flex-1 overflow-x-auto hide-scrollbar animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <div className="flex gap-6 min-w-max h-full items-start">
          {pipelineStages.map((stage) => (
            <PipelineColumn
              key={stage}
              phase={stage}
              candidates={filteredCandidates.filter(c => c.stage === stage)}
              onDropCandidate={moveCandidateStage}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CandidatePipeline;
