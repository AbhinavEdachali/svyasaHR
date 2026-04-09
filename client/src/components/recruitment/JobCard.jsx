import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Clock, Users, ChevronRight, MoreVertical, Edit2, Pause, X } from 'lucide-react';

const JobCard = ({ job, onViewApplicants, onEdit, onHold, onClose }) => {
  const [activeDropdown, setActiveDropdown] = useState(false);
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch(status) {
      case 'Open': return 'bg-green-400';
      case 'Paused': return 'bg-yellow-400';
      case 'Closed': return 'bg-gray-300';
      case 'Filled': return 'bg-blue-400';
      default: return 'bg-gray-300';
    }
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      'Open': 'bg-green-50 text-green-700 border-green-200',
      'Paused': 'bg-yellow-50 text-yellow-700 border-yellow-200',
      'Closed': 'bg-gray-50 text-gray-600 border-gray-200',
      'Filled': 'bg-blue-50 text-blue-700 border-blue-200',
    };
    return (
      <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-orange-200 transition-all group relative overflow-visible">
      {/* Left Accent Bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl ${getStatusColor(job.status)}`}></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pl-4">
        
        {/* Left: Primary Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h3 
              className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors cursor-pointer"
              onClick={() => navigate(`/recruitment/job/${job.id}`)}
            >
              {job.title}
            </h3>
            <StatusBadge status={job.status} />
          </div>
          
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3 text-sm text-gray-500">
            <div className="flex items-center gap-1.5 font-medium text-gray-700">
              <Briefcase size={16} className="text-gray-400" />
              <span>{job.department}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={16} className="text-gray-400" />
              <span>{job.location} <span className="text-gray-300 mx-1">•</span> {job.type}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <DollarSign size={16} className="text-gray-400" />
              <span>{job.salary}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Clock size={14} />
              <span>Posted {new Date(job.postedDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Right: Metrics & Actions */}
        <div className="flex items-center gap-8 border-t md:border-t-0 pt-4 md:pt-0 border-gray-100">
          
          {/* Applicant Stats */}
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <Users className="text-gray-400" size={20} />
              {job.applicantsCount || 0}
            </div>
            <span className="text-xs font-medium text-gray-500">Total Applicants</span>
            {job.newApplicants > 0 && (
              <span className="mt-1 inline-block px-2 text-[10px] font-bold uppercase tracking-wider text-white bg-orange-500 rounded-md">
                {job.newApplicants} New
              </span>
            )}
          </div>

          {/* Actions Divider */}
          <div className="hidden md:block w-px h-12 bg-gray-100"></div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 relative">
            <button
              onClick={() => navigate(`/recruitment/job/${job.id}`)}
              className="px-4 py-2 bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white rounded-lg transition-colors text-sm font-semibold flex items-center gap-2"
            >
              View Pipeline
              <ChevronRight size={16} />
            </button>
            
            {/* Options Menu */}
            <div className="relative">
              <button 
                onClick={() => setActiveDropdown(!activeDropdown)}
                onBlur={() => setTimeout(() => setActiveDropdown(false), 200)}
                className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              >
                <MoreVertical size={20} />
              </button>

              {activeDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg shadow-gray-200/50 py-2 z-20">
                  <button onClick={() => onEdit(job.id)} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
                    <Edit2 size={14} className="text-gray-400" /> Edit Job Details
                  </button>
                  <button onClick={() => onHold(job.id)} disabled={job.status==='Paused'} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors disabled:opacity-50">
                    <Pause size={14} className="text-gray-400" /> Put on Hold
                  </button>
                  <div className="h-px bg-gray-100 my-1 text-gray-300"></div>
                  <button onClick={() => onClose(job.id)} disabled={job.status==='Closed'} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium transition-colors disabled:opacity-50">
                    <X size={14} className="text-red-500" /> Close Job
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobCard;
