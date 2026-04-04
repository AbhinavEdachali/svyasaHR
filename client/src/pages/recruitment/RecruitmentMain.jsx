import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiBriefcase,
  FiUsers,
  FiList,
  FiCalendar,
  FiCheckCircle,
  FiChevronRight,
  FiTrendingUp,
  FiClock,
  FiFileText,
  FiMoreVertical,
  FiFilter
} from 'react-icons/fi';

const RecruitmentMain = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // --- MOCK DATA ---
  // In a real application, these would be fetched via useEffect from the API.
  const [metrics, setMetrics] = useState({
    openPositions: 0,
    newApplicants: 0,
    inScreening: 0,
    interviewsScheduled: 0,
  });

  const [recentApplications, setRecentApplications] = useState([]);
  const [pipelineStats, setPipelineStats] = useState([]);

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setMetrics({
        openPositions: 12,
        newApplicants: 34,
        inScreening: 18,
        interviewsScheduled: 7,
      });

      setPipelineStats([
        { stage: 'Applied', count: 145, color: 'bg-blue-500' },
        { stage: 'Screening', count: 48, color: 'bg-indigo-500' },
        { stage: 'Interview', count: 18, color: 'bg-orange-500' },
        { stage: 'Offered', count: 4, color: 'bg-green-500' },
        { stage: 'Hired', count: 2, color: 'bg-emerald-600' },
      ]);

      setRecentApplications([
        { id: 1, name: "Sarah Jenkins", role: "Senior Frontend Engineer", status: "New", appliedAt: "2 hours ago", avatar: "SJ" },
        { id: 2, name: "Michael Chen", role: "Product Designer", status: "Screening", appliedAt: "4 hours ago", avatar: "MC" },
        { id: 3, name: "Amelia Rodriguez", role: "HR Manager", status: "Interview", appliedAt: "1 day ago", avatar: "AR" },
        { id: 4, name: "David Kim", role: "Backend Developer", status: "Offered", appliedAt: "2 days ago", avatar: "DK" },
      ]);

      setLoading(false);
    }, 800);
  }, []);

  const getStatusBadge = (status) => {
    const styles = {
      'New': 'bg-blue-50 text-blue-600 border-blue-100',
      'Screening': 'bg-indigo-50 text-indigo-600 border-indigo-100',
      'Interview': 'bg-orange-50 text-orange-600 border-orange-100',
      'Offered': 'bg-green-50 text-green-600 border-green-100',
    };
    return (
      <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${styles[status] || 'bg-gray-50 text-gray-600 border-gray-100'}`}>
        {status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto bg-gray-50/30 p-8 min-h-screen flex items-center justify-center animate-pulse">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <FiBriefcase size={48} className="animate-bounce" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Recruitment Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Recruitment Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Manage job openings, candidates, and hiring workflows.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm">
            <FiFileText />
            <span>Generate Report</span>
          </button>
          <button 
            onClick={() => navigate('/recruitment/jobs')}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-orange-500/20"
          >
            <FiBriefcase />
            <span>Manage Jobs</span>
          </button>
        </div>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Active Jobs', value: metrics.openPositions, icon: FiBriefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'New Apps', value: metrics.newApplicants, icon: FiUsers, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'In Screening', value: metrics.inScreening, icon: FiList, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Interviews', value: metrics.interviewsScheduled, icon: FiCalendar, color: 'text-green-600', bg: 'bg-green-50' }
        ].map((metric, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{metric.label}</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2">{metric.value}</h3>
              </div>
              <div className={`p-3 rounded-lg ${metric.bg} ${metric.color}`}>
                <metric.icon size={20} />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4 text-xs font-medium text-green-600">
              <FiTrendingUp size={12} />
              <span>+12% from last week</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* MAIN COLUMN (Left - 2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* HIRING PIPELINE VIEW */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Total Hiring Pipeline</h2>
              <button 
                onClick={() => navigate('/recruitment/pipeline')}
                className="text-sm font-medium text-orange-600 hover:text-orange-700 flex items-center gap-1"
              >
                View full pipeline <FiChevronRight size={16} />
              </button>
            </div>
            
            <div className="relative pt-8 pb-4">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full hidden sm:block"></div>
              <div className="grid grid-cols-5 gap-4 relative z-10">
                {pipelineStats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full ${stat.color} text-white flex items-center justify-center font-bold shadow-md mb-3 ring-4 ring-white`}>
                      {stat.count}
                    </div>
                    <span className="text-sm font-medium text-gray-700 whitespace-nowrap">{stat.stage}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RECENT APPLICATIONS TABLE */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <FiFilter size={18} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Candidate</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Applied Role</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Time</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentApplications.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">
                            {app.avatar}
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{app.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{app.role}</span>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(app.status)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <FiClock size={12} />
                          <span>{app.appliedAt}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-gray-400 hover:text-orange-600 p-1 opacity-0 group-hover:opacity-100 transition-all">
                          <FiChevronRight size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50/30 text-center">
              <button className="text-sm font-medium text-orange-600 hover:text-orange-700">
                View all applications
              </button>
            </div>
          </div>

        </div>

        {/* SIDEBAR COLUMN (Right - 1/3 width) */}
        <div className="space-y-8">
          
          {/* QUICK ACTIONS */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {[
                { title: 'Create Job Opening', desc: 'Draft a new requirement', icon: FiBriefcase, path: '/recruitment/jobs' },
                { title: 'Schedule Interview', desc: 'Set up candidate meetings', icon: FiCalendar, path: '/recruitment/pipeline' },
                { title: 'Draft Offer Letter', desc: 'Prepare joining documents', icon: FiCheckCircle, path: '/recruitment/offers-joining' }
              ].map((action, idx) => (
                <button 
                  key={idx}
                  onClick={() => navigate(action.path)}
                  className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-orange-200 hover:bg-orange-50/30 transition-all group text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-50 group-hover:bg-orange-100 group-hover:text-orange-600 text-gray-500 rounded-md transition-colors">
                      <action.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{action.title}</p>
                      <p className="text-xs text-gray-500">{action.desc}</p>
                    </div>
                  </div>
                  <FiChevronRight className="text-gray-400 group-hover:text-orange-500 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* UPCOMING INTERVIEWS WIDGET */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Today's Interviews</h2>
              <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 rounded-full">3</span>
            </div>
            <div className="space-y-4">
              {[
                { time: '10:00 AM', type: 'Technical', candidate: 'Michael Chen', role: 'Product Designer' },
                { time: '01:30 PM', type: 'HR Round', candidate: 'Sarah Jenkins', role: 'Frontend Engineer' },
                { time: '04:00 PM', type: 'Final', candidate: 'Amelia Rodriguez', role: 'HR Manager' }
              ].map((interview, idx) => (
                <div key={idx} className="flex gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors border-l-2 border-transparent hover:border-orange-500 cursor-pointer">
                  <div className="text-xs font-bold text-gray-900 w-16 pt-0.5">{interview.time}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{interview.candidate}</p>
                    <p className="text-xs text-gray-500">{interview.type} • {interview.role}</p>
                  </div>
                </div>
               ))}
            </div>
            <button className="w-full mt-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
              View Calendar
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RecruitmentMain;
