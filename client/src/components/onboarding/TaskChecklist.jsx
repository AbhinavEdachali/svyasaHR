import React from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

const TaskChecklist = ({ tasks, onCompleteTask }) => {
  if (!tasks || tasks.length === 0) return <p className="text-sm text-gray-500">No tasks assigned.</p>;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <CheckCircle2 size={20} className="text-green-500" />;
      case 'In Progress': return <Clock size={20} className="text-orange-500" />;
      case 'Pending': 
      default: return <Circle size={20} className="text-gray-300 group-hover:text-gray-400 transition-colors" />;
    }
  };

  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <div key={task.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 group transition-all hover:bg-white hover:border-gray-200 hover:shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => task.status !== 'Completed' && onCompleteTask(task.id)}
              disabled={task.status === 'Completed'}
              className="focus:outline-none disabled:cursor-default"
            >
              {getStatusIcon(task.status)}
            </button>
            <div>
              <p className={`text-sm font-bold ${task.status === 'Completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                {task.title}
              </p>
              <p className="text-xs font-semibold text-gray-500 mt-0.5">
                Assigned by: {task.assignedBy} • Due: {new Date(task.dueDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${
            task.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' :
            task.status === 'In Progress' ? 'bg-orange-50 text-orange-700 border-orange-200' :
            'bg-white text-gray-600 border-gray-200'
          }`}>
            {task.status}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TaskChecklist;
