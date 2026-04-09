import React, { useState } from 'react';
import { useOnboarding } from './context/OnboardingContext';
import TaskChecklist from '../../components/onboarding/TaskChecklist';
import AssignTaskModal from '../../components/onboarding/modals/AssignTaskModal';
import { Plus, Filter, Search, CheckCircle2, Clock, Circle } from 'lucide-react';

const OnboardingTasks = () => {
  const { onboardingTasks, newHires, completeTask, assignTask } = useOnboarding();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Augment task data with explicitly mapped Hire names via their ID
  const augmentedTasks = onboardingTasks.map(t => {
    const hire = newHires.find(h => h.id === t.hireId);
    return { ...t, hireName: hire ? hire.name : 'Unknown' };
  });

  const filteredTasks = augmentedTasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        t.hireName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'All' || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <div className="p-3 bg-green-50 text-green-600 rounded-lg border border-green-200"><CheckCircle2 size={20} /></div>;
      case 'In Progress': return <div className="p-3 bg-orange-50 text-orange-600 rounded-lg border border-orange-200"><Clock size={20} /></div>;
      case 'Pending': 
      default: return <div className="p-3 bg-gray-50 text-gray-500 rounded-lg border border-gray-200"><Circle size={20} /></div>;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Task Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all onboarding tasks across every active new hire.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm shadow-blue-500/20"
        >
          <Plus size={18} />
          <span>Assign New Task</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
         {['Pending', 'In Progress', 'Completed'].map(status => {
            const count = onboardingTasks.filter(t => t.status === status).length;
            return (
              <div 
                key={status} 
                onClick={() => setStatusFilter(status === statusFilter ? 'All' : status)}
                className={`bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer transition-colors hover:border-blue-200 ${statusFilter === status ? 'ring-2 ring-blue-500/20 border-blue-300' : ''}`}
              >
                <div>
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">{status} Tasks</h3>
                  <p className="text-2xl font-black text-gray-900 mt-1">{count}</p>
                </div>
                {getStatusIcon(status)}
              </div>
            );
         })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
           <div className="relative max-w-md w-full">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
             <input 
               type="text" 
               placeholder="Search tasks or employees..." 
               value={searchTerm}
               onChange={e => setSearchTerm(e.target.value)}
               className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
             />
           </div>
           {statusFilter !== 'All' && (
             <button onClick={() => setStatusFilter('All')} className="text-sm font-bold text-blue-600">Clear Filters</button>
           )}
        </div>

        {/* REUSE TASKCHECKLIST BUT WE WILL RENDER IT MANUALLY TO INJECT HIRE NAME */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <p className="text-center py-8 text-sm text-gray-500">No tasks match your exact filter criteria.</p>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 group transition-all hover:bg-white hover:border-gray-200 hover:shadow-sm gap-4">
                <div className="flex items-start md:items-center gap-4">
                  <button 
                    onClick={() => task.status !== 'Completed' && completeTask(task.id)}
                    disabled={task.status === 'Completed'}
                    className="focus:outline-none disabled:cursor-default mt-0.5 md:mt-0 flex-shrink-0"
                  >
                    {task.status === 'Completed' ? <CheckCircle2 size={20} className="text-green-500" /> : task.status === 'In Progress' ? <Clock size={20} className="text-orange-500" /> : <Circle size={20} className="text-gray-300 hover:text-gray-400 transition-colors" />}
                  </button>
                  <div>
                    <h3 className={`text-sm font-bold ${task.status === 'Completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                      {task.title}
                    </h3>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5 flex flex-wrap gap-2">
                      <span className="text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">{task.hireName}</span>
                      <span>Assigned by {task.assignedBy}</span>
                      <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>
                    </p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border w-max ${
                  task.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' :
                  task.status === 'In Progress' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                  'bg-white text-gray-600 border-gray-200'
                }`}>
                  {task.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <AssignTaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={assignTask}
        newHires={newHires}
      />
    </div>
  );
};

export default OnboardingTasks;
