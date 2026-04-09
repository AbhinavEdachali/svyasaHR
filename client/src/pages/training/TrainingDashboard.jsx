import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTraining } from './context/TrainingContext';
import TrainingStats from '../../components/training/TrainingStats';
import TrainingCard from '../../components/training/TrainingCard';
import { ChevronRight, Calendar, MapPin, Users, Clock } from 'lucide-react';

const TrainingDashboard = () => {
  const navigate = useNavigate();
  const { stats, enrollments, trainingPrograms } = useTraining();

  // Augment enrollments with program name
  const recentActivity = enrollments.slice(0, 5).map(en => {
    const prog = trainingPrograms.find(p => p.id === en.programId);
    return { ...en, programName: prog?.name || `Program #${en.programId}` };
  });

  const upcomingSessions = trainingPrograms.filter(p => ['Upcoming', 'Active'].includes(p.status)).slice(0, 3);

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Training & Development</h1>
          <p className="text-sm text-gray-500 mt-1">Overview of employee learning programs and certifications.</p>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <TrainingStats stats={stats} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* RECENT ACTIVITY */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Recent Training Activity</h2>
            <button onClick={() => navigate('/training/enrollments')} className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View All <ChevronRight size={16} />
            </button>
          </div>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-gray-400 py-4">No recent training activity.</p>
          ) : (
            <div className="space-y-4">
              {recentActivity.map(en => <TrainingCard key={en.id} enrollment={en} />)}
            </div>
          )}
        </div>

        {/* UPCOMING SESSIONS */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Upcoming Sessions</h2>
            <button onClick={() => navigate('/training/programs')} className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              All <ChevronRight size={16} />
            </button>
          </div>
          {upcomingSessions.length === 0 ? (
            <p className="text-sm text-gray-400 py-4">No upcoming sessions.</p>
          ) : (
            <div className="space-y-4">
              {upcomingSessions.map(session => (
                <div key={session.id} onClick={() => navigate(`/training/program/${session.id}`)} className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all cursor-pointer group">
                  <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">{session.name}</h4>
                  <div className="space-y-1.5 text-xs font-semibold text-gray-500">
                    <div className="flex items-center gap-1.5"><Users size={14} className="text-gray-400" /> {session.trainer}</div>
                    <div className="flex items-center gap-1.5"><Calendar size={14} className="text-gray-400" /> {new Date(session.startDate).toLocaleDateString()}</div>
                    <div className="flex items-center gap-1.5"><Clock size={14} className="text-gray-400" /> {session.duration} • {session.mode}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrainingDashboard;
