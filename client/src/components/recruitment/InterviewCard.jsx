import React from 'react';
import { Calendar, Clock, Video, Users, ExternalLink } from 'lucide-react';

const InterviewCard = ({ interview, onReschedule, onCancel }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'Scheduled': return 'text-blue-700 bg-blue-50 border-blue-200';
      case 'Completed': return 'text-green-700 bg-green-50 border-green-200';
      case 'Cancelled': return 'text-red-700 bg-red-50 border-red-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-orange-200 transition-all">
      <div className="flex justify-between items-start mb-3">
        <div>
          <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md border ${getStatusColor(interview.status)}`}>
            {interview.status}
          </span>
          <div className="flex items-center gap-2 mt-2">
            <h4 className="text-sm font-bold text-gray-900">{interview.candidateName}</h4>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs font-semibold text-gray-500">{interview.type}</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">{interview.jobRole}</p>
        </div>
        
        {interview.status === 'Scheduled' && interview.link && (
          <a href={interview.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white rounded-lg transition-colors text-xs font-bold w-max">
            <Video size={14} /> Join 
          </a>
        )}
      </div>

      <div className="grid grid-cols-2 gap-y-3 gap-x-4 mt-4 text-sm text-gray-600 border-t border-gray-50 pt-4">
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-gray-400" />
          <span className="font-medium">{new Date(interview.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric'})}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-gray-400" />
          <span className="font-medium">{interview.time}</span>
        </div>
        <div className="col-span-2 flex items-center gap-2">
          <Users size={14} className="text-gray-400" />
          <span className="font-medium truncate" title={interview.panel}>Panel: {interview.panel || 'Not assigned'}</span>
        </div>
      </div>

      {interview.status === 'Scheduled' && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-50">
          <button onClick={() => onReschedule(interview)} className="flex-1 text-xs font-semibold py-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors">
            Reschedule
          </button>
          <button onClick={() => onCancel(interview.id)} className="flex-1 text-xs font-semibold py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors">
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default InterviewCard;
