import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MoreVertical, GripVertical, CheckCircle, Brain, Target, MessageSquare } from 'lucide-react';

const CandidateCard = ({ candidate }) => {
  const navigate = useNavigate();

  const handleDragStart = (e) => {
    e.dataTransfer.setData('candidateId', candidate.id);
    e.currentTarget.classList.add('opacity-50'); // visual feedback
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('opacity-50');
  };

  // Score color scaling
  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    if (score > 0) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-gray-500 bg-gray-50 border-gray-200';
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 cursor-grab active:cursor-grabbing transition-all group select-none"
    >
      <div className="flex items-start gap-3">
        {/* Grip Handle for visual cue */}
        <div className="mt-1 flex-shrink-0 text-gray-300 group-hover:text-gray-400 transition-colors">
          <GripVertical size={16} />
        </div>

        {/* Avatar */}
        <div className="w-10 h-10 rounded-full flex-shrink-0 bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center text-orange-700 font-bold shadow-sm border border-orange-200">
          {candidate.avatar || candidate.name.substring(0, 2).toUpperCase()}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h4
              onClick={() => navigate(`/recruitment/candidate/${candidate.id}`)}
              className="text-sm font-bold text-gray-900 truncate hover:text-orange-600 transition-colors cursor-pointer"
              title={candidate.name}
            >
              {candidate.name}
            </h4>
            <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-50 -mt-1 -mr-1 transition-colors">
              <MoreVertical size={14} />
            </button>
          </div>
          
          <div className="text-xs font-medium text-gray-500 truncate mt-0.5" title={candidate.jobApplied}>
            {candidate.jobApplied}
          </div>
          
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Brain size={12} /> {candidate.experience}</span>
            <span className="flex items-center gap-1"><Target size={12} /> {candidate.education.substring(0, 10)}</span>
          </div>
          
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-50 flex-wrap">
            <div className={`px-2 py-0.5 rounded-md text-xs font-bold border flex items-center gap-1.5 w-max ${getScoreColor(candidate.totalScore)}`}>
              Score: {candidate.totalScore > 0 ? `${candidate.totalScore}%` : 'N/A'}
            </div>
            {candidate.source && (
              <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                {candidate.source}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateCard;
