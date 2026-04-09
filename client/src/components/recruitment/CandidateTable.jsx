import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, X, ChevronRight, Brain, Target } from 'lucide-react';
import { pipelineStages } from '../../pages/recruitment/context/RecruitmentContext';

const CandidateTable = ({ candidates, onStageChange }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('all');

  const filteredCandidates = candidates.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                       c.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStage = stageFilter === 'all' || c.stage === stageFilter;
    return matchSearch && matchStage;
  });

  const getScoreColor = (score) => {
    if (score >= 85) return 'bg-green-400';
    if (score >= 70) return 'bg-yellow-400';
    if (score > 0) return 'bg-orange-400';
    return 'bg-gray-200';
  };

  const getStageBadge = (stage) => {
    switch (stage) {
      case 'Applied': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Hired': return 'bg-green-50 text-green-700 border-green-200';
      case 'Rejected': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-orange-50 text-orange-700 border-orange-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
      {/* Tool bar */}
      <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between bg-gray-50/50">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search candidates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
          />
        </div>
        
        <div className="flex gap-3">
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-orange-500/20 cursor-pointer"
          >
            <option value="all">All Stages</option>
            {pipelineStages.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {(searchTerm || stageFilter !== 'all') && (
             <button onClick={() => {setSearchTerm(''); setStageFilter('all');}} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
               <X size={18} />
             </button>
          )}
        </div>
      </div>

      {/* Table */}
      {filteredCandidates.length === 0 ? (
         <div className="p-16 text-center text-gray-500 text-sm">No candidates found based on filters.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Candidate Profile</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Experience</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Education</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Score</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stage</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredCandidates.map((c) => (
                <tr key={c.id} className="hover:bg-orange-50/30 transition-colors group">
                  
                  {/* Profile */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold border border-orange-200">
                         {c.avatar || c.name.substring(0,2).toUpperCase()}
                      </div>
                      <div>
                        <div 
                          className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors cursor-pointer"
                          onClick={() => navigate(`/recruitment/candidate/${c.id}`)}
                        >
                          {c.name}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">{c.email}</div>
                        <div className="text-[10px] uppercase font-semibold text-gray-400 mt-1">{c.source}</div>
                      </div>
                    </div>
                  </td>

                  {/* Exp */}
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-900 flex items-center gap-1.5"><Brain size={14} className="text-gray-400"/> {c.experience}</span>
                  </td>
                  
                  {/* Edu */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700 flex items-center gap-1.5"><Target size={14} className="text-gray-400"/> {c.education}</span>
                  </td>

                  {/* Score */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                         <div className={`h-full rounded-full ${getScoreColor(c.totalScore)}`} style={{ width: `${c.totalScore || 0}%` }} />
                       </div>
                       <span className="text-xs font-bold text-gray-700">{c.totalScore || 0}%</span>
                    </div>
                  </td>

                  {/* Stage */}
                  <td className="px-6 py-4">
                    <select 
                      value={c.stage} 
                      onChange={(e) => onStageChange(c.id, e.target.value)}
                      className={`px-2 py-1 text-xs font-bold uppercase tracking-wider rounded border outline-none cursor-pointer appearance-none text-center ${getStageBadge(c.stage)}`}
                      title="Click to move stage"
                    >
                      {pipelineStages.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                     <button onClick={() => navigate(`/recruitment/candidate/${c.id}`)} className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                       <ChevronRight size={18} />
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CandidateTable;
