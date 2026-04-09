import React, { useState } from 'react';
import { useTraining } from './context/TrainingContext';
import EnrollmentTable from '../../components/training/EnrollmentTable';
import IssueCertificateModal from '../../components/training/modals/IssueCertificateModal';
import { Search } from 'lucide-react';

const TrainingEnrollments = () => {
  const { enrollments, trainingPrograms, completeTraining, issueCertificate } = useTraining();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [certEnrollment, setCertEnrollment] = useState(null);

  const filtered = enrollments.filter(en => {
    const matchSearch = en.employeeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'All' || en.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleComplete = (enrollmentId) => {
    const score = prompt('Enter training score (0-100):');
    if (score !== null) completeTraining(enrollmentId, score);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Training Enrollments</h1>
          <p className="text-sm text-gray-500 mt-1">Track all employee training records and issue certificates.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between bg-gray-50/50">
          <div className="relative max-w-sm w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search employee..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
            <option value="All">All Statuses</option>
            {['Enrolled', 'In Progress', 'Completed'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <EnrollmentTable
          enrollments={filtered}
          programs={trainingPrograms}
          onComplete={handleComplete}
          onIssueCert={(en) => setCertEnrollment(en)}
        />
      </div>

      <IssueCertificateModal isOpen={!!certEnrollment} onClose={() => setCertEnrollment(null)} onSubmit={issueCertificate} enrollment={certEnrollment} />
    </div>
  );
};

export default TrainingEnrollments;
