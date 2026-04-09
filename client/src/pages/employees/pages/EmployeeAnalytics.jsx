import React, { memo } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EmployeeAnalytics = () => {
  const deptData = [
    { name: 'Eng', count: 120 },
    { name: 'HR', count: 25 },
    { name: 'Sales', count: 85 },
    { name: 'Mktg', count: 45 },
    { name: 'Support', count: 65 },
  ];

  const hiringTrend = [
    { month: 'Jan', hires: 12 },
    { month: 'Feb', hires: 18 },
    { month: 'Mar', hires: 8 },
    { month: 'Apr', hires: 25 },
    { month: 'May', hires: 30 },
    { month: 'Jun', hires: 22 },
  ];

  const growthData = [
    { year: '2020', size: 100 },
    { year: '2021', size: 250 },
    { year: '2022', size: 400 },
    { year: '2023', size: 580 },
    { year: '2024', size: 842 },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-6 lg:p-8 min-h-screen font-sans">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Employee Insights & Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Visualize hiring trends, departmental density, and growth.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Dept Headcount */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Department Headcount</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={deptData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="count" fill="#f97316" radius={[4, 4, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Hiring Trend */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Hiring Trend 2024</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hiringTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Line type="monotone" dataKey="hires" stroke="#3b82f6" strokeWidth={3} dot={{ strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Growth */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 col-span-1 lg:col-span-2">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Company Growth (YOY)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Line type="monotone" dataKey="size" stroke="#22c55e" strokeWidth={3} dot={{ strokeWidth: 2, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default memo(EmployeeAnalytics);
