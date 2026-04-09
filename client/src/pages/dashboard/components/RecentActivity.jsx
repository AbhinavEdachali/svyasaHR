import React, { memo } from 'react';
import { UserPlus, UserMinus, FileCheck, Briefcase } from 'lucide-react';

const RecentActivity = () => {
  const events = [
    { id: 1, type: 'join', icon: UserPlus, color: 'text-green-500 bg-green-50', name: 'Sarah Connor', action: 'joined', dept: 'Engineering', message: 'Sarah Connor joined the Engineering department', user: 'System', time: '2 hours ago' },
    { id: 2, type: 'approval', icon: FileCheck, color: 'text-orange-500 bg-orange-50', name: 'John Smith', action: 'leave approved', dept: 'HR', message: 'Leave request for John Smith approved', user: 'Jane (Manager)', time: '4 hours ago' },
    { id: 3, type: 'recruit', icon: Briefcase, color: 'text-blue-500 bg-blue-50', name: 'Michael Chen', action: 'applied', dept: 'Design', message: 'New application received for UI Designer', user: 'Candidate System', time: '1 day ago' },
    { id: 4, type: 'leave', icon: UserMinus, color: 'text-red-500 bg-red-50', name: 'Emma Davis', action: 'resigned', dept: 'QA', message: 'Emma Davis has resigned', user: 'HR Dept', time: '2 days ago' },
    { id: 5, type: 'approval', icon: FileCheck, color: 'text-purple-500 bg-purple-50', name: 'Global', action: 'payroll processed', dept: 'Finance', message: 'Q3 Payroll has been processed', user: 'Finance', time: '3 days ago' },
  ];

  return (
    <div className="mb-0 bg-white border border-gray-100 rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
          <span className="w-1.5 h-5 bg-orange-500 rounded-full inline-block"></span>
          HR Alerts & Activity Feed
        </h3>
        <button className="text-sm font-semibold text-orange-600 hover:text-orange-700">View All Log</button>
      </div>

      <div className="space-y-6">
        {events.map((event, index) => {
          const Icon = event.icon;
          return (
            <div key={event.id} className="flex items-start gap-4 rel">
              {/* Connector line for all but last */}
              {index !== events.length - 1 && (
                <div className="absolute left-[39px] top-10 bottom-0 w-px bg-gray-100 -z-10"></div>
              )}
              
              <div className={`p-2.5 rounded-full ${event.color} flex-shrink-0 z-10`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm text-gray-900">
                  <span className="font-bold">{event.name}</span> {event.action} in the <span className="font-medium text-gray-600">{event.dept}</span> department
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">{event.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default memo(RecentActivity);
