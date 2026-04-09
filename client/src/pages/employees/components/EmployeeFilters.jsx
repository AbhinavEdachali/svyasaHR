import React, { memo } from 'react';
import { Search } from 'lucide-react';

const EmployeeFilters = ({ searchTerm, setSearchTerm, deptFilter, setDeptFilter, typeFilter, setTypeFilter, sortOrder, setSortOrder, departments, types }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto flex-wrap animate-in slide-in-from-left-2 duration-300">
      <div className="relative w-full sm:w-64">
        <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
        <input
          type="text"
          placeholder="Search name/designation..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium bg-gray-50/50 focus:bg-white"
        />
      </div>
      
      <div className="flex gap-3 overflow-x-auto pb-1 sm:pb-0 items-center">
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="text-xs font-bold text-gray-600 bg-transparent px-2 py-2 border border-gray-200 rounded lg uppercase tracking-wider focus:outline-none cursor-pointer hover:bg-gray-50 transition-colors"
        >
          {departments.map((d) => (
            <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>
          ))}
        </select>
        
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="text-xs font-bold text-gray-600 bg-transparent px-2 py-2 border border-gray-200 rounded lg uppercase tracking-wider focus:outline-none cursor-pointer hover:bg-gray-50 transition-colors"
        >
          {types.map((t) => (
            <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="text-xs font-bold text-gray-600 bg-transparent px-2 py-2 border border-gray-200 rounded lg uppercase tracking-wider focus:outline-none cursor-pointer hover:bg-gray-50 transition-colors"
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>
    </div>
  );
};

export default memo(EmployeeFilters);
