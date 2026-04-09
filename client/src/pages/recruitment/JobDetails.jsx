import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecruitment, pipelineStages } from './context/RecruitmentContext';
import CandidateTable from '../../components/recruitment/CandidateTable';
import { ArrowLeft, Briefcase, MapPin, DollarSign, Calendar as CalendarIcon } from 'lucide-react';

const JobDetails = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { jobs, candidates, moveCandidateStage } = useRecruitment();
  
  const [activeTab, setActiveTab] = useState('applicants');

  const job = jobs.find(j => j.id === parseInt(jobId));
  const jobCandidates = candidates.filter(c => c.jobId === parseInt(jobId));

  if (!job) return <div className="p-8 text-center text-gray-500">Job not found</div>;

  const pipelineStats = pipelineStages.map(stage => ({
    stage,
    count: jobCandidates.filter(c => c.stage === stage).length,
    color: stage === 'Hired' ? 'bg-green-500' : stage === 'Rejected' ? 'bg-red-500' : 'bg-orange-500'
  }));

  const getStatusBadge = (status) => {
    const styles = {
      'Open': 'bg-green-50 text-green-700 border-green-200',
      'Paused': 'bg-yellow-50 text-yellow-700 border-yellow-200',
      'Closed': 'bg-gray-50 text-gray-600 border-gray-200',
      'Filled': 'bg-blue-50 text-blue-700 border-blue-200',
    };
    return (
      <span className={`px-2.5 py-1 text-xs font-bold rounded border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen">
      
      {/* HEADER SECTION */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 sticky top-0 z-10">
        <button
          onClick={() => navigate('/recruitment/jobs')}
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-orange-600 transition-colors mb-4 w-max"
        >
          <ArrowLeft size={16} />
          Back to Job Openings
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{job.title}</h1>
              {getStatusBadge(job.status)}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium mt-3">
              <div className="flex items-center gap-1.5"><Briefcase size={16} className="text-gray-400" /> {job.department}</div>
              <div className="flex items-center gap-1.5"><MapPin size={16} className="text-gray-400" /> {job.location} • {job.type}</div>
              <div className="flex items-center gap-1.5"><DollarSign size={16} className="text-gray-400" /> {job.salary}</div>
              <div className="flex items-center gap-1.5"><CalendarIcon size={16} className="text-gray-400" /> Posted: {new Date(job.postedDate).toLocaleDateString()}</div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button onClick={() => navigate('/recruitment/candidates')} className="px-4 py-2 bg-orange-50 text-orange-600 hover:bg-orange-100 font-bold rounded-lg transition-colors text-sm border border-orange-200">
              View Board
            </button>
            <button className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold rounded-lg transition-colors text-sm border border-gray-200">
              Edit Job
            </button>
          </div>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-6 mt-8 -mb-6">
          {['applicants', 'pipeline', 'details'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-bold capitalize transition-colors border-b-2 ${activeTab === tab ? 'text-orange-600 border-orange-500' : 'text-gray-500 border-transparent hover:text-gray-700'}`}
            >
              {tab} {tab === 'applicants' && `(${jobCandidates.length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8 max-w-7xl mx-auto animate-fade-in-up">
        
        {activeTab === 'pipeline' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center min-h-[400px]">
            <h2 className="text-lg font-bold text-gray-900 mb-12">Job Pipeline Overview</h2>
            <div className="flex items-center justify-center gap-2 max-w-4xl mx-auto flex-wrap">
              {pipelineStats.map((stat, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center">
                    <div className={`w-16 h-16 rounded-full text-white flex items-center justify-center text-xl font-bold shadow-md mb-3 ring-4 ring-white z-10 ${stat.color}`}>
                      {stat.count}
                    </div>
                    <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">{stat.stage}</span>
                  </div>
                  {idx < pipelineStats.length - 1 && (
                    <div className="w-12 h-1 bg-gray-200 rounded-full -mt-8" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'applicants' && (
          <CandidateTable candidates={jobCandidates} onStageChange={moveCandidateStage} />
        )}

        {activeTab === 'details' && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-3xl">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Job Description</h3>
            <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">
              {job.description || "No description provided."}
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default JobDetails;
