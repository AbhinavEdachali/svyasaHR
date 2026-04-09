import React from 'react';
import StatCard from '../dashboard/StatCard';
import { Briefcase, Users, Calendar, Mail, CheckCircle, TrendingUp } from 'lucide-react';
import { useRecruitment } from '../../pages/recruitment/context/RecruitmentContext';

const RecruitmentStats = () => {
  const { stats } = useRecruitment();

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
      <StatCard 
        label="Open Positions" 
        value={stats.openPositions} 
        icon={Briefcase} 
        iconBg="bg-blue-100 text-blue-600" 
        trend="+2 this month" 
      />
      <StatCard 
        label="Total Applicants" 
        value={stats.totalApplicants} 
        icon={Users} 
        iconBg="bg-orange-100 text-orange-600" 
        trend="+14% vs last week" 
      />
      <StatCard 
        label="Interviews" 
        value={stats.interviewsScheduled} 
        icon={Calendar} 
        iconBg="bg-indigo-100 text-indigo-600" 
      />
      <StatCard 
        label="Offers Sent" 
        value={stats.offersSent} 
        icon={Mail} 
        iconBg="bg-teal-100 text-teal-600" 
      />
      <StatCard 
        label="Positions Filled" 
        value={stats.positionsFilled} 
        icon={CheckCircle} 
        iconBg="bg-green-100 text-green-600" 
      />
      <StatCard 
        label="Hiring Rate" 
        value={`${stats.hiringRate}%`} 
        icon={TrendingUp} 
        iconBg="bg-purple-100 text-purple-600" 
      />
    </div>
  );
};

export default RecruitmentStats;
