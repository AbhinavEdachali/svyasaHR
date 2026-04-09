import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from './context/OnboardingContext';
import { Search, ChevronRight, X } from 'lucide-react';

const NewHires = () => {
  const { newHires } = useOnboarding();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  const filteredHires = newHires.filter(h => {
    const searchMatch = h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        h.email.toLowerCase().includes(searchTerm.toLowerCase());
    const deptMatch = deptFilter === 'All' || h.department === deptFilter;
    return searchMatch && deptMatch;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Offer Accepted': return 'text-orange-700 bg-orange-50 border-orange-200';
      case 'Pending Documents': return 'text-red-700 bg-red-50 border-red-200';
      case 'Orientation Scheduled': return 'text-blue-700 bg-blue-50 border-blue-200';
      case 'First Day Completed': return 'text-indigo-700 bg-indigo-50 border-indigo-200';
      case 'Onboarding Completed': return 'text-green-700 bg-green-50 border-green-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  const departments = Array.from(new Set(newHires.map(h => h.department)));

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Active New Hires</h1>
          <p className="text-sm text-gray-500 mt-1">Manage employees in the onboarding lifecycle.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col mb-8 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        {/* Tool bar */}
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between bg-gray-50/50">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
            >
              <option value="All">All Departments</option>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            {(searchTerm || deptFilter !== 'All') && (
               <button onClick={() => {setSearchTerm(''); setDeptFilter('All');}} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                 <X size={18} />
               </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Position & Dept</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joining Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Progress</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredHires.length === 0 ? (
                <tr>
                   <td colSpan="6" className="text-center p-12 text-sm text-gray-500">No new hires match your filters.</td>
                </tr>
              ) : (
                filteredHires.map((hire) => (
                  <tr key={hire.id} className="hover:bg-blue-50/50 transition-colors group cursor-pointer" onClick={() => navigate(`/onboarding/employee/${hire.id}`)}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 font-bold border border-gray-200">
                           {hire.avatar}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{hire.name}</div>
                          <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1.5">
                             Mentor: <span className={hire.mentor === 'Unassigned' ? 'text-red-500 font-semibold' : 'text-gray-700 font-semibold'}>{hire.mentor}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">{hire.position}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{hire.department}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-700">
                      {new Date(hire.joiningDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(hire.status)}`}>
                        {hire.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 w-24">
                        <span className="text-[10px] font-bold text-gray-500">{hire.progress}% Complete</span>
                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                           <div className={`h-full rounded-full ${hire.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${hire.progress}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-white border-transparent border hover:border-gray-200 rounded-lg transition-all shadow-sm">
                         <ChevronRight size={18} />
                       </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default NewHires;
