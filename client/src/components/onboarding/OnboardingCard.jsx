import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, ChevronRight, User, Circle } from 'lucide-react';

const OnboardingCard = ({ hire }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch(status) {
      case 'Offer Accepted': return 'text-orange-600 bg-orange-50 ring-orange-200';
      case 'Pending Documents': return 'text-red-600 bg-red-50 ring-red-200';
      case 'Orientation Scheduled': return 'text-blue-600 bg-blue-50 ring-blue-200';
      case 'First Day Completed': return 'text-indigo-600 bg-indigo-50 ring-indigo-200';
      case 'Onboarding Completed': return 'text-green-600 bg-green-50 ring-green-200';
      default: return 'text-gray-600 bg-gray-50 ring-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-gray-300 transition-all group">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full flex-shrink-0 bg-gray-100 text-gray-700 font-bold flex items-center justify-center border border-gray-200 shadow-sm">
          {hire.avatar}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 
                className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors cursor-pointer text-lg"
                onClick={() => navigate(`/onboarding/employee/${hire.id}`)}
              >
                {hire.name}
              </h3>
              <p className="text-sm font-medium text-gray-500 mt-0.5 flex items-center gap-1.5">
                <Briefcase size={14} className="text-gray-400" /> {hire.position}
              </p>
            </div>
            <span className={`px-2 py-1 text-[10px] uppercase tracking-wider font-bold rounded-md ring-1 ${getStatusColor(hire.status)}`}>
              {hire.status}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-y-2 text-xs font-semibold text-gray-600">
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400 font-normal">Dept:</span> {hire.department}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400 font-normal">Joining:</span> {new Date(hire.joiningDate).toLocaleDateString()}
            </div>
            <div className="col-span-2 flex items-center gap-1.5">
              <span className="text-gray-400 font-normal flex flex-shrink-0 items-center gap-1">
                <User size={12} /> Mentor:
              </span>
              <span className={`${hire.mentor === 'Unassigned' ? 'text-red-500' : 'text-gray-900'}`}>{hire.mentor}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-gray-700">Progress</span>
              <span className="text-xs font-black text-gray-900">{hire.progress}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
               <div className={`h-full rounded-full transition-all duration-500 ${hire.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${hire.progress}%` }}></div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button 
              onClick={() => navigate(`/onboarding/employee/${hire.id}`)}
              className="flex-1 py-2 text-xs font-bold text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors flex justify-center items-center gap-1"
            >
              Continue <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingCard;
