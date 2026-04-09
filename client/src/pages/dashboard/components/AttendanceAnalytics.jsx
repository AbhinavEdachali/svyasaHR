import React, { memo } from 'react';
import { AttendanceChart } from '../charts/AttendanceChart';
import { ClockInChart } from '../charts/ClockInChart';
import { DepartmentAttendanceChart } from '../charts/DepartmentAttendanceChart';

const AttendanceAnalytics = () => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight flex items-center gap-2">
        <span className="w-1.5 h-5 bg-orange-500 rounded-full inline-block"></span>
        Attendance & Time Analytics
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm col-span-1 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="font-bold text-gray-900">Weekly Attendance Trend</h4>
              <p className="text-xs text-gray-500 mt-1">Comparisons of present vs absent/leave employees.</p>
            </div>
            <select className="text-xs font-semibold bg-gray-50 border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg focus:outline-none">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <AttendanceChart />
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm h-full flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-gray-900">Today's Clock-in Distribution</h4>
            <p className="text-xs text-gray-500 mt-1">Breakdown of worker punctuality today.</p>
          </div>
          <div className="flex-1 flex items-center justify-center mt-4">
            <ClockInChart />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm col-span-1 lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="font-bold text-gray-900">Departmental Attendance Overview</h4>
              <p className="text-xs text-gray-500 mt-1">Visualizing which departments have high absence rates.</p>
            </div>
          </div>
          <DepartmentAttendanceChart />
        </div>
      </div>
    </div>
  );
};

export default memo(AttendanceAnalytics);
