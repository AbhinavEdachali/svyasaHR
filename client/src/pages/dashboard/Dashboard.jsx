import React from 'react';
import HRAlertsPanel from './components/HRAlertsPanel';
import DashboardCharts from './components/DashboardCharts';
import WorkforceStats from './components/WorkforceStats';
import HROperations from './components/HROperations';
import DepartmentDistribution from './components/DepartmentDistribution';
import RecentActivity from './components/RecentActivity';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-6 lg:p-8 min-h-screen font-sans">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Workforce Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Good morning, {user?.name ? user.name.split(" ")[0] : "Admin"}. Here is your enterprise operations overview.
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex items-center gap-3">
          <select className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block p-2.5 font-medium shadow-sm transition-colors cursor-pointer outline-none">
            <option>All Departments</option>
            <option>Computer Science</option>
            <option>Human Resources</option>
            <option>Engineering</option>
          </select>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-4 rounded-lg shadow-sm transition-colors text-sm flex items-center gap-2"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* 1. HR ALERTS */}
      <div className="animate-slide-up" style={{ animationDelay: '0ms' }}>
        <HRAlertsPanel />
      </div>

      {/* 2. WORKFORCE CHARTS */}
      <div className="animate-slide-up" style={{ animationDelay: '50ms' }}>
        <DashboardCharts />
      </div>

      {/* 3. KEY STATS */}
      <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
        <WorkforceStats />
      </div>

      {/* 4. QUICK HR OPERATIONS */}
      <div className="animate-slide-up" style={{ animationDelay: '150ms' }}>
        <HROperations />
      </div>

      {/* 5 & 6. LOWER GRID: DEPT DISTRIBUTION & RECENT ACTIVITY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <DepartmentDistribution />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '250ms' }}>
          <RecentActivity />
        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;
