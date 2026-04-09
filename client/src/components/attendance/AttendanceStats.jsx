import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, UserX, Clock, MapPin, Briefcase } from 'lucide-react';

const AttendanceStats = ({ stats }) => {
  const navigate = useNavigate();

  const cards = [
    { label: 'Present Today', value: stats.presentToday, color: 'text-green-600 bg-green-50 border-green-200', icon: Users, route: '/attendance/records' },
    { label: 'Late Arrivals', value: stats.lateArrivals, color: 'text-orange-600 bg-orange-50 border-orange-200', icon: Clock, route: '/attendance/records' },
    { label: 'Absent Today', value: stats.absentToday, color: 'text-red-600 bg-red-50 border-red-200', icon: UserX, route: '/attendance/records' },
    { label: 'On Leave', value: stats.onLeave, color: 'text-purple-600 bg-purple-50 border-purple-200', icon: Briefcase, route: '/attendance/records' },
    { label: 'Attendance Rate', value: `${stats.attendanceRate}%`, color: 'text-blue-600 bg-blue-50 border-blue-200', icon: MapPin, route: '/attendance/analytics' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            onClick={() => navigate(card.route)}
            className={`rounded-xl border shadow-sm p-5 cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] flex flex-col justify-between ${card.color}`}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-bold uppercase tracking-wider opacity-70 leading-tight">{card.label}</p>
              <Icon size={20} className="opacity-80" />
            </div>
            <p className="text-3xl font-black">{card.value}</p>
          </div>
        );
      })}
    </div>
  );
};

export default AttendanceStats;
