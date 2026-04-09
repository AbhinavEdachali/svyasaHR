import React from 'react';
import { Award, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

const TrainingCard = ({ enrollment }) => {
  const getStatusDisplay = (status) => {
    switch(status) {
      case 'Completed': return { color: 'text-green-600 bg-green-50 border-green-200', icon: CheckCircle2 };
      case 'In Progress': return { color: 'text-orange-600 bg-orange-50 border-orange-200', icon: Clock };
      case 'Enrolled': default: return { color: 'text-blue-600 bg-blue-50 border-blue-200', icon: BookOpen };
    }
  };

  const { color, icon: Icon } = getStatusDisplay(enrollment.status);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-all group flex items-start gap-4">
      <div className={`p-3 rounded-lg border flex-shrink-0 ${color}`}>
        <Icon size={20} />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
          {enrollment.programName || `Program ID: ${enrollment.programId}`}
        </h4>
        <p className="text-sm font-semibold text-gray-600 mt-1">{enrollment.employeeName}</p>
        
        <div className="mt-2 text-xs font-bold text-gray-500 flex items-center justify-between">
           <span className="uppercase tracking-wider">{enrollment.status}</span>
           {enrollment.score !== null && (
             <span className="flex items-center gap-1"><Award size={12} className="text-yellow-500" /> Score: {enrollment.score}%</span>
           )}
        </div>
      </div>
    </div>
  );
};

export default TrainingCard;
