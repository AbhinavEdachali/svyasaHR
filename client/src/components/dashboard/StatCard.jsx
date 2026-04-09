import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable StatCard component used across both Main Dashboard and Employee Dashboard.
 * 
 * Fixed layout: h-28, rounded-xl, flex-col justify-between, whitespace-nowrap badges,
 * truncate labels, leading-none values — prevents all compression/wrapping bugs.
 */
const StatCard = ({ label, value, icon, badge, badgeColor, iconBg, route, trend }) => {
  const Icon = icon;

  const card = (
    <div className="h-36 rounded-xl border border-gray-100 shadow-sm bg-white p-6 flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer">
      {/* Top Row: Value + Icon */}
      <div className="flex items-start justify-between">
        <div>
          <span className="text-3xl font-bold text-gray-900 leading-none">{value}</span>
          <p className="text-sm text-gray-500 mt-1.5 truncate">{label}</p>
        </div>
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${iconBg || 'bg-gray-100'}`}>
          <Icon size={22} />
        </div>
      </div>

      {/* Bottom Row: Trend / Badge */}
      <div className="flex items-center justify-between mt-auto pt-2">
        {trend ? (
          <span className="text-xs font-medium text-green-600 flex items-center gap-1">
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none"><path d="M2 8L6 4L10 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            {trend}
          </span>
        ) : <span />}
        {badge && (
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${badgeColor || 'bg-green-100 text-green-700'}`}>
            {badge}
          </span>
        )}
      </div>
    </div>
  );

  if (route) {
    return <Link to={route} className="block">{card}</Link>;
  }

  return card;
};

export default StatCard;
