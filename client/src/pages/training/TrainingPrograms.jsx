import React, { useState } from 'react';
import { useTraining } from './context/TrainingContext';
import ProgramCard from '../../components/training/ProgramCard';
import CreateProgramModal from '../../components/training/modals/CreateProgramModal';
import { Plus, Search, X } from 'lucide-react';

const TrainingPrograms = () => {
  const { trainingPrograms, createTrainingProgram } = useTraining();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const types = Array.from(new Set(trainingPrograms.map(p => p.type)));

  const filtered = trainingPrograms.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = typeFilter === 'All' || p.type === typeFilter;
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Training Programs</h1>
          <p className="text-sm text-gray-500 mt-1">Create, manage, and monitor all learning initiatives.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm shadow-blue-500/20">
          <Plus size={18} /> Create Program
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="text" placeholder="Search by name or department..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
          </div>
          <div className="md:col-span-3">
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
              <option value="All">All Types</option>
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="md:col-span-3">
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
              <option value="All">All Statuses</option>
              {['Active', 'In Progress', 'Upcoming'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="md:col-span-1 flex items-center justify-end">
            {(searchTerm || typeFilter !== 'All' || statusFilter !== 'All') && (
              <button onClick={() => { setSearchTerm(''); setTypeFilter('All'); setStatusFilter('All'); }} className="text-gray-400 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors"><X size={20} /></button>
            )}
          </div>
        </div>
      </div>

      {/* PROGRAMS GRID */}
      <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center min-h-[300px]">
            <Search size={32} className="text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No programs found</h3>
            <p className="text-sm text-gray-500 mb-6">Adjust your filters or create a new program.</p>
            <button onClick={() => setIsModalOpen(true)} className="px-5 py-2 font-bold text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">Create Program</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(p => <ProgramCard key={p.id} program={p} />)}
          </div>
        )}
      </div>

      <CreateProgramModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={createTrainingProgram} />
    </div>
  );
};

export default TrainingPrograms;
