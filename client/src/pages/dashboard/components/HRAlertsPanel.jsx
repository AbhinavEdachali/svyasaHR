import React, { memo } from 'react';
import { Gift, FileText, Clock, Users, ArrowRight } from 'lucide-react';

const alertData = [
  { id: 1, type: 'birthday', icon: Gift, color: 'text-pink-500 bg-pink-50 border-pink-500', message: 'Emma Davis birthday today', action: 'Send Wishes' },
  { id: 2, type: 'document', icon: FileText, color: 'text-orange-500 bg-orange-50 border-orange-500', message: 'Passport renewal needed for John Smith', action: 'Upload Document' },
  { id: 3, type: 'leave', icon: Clock, color: 'text-amber-500 bg-amber-50 border-amber-500', message: '18 leave requests awaiting approval', action: 'Approve Leaves' },
  { id: 4, type: 'onboarding', icon: Users, color: 'text-blue-500 bg-blue-50 border-blue-500', message: '5 employees joined this week', action: 'View Hires' },
];

const HRAlertsPanel = () => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight flex items-center gap-2">
        <span className="w-1.5 h-5 bg-red-500 rounded-full inline-block animate-pulse"></span>
        Important HR Alerts
      </h3>
      <div className="flex flex-col sm:flex-row gap-4 overflow-x-auto pb-4 hide-scrollbar -mx-2 px-2">
        {alertData.map(alert => {
          const Icon = alert.icon;
          return (
            <div 
              key={alert.id} 
              className={`bg-white shadow-sm border border-gray-100 rounded-xl p-4 flex-shrink-0 w-80 sm:w-auto sm:flex-1 border-l-4 hover:shadow-md transition cursor-pointer flex flex-col justify-between ${alert.color.split(' ').find(c => c.startsWith('border-l-') || c.startsWith('border-'))}`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${alert.color.replace(/border-[a-z]+-500/g, '')}`}>
                  <Icon size={18} />
                </div>
                <p className="text-sm font-semibold text-gray-800 leading-snug">
                  {alert.message}
                </p>
              </div>
              <button className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1.5 transition-colors self-start ml-14">
                {alert.action} <ArrowRight size={12} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default memo(HRAlertsPanel);
