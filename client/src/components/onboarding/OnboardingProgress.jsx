import React from 'react';
import { Check } from 'lucide-react';

const STAGES = [
  'Offer Accepted',
  'Documents Submitted',
  'Orientation Scheduled',
  'Account Setup',
  'First Day Completed',
  'Onboarding Completed'
];

const OnboardingProgress = ({ currentStatus }) => {
  // Find index of current status. If not in list, find fallback
  let currentIndex = STAGES.indexOf(currentStatus);
  if (currentIndex === -1) {
    if (currentStatus === 'Pending Documents') currentIndex = 0; // i.e. between Offer Accepted and Docs
    else currentIndex = 0;
  }

  return (
    <div className="py-4">
      <div className="relative flex justify-between">
        
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full z-0"></div>
        
        {/* Active Line */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-500 rounded-full z-0 transition-all duration-500"
          style={{ width: `${(currentIndex / (STAGES.length - 1)) * 100}%` }}
        ></div>

        {/* Steps */}
        {STAGES.map((stage, index) => {
          const isCompleted = index < currentIndex;
          const isActive = index === currentIndex;
          const isFuture = index > currentIndex;

          let circleColor = 'bg-white border-2 border-gray-300 text-gray-300';
          if (isCompleted) circleColor = 'bg-blue-500 border-2 border-blue-500 text-white';
          if (isActive) circleColor = 'bg-white border-4 border-blue-500 text-blue-500';

          return (
            <div key={index} className="relative z-10 flex flex-col items-center group w-24">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 shadow-sm ${circleColor}`}>
                {isCompleted ? <Check size={16} strokeWidth={3} /> : index + 1}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider text-center mt-3 absolute top-10 w-32 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
                {stage}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OnboardingProgress;
