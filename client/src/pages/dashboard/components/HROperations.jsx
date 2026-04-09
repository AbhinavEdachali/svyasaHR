import React, { memo } from 'react';
import { UserPlus, CalendarCheck, Clock, FileText, CheckCircle, FileBarChart, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OperationCard = ({ title, desc, icon, path, colorClass }) => {
  const navigate = useNavigate();
  const Icon = icon;
  return (
    <button 
      onClick={() => navigate(path)}
      className="group bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 hover:border-orange-200 flex flex-col items-start gap-4 text-left w-full h-full"
    >
      <div className={`p-4 rounded-xl flex items-center justify-center transition-colors ${colorClass} group-hover:bg-orange-50 group-hover:text-orange-500`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h4 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
          {title}
        </h4>
        <p className="text-sm font-medium text-gray-500 mt-1 line-clamp-2 leading-relaxed">{desc}</p>
      </div>
      <div className="mt-auto pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
            <ArrowRight size={14} />
        </div>
      </div>
    </button>
  );
};

const HROperations = () => {
  const operations = [
    { title: 'Add New Employee', desc: 'Onboard a new hire to the system.', icon: UserPlus, path: '/employees/directory', colorClass: 'bg-blue-50 text-blue-600' },
    { title: 'Approve Leaves', desc: 'Review 18 pending requests.', icon: CalendarCheck, path: '/attendance', colorClass: 'bg-orange-50 text-orange-600' },
    { title: 'Schedule Interview', desc: 'Set up candidate screening sessions.', icon: Clock, path: '/recruitment', colorClass: 'bg-purple-50 text-purple-600' },
    { title: 'Create Job Posting', desc: 'Publish a new open position.', icon: FileText, path: '/recruitment', colorClass: 'bg-indigo-50 text-indigo-600' },
    { title: 'Process Payroll', desc: 'Run the monthly salary dist.', icon: CheckCircle, path: '/payroll', colorClass: 'bg-green-50 text-green-600' },
    { title: 'Generate HR Report', desc: 'Download workforce analytic PDF.', icon: FileBarChart, path: '/dashboard', colorClass: 'bg-slate-50 text-slate-600' },
  ];

  return (
    <div className="mb-8 mt-2">
      <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight flex items-center gap-2">
        <span className="w-1.5 h-5 bg-orange-500 rounded-full inline-block"></span>
        Quick HR Operations
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {operations.map((op, i) => (
          <OperationCard key={i} {...op} />
        ))}
      </div>
    </div>
  );
};

export default memo(HROperations);
