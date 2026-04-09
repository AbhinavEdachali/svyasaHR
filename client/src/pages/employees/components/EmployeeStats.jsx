import React, { memo } from 'react';
import { Users, UserPlus, FileCheck, Building, Clock } from 'lucide-react';
import StatCard from '../../../components/dashboard/StatCard';

const EmployeeStats = ({ employees }) => {
  const total = employees.length;
  const teaching = employees.filter(e => e.type === 'Teaching').length;
  const nonTeaching = employees.filter(e => e.type !== 'Teaching').length;
  const newJoiners = 12;
  const onLeave = employees.filter(e => e.status === 'On Leave').length;

  const stats = [
    { label: 'Total Staff',    value: total,       icon: Users,     iconBg: 'bg-blue-100 text-blue-600' },
    { label: 'Teaching',       value: teaching,     icon: FileCheck, iconBg: 'bg-orange-100 text-orange-600' },
    { label: 'Non-Teaching',   value: nonTeaching,  icon: Building,  iconBg: 'bg-purple-100 text-purple-600' },
    { label: 'New Joiners',    value: newJoiners,   icon: UserPlus,  iconBg: 'bg-green-100 text-green-600',  badge: 'Recent', badgeColor: 'bg-green-50 text-green-600' },
    { label: 'On Leave',       value: onLeave,      icon: Clock,     iconBg: 'bg-amber-100 text-amber-600' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
      {stats.map((stat, i) => (
        <StatCard key={i} {...stat} />
      ))}
    </div>
  );
};

export default memo(EmployeeStats);
