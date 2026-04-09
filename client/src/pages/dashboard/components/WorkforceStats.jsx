import React, { memo } from 'react';
import { Users, UserCheck, UserMinus, Clock, Briefcase, Building } from 'lucide-react';
import { useEmployees } from '../../../context/EmployeeContext';
import StatCard from '../../../components/dashboard/StatCard';

const WorkforceStats = () => {
  const { employees } = useEmployees();

  const total = employees.length;
  const onLeave = employees.filter(e => e.status === 'On Leave').length;
  const active = total - onLeave;
  const depts = [...new Set(employees.map(e => e.department))].length;

  const stats = [
    { label: 'Total Staff',   value: total,    icon: Users,     trend: '+12% from last week', iconBg: 'bg-blue-100 text-blue-600',   route: '/employees/directory' },
    { label: 'Active Today',  value: active,   icon: UserCheck,  trend: '+8% from last week',  iconBg: 'bg-green-100 text-green-600', route: '/attendance' },
    { label: 'On Leave',      value: onLeave,  icon: UserMinus,  trend: 'Stable this week',    iconBg: 'bg-amber-100 text-amber-600', route: '/attendance' },
    { label: 'Pending Leave', value: 18,       icon: Clock,      trend: '+3 new requests',     iconBg: 'bg-orange-100 text-orange-600', route: '/attendance' },
    { label: 'Open Roles',    value: 24,       icon: Briefcase,  trend: '+5 new roles',        iconBg: 'bg-purple-100 text-purple-600', route: '/recruitment' },
    { label: 'Departments',   value: depts,    icon: Building,   trend: 'No changes',          iconBg: 'bg-slate-100 text-slate-600', route: '/employees/directory' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8 mt-2">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default memo(WorkforceStats);
