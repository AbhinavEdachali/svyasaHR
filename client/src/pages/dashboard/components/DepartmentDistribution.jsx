import React, { memo } from 'react';
import { TrendingUp } from 'lucide-react';
import { useEmployees } from '../../../context/EmployeeContext';

const DepartmentDistribution = () => {
  const { employees } = useEmployees();
  
  const totalEmployees = employees.length || 1; // avoid div by 0

  // Dynamically calculate departments
  const defaultColors = ['bg-orange-500', 'bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-indigo-500', 'bg-teal-500', 'bg-pink-500'];
  const deptsObj = employees.reduce((acc, emp) => {
    if (!acc[emp.department]) {
      acc[emp.department] = { name: emp.department, count: 0, total: totalEmployees };
    }
    acc[emp.department].count += 1;
    acc[emp.department].total = employees.length; // Ensure accurate total
    return acc;
  }, {});

  const departments = Object.values(deptsObj).map((dept, idx) => ({
    ...dept,
    color: defaultColors[idx % defaultColors.length]
  }));
  
  // Sort by count descending
  departments.sort((a, b) => b.count - a.count);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 tracking-tight">
          <TrendingUp size={20} className="text-orange-500" /> Department Distribution
        </h2>
      </div>
      <div className="space-y-5">
        {departments.map((dept, index) => {
          const percentage = Math.round((dept.count / dept.total) * 100);
          return (
            <div key={dept.name} className="animate-in slide-in-from-bottom-2 duration-300" style={{ animationDelay: `${index * 50}ms` }}>
              <div className="flex justify-between items-center text-sm mb-2">
                <span className="font-bold text-gray-800">{dept.name}</span>
                <span className="text-gray-500 font-medium">{dept.count} employees — {percentage}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full ${dept.color} transition-all duration-1000 ease-out`} 
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default memo(DepartmentDistribution);
