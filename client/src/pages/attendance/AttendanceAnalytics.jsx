import React from 'react';
import { useAttendance } from './context/AttendanceContext';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from 'recharts';

const AttendanceAnalytics = () => {
  const { attendanceRecords } = useAttendance();

  // 1. Attendance Trend (Mock)
  const trendData = [
    { day: 'Mon', rate: 95 },
    { day: 'Tue', rate: 92 },
    { day: 'Wed', rate: 94 },
    { day: 'Thu', rate: 89 },
    { day: 'Fri', rate: 85 },
  ];

  // 2. Department Attendance
  const deptData = [
    { name: 'Eng', rate: 96 },
    { name: 'Des', rate: 94 },
    { name: 'Mar', rate: 88 },
    { name: 'Sal', rate: 90 },
    { name: 'HR', rate: 98 },
  ];

  // 3. Status Distribution 
  // We use the full mock records array for this quick pie
  const presentVal = attendanceRecords.filter(r => r.status === 'Present').length;
  const lateVal = attendanceRecords.filter(r => r.status === 'Late').length;
  const absentVal = attendanceRecords.filter(r => r.status === 'Absent').length;
  
  const statusData = [
    { name: 'Present', value: presentVal || 40 }, // fallback values if too small
    { name: 'Late', value: lateVal || 5 },
    { name: 'Absent (incl. Leave)', value: absentVal || 8 }
  ];
  const STATUS_COLORS = ['#10B981', '#F59E0B', '#EF4444'];

  // 4. Leave Pattern
  const leaveData = [
    { type: 'Sick', count: 12 },
    { type: 'Casual', count: 18 },
    { type: 'Annual', count: 25 },
    { type: 'Maternity', count: 4 },
  ];
  const LEAVE_COLORS = ['#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6'];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Attendance Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Deep dive into workforce attendance patterns and anomalies.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* TREND */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Weekly Attendance Trend (%)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} domain={[0, 100]} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* DEPT RATE */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Department Attendance Rate (%)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} domain={[0, 100]} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="rate" name="Rate %" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* OVERALL STATUS PIE */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Daily Status Distribution</h2>
          <div className="h-64 flex">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                  {statusData.map((_, i) => <Cell key={i} fill={STATUS_COLORS[i % STATUS_COLORS.length]} />)}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="middle" align="right" layout="vertical" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* LEAVE TYPE PIE */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Leave Type Distribution</h2>
          <div className="h-64 flex">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={leaveData} cx="50%" cy="50%" outerRadius={90} paddingAngle={2} dataKey="count">
                  {leaveData.map((_, i) => <Cell key={i} fill={LEAVE_COLORS[i % LEAVE_COLORS.length]} />)}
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

export default AttendanceAnalytics;
