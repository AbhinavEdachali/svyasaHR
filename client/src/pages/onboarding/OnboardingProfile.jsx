import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  Briefcase,
  MapPin,
  Calendar,
  FileCheck,
  CheckCircle,
  Clock,
  AlertCircle,
  GraduationCap,
  Users,
  ChevronRight,
  User,
  HelpCircle,
} from 'lucide-react';

const styles = `
  @keyframes slideInUpFade {
    0% { opacity: 0; transform: translateY(16px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-slide-up {
    animation: slideInUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background-color: rgba(200, 200, 200, 0.5);
    border-radius: 10px;
  }
`;

// --- MOCK DATA ---
const mockJoinerData = {
  id: 1,
  name: 'Sarah Johnson',
  email: 'sarah.johnson@company.com',
  phone: '+1-555-0101',
  jobTitle: 'Senior Product Manager',
  department: 'Product',
  officeLocation: 'New York',
  joiningDate: '2025-02-15',
  offerAcceptedDate: '2025-01-20',
  manager: 'David Chen',
  salary: '$140,000',
  profileImage: 'SJ',
  
  onboardingState: {
    currentStage: 'documents', 
    documents: {
      status: 'pending_review',
      submittedDate: '2025-02-12',
      items: [
        { id: 'doc1', name: 'Signed Offer Letter', type: 'PDF', status: 'verified', uploaded: '2025-02-10' },
        { id: 'doc2', name: 'Identity Proof (Passport)', type: 'PDF', status: 'verified', uploaded: '2025-02-11' },
        { id: 'doc3', name: 'Bank Account Details', type: 'PDF', status: 'pending', uploaded: '2025-02-12' },
        { id: 'doc4', name: 'Tax forms (W-4)', type: 'PDF', status: 'missing', uploaded: null },
      ]
    },
    induction: {
      status: 'scheduled',
      date: '2025-02-16',
      time: '09:00 AM',
      location: 'Virtual / Room 4B',
      hrContact: 'Emily Rodriguez',
      topics: [
        { id: 't1', title: 'Company Culture & Values', completed: false },
        { id: 't2', title: 'IT Setup & Security Policy', completed: false },
        { id: 't3', title: 'Benefits Overview', completed: false },
        { id: 't4', title: 'Facility Tour (Virtual)', completed: false },
      ]
    },
    training: {
      status: 'not_started',
      assignedProgram: 'Product Management Fundamentals',
      mentor: 'John Smith',
      modules: [
        { id: 'm1', title: 'Product Roadmap Overview', duration: '2 hours', completed: false },
        { id: 'm2', title: 'Agile Workflow at Company', duration: '3 hours', completed: false },
        { id: 'm3', title: 'Stakeholder Communication', duration: '1 hour', completed: false },
      ]
    }
  }
};

export const OnboardingProfile = () => {
  useParams();
  const navigate = useNavigate();
  
  const [joiner, setJoiner] = useState(mockJoinerData);
  const [showMoveModal, setShowMoveModal] = useState(false);

  const handleBack = () => navigate(-1);

  // --- Handlers ---
  const handleApproveDocument = (docId) => {
    setJoiner(prev => ({
      ...prev,
      onboardingState: {
        ...prev.onboardingState,
        documents: {
          ...prev.onboardingState.documents,
          items: prev.onboardingState.documents.items.map(doc => 
            doc.id === docId ? { ...doc, status: 'verified' } : doc
          )
        }
      }
    }));
  };

  const handleToggleInductionTopic = (topicId) => {
    setJoiner(prev => ({
      ...prev,
      onboardingState: {
        ...prev.onboardingState,
        induction: {
          ...prev.onboardingState.induction,
          topics: prev.onboardingState.induction.topics.map(t => 
            t.id === topicId ? { ...t, completed: !t.completed } : t
          )
        }
      }
    }));
  };

  const getStageDot = (stage) => {
    const isActive = joiner.onboardingState.currentStage === stage;
    if (stage === 'documents') return isActive ? 'bg-orange-500 ring-orange-100' : 'bg-green-500 ring-green-100';
    if (stage === 'induction') return isActive ? 'bg-orange-500 ring-orange-100' : (joiner.onboardingState.currentStage === 'training' ? 'bg-green-500 ring-green-100' : 'bg-gray-200 ring-gray-100');
    if (stage === 'training') return isActive ? 'bg-orange-500 ring-orange-100' : 'bg-gray-200 ring-gray-100';
    return 'bg-gray-300 ring-gray-100';
  };

  const { documents, induction, training } = joiner.onboardingState;
  const verifiedCount = documents.items.filter(d => d.status === 'verified').length;
  const docsComplete = verifiedCount === documents.items.length;
  const inductionComplete = induction.topics.every(t => t.completed);

  return (
    <>
      <style>{styles}</style>
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50/50 min-h-screen font-sans text-gray-900 pb-12 selection:bg-orange-100 selection:text-orange-900">
        
        {/* Top Nav/Breadcrumb */}
        <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-30 shadow-[0_2px_10px_rgba(0,0,0,0.02)] animate-slide-up" style={{ animationDelay: '0ms' }}>
          <div className="flex items-center gap-2">
            <button onClick={handleBack} className="text-gray-500 hover:text-orange-600 transition-colors p-1.5 rounded-lg hover:bg-orange-50 flex items-center gap-1 text-sm font-semibold group">
              <ArrowLeft size={16} className="transform group-hover:-translate-x-0.5 transition-transform" /> Back
            </button>
            <span className="text-gray-300">/</span>
            <span className="text-sm font-semibold text-gray-500 cursor-pointer hover:text-orange-600 transition-colors" onClick={() => navigate('/onboarding/new-joiners')}>Directory</span>
            <span className="text-gray-300">/</span>
            <span className="text-sm font-bold text-gray-900 truncate max-w-[200px]">{joiner.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-semibold border border-gray-200 text-gray-700 bg-white rounded-lg hover:border-orange-200 hover:text-orange-600 shadow-sm transition-all duration-300 transform hover:-translate-y-0.5 group">
              <Mail size={14} className="inline mr-2 text-gray-400 group-hover:text-orange-500" />
              Resend Welcome Pack
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Sidebar: Sticky Employee Profile */}
          <div className="w-full lg:w-80 lg:sticky lg:top-24 space-y-6 flex-shrink-0 animate-slide-up" style={{ animationDelay: '100ms' }}>
            
            {/* Profile Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-orange-400 to-orange-500 transform origin-left transition-transform duration-500 scale-x-100 group-hover:opacity-80"></div>
               <div className="flex flex-col items-center text-center pb-6 border-b border-gray-100 mb-6 mt-2">
                 <div className="w-24 h-24 rounded-full bg-orange-50 border-4 border-white flex items-center justify-center text-2xl font-black text-orange-600 tracking-tighter shadow-lg mb-4 ring-1 ring-gray-100 transform group-hover:scale-105 transition-transform duration-300">
                   {joiner.profileImage}
                 </div>
                 <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">{joiner.name}</h1>
                 <p className="text-sm text-orange-600 font-bold tracking-wide mt-1.5">{joiner.jobTitle}</p>
               </div>
               
               <div className="space-y-4">
                 <div className="flex items-center gap-3 text-sm group/item">
                   <Briefcase size={16} className="text-gray-400 group-hover/item:text-orange-500 transition-colors" />
                   <span className="text-gray-800 font-semibold">{joiner.department}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm group/item">
                   <MapPin size={16} className="text-gray-400 group-hover/item:text-orange-500 transition-colors" />
                   <span className="text-gray-600 font-medium">{joiner.officeLocation}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm group/item">
                   <Mail size={16} className="text-gray-400 group-hover/item:text-orange-500 transition-colors" />
                   <span className="text-gray-600 font-medium truncate">{joiner.email}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm group/item">
                   <Phone size={16} className="text-gray-400 group-hover/item:text-orange-500 transition-colors" />
                   <span className="text-gray-600 font-medium">{joiner.phone}</span>
                 </div>
               </div>

               <div className="mt-6 pt-6 border-t border-gray-100">
                 <div className="flex justify-between items-center mb-3">
                   <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Joining Date</span>
                   <span className="text-sm font-bold text-gray-900 bg-gray-50 px-2 py-1 rounded">{joiner.joiningDate}</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Reporting To</span>
                   <span className="text-sm font-bold text-gray-900">{joiner.manager}</span>
                 </div>
               </div>
            </div>
            
            {/* Stages Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] animate-slide-up" style={{ animationDelay: '150ms' }}>
               <h3 className="text-xs font-extrabold text-gray-900 uppercase tracking-widest mb-6">Onboarding Flow</h3>
               <div className="relative pl-5 border-l-2 border-orange-100 space-y-8">
                  
                  <div className="relative group cursor-default">
                     <div className={`absolute -left-[27px] top-1 w-3 h-3 rounded-full border-2 border-white ring-4 transition-all duration-300 ${getStageDot('documents')}`}></div>
                     <p className={`text-sm font-bold transition-colors ${joiner.onboardingState.currentStage === 'documents' ? 'text-orange-600' : 'text-gray-900'}`}>Documents Verification</p>
                     <p className="text-xs text-gray-500 font-medium mt-1">{docsComplete ? 'All verified & approved' : `${verifiedCount}/${documents.items.length} verified`}</p>
                  </div>
                  
                  <div className="relative group cursor-default">
                     <div className={`absolute -left-[27px] top-1 w-3 h-3 rounded-full border-2 border-white ring-4 transition-all duration-300 ${getStageDot('induction')}`}></div>
                     <p className={`text-sm font-bold transition-colors ${joiner.onboardingState.currentStage === 'induction' ? 'text-orange-600' : 'text-gray-900'}`}>Induction & Orientation</p>
                     <p className="text-xs text-gray-500 font-medium mt-1">{induction.status === 'scheduled' ? 'Scheduled for ' + induction.date : 'Pending'}</p>
                  </div>

                  <div className="relative group cursor-default">
                     <div className={`absolute -left-[27px] top-1 w-3 h-3 rounded-full border-2 border-white ring-4 transition-all duration-300 ${getStageDot('training')}`}></div>
                     <p className={`text-sm font-bold transition-colors ${joiner.onboardingState.currentStage === 'training' ? 'text-orange-600' : 'text-gray-900'}`}>Role Training</p>
                     <p className="text-xs text-gray-500 font-medium mt-1">{training.status === 'not_started' ? 'Pending assignment' : 'In Progress'}</p>
                  </div>

               </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 space-y-6 min-w-0">
            
            {/* Main Action Banner */}
            <div className="bg-white border text-left border-gray-200 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-slide-up relative overflow-hidden" style={{ animationDelay: '200ms' }}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 opacity-50 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              <div className="relative z-10">
                <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">Pipeline Dashboard</h2>
                <p className="text-sm font-medium text-gray-500 mt-1.5">Track and manage pipeline tasks for this candidate.</p>
              </div>
              <button 
                className={`relative z-10 px-6 py-3 text-sm font-bold text-white rounded-xl shadow-md transition-all duration-300 flex items-center gap-2 ${docsComplete && inductionComplete ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:shadow-orange-500/30 hover:-translate-y-0.5 transform' : 'bg-gray-300 cursor-not-allowed text-gray-500 shadow-none'}`}
                disabled={!(docsComplete && inductionComplete)}
                onClick={() => setShowMoveModal(true)}
              >
                <GraduationCap size={16} />
                Move to Training
              </button>
            </div>

            {/* Document Verification Section */}
            <section className="bg-white border border-gray-200 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden animate-slide-up" style={{ animationDelay: '250ms' }}>
               <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                 <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                    <div className="p-1.5 bg-orange-100 text-orange-600 rounded-md shadow-sm"><FileCheck size={16} /></div> 
                    Backgrounds & Docs
                 </h3>
                 <span className="text-xs font-bold text-gray-600 bg-white px-3 py-1.5 rounded-md border border-gray-200 shadow-sm">
                    {verifiedCount} / {documents.items.length} Verified
                 </span>
               </div>
               <div className="p-2">
                 {documents.items.map((doc) => (
                   <div key={doc.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-transparent rounded-xl hover:bg-gray-50 transition-colors duration-200 group">
                     <div className="flex items-center gap-4 mb-3 sm:mb-0">
                       <div className="w-10 h-10 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:border-orange-200 group-hover:text-orange-400 transition-colors shadow-sm">
                         {doc.type === 'PDF' ? <FileCheck size={18} /> : <FileCheck size={18} />}
                       </div>
                       <div>
                         <p className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{doc.name}</p>
                         <p className="text-xs text-gray-500 font-medium mt-0.5">{doc.type} • {doc.uploaded ? `Uploaded ${doc.uploaded}` : 'Not Uploaded'}</p>
                       </div>
                     </div>
                     <div className="flex items-center gap-3">
                       {doc.status === 'verified' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-green-50 text-green-700 border border-green-200 shadow-sm">
                             <CheckCircle size={14} /> Verified
                          </span>
                       ) : doc.status === 'pending' ? (
                          <button onClick={() => handleApproveDocument(doc.id)} className="px-4 py-1.5 text-xs font-bold bg-white text-gray-900 border border-gray-200 rounded-lg shadow-sm hover:border-orange-400 hover:text-orange-600 hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5">
                            Approve File
                          </button>
                       ) : (
                          <button className="px-4 py-1.5 text-xs font-bold bg-white text-gray-400 border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
                            Request Override
                          </button>
                       )}
                     </div>
                   </div>
                 ))}
               </div>
               {!docsComplete && (
                  <div className="px-6 py-4 bg-orange-50/50 border-t border-orange-100/50 flex items-start gap-3 text-sm text-orange-900 font-medium">
                    <AlertCircle size={18} className="text-orange-500 shrink-0 mt-0.5" />
                    <p>All required documents must be verified and approved before unlocking the Induction stage.</p>
                  </div>
               )}
            </section>

            {/* Induction & Orientation Section */}
            <section className={`bg-white border rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-500 animate-slide-up ${!docsComplete ? 'opacity-50 border-gray-200 filter grayscale-[0.8] pointer-events-none' : 'border-gray-200'}`} style={{ animationDelay: '300ms' }}>
               <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                 <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                    <div className="p-1.5 bg-orange-100 text-orange-600 rounded-md shadow-sm"><Briefcase size={16} /></div> 
                    Induction & Orientation
                 </h3>
                 {induction.status === 'scheduled' && (
                    <span className="text-xs font-bold text-orange-700 bg-orange-50 px-3 py-1.5 rounded-md border border-orange-200 flex items-center gap-1.5 shadow-sm">
                       <Calendar size={12} /> {induction.date}
                    </span>
                 )}
               </div>
               
               <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                     <div className="bg-gray-50/80 p-3 rounded-xl border border-gray-100 shadow-sm">
                       <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Schedule</p>
                       <p className="text-sm font-bold text-gray-900">{induction.date} <br/><span className="text-orange-600 font-semibold">{induction.time}</span></p>
                     </div>
                     <div className="bg-gray-50/80 p-3 rounded-xl border border-gray-100 shadow-sm">
                       <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">Location</p>
                       <p className="text-sm font-bold text-gray-900">{induction.location}</p>
                     </div>
                     <div className="bg-gray-50/80 p-3 rounded-xl border border-gray-100 shadow-sm">
                       <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">HR Point</p>
                       <p className="text-sm font-bold text-gray-900">{induction.hrContact}</p>
                     </div>
                     <div className="flex items-center justify-end">
                       <button className="px-4 py-2 text-xs font-bold bg-white text-gray-700 border border-gray-200 rounded-lg shadow-[0_2px_4px_rgba(0,0,0,0.02)] hover:border-orange-300 hover:text-orange-600 transition-colors" disabled={!docsComplete}>
                         Reschedule
                       </button>
                     </div>
                  </div>

                  <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                     <div className="px-5 py-3 bg-gray-50/80 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center justify-between">
                       <span>Verification Checklist</span>
                       <span className="text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-600 shadow-sm">{induction.topics.filter(t=>t.completed).length} of {induction.topics.length} done</span>
                     </div>
                     <div className="divide-y divide-gray-100">
                       {induction.topics.map((topic) => (
                         <label key={topic.id} className={`flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-orange-50/50 transition-colors group ${!docsComplete ? 'pointer-events-none' : ''}`}>
                           <div className="relative flex items-center justify-center">
                             <input
                               type="checkbox"
                               checked={topic.completed}
                               onChange={() => handleToggleInductionTopic(topic.id)}
                               disabled={!docsComplete}
                               className="w-5 h-5 text-orange-500 bg-white border-2 border-gray-300 rounded focus:ring-orange-500 focus:ring-offset-2 transition-all cursor-pointer shadow-sm group-hover:border-orange-400 checked:border-orange-500"
                             />
                           </div>
                           <span className={`text-sm font-bold transition-all duration-300 ${topic.completed ? 'text-gray-400 line-through' : 'text-gray-800 group-hover:text-orange-600'}`}>
                             {topic.title}
                           </span>
                         </label>
                       ))}
                     </div>
                  </div>
               </div>
               {docsComplete && !inductionComplete && (
                  <div className="px-6 py-4 bg-orange-50/50 border-t border-orange-100/50 flex items-start gap-3 text-sm text-orange-900 font-medium">
                    <CheckCircle size={18} className="text-orange-500 shrink-0 mt-0.5" />
                    <p>Mark all topics as complete once the session concludes to unlock the Final Training phase.</p>
                  </div>
               )}
            </section>

            {/* Training Assignment Section */}
            <section className={`bg-white border rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-500 animate-slide-up ${!(docsComplete && inductionComplete) ? 'opacity-40 border-gray-200 filter grayscale pointer-events-none' : 'border-gray-200'}`} style={{ animationDelay: '350ms' }}>
               <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                 <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                    <div className="p-1.5 bg-orange-100 text-orange-600 rounded-md shadow-sm"><GraduationCap size={16} /></div> 
                    Role Training Details
                 </h3>
                 {training.status === 'not_started' && (
                   <span className="text-xs font-bold text-gray-500 bg-white px-3 py-1.5 rounded-md border border-gray-200 flex items-center gap-1 shadow-sm">
                      <Clock size={12}/> Pending Move
                   </span>
                 )}
               </div>
               
               <div className="p-6">
                  <div className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl p-5 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
                     <div className="flex items-start gap-4">
                       <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center shadow-inner">
                         <GraduationCap size={24} />
                       </div>
                       <div>
                         <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Pre-Assigned Program Curriculum</p>
                         <p className="text-lg font-extrabold text-gray-900">{training.assignedProgram}</p>
                         <p className="text-sm text-gray-600 font-semibold mt-1">
                           Assigned Mentor: <span className="text-orange-600">{training.mentor}</span>
                         </p>
                       </div>
                     </div>
                     <button className="px-4 py-2 text-xs font-bold bg-white text-gray-700 border border-gray-200 rounded-lg shadow-sm hover:border-orange-300 hover:text-orange-600 transition-colors">
                       Modify Scope
                     </button>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1 mb-2">Modules Overview Preview</p>
                    {training.modules.map((module, idx) => (
                      <div key={module.id} className="flex justify-between items-center p-4 border border-gray-100 rounded-xl bg-gray-50/50 hover:bg-white hover:shadow-sm hover:border-orange-100 transition-all duration-300 group">
                         <div className="flex items-center gap-3">
                           <span className="text-xs font-extrabold text-gray-400 group-hover:text-orange-400 transition-colors">{idx + 1 < 10 ? `0${idx+1}` : idx + 1}</span>
                           <span className="text-sm font-bold text-gray-800 group-hover:text-gray-900">{module.title}</span>
                         </div>
                         <span className="text-xs font-bold text-orange-600 bg-orange-50 border border-orange-100 rounded-md px-2.5 py-1 shadow-sm">{module.duration}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </section>
            
          </div>
        </div>

        {/* Action Modal with Premium Styling */}
        {showMoveModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={() => setShowMoveModal(false)}></div>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative z-10 animate-slide-up transform scale-100 border border-gray-100">
               <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-4 bg-orange-50/30">
                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/30 ring-4 ring-orange-50">
                   <GraduationCap size={20} />
                 </div>
                 <div>
                   <h3 className="text-xl font-extrabold text-gray-900">Initiate Role Training</h3>
                   <p className="text-sm font-medium text-orange-600">Finalizing Phase 2 for {joiner.name}</p>
                 </div>
               </div>
               <div className="p-6 space-y-5">
                 <p className="text-sm text-gray-600 leading-relaxed font-medium">
                   You are about to move the candidate out of the onboarding pipeline into the active module. This will dispatch notifications to the assigned mentor (<strong className="text-gray-900">{training.mentor}</strong>) and unlock access to the primary learning dashboards.
                 </p>
                 <div className="bg-green-50 border border-green-200 p-4 rounded-xl flex items-start gap-3 shadow-inner">
                   <CheckCircle size={18} className="text-green-600 mt-0.5" />
                   <div>
                     <p className="text-sm font-bold text-green-900">All Prerequisite Conditions Met</p>
                     <p className="text-xs font-semibold text-green-700 mt-1">Background check, documents, and orientation are formally signed off.</p>
                   </div>
                 </div>
               </div>
               <div className="px-6 py-5 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                 <button 
                   onClick={() => setShowMoveModal(false)}
                   className="px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
                 >
                   Cancel
                 </button>
                 <button 
                   onClick={() => {
                     alert("Success: Candidate officially moved to module!");
                     setShowMoveModal(false);
                   }}
                   className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 transform transition-all active:scale-95 border border-transparent"
                 >
                   Confirm & Transition
                 </button>
               </div>
            </div>
          </div>
        )}
        
      </div>
    </>
  );
};

export default OnboardingProfile;
