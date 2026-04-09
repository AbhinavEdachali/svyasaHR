import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  FileCheck,
  CheckCircle,
  Briefcase,
  Clock,
  AlertCircle,
  ArrowRight,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  ChevronRight,
  UserPlus
} from 'lucide-react';

const styles = `
  @keyframes slideUpFade {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-slide-up {
    animation: slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }
`;

// --- MOCK DATA ---
const mockNewJoiners = [
  { id: 1, name: 'Sarah Johnson', department: 'Product', jobTitle: 'Senior Product Manager', onboardingStage: 'documents_submitted', documentsVerified: false, daysInStage: 2, profileImage: 'SJ' },
  { id: 2, name: 'Michael Chen', department: 'Engineering', jobTitle: 'Full Stack Developer', onboardingStage: 'offer_accepted', documentsVerified: false, daysInStage: 5, profileImage: 'MC' },
  { id: 3, name: 'Emily Rodriguez', department: 'Human Resources', jobTitle: 'HR Specialist', onboardingStage: 'verified', documentsVerified: true, daysInStage: 7, profileImage: 'ER' },
  { id: 4, name: 'James Wilson', department: 'Marketing', jobTitle: 'Senior Marketing Manager', onboardingStage: 'training_assigned', documentsVerified: true, daysInStage: 14, profileImage: 'JW' },
  { id: 5, name: 'Lisa Thompson', department: 'Analytics', jobTitle: 'Data Analyst', onboardingStage: 'documents_submitted', documentsVerified: false, daysInStage: 0, profileImage: 'LT' },
];

const ONBOARDING_STAGES = [
  { id: 'offer_accepted', label: 'Offer Accepted', dotColor: 'bg-emerald-400' },
  { id: 'documents_submitted', label: 'Documents Submitted', dotColor: 'bg-blue-400' },
  { id: 'verified', label: 'Verified', dotColor: 'bg-indigo-400' },
  { id: 'induction_completed', label: 'Induction Completed', dotColor: 'bg-purple-400' },
  { id: 'training_assigned', label: 'Training Assigned', dotColor: 'bg-orange-500' },
];

export const OnboardingMain = () => {
  const navigate = useNavigate();
  const [joiners, setJoiners] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setJoiners(mockNewJoiners);
      setLoading(false);
    }, 800);
  }, []);

  const departments = useMemo(() => ['all', ...new Set(joiners.map((j) => j.department))], [joiners]);
  const filteredJoiners = useMemo(() => {
    if (selectedDepartment === 'all') return joiners;
    return joiners.filter((j) => j.department === selectedDepartment);
  }, [joiners, selectedDepartment]);

  const kpiMetrics = {
    newJoiners: { label: 'Total Onboarding', value: joiners.length, trend: '+12% this month', highlight: false },
    documentsPending: { label: 'Action Required', value: 2, trend: 'Documents pending verification', highlight: true },
    inProgress: { label: 'In Progress', value: 3, trend: 'Actively moving through stages', highlight: false },
    readyForTraining: { label: 'Ready for Training', value: 1, trend: 'Pending module assignment', highlight: false },
  };

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto bg-gray-50/30 p-8 min-h-screen flex items-center justify-center animate-pulse">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <UserPlus size={48} className="animate-bounce" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Onboarding Data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="flex-1 overflow-y-auto bg-gray-50/30 min-h-screen font-sans text-gray-900 selection:bg-orange-100 selection:text-orange-900 pb-12">
        <div className="max-w-7xl mx-auto px-6 py-10">
          
          <div className="flex justify-between items-end mb-10 animate-slide-up" style={{ animationDelay: '0ms' }}>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Onboarding Overview</h1>
              <p className="text-sm text-gray-500 mt-1.5 font-medium">Manage and track new employee integration</p>
            </div>
            <button 
              onClick={() => navigate('/onboarding/new-joiners')}
              className="group flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-900 rounded-lg text-sm font-semibold hover:border-orange-300 hover:shadow-[0_4px_12px_rgba(249,115,22,0.08)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <UserPlus size={16} className="text-orange-500 group-hover:scale-110 transition-transform duration-300" />
              View All Joiners
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">
            {Object.entries(kpiMetrics).map(([key, metric], idx) => (
              <div 
                key={key} 
                className={`relative bg-white border ${metric.highlight ? 'border-orange-200 shadow-orange-50' : 'border-gray-200'} rounded-xl p-5 shadow-sm hover:shadow-md hover:border-orange-200 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden animate-slide-up`}
                style={{ animationDelay: `${50 * (idx + 1)}ms` }}
              >
                {metric.highlight && <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-orange-500" />}
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{metric.label}</p>
                <p className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">{metric.value}</p>
                <p className="text-xs text-gray-500 font-medium">{metric.trend}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white border border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] animate-slide-up" style={{ animationDelay: '200ms' }}>
                <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-xl">
                  <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Pipeline Status</h2>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="text-sm border border-gray-200 rounded-md shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 py-1.5 pl-3 pr-8 transition-colors cursor-pointer bg-white"
                  >
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>{dept === 'all' ? 'All Departments' : dept}</option>
                    ))}
                  </select>
                </div>
                <div className="p-3">
                  {ONBOARDING_STAGES.map((stage) => {
                    const stageCount = filteredJoiners.filter((j) => j.onboardingStage === stage.id).length;
                    return (
                      <div key={stage.id} className="flex items-center justify-between p-4 hover:bg-orange-50/40 rounded-lg transition-colors duration-200 group cursor-default">
                        <div className="flex items-center gap-4">
                          <span className={`w-2.5 h-2.5 rounded-full ${stage.dotColor} shadow-sm`}></span>
                          <span className="text-sm font-semibold text-gray-800">{stage.label}</span>
                        </div>
                        <div className="flex items-center gap-5">
                          <span className="text-sm font-bold text-gray-900">{stageCount} <span className="text-gray-400 font-medium">candidates</span></span>
                          <div className="p-1.5 rounded-md bg-gray-50 text-gray-300 group-hover:bg-orange-100 group-hover:text-orange-500 transition-all duration-200">
                            <ArrowRight size={14} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] animate-slide-up" style={{ animationDelay: '250ms' }}>
                <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 rounded-t-xl">
                  <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Recent Joiners</h2>
                </div>
                <div className="divide-y divide-gray-50">
                  {filteredJoiners.slice(0, 5).map((joiner) => {
                    const stageInfo = ONBOARDING_STAGES.find((s) => s.id === joiner.onboardingStage) || ONBOARDING_STAGES[0];
                    return (
                      <div key={joiner.id} className="flex items-center justify-between p-5 hover:bg-orange-50/30 transition-colors group cursor-pointer" onClick={() => navigate(`/onboarding/joiner/${joiner.id}`)}>
                        <div className="flex items-center gap-4 border-l-2 border-transparent group-hover:border-orange-400 pl-3 -ml-5 transition-all duration-300">
                          <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-sm font-bold text-orange-600 tracking-tighter shadow-sm group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                            {joiner.profileImage}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{joiner.name}</p>
                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium mt-0.5">
                              <span>{joiner.jobTitle}</span>
                              <span className="text-gray-300">•</span>
                              <span>{joiner.department}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-5">
                          <div className="flex items-center gap-2 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] px-3 py-1.5 rounded-full border border-gray-100">
                             <span className={`w-1.5 h-1.5 rounded-full ${stageInfo.dotColor}`}></span>
                             <span className="text-xs font-semibold text-gray-700">{stageInfo.label}</span>
                          </div>
                          {joiner.daysInStage > 7 && (
                            <AlertCircle size={16} className="text-red-400 animate-pulse" title={`Stalled for ${joiner.daysInStage} days`} />
                          )}
                          <ChevronRight size={18} className="text-gray-300 transform group-hover:translate-x-1 group-hover:text-orange-500 transition-all duration-300" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-4 animate-slide-up" style={{ animationDelay: '300ms' }}>
                <h2 className="px-2 py-2 text-xs font-bold text-gray-900 uppercase tracking-widest mb-2 border-b border-gray-100">Quick Actions</h2>
                <div className="space-y-1.5">
                  <button onClick={() => navigate('/onboarding/new-joiners')} className="w-full flex items-center justify-between px-3 py-3 hover:bg-orange-50 rounded-lg transition-colors text-sm font-semibold text-gray-700 hover:text-orange-700 group">
                    <span className="flex items-center gap-3"><Users size={16} className="text-gray-400 group-hover:text-orange-500 transition-colors"/> All Joiners</span>
                    <ChevronRight size={14} className="text-gray-300 group-hover:text-orange-400 transform group-hover:translate-x-1 transition-all" />
                  </button>
                  <button className="w-full flex items-center justify-between px-3 py-3 hover:bg-orange-50 rounded-lg transition-colors text-sm font-semibold text-gray-700 hover:text-orange-700 group opacity-70">
                    <span className="flex items-center gap-3"><FileCheck size={16} className="text-gray-400 group-hover:text-orange-500 transition-colors"/> Verification</span>
                  </button>
                  <button className="w-full flex items-center justify-between px-3 py-3 hover:bg-orange-50 rounded-lg transition-colors text-sm font-semibold text-gray-700 hover:text-orange-700 group opacity-70">
                    <span className="flex items-center gap-3"><Briefcase size={16} className="text-gray-400 group-hover:text-orange-500 transition-colors"/> Induction</span>
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-xl text-white animate-slide-up overflow-hidden relative" style={{ animationDelay: '350ms' }}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full transform translate-x-10 -translate-y-10"></div>
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2 text-white relative z-10">
                  <AlertCircle size={16} className="text-orange-400" />
                  SLA Guidelines
                </h3>
                <p className="text-sm leading-relaxed mb-5 text-gray-300 relative z-10">
                  Onboarding cycle SLA is strictly <span className="text-white font-bold">14 days</span>. Verification must clear within 48 hours to remain compliant.
                </p>
                <div className="text-xs font-semibold space-y-3 pt-5 border-t border-gray-700/50 relative z-10">
                  <div className="flex justify-between items-center group">
                    <span className="text-gray-400 group-hover:text-gray-200 transition-colors">Docs Verification</span> 
                    <span className="bg-gray-800 px-2 py-1 rounded text-orange-400 font-bold shadow-inner">48 hrs</span>
                  </div>
                  <div className="flex justify-between items-center group">
                    <span className="text-gray-400 group-hover:text-gray-200 transition-colors">Induction Setup</span> 
                    <span className="bg-gray-800 px-2 py-1 rounded text-white font-bold shadow-inner">Day 1</span>
                  </div>
                  <div className="flex justify-between items-center group">
                    <span className="text-gray-400 group-hover:text-gray-200 transition-colors">Training Assign</span> 
                    <span className="bg-gray-800 px-2 py-1 rounded text-white font-bold shadow-inner">Day 3</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default OnboardingMain;