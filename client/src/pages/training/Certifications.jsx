import React, { useState } from 'react';
import { useTraining } from './context/TrainingContext';
import CertificationCard from '../../components/training/CertificationCard';
import { Search, Award } from 'lucide-react';

const Certifications = () => {
  const { certifications, updateCertificateStatus } = useTraining();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = certifications.filter(c => {
    const matchSearch = c.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || c.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleRenew = (id) => updateCertificateStatus(id, 'Active');
  const handleRevoke = (id) => updateCertificateStatus(id, 'Expired');

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Certification Management</h1>
          <p className="text-sm text-gray-500 mt-1">Track employee certifications, renewals, and expirations.</p>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative max-w-sm w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by name or certificate..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
            <option value="All">All Statuses</option>
            {['Active', 'Expired', 'Pending Renewal'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* CARDS */}
      <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center min-h-[300px]">
            <Award size={40} className="text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No certificates found</h3>
            <p className="text-sm text-gray-500">Issue certificates from the Enrollments page after completing training.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(cert => <CertificationCard key={cert.id} cert={cert} onRenew={handleRenew} onRevoke={handleRevoke} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Certifications;
