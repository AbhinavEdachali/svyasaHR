import React, { memo } from 'react';
import { Users, Trash2, Eye, Edit, UserX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmployeeTable = ({ employees, onSelectDelete }) => {
  const navigate = useNavigate();

  if (employees.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
          <Users size={24} />
        </div>
        <p className="text-gray-900 font-bold">No employees found</p>
        <p className="text-gray-500 text-sm mt-1">Adjust your filters to see results.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-gray-50/50 border-b border-gray-100">
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Photo</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Employee Name</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Department</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Role</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Type</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Joining Date</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {employees.map((emp, index) => (
            <tr
              key={emp.id}
              className="hover:bg-orange-50/30 transition-colors group cursor-pointer"
              onClick={() => navigate(`/employees/profile/${emp.id}`)}
            >
              {/* Photo */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm border border-orange-200 shadow-sm">
                  {emp.avatar || emp.name.substring(0, 2).toUpperCase()}
                </div>
              </td>
              {/* Name */}
              <td className="px-6 py-4 whitespace-nowrap">
                <p className="font-bold text-sm text-gray-900 group-hover:text-orange-600 transition-colors">{emp.name}</p>
                <p className="text-xs font-medium text-gray-400">ID: {emp.id}</p>
              </td>
              {/* Department */}
              <td className="px-6 py-4 whitespace-nowrap">
                <p className="text-sm font-medium text-gray-700">{emp.department}</p>
              </td>
              {/* Role */}
              <td className="px-6 py-4 whitespace-nowrap">
                <p className="text-sm font-medium text-gray-700">{emp.designation}</p>
              </td>
              {/* Type */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className={`inline-flex items-center px-3 py-1 rounded-full font-bold text-[10px] uppercase tracking-wider ${
                  emp.type === 'Teaching' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                  emp.type === 'Non-Teaching' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                  'bg-purple-50 text-purple-600 border border-purple-100'
                }`}>
                  {emp.type}
                </div>
              </td>
              {/* Joining Date */}
              <td className="px-6 py-4 whitespace-nowrap">
                <p className="text-sm font-medium text-gray-600">{emp.joiningDate}</p>
              </td>
              {/* Status */}
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${emp.status === 'Active' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                  <span className="text-sm font-medium text-gray-700">{emp.status}</span>
                </div>
              </td>
              {/* Actions */}
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <div className="flex items-center justify-end gap-1">
                  <button
                    title="View Profile"
                    className="text-gray-400 hover:text-blue-500 p-2 rounded-lg hover:bg-blue-50 transition-colors"
                    onClick={(e) => { e.stopPropagation(); navigate(`/employees/profile/${emp.id}`); }}
                  >
                    <Eye size={15} />
                  </button>
                  <button
                    title="Edit Employee"
                    className="text-gray-400 hover:text-orange-500 p-2 rounded-lg hover:bg-orange-50 transition-colors"
                    onClick={(e) => { e.stopPropagation(); }}
                  >
                    <Edit size={15} />
                  </button>
                  <button
                    title="Deactivate"
                    className="text-gray-400 hover:text-amber-500 p-2 rounded-lg hover:bg-amber-50 transition-colors"
                    onClick={(e) => { e.stopPropagation(); }}
                  >
                    <UserX size={15} />
                  </button>
                  <button
                    title="Delete"
                    className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
                    onClick={(e) => { e.stopPropagation(); onSelectDelete(emp); }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default memo(EmployeeTable);
