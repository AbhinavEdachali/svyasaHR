import React, { useState } from 'react';
import { useRecruitment } from './context/RecruitmentContext';
import { Search, Brain, Target, Star, Mail, Tag, ChevronDown, CheckSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TalentPool = () => {
  const { candidates } = useRecruitment();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Example: Consider past/rejected candidates who had score > 60 as potential talent pool
  const talentPool = candidates.filter(c => 
    c.totalScore > 60 && ['Rejected', 'Shortlisted', 'Interview'].includes(c.stage)
  ).filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.jobApplied.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen">
      {/* HEADER SECTION */}
      <div className="bg-white px-8 py-6 border-b border-gray-100 z-10 sticky top-0 animate-fade-in-up">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
              <Star className="text-yellow-500 fill-yellow-500" size={24} /> Talent Pool
            </h1>
            <p className="text-gray-500 text-sm mt-1 font-medium">Keep track of promising candidates for future roles.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 border border-blue-200 text-blue-600 bg-blue-50 font-bold text-sm rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2">
               <Mail size={16} /> Email Campaign
            </button>
            <div className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-bold text-gray-700">
               {talentPool.length} Candidates
            </div>
          </div>
        </div>

        <div className="relative max-w-xl animate-fade-in-up" style={{animationDelay: '0.1s'}}>
           <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
           <input 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             type="text" 
             placeholder="Search by name, skills, or past role..." 
             className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500"
           />
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
           {talentPool.length === 0 ? (
             <div className="col-span-3 p-12 text-center text-gray-500 font-medium">No candidates fit the criteria.</div>
           ) : (
             talentPool.map(candidate => (
               <div key={candidate.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-yellow-300 transition-all group">
                 <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full font-bold text-lg flex items-center justify-center bg-yellow-100 text-yellow-700 border border-yellow-200">
                        {candidate.avatar || candidate.name.substring(0,2).toUpperCase()}
                      </div>
                      <div>
                        <h3 
                          className="font-bold text-gray-900 group-hover:text-yellow-600 transition-colors cursor-pointer"
                          onClick={() => navigate(`/recruitment/candidate/${candidate.id}`)}
                        >
                          {candidate.name}
                        </h3>
                        <p className="text-xs text-gray-500 font-medium mt-0.5">{candidate.jobApplied}</p>
                      </div>
                   </div>
                   <div className="flex items-center justify-center p-2 rounded-lg bg-gray-50 group-hover:bg-yellow-50 transition-colors">
                      <span className="text-sm font-black text-gray-700 group-hover:text-yellow-700">{candidate.totalScore}%</span>
                   </div>
                 </div>

                 <div className="space-y-2 mb-4 text-xs font-semibold text-gray-600">
                    <p className="flex items-center gap-2"><Brain size={14} className="text-gray-400"/> {candidate.experience}</p>
                    <p className="flex items-center gap-2"><Target size={14} className="text-gray-400"/> {candidate.education}</p>
                 </div>

                 <div className="flex items-center gap-2 flex-wrap mb-5 pt-4 border-t border-gray-50">
                    <span className="px-2 py-1 bg-gray-50 border border-gray-100 rounded-md text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                      <Tag size={10} /> React
                    </span>
                    <span className="px-2 py-1 bg-gray-50 border border-gray-100 rounded-md text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                      <Tag size={10} /> CSS
                    </span>
                 </div>

                 <div className="grid grid-cols-2 gap-2">
                    <button className="py-2 text-xs font-bold text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-lg transition-colors">
                      View Profile
                    </button>
                    <button className="py-2 text-xs font-bold text-white bg-gray-900 hover:bg-black rounded-lg transition-colors">
                      Invite to Job
                    </button>
                 </div>
               </div>
             ))
           )}
        </div>
      </div>
    </div>
  );
};

export default TalentPool;
