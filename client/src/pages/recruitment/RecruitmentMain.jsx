import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, Users, Calendar, CheckCircle, ChevronRight, Mail
} from 'lucide-react';
import { useRecruitment, pipelineStages } from './context/RecruitmentContext';
import RecruitmentStats from '../../components/recruitment/RecruitmentStats';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell
} from 'recharts';

const RecruitmentMain = () => {
  const navigate = useNavigate();
  const { candidates, interviews, jobs } = useRecruitment();

  const pipelineStats = pipelineStages.map(stage => ({
    stage,
    count: candidates.filter(c => c.stage === stage).length,
    color: stage === 'Hired' ? '#10B981' : stage === 'Rejected' ? '#EF4444' : '#F97316'
  }));

  const upcomingInterviews = interviews
    .filter(i => i.status === 'Scheduled')
    .sort((a,b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const applicationsPerJob = jobs.map(j => ({
    name: j.department.substring(0, 3).toUpperCase(),
    apps: candidates.filter(c => c.jobId === j.id).length
  }));

  const quickActions = [
    { title: 'Create Job Opening', icon: Briefcase, path: '/recruitment/jobs' },
    { title: 'View Candidates', icon: Users, path: '/recruitment/candidates' },
    { title: 'Schedule Interview', icon: Calendar, path: '/recruitment/interviews' },
    { title: 'Send Offer', icon: Mail, path: '/recruitment/offers' }
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Recruitment Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Manage job openings, candidates, and hiring workflows.</p>
        </div>
        <button 
          onClick={() => navigate('/recruitment/jobs')}
          className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 font-bold hover:bg-orange-700 text-white text-sm rounded-lg transition-colors shadow-sm shadow-orange-500/20"
        >
          <Briefcase size={18} />
          <span>Post a Job</span>
        </button>
      </div>

      {/* 1. STATS WIDGET */}
      <div className="animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        <RecruitmentStats />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* MAIN COLUMN (Left - 2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 2. PIPELINE OVERVIEW */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-gray-900">Total Hiring Pipeline</h2>
              <button 
                onClick={() => navigate('/recruitment/candidates')}
                className="text-sm font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                View full pipeline <ChevronRight size={16} />
              </button>
            </div>
            
            <div className="relative pt-4 pb-2">
              <div className="absolute top-[40%] left-0 w-full h-1.5 bg-gray-100 -translate-y-1/2 rounded-full hidden sm:block"></div>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-4 relative z-10">
                {pipelineStats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col items-center group cursor-pointer" onClick={() => navigate('/recruitment/candidates')}>
                    <div 
                      className="w-12 h-12 rounded-full text-white flex items-center justify-center font-bold shadow-md mb-3 ring-4 ring-white group-hover:-translate-y-1 transition-transform"
                      style={{ backgroundColor: stat.color }}
                    >
                      {stat.count}
                    </div>
                    <span className="text-xs font-bold text-gray-600 uppercase tracking-wider text-center">{stat.stage}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. CHARTS / ANALYTICS SNIPPET */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Applications per Department</h2>
              <button 
                onClick={() => navigate('/recruitment/analytics')}
                className="text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                View all analytics
              </button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={applicationsPerJob} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                  <RechartsTooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="apps" radius={[4, 4, 0, 0]}>
                    {applicationsPerJob.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="#F97316" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* SIDEBAR COLUMN (Right - 1/3 width) */}
        <div className="space-y-8">
          
          {/* 4. UPCOMING INTERVIEWS */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Today's Interviews</h2>
              <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 rounded-full">{upcomingInterviews.length}</span>
            </div>
            <div className="space-y-4">
              {upcomingInterviews.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No interviews scheduled today.</p>
              ) : (
                upcomingInterviews.map((interview, idx) => (
                  <div key={idx} className="flex gap-4 p-3 rounded-lg hover:bg-orange-50/50 transition-colors border-l-2 border-transparent hover:border-orange-500 cursor-pointer group">
                    <div className="text-xs font-bold text-gray-900 w-16 pt-0.5">{interview.time}</div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{interview.candidateName}</p>
                      <p className="text-xs font-medium text-gray-500 mt-0.5">{interview.type} • {interview.jobRole}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
            <button 
              onClick={() => navigate('/recruitment/interviews')}
              className="w-full mt-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              View Calendar
            </button>
          </div>

          {/* 5. QUICK ACTIONS */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, idx) => (
                <button 
                  key={idx}
                  onClick={() => navigate(action.path)}
                  className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:border-orange-200 bg-gray-50/50 hover:bg-orange-50/50 transition-all group gap-2"
                >
                  <div className="p-2 bg-white flex items-center justify-center rounded-lg shadow-sm group-hover:text-orange-600 text-gray-500 transition-colors border border-gray-100 group-hover:border-orange-200">
                    <action.icon size={20} />
                  </div>
                  <span className="text-xs font-bold text-gray-700 text-center">{action.title}</span>
                </button>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default RecruitmentMain;
