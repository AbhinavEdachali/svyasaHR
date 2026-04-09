import React from 'react';
import { useRecruitment } from './context/RecruitmentContext';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, 
  CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from 'recharts';

const RecruitmentAnalytics = () => {
  const { candidates, jobs } = useRecruitment();

  // 1. Time to Hire (Mock Data for trend)
  const timeToHireData = [
    { month: 'Jan', days: 45 },
    { month: 'Feb', days: 42 },
    { month: 'Mar', days: 38 },
    { month: 'Apr', days: 35 },
  ];

  // 2. Application Sources
  const sourceCounts = candidates.reduce((acc, c) => {
    acc[c.source] = (acc[c.source] || 0) + 1;
    return acc;
  }, {});
  const sourceData = Object.keys(sourceCounts).map(source => ({
    name: source, value: sourceCounts[source]
  }));
  const COLORS = ['#F97316', '#3B82F6', '#10B981', '#8B5CF6', '#F43F5E'];

  // 3. Hiring by Department
  const deptData = jobs.map(j => ({
    name: j.department.substring(0, 4),
    hired: candidates.filter(c => c.jobId === j.id && c.stage === 'Hired').length,
    open: j.vacancies
  }));

  // 4. Candidate Conversion (Funnel approx using Bar)
  const funnelData = [
    { name: 'Applied', count: candidates.length },
    { name: 'Screening', count: candidates.filter(c => c.stage !== 'Applied' && c.stage !== 'Rejected').length },
    { name: 'Interview', count: candidates.filter(c => ['Interview', 'Shortlisted', 'Offer', 'Hired'].includes(c.stage)).length },
    { name: 'Offer', count: candidates.filter(c => ['Offer', 'Hired'].includes(c.stage)).length },
    { name: 'Hired', count: candidates.filter(c => c.stage === 'Hired').length },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Recruitment Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Deep insights into hiring performance and pipelines.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* TIME TO HIRE - LINE CHART */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Avg Time to Hire (Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeToHireData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <RechartsTooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="days" stroke="#10B981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* APPLICATION SOURCES - PIE CHART */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Application Sources</h2>
          <div className="h-64 flex">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="middle" align="right" layout="vertical" wrapperStyle={{ fontSize: '12px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* HIRING BY DEPARTMENT - BAR CHART */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Hiring vs Openings by Department</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <RechartsTooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="hired" name="Hired" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="open" name="Open Vacancies" fill="#F97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CONVERSION FUNNEL - BAR CHART */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Conversion Funnel</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ left: 20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#374151', fontWeight: 600 }} width={80} />
                <RechartsTooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="count" fill="#3B82F6" radius={[0, 4, 4, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === funnelData.length - 1 ? '#10B981' : '#3B82F6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RecruitmentAnalytics;
