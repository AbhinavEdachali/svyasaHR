import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const SalaryDistributionChart = () => {
  const data = [
    { range: '< 20K', count: 120 },
    { range: '20K-40K', count: 350 },
    { range: '40K-60K', count: 210 },
    { range: '60K-100K', count: 115 },
    { range: '> 100K', count: 47 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
        <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
        <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={24} name="Employees" />
      </BarChart>
    </ResponsiveContainer>
  );
};
