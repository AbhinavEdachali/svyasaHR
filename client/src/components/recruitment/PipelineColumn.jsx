import React from 'react';
import CandidateCard from './CandidateCard';
import { AlertCircle } from 'lucide-react';

const PipelineColumn = ({ phase, candidates, onDropCandidate }) => {
  
  // HTML5 Drop Handlers
  const handleDragOver = (e) => {
    e.preventDefault(); // necessary to allow dropping
    e.currentTarget.classList.add('bg-orange-50/50'); // highlight drop zone
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('bg-orange-50/50');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-orange-50/50');
    const candidateId = e.dataTransfer.getData('candidateId');
    if (candidateId) {
      onDropCandidate(parseInt(candidateId), phase);
    }
  };

  // UI helpers based on phase
  const getPhaseStyles = (p) => {
    switch (p) {
      case 'Applied': return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' };
      case 'Screening': return { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' };
      case 'Interview': return { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' };
      case 'Shortlisted': return { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' };
      case 'Offer': return { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' };
      case 'Hired': return { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' };
      case 'Rejected': return { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' };
      default: return { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' };
    }
  };

  const styles = getPhaseStyles(phase);

  return (
    <div className="w-[300px] shrink-0 flex flex-col max-h-[calc(100vh-280px)]">
      {/* Target Column Header */}
      <div className={`${styles.bg} border ${styles.border} rounded-t-xl p-3 sticky top-0 z-10 flex items-center justify-between`}>
        <h3 className={`text-sm font-bold ${styles.text} uppercase tracking-wider`}>{phase}</h3>
        <span className={`px-2 py-0.5 rounded-full text-xs font-bold bg-white/60 ${styles.text}`}>
          {candidates.length}
        </span>
      </div>

      {/* Droppable Area */}
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="bg-gray-50/30 border-x border-b border-gray-100 rounded-b-xl p-3 flex-1 overflow-y-auto space-y-3 min-h-[200px] transition-colors"
      >
        {candidates.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-8 opacity-50">
            <AlertCircle size={20} className="text-gray-300 mb-2" />
            <p className="text-xs font-medium text-gray-400">Drag candidates here</p>
          </div>
        ) : (
          candidates.map(candidate => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))
        )}
      </div>
    </div>
  );
};

export default PipelineColumn;
