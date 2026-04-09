import React from 'react';
import { useTraining } from './context/TrainingContext';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from 'recharts';

const TrainingAnalytics = () => {
  const { trainingPrograms, enrollments, certifications, skills } = useTraining();

  // 1. Completion Rate
  const completionData = [
    { month: 'Jan', rate: 72 },
    { month: 'Feb', rate: 78 },
    { month: 'Mar', rate: 85 },
    { month: 'Apr', rate: 82 },
  ];

  // 2. Enrollment Status Pie
  const enrolledCount = enrollments.filter(e => e.status === 'Enrolled').length;
  const inProgressCount = enrollments.filter(e => e.status === 'In Progress').length;
  const completedCount = enrollments.filter(e => e.status === 'Completed').length;
  const statusData = [
    { name: 'Enrolled', value: enrolledCount },
    { name: 'In Progress', value: inProgressCount },
    { name: 'Completed', value: completedCount }
  ];
  const STATUS_COLORS = ['#3B82F6', '#F97316', '#10B981'];

  // 3. Department Distribution
  const deptMap = trainingPrograms.reduce((acc, p) => {
    acc[p.department] = (acc[p.department] || 0) + 1;
    return acc;
  }, {});
  const deptData = Object.keys(deptMap).map(dept => ({ name: dept.substring(0, 6), programs: deptMap[dept] }));

  // 4. Skill Level Distribution
  const levelMap = skills.reduce((acc, s) => {
    acc[s.level] = (acc[s.level] || 0) + 1;
    return acc;
  }, {});
  const skillData = ['Beginner', 'Intermediate', 'Advanced', 'Expert'].map(l => ({ name: l.substring(0, 3), count: levelMap[l] || 0 }));
  const SKILL_COLORS = ['#EF4444', '#F59E0B', '#3B82F6', '#10B981'];

  // 5. Certification Rate
  const certData = [
    { name: 'Active', value: certifications.filter(c => c.status === 'Active').length },
    { name: 'Expired', value: certifications.filter(c => c.status === 'Expired').length },
  ];
  const CERT_COLORS = ['#10B981', '#EF4444'];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Training Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Measure training effectiveness and skill development trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* COMPLETION RATE */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Completion Rate Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={completionData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} domain={[0, 100]} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="rate" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ENROLLMENT STATUS PIE */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Training Participation</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                  {statusData.map((_, i) => <Cell key={i} fill={STATUS_COLORS[i]} />)}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="middle" align="right" layout="vertical" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* DEPT DISTRIBUTION */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Department Training Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="programs" name="Programs" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SKILL IMPROVEMENT */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Skill Level Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="count" name="Employees">
                  {skillData.map((_, i) => <Cell key={i} fill={SKILL_COLORS[i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CERTIFICATION RATE */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm lg:col-span-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Certification Status Overview</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={certData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={5} dataKey="value">
                  {certData.map((_, i) => <Cell key={i} fill={CERT_COLORS[i]} />)}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="middle" align="right" layout="vertical" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TrainingAnalytics;
