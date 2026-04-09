import React, { useState } from 'react';
import { X, UserPlus } from 'lucide-react';

const MOCK_EMPLOYEES = [
  { id: 101, name: 'Emma Davis' },
  { id: 102, name: 'Alex Chen' },
  { id: 103, name: 'Priya Patel' },
  { id: 104, name: 'Michael Rodriguez' },
  { id: 105, name: 'Sarah Kim' },
];

const EnrollEmployeesModal = ({ isOpen, onClose, onSubmit, programId }) => {
  const [selected, setSelected] = useState([]);

  if (!isOpen) return null;

  const toggle = (emp) => {
    setSelected(prev => prev.find(s => s.id === emp.id) ? prev.filter(s => s.id !== emp.id) : [...prev, emp]);
  };

  const handleSubmit = () => {
    selected.forEach(emp => onSubmit(programId, emp));
    setSelected([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Enroll Employees</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-lg transition-colors"><X size={20} /></button>
        </div>

        <div className="p-6 space-y-2 max-h-80 overflow-y-auto">
          {MOCK_EMPLOYEES.map(emp => (
            <label key={emp.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${selected.find(s => s.id === emp.id) ? 'bg-blue-50 border-blue-300 ring-2 ring-blue-500/20' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'}`}>
              <input type="checkbox" checked={!!selected.find(s => s.id === emp.id)} onChange={() => toggle(emp)} className="accent-blue-600 w-4 h-4" />
              <span className="text-sm font-bold text-gray-900">{emp.name}</span>
            </label>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-500">{selected.length} selected</span>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">Cancel</button>
            <button onClick={handleSubmit} disabled={selected.length === 0} className="px-5 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
              <UserPlus size={16} /> Enroll
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnrollEmployeesModal;
