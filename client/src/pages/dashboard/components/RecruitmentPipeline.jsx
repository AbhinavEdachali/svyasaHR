import React, { memo } from 'react';
import { Users, Calendar, CheckCircle, Briefcase } from 'lucide-react';

const PipelineCard = ({ title, value, icon: Icon, colorClass }) => {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
      <div>
        <h4 className="text-2xl font-black text-gray-900 leading-none">{value}</h4>
        <p className="text-xs font-semibold text-gray-500 mt-2 uppercase tracking-wider">{title}</p>
      </div>
      <div className={`p-3 rounded-xl ${colorClass.replace('bg-', 'bg-').replace('text-', 'text-')} bg-opacity-10`}>
        <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
      </div>
    </div>
  );
};

const RecruitmentPipeline = () => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight flex items-center gap-2">
        <span className="w-1.5 h-5 bg-orange-500 rounded-full inline-block"></span>
        Recruitment Pipeline
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <PipelineCard title="Applicants" value="1,248" icon={Users} colorClass="bg-blue-100 text-blue-600" />
        <PipelineCard title="Interviews" value="142" icon={Calendar} colorClass="bg-orange-100 text-orange-600" />
        <PipelineCard title="Offers Sent" value="28" icon={Briefcase} colorClass="bg-purple-100 text-purple-600" />
        <PipelineCard title="Hired" value="15" icon={CheckCircle} colorClass="bg-green-100 text-green-600" />
      </div>
    </div>
  );
};

export default memo(RecruitmentPipeline);
