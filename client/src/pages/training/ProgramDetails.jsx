import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTraining } from './context/TrainingContext';
import EnrollmentTable from '../../components/training/EnrollmentTable';
import EnrollEmployeesModal from '../../components/training/modals/EnrollEmployeesModal';
import IssueCertificateModal from '../../components/training/modals/IssueCertificateModal';
import { ArrowLeft, Clock, Calendar, MapPin, Users, Monitor, UserPlus, FileText, Download, Link2 } from 'lucide-react';

const ProgramDetails = () => {
  const { programId } = useParams();
  const navigate = useNavigate();
  const { trainingPrograms, enrollments, enrollEmployee, completeTraining, issueCertificate } = useTraining();

  const [activeTab, setActiveTab] = useState('participants');
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [certEnrollment, setCertEnrollment] = useState(null);

  const program = trainingPrograms.find(p => p.id === parseInt(programId));
  if (!program) return <div className="p-8 text-center text-gray-500">Program not found.</div>;

  const programEnrollments = enrollments.filter(en => en.programId === program.id);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'text-green-700 bg-green-50 border-green-200';
      case 'In Progress': return 'text-orange-700 bg-orange-50 border-orange-200';
      case 'Upcoming': return 'text-blue-700 bg-blue-50 border-blue-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  const handleComplete = (enrollmentId) => {
    const score = prompt('Enter training score (0-100):');
    if (score !== null) completeTraining(enrollmentId, score);
  };

  const mockMaterials = [
    { name: 'Course Slides - Week 1.pdf', type: 'PDF', size: '2.4 MB' },
    { name: 'Reference Documentation.pdf', type: 'PDF', size: '1.1 MB' },
    { name: 'Training Video Recording', type: 'Link', size: '—' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen">
      {/* HEADER */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 sticky top-0 z-10">
        <button onClick={() => navigate('/training/programs')} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors mb-4 w-max">
          <ArrowLeft size={16} /> Back to Programs
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{program.name}</h1>
              <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded border ${getStatusColor(program.status)}`}>{program.status}</span>
            </div>
            <p className="text-sm text-gray-500 font-medium max-w-xl">{program.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium mt-3">
              <div className="flex items-center gap-1.5"><Users size={16} className="text-gray-400" /> {program.trainer}</div>
              <div className="flex items-center gap-1.5"><Calendar size={16} className="text-gray-400" /> {new Date(program.startDate).toLocaleDateString()} — {new Date(program.endDate).toLocaleDateString()}</div>
              <div className="flex items-center gap-1.5"><Clock size={16} className="text-gray-400" /> {program.duration}</div>
              <div className="flex items-center gap-1.5"><Monitor size={16} className="text-gray-400" /> {program.mode}</div>
            </div>
          </div>
          <button onClick={() => setIsEnrollOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm"><UserPlus size={16} /> Enroll Employee</button>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-6 -mb-6">
          {['participants', 'materials'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 text-sm font-bold capitalize transition-colors border-b-2 ${activeTab === tab ? 'text-blue-600 border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-700'}`}>
              {tab} {tab === 'participants' && `(${programEnrollments.length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {activeTab === 'participants' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up">
            <EnrollmentTable
              enrollments={programEnrollments}
              programs={trainingPrograms}
              onComplete={handleComplete}
              onIssueCert={(en) => setCertEnrollment(en)}
            />
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fade-in-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Training Materials</h2>
              <button className="px-4 py-2 text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors">Upload Material</button>
            </div>
            <div className="space-y-3">
              {mockMaterials.map((mat, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white border border-gray-200 rounded-lg text-gray-500 shadow-sm">
                      {mat.type === 'Link' ? <Link2 size={18} /> : <FileText size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{mat.name}</p>
                      <p className="text-xs text-gray-500 font-medium">{mat.type} • {mat.size}</p>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:bg-gray-200 rounded-lg transition-colors"><Download size={18} /></button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <EnrollEmployeesModal isOpen={isEnrollOpen} onClose={() => setIsEnrollOpen(false)} onSubmit={enrollEmployee} programId={program.id} />
      <IssueCertificateModal isOpen={!!certEnrollment} onClose={() => setCertEnrollment(null)} onSubmit={issueCertificate} enrollment={certEnrollment} />
    </div>
  );
};

export default ProgramDetails;
