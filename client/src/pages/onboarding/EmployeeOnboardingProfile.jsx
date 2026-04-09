import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOnboarding } from './context/OnboardingContext';
import { ArrowLeft, User, Mail, Briefcase, Calendar, FileText, Target, CheckCircle } from 'lucide-react';
import OnboardingProgress from '../../components/onboarding/OnboardingProgress';
import TaskChecklist from '../../components/onboarding/TaskChecklist';
import DocumentStatusCard from '../../components/onboarding/DocumentStatusCard';
import OrientationCard from '../../components/onboarding/OrientationCard';
import UploadDocumentModal from '../../components/onboarding/modals/UploadDocumentModal';

const EmployeeOnboardingProfile = () => {
  const { employeeId } = useParams();
  const navigate = useNavigate();
  const { 
    newHires, onboardingTasks, documents, orientationSchedules, 
    completeTask, uploadDocument, verifyDocument, completeOnboarding 
  } = useOnboarding();

  const [activeTab, setActiveTab] = useState('checklist');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const hire = newHires.find(h => h.id === parseInt(employeeId));
  if (!hire) return <div className="p-8 text-center text-gray-500">Employee not found.</div>;

  const hireTasks = onboardingTasks.filter(t => t.hireId === hire.id);
  const hireDocs = documents.filter(d => d.hireId === hire.id);
  const hireOrientations = orientationSchedules.filter(o => o.participants?.includes(hire.id));

  const handleUploadClick = (doc) => {
    setSelectedDoc(doc);
    setIsUploadModalOpen(true);
  };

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

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen">
      {/* HEADER */}
      <div className="bg-white border-b border-gray-100 px-8 py-6 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors mb-4 w-max"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-blue-700 font-bold text-2xl shadow-sm border border-blue-200 flex-shrink-0">
              {hire.avatar}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{hire.name}</h1>
                <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(hire.status)}`}>
                  {hire.status}
                </span>
                {hire.status !== 'Onboarding Completed' && hire.progress === 100 && (
                   <button onClick={() => completeOnboarding(hire.id)} className="ml-2 px-3 py-1 bg-green-600 text-white rounded text-xs font-bold hover:bg-green-700 flex items-center gap-1 shadow-sm">
                     <CheckCircle size={14} /> Finish Onboarding
                   </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium">
                <div className="flex items-center gap-1.5"><Briefcase size={16} className="text-gray-400" /> {hire.position} • {hire.department}</div>
                <div className="flex items-center gap-1.5"><Mail size={16} className="text-gray-400" /> {hire.email}</div>
                <div className="flex items-center gap-1.5"><Calendar size={16} className="text-gray-400" /> Joining: {new Date(hire.joiningDate).toLocaleDateString()}</div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 min-w-[200px]">
             <div className="flex justify-between items-center mb-1 text-xs font-bold text-gray-600">
                <span>Progress</span>
                <span>{hire.progress}%</span>
             </div>
             <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className={`h-full rounded-full ${hire.progress === 100 ? 'bg-green-500' : 'bg-blue-600'}`} style={{width: `${hire.progress}%`}}></div>
             </div>
          </div>
        </div>

        <OnboardingProgress currentStatus={hire.status} />

        {/* TABS */}
        <div className="flex items-center gap-6 mt-8 -mb-6">
          {['checklist', 'documents', 'orientation', 'profile'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-bold capitalize transition-colors border-b-2 ${activeTab === tab ? 'text-blue-600 border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8 max-w-5xl mx-auto space-y-6">
        
        {/* CHECKLIST TAB */}
        {activeTab === 'checklist' && (
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Assigned Tasks ({hireTasks.filter(t => t.status === 'Completed').length}/{hireTasks.length})</h2>
              <button className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"><Target size={16} /> View First Week Plan</button>
            </div>
            <TaskChecklist tasks={hireTasks} onCompleteTask={completeTask} />
          </div>
        )}

        {/* DOCUMENTS TAB */}
        {activeTab === 'documents' && (
          <div className="animate-fade-in-up">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Documentation ({hireDocs.filter(d => d.verificationStatus === 'Verified').length}/{hireDocs.length} Verified)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hireDocs.map(doc => (
                <DocumentStatusCard 
                  key={doc.id} 
                  document={doc} 
                  onUpload={handleUploadClick}
                  onVerify={verifyDocument}
                />
              ))}
            </div>
          </div>
        )}

        {/* ORIENTATION TAB */}
        {activeTab === 'orientation' && (
          <div className="animate-fade-in-up">
             <h2 className="text-lg font-bold text-gray-900 mb-6">Scheduled Orientations</h2>
             {hireOrientations.length === 0 ? (
               <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm text-center text-gray-500 font-medium">No orientation sessions scheduled yet.</div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {hireOrientations.map(session => (
                    <OrientationCard key={session.id} session={session} />
                 ))}
               </div>
             )}
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm animate-fade-in-up">
             <h2 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-50 pb-4 flex items-center gap-2">
               <User size={20} className="text-gray-400" /> Employee Details
             </h2>
             <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-8">
               <div>
                  <span className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Assigned Mentor</span>
                  <span className="text-sm text-gray-900 font-semibold">{hire.mentor}</span>
               </div>
               <div>
                  <span className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Department</span>
                  <span className="text-sm text-gray-900 font-semibold">{hire.department}</span>
               </div>
               <div>
                  <span className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Current Status</span>
                  <span className="text-sm text-gray-900 font-semibold">{hire.status}</span>
               </div>
             </div>
          </div>
        )}

      </div>

      <UploadDocumentModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
        document={selectedDoc} 
        onSubmit={uploadDocument} 
      />

    </div>
  );
};

export default EmployeeOnboardingProfile;
