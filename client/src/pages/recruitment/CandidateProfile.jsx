import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecruitment, pipelineStages } from './context/RecruitmentContext';
import { 
  ArrowLeft, Mail, Phone, Briefcase, FileText, Download, Eye, 
  MapPin, User, ChevronRight, CheckCircle, Clock 
} from 'lucide-react';

const CandidateProfile = () => {
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const { candidates, moveCandidateStage, updateCandidateScore } = useRecruitment();
  
  const candidate = candidates.find(c => c.id === parseInt(candidateId));
  const [activeTab, setActiveTab] = useState('overview');

  if (!candidate) return <div className="p-8 text-center text-gray-500">Candidate not found</div>;

  const handleScoreChange = (category, value) => {
    updateCandidateScore(candidate.id, { [category]: parseInt(value) || 0 });
  };

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    if (score > 0) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-gray-500 bg-gray-50 border-gray-200';
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen">
      {/* HEADER SECTION */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 sticky top-0 z-10 animate-fade-in-up">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-orange-600 transition-colors mb-4 w-max"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-orange-700 font-bold text-2xl shadow-sm border border-orange-200">
              {candidate.avatar || candidate.name.substring(0,2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{candidate.name}</h1>
                <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded border bg-blue-50 text-blue-700 border-blue-200">
                  {candidate.stage}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
                <div className="flex items-center gap-1.5"><Briefcase size={16} className="text-gray-400" /> {candidate.jobApplied}</div>
                <div className="flex items-center gap-1.5"><MapPin size={16} className="text-gray-400" /> Remote Base</div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 items-center">
            <select 
              value={candidate.stage} 
              onChange={(e) => moveCandidateStage(candidate.id, e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-orange-500/20 cursor-pointer font-semibold"
            >
              {pipelineStages.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={() => navigate('/recruitment/interviews')} className="px-4 py-2 bg-orange-50 text-orange-600 hover:bg-orange-100 font-bold rounded-lg transition-colors text-sm border border-orange-200">
              Schedule Interview
            </button>
          </div>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-6 mt-8 -mb-6">
          {['overview', 'evaluation', 'history'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-bold capitalize transition-colors border-b-2 ${activeTab === tab ? 'text-orange-600 border-orange-500' : 'text-gray-500 border-transparent hover:text-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8 max-w-5xl mx-auto space-y-6">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <div className="md:col-span-2 space-y-6">
              
              {/* Core Details */}
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
                <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2 uppercase tracking-wider">
                  <User size={16} className="text-gray-400"/> Personal Information
                </h2>
                <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                  <div>
                    <span className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Email Address</span>
                    <a href={`mailto:${candidate.email}`} className="text-sm text-gray-900 hover:underline font-semibold flex items-center gap-2">
                       <Mail size={14} className="text-gray-400"/> {candidate.email}
                    </a>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Phone</span>
                    <span className="text-sm text-gray-900 font-semibold flex items-center gap-2"><Phone size={14} className="text-gray-400"/> {candidate.phone}</span>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Experience</span>
                    <span className="text-sm text-gray-900 font-semibold">{candidate.experience}</span>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Application Source</span>
                    <span className="text-sm text-gray-900 font-semibold">{candidate.source}</span>
                  </div>
                </div>
              </div>

              {/* Resume Widget */}
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
                <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2 uppercase tracking-wider">
                  <FileText size={16} className="text-gray-400"/> Resume Document
                </h2>
                <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg group">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-white border border-gray-200 rounded flex items-center justify-center text-gray-500 shadow-sm">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{candidate.name.replace(' ', '_')}_Resume.pdf</p>
                      <p className="text-xs text-gray-500 font-medium">Uploaded {new Date(candidate.appliedDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-500 hover:bg-gray-200 rounded-lg transition-colors" title="Preview"><Eye size={18} /></button>
                    <button className="p-2 text-gray-500 hover:bg-gray-200 rounded-lg transition-colors" title="Download"><Download size={18} /></button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Sidebar Summaries */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
                <h2 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Education</h2>
                <div className="text-sm text-gray-700 font-medium">{candidate.education}</div>
              </div>
              
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
                <h2 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Candidate Score</h2>
                <div className={`px-4 py-3 rounded-xl border flex items-center justify-between ${getScoreColor(candidate.totalScore)}`}>
                  <span className="font-bold">Total Compatibility</span>
                  <span className="text-2xl font-black">{candidate.totalScore}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EVALUATION TAB */}
        {activeTab === 'evaluation' && (
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-8 max-w-3xl animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Scorecard</h2>
                <p className="text-sm text-gray-500">Rate candidate across key parameters (0-100)</p>
              </div>
              <div className={`px-4 py-2 rounded-xl border ${getScoreColor(candidate.totalScore)}`}>
                <span className="text-xl font-black tracking-tight">{candidate.totalScore}%</span>
              </div>
            </div>

            <div className="space-y-6">
              {['skills', 'experience', 'education', 'interview'].map(category => (
                <div key={category} className="flex items-center gap-6">
                  <label className="w-32 text-sm font-bold text-gray-700 capitalize">{category}</label>
                  <input 
                    type="range" 
                    min="0" max="100" 
                    value={candidate.score[category] || 0}
                    onChange={(e) => handleScoreChange(category, e.target.value)}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                  />
                  <div className="w-16">
                    <input 
                      type="number" 
                      value={candidate.score[category] || 0}
                      onChange={(e) => handleScoreChange(category, e.target.value)}
                      className="w-full text-center px-2 py-1 text-sm font-bold bg-gray-50 border border-gray-200 rounded outline-none focus:border-orange-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <label className="block text-sm font-bold text-gray-700 mb-2">Interview Summary & Feedback</label>
              <textarea 
                rows="4"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500/20 outline-none resize-none placeholder:text-gray-400"
                placeholder="Enter detailed feedback from the interview panel..."
              ></textarea>
              <div className="flex justify-end mt-4">
                <button className="px-5 py-2 bg-orange-600 text-white font-bold rounded-lg shadow-sm hover:bg-orange-700 transition-colors">
                  Save Evaluation
                </button>
              </div>
            </div>
          </div>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-8 max-w-3xl animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <h2 className="text-lg font-bold text-gray-900 mb-8 border-b border-gray-100 pb-4">Application History</h2>
            
            <div className="relative border-l-2 border-gray-100 ml-3 space-y-8">
              
              <div className="relative pl-8">
                <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white"></span>
                <p className="text-sm font-bold text-gray-900">Application Received</p>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 mt-1">
                  <Clock size={12}/> {new Date(candidate.appliedDate).toLocaleDateString()}
                </div>
                <p className="text-sm text-gray-500 font-medium mt-2">Candidate applied via {candidate.source}.</p>
              </div>

              {['Screening', 'Interview', 'Shortlisted', 'Offer', 'Hired'].includes(candidate.stage) && (
                <div className="relative pl-8">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo-500 ring-4 ring-white"></span>
                  <p className="text-sm font-bold text-gray-900">Screening Completed</p>
                  <p className="text-sm text-gray-500 font-medium mt-2">Resume reviewed and moved to initial interview round.</p>
                </div>
              )}

              {candidate.stage === 'Interview' && (
                <div className="relative pl-8">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-orange-500 ring-4 ring-white animate-pulse"></span>
                  <p className="text-sm font-bold text-gray-900 text-orange-600">Currently in Interview Stage</p>
                </div>
              )}

              {['Shortlisted', 'Offer', 'Hired'].includes(candidate.stage) && (
                <div className="relative pl-8">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-yellow-500 ring-4 ring-white"></span>
                  <p className="text-sm font-bold text-gray-900">Shortlisted</p>
                  <p className="text-sm text-gray-500 font-medium mt-2">Interviews completed successfully. Evaluated with score {candidate.totalScore}%.</p>
                </div>
              )}

               {['Offer', 'Hired'].includes(candidate.stage) && (
                <div className="relative pl-8">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-teal-500 ring-4 ring-white"></span>
                  <p className="text-sm font-bold text-gray-900">Offer Sent</p>
                  <p className="text-sm text-gray-500 font-medium mt-2">Offer drafted and sent for candidate review.</p>
                </div>
              )}

               {['Hired'].includes(candidate.stage) && (
                <div className="relative pl-8">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-green-500 ring-4 ring-white"></span>
                  <p className="text-sm font-bold text-green-700">Candidate Hired</p>
                  <p className="text-sm text-gray-500 font-medium mt-2 flex items-center gap-1.5">
                    <CheckCircle size={14} className="text-green-500"/> Transferred to Employee Database.
                  </p>
                </div>
              )}

              {candidate.stage === 'Rejected' && (
                <div className="relative pl-8">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-red-500 ring-4 ring-white"></span>
                  <p className="text-sm font-bold text-red-600">Application Rejected</p>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CandidateProfile;
