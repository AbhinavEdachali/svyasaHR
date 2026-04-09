import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export const DepartmentAttendanceChart = () => {
  const data = [
    { name: 'Engineering', present: 120, leave: 5 },
    { name: 'Sales', present: 85, leave: 12 },
    { name: 'Marketing', present: 45, leave: 3 },
    { name: 'HR', present: 20, leave: 2 },
    { name: 'Support', present: 65, leave: 10 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} layout="vertical" margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
        <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
        <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
        <Bar dataKey="present" stackId="a" fill="#3b82f6" name="Present" radius={[0, 0, 0, 0]} barSize={16} />
        <Bar dataKey="leave" stackId="a" fill="#e5e7eb" name="On Leave" radius={[0, 4, 4, 0]} barSize={16} />
      </BarChart>
    </ResponsiveContainer>
  );
};
