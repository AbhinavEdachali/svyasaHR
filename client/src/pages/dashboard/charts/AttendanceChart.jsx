import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const AttendanceChart = () => {
  const data = [
    { name: 'Mon', present: 800, absent: 42 },
    { name: 'Tue', present: 810, absent: 32 },
    { name: 'Wed', present: 825, absent: 17 },
    { name: 'Thu', present: 790, absent: 52 },
    { name: 'Fri', present: 780, absent: 62 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
        <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Bar dataKey="present" fill="#f97316" radius={[4, 4, 0, 0]} barSize={24} name="Present" />
        <Bar dataKey="absent" fill="#e5e7eb" radius={[4, 4, 0, 0]} barSize={24} name="Absent/Leave" />
      </BarChart>
    </ResponsiveContainer>
  );
};
