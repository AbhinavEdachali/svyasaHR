import React, { useState } from 'react';
import { useOnboarding } from './context/OnboardingContext';
import OrientationCard from '../../components/onboarding/OrientationCard';
import ScheduleOrientationModal from '../../components/onboarding/modals/ScheduleOrientationModal';
import { Plus, Calendar as CalendarIcon } from 'lucide-react';

const OrientationSchedule = () => {
  const { orientationSchedules, newHires, scheduleOrientation } = useOnboarding();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCancel = (id) => {
    alert(`Mock Cancel behavior. Would delete session with ID: ${id}`);
  };

  const handleEdit = (session) => {
    alert(`Mock Edit behavior for: ${session.sessionName}. Opens prefilled modal.`);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Orientation & Training Events</h1>
          <p className="text-sm text-gray-500 mt-1">Manage global HR intake sessions and track participant attendance.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm shadow-blue-500/20"
        >
          <Plus size={18} />
          <span>Create Session</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        {orientationSchedules.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 text-blue-300 border border-blue-100">
              <CalendarIcon size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No upcoming orientations</h3>
            <p className="text-sm text-gray-500 max-w-sm mb-6">Schedule bulk induction events to onboard multiple new hires effectively on their first day.</p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2 text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              Create First Session
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orientationSchedules.map(session => (
              <OrientationCard 
                key={session.id} 
                session={session} 
                onEdit={handleEdit}
                onCancel={handleCancel}
              />
            ))}
          </div>
        )}
      </div>

      <ScheduleOrientationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={scheduleOrientation}
        newHires={newHires}
      />
    </div>
  );
};

export default OrientationSchedule;
