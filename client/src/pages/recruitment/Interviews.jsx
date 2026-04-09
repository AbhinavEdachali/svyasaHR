import React, { useState } from 'react';
import { useRecruitment } from './context/RecruitmentContext';
import InterviewCard from '../../components/recruitment/InterviewCard';
import ScheduleInterviewModal from '../../components/recruitment/modals/ScheduleInterviewModal';
import { Plus, Search, Calendar as CalendarIcon, List } from 'lucide-react';

const Interviews = () => {
  const { interviews, candidates, scheduleInterview, updateInterview } = useRecruitment();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('upcoming');

  const filteredInterviews = interviews.filter((i) => {
    const searchMatch = i.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        i.jobRole.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!searchMatch) return false;

    if (activeTab === 'upcoming') return i.status === 'Scheduled';
    if (activeTab === 'completed') return i.status === 'Completed';
    if (activeTab === 'cancelled') return i.status === 'Cancelled';
    return true;
  }).sort((a,b) => new Date(a.date) - new Date(b.date));

  const handleCancel = (id) => updateInterview(id, { status: 'Cancelled' });
  const handleReschedule = (interview) => {
    alert("Reschedule capability opens the modal pre-filled. To be fully wired.");
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen p-8">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Interview Scheduling</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all technical, HR, and screening rounds.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm shadow-orange-500/20"
        >
          <Plus size={18} />
          <span>Schedule Interview</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8 overflow-hidden animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        {/* TABS & SEARCHBAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between p-4 border-b border-gray-100 gap-4 bg-gray-50/50">
          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg w-max">
            {['upcoming', 'completed', 'cancelled', 'all'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 text-xs font-bold capitalize rounded-md transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative max-w-sm w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search candidate or role..." 
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
            />
          </div>
        </div>

        {/* LIST */}
        <div className="p-6">
          {filteredInterviews.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 text-orange-200">
                <CalendarIcon size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">No interviews found</h3>
              <p className="text-sm text-gray-500">There are no {activeTab === 'all' ? '' : activeTab} interviews matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredInterviews.map((interview) => (
                <InterviewCard 
                  key={interview.id} 
                  interview={interview} 
                  onReschedule={handleReschedule}
                  onCancel={handleCancel}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ScheduleInterviewModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={scheduleInterview}
        candidates={candidates}
      />
    </div>
  );
};

export default Interviews;
