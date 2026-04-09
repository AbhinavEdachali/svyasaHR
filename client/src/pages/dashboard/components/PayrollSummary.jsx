import React, { memo } from 'react';
import { IndianRupee, Users, Clock, CalendarDays } from 'lucide-react';
import { SalaryDistributionChart } from '../charts/SalaryDistributionChart';

const PayrollSummary = () => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight flex items-center gap-2">
        <span className="w-1.5 h-5 bg-orange-500 rounded-full inline-block"></span>
        Payroll Overview
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Payroll Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 col-span-1 lg:col-span-1">
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                <IndianRupee className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-gray-500">Monthly Run</p>
            </div>
            <h4 className="text-2xl font-black text-gray-900">₹84.5M</h4>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Users className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-gray-500">Employees Paid</p>
            </div>
            <h4 className="text-2xl font-black text-gray-900">842</h4>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                <Clock className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-gray-500">Pending</p>
            </div>
            <h4 className="text-2xl font-black text-gray-900">12 Files</h4>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <CalendarDays className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-gray-500">Disbursement</p>
            </div>
            <h4 className="text-xl font-black text-gray-900">Oct 31</h4>
          </div>
        </div>

        {/* Salary Bands Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm col-span-1 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="font-bold text-gray-900">Salary Distribution (Bands)</h4>
              <p className="text-xs text-gray-500 mt-1">Number of employees falling within each compensation bracket.</p>
            </div>
          </div>
          <SalaryDistributionChart />
        </div>

      </div>
    </div>
  );
};

export default memo(PayrollSummary);
