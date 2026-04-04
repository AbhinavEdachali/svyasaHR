import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical,
  ChevronRight
} from 'lucide-react';

const MOCK_EMPLOYEES = [
  { id: 'E1001', name: 'Dr. Alan Turing', department: 'Computer Science', designation: 'Professor', type: 'Teaching', joiningDate: '2020-08-15', status: 'Active', avatar: 'AT' },
  { id: 'E1002', name: 'Sarah Connor', department: 'Administration', designation: 'HR Manager', type: 'Administrative', joiningDate: '2019-03-10', status: 'Active', avatar: 'SC' },
  { id: 'E1003', name: 'John Smith', department: 'Mechanical', designation: 'Lab Instructor', type: 'Non-Teaching', joiningDate: '2021-01-20', status: 'On Leave', avatar: 'JS' },
  { id: 'E1004', name: 'Emma Davis', department: 'Library', designation: 'Librarian', type: 'Non-Teaching', joiningDate: '2018-07-01', status: 'Active', avatar: 'ED' },
  { id: 'E1005', name: 'Michael Chen', department: 'Accounts', designation: 'Financial Officer', type: 'Administrative', joiningDate: '2022-11-05', status: 'Active', avatar: 'MC' },
  { id: 'E1006', name: 'Prof. Marie Curie', department: 'Mechanical', designation: 'Professor', type: 'Teaching', joiningDate: '2017-09-01', status: 'Active', avatar: 'MC' },
];

const EmployeeDirectory = () => {
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const departments = useMemo(() => ['All', ...new Set(MOCK_EMPLOYEES.map(e => e.department))], []);
  const types = useMemo(() => ['All', ...new Set(MOCK_EMPLOYEES.map(e => e.type))], []);

  const filteredEmployees = useMemo(() => {
    return MOCK_EMPLOYEES.filter(emp => {
      const matchSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          emp.designation.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDept = deptFilter === 'All' || emp.department === deptFilter;
      const matchType = typeFilter === 'All' || emp.type === typeFilter;
      return matchSearch && matchDept && matchType;
    });
  }, [searchTerm, deptFilter, typeFilter]);

  const handleRowClick = (empId) => {
    // Will navigate to Profile in Iteration 2
    alert(`Navigating to profile for Employee ${empId}`);
    // navigate(`/employees/profile/${empId}`);
  };

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto bg-gray-50/30 p-8 min-h-screen flex items-center justify-center animate-pulse">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <Users size={48} className="animate-bounce" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Directory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen font-sans">
      
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between mb-8 animate-slide-up" style={{ animationDelay: '0ms' }}>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Employee Directory</h1>
          <p className="text-sm text-gray-500 mt-1">Search, filter, and manage staff records.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden animate-slide-up" style={{ animationDelay: '50ms' }}>
        
        {/* TOOLBAR */}
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or designation..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium bg-gray-50/50 focus:bg-white"
            />
          </div>
          
          <div className="flex gap-4 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="text-xs font-bold text-gray-600 bg-transparent uppercase tracking-wider focus:outline-none cursor-pointer hover:text-orange-600 transition-colors"
            >
              {departments.map((d) => (
                <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>
              ))}
            </select>
            
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="text-xs font-bold text-gray-600 bg-transparent uppercase tracking-wider focus:outline-none cursor-pointer hover:text-orange-600 transition-colors"
            >
              {types.map((t) => (
                <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* DATA TABLE */}
        <div className="overflow-x-auto w-full">
          {filteredEmployees.length === 0 ? (
             <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                   <Users size={24} />
                </div>
                <p className="text-gray-900 font-bold">No employees found</p>
                <p className="text-gray-500 text-sm mt-1">Adjust your filters to see results.</p>
             </div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Employee</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Department & Role</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredEmployees.map((emp) => (
                  <tr 
                    key={emp.id} 
                    onClick={() => handleRowClick(emp.id)}
                    className="hover:bg-orange-50/30 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm border border-orange-200 shadow-sm transition-colors">
                          {emp.avatar}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-900 group-hover:text-orange-600 transition-colors">{emp.name}</p>
                          <p className="text-xs font-medium text-gray-500">ID: {emp.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="font-semibold text-sm text-gray-700">{emp.designation}</p>
                      <p className="text-xs text-gray-400 font-medium">{emp.department}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold text-[10px] uppercase tracking-wider ${
                        emp.type === 'Teaching' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 
                        emp.type === 'Non-Teaching' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                        'bg-purple-50 text-purple-600 border border-purple-100'
                      }`}>
                        {emp.type}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${emp.status === 'Active' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                        <span className="text-sm font-medium text-gray-700">{emp.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="text-gray-400 hover:text-orange-500 p-2 rounded-lg hover:bg-orange-50 transition-colors" onClick={(e) => { e.stopPropagation(); alert('Options mapping'); }}>
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeDirectory;
