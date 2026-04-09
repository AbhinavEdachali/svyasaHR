import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from './context/OnboardingContext';
import StatCard from '../../components/dashboard/StatCard';
import OnboardingCard from '../../components/onboarding/OnboardingCard';
import { Users, Clock, CheckCircle2, FileText, Calendar, ChevronRight } from 'lucide-react';

const OnboardingDashboard = () => {
  const navigate = useNavigate();
  const { newHires, stats } = useOnboarding();

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Onboarding Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Manage new employee orientation and document collection.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-8 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        <div onClick={() => navigate('/onboarding/new-hires')} className="cursor-pointer group">
          <StatCard label="Total New Hires" value={stats.totalNewHires} icon={Users} iconBg="bg-blue-100 text-blue-600 group-hover:scale-110 transition-transform" />
        </div>
        <div onClick={() => navigate('/onboarding/new-hires')} className="cursor-pointer group">
          <StatCard label="In Progress" value={stats.onboardingInProgress} icon={Clock} iconBg="bg-orange-100 text-orange-600 group-hover:scale-110 transition-transform" />
        </div>
        <div onClick={() => navigate('/onboarding/new-hires')} className="cursor-pointer group">
          <StatCard label="Completed" value={stats.completedOnboarding} icon={CheckCircle2} iconBg="bg-green-100 text-green-600 group-hover:scale-110 transition-transform" />
        </div>
        <div onClick={() => navigate('/onboarding/documents')} className="cursor-pointer group">
          <StatCard label="Pending Docs" value={stats.pendingDocuments} icon={FileText} iconBg="bg-red-100 text-red-600 group-hover:scale-110 transition-transform" trend="Needs action" trendUp={false} />
        </div>
        <div onClick={() => navigate('/onboarding/orientation')} className="cursor-pointer flex-1 md:col-span-3 xl:col-span-1 group">
          <StatCard label="Orientations" value={stats.orientationsScheduled} icon={Calendar} iconBg="bg-purple-100 text-purple-600 group-hover:scale-110 transition-transform" />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <div className="flex items-center justify-between mb-6">
           <h2 className="text-lg font-bold text-gray-900">Upcoming Joinings & Active Onboardings</h2>
           <button onClick={() => navigate('/onboarding/new-hires')} className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
             View All <ChevronRight size={16} />
           </button>
        </div>
        
        {newHires.length === 0 ? (
           <p className="text-sm text-gray-400 py-4">No active onboardings found.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             {newHires.slice(0, 4).map(hire => (
                <OnboardingCard key={hire.id} hire={hire} />
             ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default OnboardingDashboard;
