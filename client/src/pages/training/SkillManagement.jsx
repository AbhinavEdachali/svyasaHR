import React, { useState } from 'react';
import { useTraining } from './context/TrainingContext';
import SkillProgress from '../../components/training/SkillProgress';
import { Search, Filter, Brain } from 'lucide-react';

const SKILL_CATEGORIES = ['Technical Skills', 'Soft Skills', 'Management Skills', 'Communication Skills', 'Teaching Skills'];

const SkillManagement = () => {
  const { skills } = useTraining();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');

  const filtered = skills.filter(s => {
    const matchSearch = s.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || s.skillName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = categoryFilter === 'All' || s.category === categoryFilter;
    const matchLevel = levelFilter === 'All' || s.level === levelFilter;
    return matchSearch && matchCategory && matchLevel;
  });

  // Group by employee for the matrix view
  const employeeMap = filtered.reduce((acc, skill) => {
    if (!acc[skill.employeeName]) acc[skill.employeeName] = [];
    acc[skill.employeeName].push(skill);
    return acc;
  }, {});

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Skill Development</h1>
          <p className="text-sm text-gray-500 mt-1">Track employee competency levels across all skill categories.</p>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by employee or skill..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div className="md:col-span-4">
            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
              <option value="All">All Categories</option>
              {SKILL_CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="md:col-span-3">
            <select value={levelFilter} onChange={e => setLevelFilter(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
              <option value="All">All Levels</option>
              {['Beginner', 'Intermediate', 'Advanced', 'Expert'].map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* SKILL MATRIX BY EMPLOYEE */}
      <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        {Object.keys(employeeMap).length === 0 ? (
          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center min-h-[300px]">
            <Brain size={40} className="text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No skills found</h3>
            <p className="text-sm text-gray-500">Assign skills from the employee profile or training context.</p>
          </div>
        ) : (
          Object.keys(employeeMap).map(employeeName => (
            <div key={employeeName}>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm border border-blue-200">
                  {employeeName.substring(0, 2).toUpperCase()}
                </div>
                {employeeName}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employeeMap[employeeName].map(skill => <SkillProgress key={skill.id} skill={skill} />)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SkillManagement;
