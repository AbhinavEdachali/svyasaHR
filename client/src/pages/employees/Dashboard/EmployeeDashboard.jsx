import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, BookOpen, Settings, UserPlus, Coffee,
  TrendingUp, Activity, CheckCircle, Calendar, ChevronRight,
  Gift, Briefcase, FileCheck, FileText, BarChart3
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useEmployees } from '../../../components/employees/EmployeeContext';
import StatCard from '../../../components/dashboard/StatCard';

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899'];

const growthData = [
  { name: 'Jan', employees: 420 },
  { name: 'Feb', employees: 435 },
  { name: 'Mar', employees: 440 },
  { name: 'Apr', employees: 450 },
  { name: 'May', employees: 462 },
  { name: 'Jun', employees: 485 },
];

const EmployeeDashboard = () => {
  const { stats, employees } = useEmployees();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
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

  // Dynamic chart data from context
  const deptMap = {};
  employees.forEach(e => { deptMap[e.department] = (deptMap[e.department] || 0) + 1; });
  const deptData = Object.keys(deptMap).map(k => ({ name: k, count: deptMap[k] }));

  const typeData = [
    { name: 'Teaching', value: stats.teaching },
    { name: 'Non-Teaching', value: stats.nonTeaching },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-6 lg:p-8 min-h-screen font-sans">
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between mb-8 animate-slide-up" style={{ animationDelay: '0ms' }}>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Employee Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Overview of college teaching and non-teaching personnel.</p>
        </div>
        <Link
          to="/employees/directory"
          className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-orange-500/20"
        >
          <UserPlus size={16} />
          <span>Add Employee</span>
        </Link>
      </div>

      {/* KPI CARDS — grid-cols-2 md:3 lg:5 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '50ms' }}>
        <StatCard route="/employees/directory"                label="Total Staff"    value={stats.total}      icon={Users}    iconBg="bg-blue-100 text-blue-600" trend="+12% from last week" />
        <StatCard route="/employees/directory?type=teaching"  label="Teaching Staff"  value={stats.teaching}   icon={BookOpen}  iconBg="bg-orange-100 text-orange-600" trend="+4% this semester" />
        <StatCard route="/employees/directory?type=non-teaching" label="Support Staff"  value={stats.nonTeaching} icon={Settings}  iconBg="bg-purple-100 text-purple-600" trend="+2% this quarter" />
        <StatCard route="/employees/directory?filter=new"     label="New Hires"       value={stats.newJoiners}  icon={UserPlus}  iconBg="bg-green-100 text-green-600"  trend="+5 this month" />
        <StatCard route="/attendance"                         label="On Leave"        value={stats.onLeave}     icon={Coffee}    iconBg="bg-amber-100 text-amber-600"  trend="Today's count" />
      </div>

      {/* ANALYTICS + QUICK TASKS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* WORKFORCE ANALYTICS */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <TrendingUp size={20} className="text-orange-500" /> Workforce Analytics
            </h2>
            <Link to="/employees/analytics" className="text-xs font-semibold text-orange-500 hover:text-orange-600 flex items-center">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Line Chart */}
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase mb-3 text-center">Headcount Growth</p>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                  <Tooltip wrapperStyle={{ outline: 'none' }} cursor={{ stroke: '#f3f4f6', strokeWidth: 2 }} />
                  <Line type="monotone" dataKey="employees" stroke="#f97316" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            {/* Pie Chart */}
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase mb-3 text-center">Staff by Type</p>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={typeData} innerRadius={55} outerRadius={75} paddingAngle={5} dataKey="value" stroke="none">
                    {typeData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          {/* Bar Chart */}
          <div className="mt-6 pt-6 border-t border-gray-50">
            <p className="text-xs font-bold text-gray-400 uppercase mb-3 text-center">Department Headcount</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <Tooltip cursor={{ fill: '#fef7f0' }} />
                <Bar dataKey="count" fill="#f97316" radius={[4, 4, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* QUICK HR TASKS */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-slide-up" style={{ animationDelay: '150ms' }}>
          <div className="flex items-center justify-between mb-6 border-b border-gray-50 pb-4">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <CheckCircle size={16} className="text-orange-500" /> Quick HR Tasks
            </h2>
          </div>
          <div className="space-y-3">
            <TaskItem title="Approve Leave Requests" desc="5 pending requests" icon={Coffee} color="text-amber-500" bgColor="bg-amber-50" />
            <TaskItem title="Verify Documents" desc="3 missing KYC" icon={FileCheck} color="text-blue-500" bgColor="bg-blue-50" />
            <TaskItem title="Complete Onboarding" desc="2 joiners today" icon={Briefcase} color="text-green-500" bgColor="bg-green-50" />
            <TaskItem title="Review Performance" desc="4 pending reviews" icon={BarChart3} color="text-purple-500" bgColor="bg-purple-50" />
          </div>
        </div>
      </div>

      {/* RECENT ACTIVITY + UPCOMING EVENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RECENT ACTIVITY */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center justify-between mb-6 border-b border-gray-50 pb-4">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Activity size={16} className="text-orange-500" /> Recent Activity
            </h2>
            <Link to="/employees/history" className="text-xs font-semibold text-orange-500 hover:text-orange-600 flex items-center">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            <ActivityItem type="hire" name="Dr. Sarah Connor" info="Computer Science • 2 hours ago" />
            <ActivityItem type="promotion" name="Prof. Alan Turing" info="Mathematics • 1 day ago" />
            <ActivityItem type="leave" name="John Smith" info="Administration • 4 hours ago" />
            <ActivityItem type="resign" name="Emma Davis" info="Library • 2 days ago" />
          </div>
        </div>

        {/* UPCOMING EVENTS */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 animate-slide-up" style={{ animationDelay: '250ms' }}>
          <div className="flex items-center justify-between mb-6 border-b border-gray-50 pb-4">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <Calendar size={16} className="text-orange-500" /> Upcoming Events
            </h2>
          </div>
          <div className="space-y-4">
            <EventItem icon={Gift} color="text-pink-500 bg-pink-50" title="Emma Davis's Birthday" date="Tomorrow, Oct 12" />
            <EventItem icon={Briefcase} color="text-purple-500 bg-purple-50" title="Michael Chen — 3 Year Anniversary" date="Oct 15" />
            <EventItem icon={FileText} color="text-blue-500 bg-blue-50" title="Contract Renewal: Security Staff" date="Oct 31" />
            <EventItem icon={Calendar} color="text-green-500 bg-green-50" title="Prof. Curie's Birthday" date="Nov 7" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Sub-Components ──────────────────────────────────────────── */

const TaskItem = ({ title, desc, icon: Icon, color, bgColor }) => (
  <div className="group rounded-xl border border-gray-100 p-4 hover:shadow-md transition-all duration-200 cursor-pointer flex items-center justify-between bg-white hover:border-orange-200">
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bgColor} ${color} group-hover:bg-orange-50 group-hover:text-orange-500 transition-colors`}>
        <Icon size={18} />
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{title}</h4>
        <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
      </div>
    </div>
    <ChevronRight size={16} className="text-gray-300 group-hover:text-orange-500 transition-colors" />
  </div>
);

const ACTIVITY_COLORS = {
  hire: 'bg-green-50 text-green-500 border-green-100',
  promotion: 'bg-blue-50 text-blue-500 border-blue-100',
  leave: 'bg-amber-50 text-amber-500 border-amber-100',
  resign: 'bg-red-50 text-red-500 border-red-100',
};
const ACTIVITY_LABELS = { hire: 'New Hire', promotion: 'Promotion', leave: 'Leave Approved', resign: 'Resignation' };

const ActivityItem = ({ type, name, info }) => (
  <div className="flex gap-4 items-start">
    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border ${ACTIVITY_COLORS[type]}`}>
      <UserPlus size={14} />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-gray-900 truncate">
        {name} <span className="font-normal text-gray-500">· {ACTIVITY_LABELS[type]}</span>
      </p>
      <p className="text-xs text-gray-400 mt-1">{info}</p>
    </div>
  </div>
);

const EventItem = ({ icon: Icon, color, title, date }) => (
  <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
      <Icon size={18} />
    </div>
    <div className="min-w-0 flex-1">
      <h4 className="text-sm font-bold text-gray-900 truncate">{title}</h4>
      <p className="text-xs text-gray-500 mt-0.5">{date}</p>
    </div>
  </div>
);

export default EmployeeDashboard;
