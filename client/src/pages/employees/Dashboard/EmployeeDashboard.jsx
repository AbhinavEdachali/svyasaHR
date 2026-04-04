import React, { useState, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  Settings, 
  UserPlus, 
  Coffee,
  TrendingUp,
  Activity
} from 'lucide-react';

const mockData = {
  totalEmployees: 485,
  teachingStaff: 210,
  nonTeachingStaff: 275,
  newEmployees: 12,
  onLeave: 18,
  departments: [
    { name: 'Computer Science', count: 45, type: 'Teaching' },
    { name: 'Mechanical', count: 35, type: 'Teaching' },
    { name: 'Administration', count: 120, type: 'Non-Teaching' },
    { name: 'Library', count: 15, type: 'Non-Teaching' },
    { name: 'Accounts', count: 25, type: 'Non-Teaching' },
  ],
  recentActivity: [
    { id: 1, action: 'New Hire', name: 'Dr. Sarah Connor', dept: 'Computer Science', time: '2 hours ago' },
    { id: 2, action: 'Leave Approved', name: 'John Smith', dept: 'Administration', time: '4 hours ago' },
    { id: 3, action: 'Promotion', name: 'Prof. Alan Turing', dept: 'Computer Science', time: '1 day ago' },
    { id: 4, action: 'Resignation', name: 'Emma Davis', dept: 'Library', time: '2 days ago' },
  ]
};

const EmployeeDashboard = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto bg-gray-50/30 p-8 min-h-screen flex items-center justify-center animate-pulse">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <Users size={48} className="animate-bounce" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Employee Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen font-sans">
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between mb-8 animate-slide-up" style={{ animationDelay: '0ms' }}>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Employee Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Overview of college teaching and non-teaching personnel.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-orange-500/20">
          <UserPlus size={16} />
          <span>Add Employee</span>
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '50ms' }}>
        <SummaryCard title="Total Staff" value={mockData.totalEmployees} icon={Users} color="bg-blue-50 text-blue-500" />
        <SummaryCard title="Teaching Staff" value={mockData.teachingStaff} icon={BookOpen} color="bg-orange-50 text-orange-500" />
        <SummaryCard title="Non-Teaching" value={mockData.nonTeachingStaff} icon={Settings} color="bg-purple-50 text-purple-500" />
        <SummaryCard title="New Joinees" value={mockData.newEmployees} icon={UserPlus} color="bg-green-50 text-green-500" />
        <SummaryCard title="On Leave" value={mockData.onLeave} icon={Coffee} color="bg-amber-50 text-amber-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* DEPARTMENT OVERVIEW */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <TrendingUp size={20} className="text-orange-500" /> Department Distribution
            </h2>
          </div>
          <div className="space-y-4">
            {mockData.departments.map(dept => (
              <div key={dept.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{dept.name}</span>
                  <span className="text-gray-500">{dept.count} Members</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${dept.type === 'Teaching' ? 'bg-orange-400' : 'bg-blue-400'}`} 
                    style={{ width: `${(dept.count / mockData.totalEmployees) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT ACTIVITY */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-slide-up" style={{ animationDelay: '150ms' }}>
          <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-2">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Activity size={16} className="text-orange-500" /> Recent Activity
            </h2>
          </div>
          <div className="space-y-4">
            {mockData.recentActivity.map(activity => (
              <div key={activity.id} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center flex-shrink-0 text-gray-400 border border-gray-100">
                  <UserPlus size={14} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {activity.name} <span className="font-normal text-gray-500">· {activity.action}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{activity.dept} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const SummaryCard = ({ title, value, icon, color }) => {
  const IconComponent = icon;
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 mt-2">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <IconComponent size={20} />
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
