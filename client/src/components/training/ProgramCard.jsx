import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Clock, Video, MonitorPlay, Monitor, ChevronRight } from 'lucide-react';

const ProgramCard = ({ program }) => {
  const navigate = useNavigate();

  const getModeIcon = () => {
    switch(program.mode) {
      case 'Online': return <MonitorPlay size={14} className="text-gray-400" />;
      case 'Offline': return <Monitor size={14} className="text-gray-400" />;
      case 'Hybrid': return <Video size={14} className="text-gray-400" />;
      default: return <MonitorPlay size={14} className="text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'text-green-700 bg-green-50 border-green-200';
      case 'In Progress': return 'text-orange-700 bg-orange-50 border-orange-200';
      case 'Upcoming': return 'text-blue-700 bg-blue-50 border-blue-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-300 transition-all group flex flex-col justify-between h-full cursor-pointer" onClick={() => navigate(`/training/program/${program.id}`)}>
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(program.status)}`}>
            {program.status}
          </span>
          <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded border border-gray-100 uppercase tracking-wider">
             {program.type}
          </span>
        </div>
        
        <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors leading-tight mb-2">
          {program.name}
        </h3>
        <p className="text-sm text-gray-500 font-medium line-clamp-2 mb-4">
          {program.description}
        </p>

        <div className="grid grid-cols-2 gap-y-2 text-xs font-semibold text-gray-600">
           <div className="flex items-center gap-1.5"><Clock size={14} className="text-gray-400"/> {program.duration}</div>
           <div className="flex items-center gap-1.5">{getModeIcon()} {program.mode}</div>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-gray-50 bg-gray-50/50 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-wider">
           <Users size={14} className="text-gray-400"/> Max: {program.maxParticipants}
        </div>
        <button className="text-blue-600 group-hover:text-blue-800 transition-colors">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default ProgramCard;
