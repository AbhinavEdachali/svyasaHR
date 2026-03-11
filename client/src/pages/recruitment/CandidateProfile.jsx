import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, Mail, Phone, Briefcase, Award, FileText, Download, Eye,
  CheckCircle, AlertCircle, MessageSquare, Calendar, CheckSquare, Square,
  User, MapPin, Clock, FileCheck, ExternalLink, MoreVertical, Play, ChevronRight
} from 'lucide-react';

const mockCandidatesDatabase = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    jobApplied: 'Frontend Developer',
    jobId: 1,
    appliedDate: '2025-01-20',
    currentStage: 'screening',
    experience: '5 years',
    location: 'San Francisco, CA',
    skills: ['React', 'JavaScript', 'CSS', 'Tailwind', 'Redux', 'REST APIs'],
    education: [
      { degree: 'B.S. Computer Science', school: 'UC Berkeley', year: 2019 },
      { degree: 'Full Stack Certification', school: 'General Assembly', year: 2020 }
    ],
    resume: { fileName: 'Sarah_Johnson_Resume.pdf', uploadedDate: '2025-01-20' },
    documents: {
      idProof: { submitted: true, verified: true },
      educationCertificates: { submitted: true, verified: true },
      experienceLetter: { submitted: false, verified: false },
      photo: { submitted: true, verified: true }
    },
    notes: 'Strong technical background. Excellent communication skills during initial screening.\n\nRecommended to move forward to technical assessment.',
  },
  {
    id: 2,
    name: 'Alex Rodriguez',
    email: 'alex.rod@email.com',
    phone: '+1 (555) 234-5678',
    jobApplied: 'Frontend Developer',
    jobId: 1,
    appliedDate: '2025-01-18',
    currentStage: 'technical',
    experience: '3 years',
    location: 'Austin, TX',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    education: [
      { degree: 'B.A. Information Technology', school: 'University of Texas', year: 2021 }
    ],
    resume: { fileName: 'Alex_Rodriguez_Resume.pdf', uploadedDate: '2025-01-18' },
    documents: {
      idProof: { submitted: true, verified: true },
      educationCertificates: { submitted: true, verified: false },
      experienceLetter: { submitted: true, verified: true },
      photo: { submitted: true, verified: true }
    },
    notes: 'Promising junior developer. Interested in growing with the team.',
  }
];

const INTERVIEW_STAGES = [
  { id: 'screening', name: 'Screening', dotColor: 'bg-gray-400' },
  { id: 'technical', name: 'Technical Assessment', dotColor: 'bg-indigo-400' },
  { id: 'task', name: 'Assignment Review', dotColor: 'bg-blue-400' },
  { id: 'hr', name: 'Culture Fit', dotColor: 'bg-emerald-400' },
  { id: 'final', name: 'Final Offer Review', dotColor: 'bg-orange-400' },
  { id: 'rejected', name: 'Rejected', dotColor: 'bg-red-500' }
];

const CandidateProfile = () => {
  const navigate = useNavigate();
  const { candidateId } = useParams();
  
  const candidate = mockCandidatesDatabase.find(c => c.id === parseInt(candidateId)) || mockCandidatesDatabase[0];

  const [candidateStage, setCandidateStage] = useState(candidate.currentStage);
  const [notes, setNotes] = useState(candidate.notes);
  const [verifiedDocs, setVerifiedDocs] = useState(candidate.documents);

  const handleBack = () => navigate(-1);

  const handleVerifyDocument = (docType) => {
    setVerifiedDocs({
      ...verifiedDocs,
      [docType]: { ...verifiedDocs[docType], verified: !verifiedDocs[docType].verified }
    });
  };

  const getStageInfo = (stageId) => {
    return INTERVIEW_STAGES.find(s => s.id === stageId) || INTERVIEW_STAGES[0];
  };

  const currentStageInfo = getStageInfo(candidateStage);

  return (
    <div className="flex-1 overflow-y-auto bg-[#F9FAFB] min-h-screen font-sans text-gray-900 pb-12">
      
      {/* Breadcrumb nav */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={handleBack} className="text-gray-500 hover:text-gray-900 transition-colors p-1 rounded hover:bg-gray-100 flex items-center gap-1.5 text-sm font-medium">
            <ArrowLeft size={16} /> Back
          </button>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-medium text-gray-900">{candidate.name}</span>
        </div>
        <div className="flex items-center gap-2">
           <button className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors">
             <MoreVertical size={16} />
           </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-8">
        
        {/* Profile Header Card */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 mb-6 flex flex-col md:flex-row justify-between items-start gap-6">
           <div className="flex items-start gap-4">
             <div className="w-16 h-16 rounded bg-gray-100 border border-gray-200 flex items-center justify-center text-xl font-bold text-gray-700 tracking-tighter">
               {candidate.name.split(' ').map(n => n[0]).join('')}
             </div>
             <div>
               <h1 className="text-2xl font-bold tracking-tight text-gray-900 leading-tight mb-1">{candidate.name}</h1>
               <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
                 <span className="flex items-center gap-1.5"><Briefcase size={14} /> {candidate.jobApplied}</span>
                 <span className="text-gray-300">•</span>
                 <span className="flex items-center gap-1.5"><MapPin size={14} /> {candidate.location}</span>
               </div>
             </div>
           </div>

           <div className="flex flex-col items-end gap-3 w-full md:w-auto">
             <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-md">
               <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status:</span>
               <div className="flex items-center gap-1.5">
                 <span className={`w-2 h-2 rounded-full ${currentStageInfo.dotColor}`}></span>
                 <span className="text-sm font-semibold text-gray-900">{currentStageInfo.name}</span>
               </div>
             </div>

             <div className="flex gap-2 w-full md:w-auto">
               <button 
                 onClick={() => setCandidateStage('rejected')}
                 disabled={candidateStage === 'rejected'}
                 className="flex-1 md:flex-none px-4 py-2 bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-700 border border-gray-200 hover:border-red-200 rounded-md transition-colors text-sm font-medium disabled:opacity-50"
               >
                 Reject
               </button>
               <button className="flex-1 md:flex-none px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-md transition-colors text-sm font-medium shadow-sm flex items-center justify-center gap-2">
                 Move Stage
                 <ChevronRight size={14} />
               </button>
             </div>
           </div>
        </div>

        {/* 3-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: Overview */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Details Grid */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider flex items-center gap-2">
                 <User size={14} className="text-gray-400" />
                 Overview
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">Email Space</span>
                  <a href={`mailto:${candidate.email}`} className="text-sm text-gray-900 hover:underline flex items-center gap-2 font-medium">
                    {candidate.email} <ExternalLink size={12} className="text-gray-400" />
                  </a>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">Phone Number</span>
                  <a href={`tel:${candidate.phone}`} className="text-sm text-gray-900 hover:underline font-medium">
                    {candidate.phone}
                  </a>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">Total Experience</span>
                  <span className="text-sm text-gray-900 font-medium">{candidate.experience}</span>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">Application Date</span>
                  <span className="text-sm text-gray-900 font-medium">
                    {new Date(candidate.appliedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Resume Section */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider flex items-center gap-2">
                 <FileText size={14} className="text-gray-400" />
                 Resume
              </h2>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors group cursor-pointer">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 bg-white border border-gray-200 rounded flex items-center justify-center text-gray-500 shadow-sm">
                     <FileText size={16} />
                   </div>
                   <div>
                     <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{candidate.resume.fileName}</p>
                     <p className="text-xs text-gray-500 font-medium">PDF Document • 1.2 MB</p>
                   </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded transition-colors" title="View"><Eye size={16} /></button>
                  <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded transition-colors" title="Download"><Download size={16} /></button>
                </div>
              </div>
            </div>

            {/* Notes Section */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col h-[300px]">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gray-50 rounded-t-lg">
                <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                  <MessageSquare size={14} className="text-gray-400" />
                  Internal Notes
                </h2>
                <span className="text-xs font-medium text-gray-400">Only visible to workspace</span>
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Click to add evaluations, interview notes, or comments..."
                className="flex-1 w-full p-6 text-sm text-gray-800 bg-transparent focus:outline-none resize-none placeholder:text-gray-400 leading-relaxed font-medium"
              />
            </div>

          </div>

          {/* RIGHT COLUMN: Sidebar (Skills, Education, Verification) */}
          <div className="space-y-6">
            
            {/* Skills */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Skills</h2>
              <div className="flex flex-wrap gap-1.5">
                {candidate.skills.map((skill, idx) => (
                  <span key={idx} className="px-2 py-1 bg-gray-100 border border-gray-200 text-gray-700 rounded text-xs font-semibold">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
               <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Education</h2>
               <div className="space-y-4">
                 {candidate.education.map((edu, idx) => (
                   <div key={idx} className="relative pl-3 border-l-2 border-gray-200">
                     <div className="font-semibold text-sm text-gray-900 leading-tight">{edu.degree}</div>
                     <div className="text-xs text-gray-500 font-medium mt-0.5">{edu.school}</div>
                     <div className="text-xs text-gray-400 mt-1">{edu.year}</div>
                   </div>
                 ))}
               </div>
            </div>

            {/* Verification Checklist */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
               <div className="px-5 py-3 border-b border-gray-200 bg-gray-50 rounded-t-lg">
                 <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider items-center flex gap-2">
                   Checklist <span className="bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded text-[10px]">4</span>
                 </h2>
               </div>
               
               <div className="p-3">
                 {[
                   { key: 'idProof', label: 'Identity Proof' },
                   { key: 'educationCertificates', label: 'Degree Certificates' },
                   { key: 'experienceLetter', label: 'Experience Letters' },
                   { key: 'photo', label: 'Photograph' }
                 ].map((doc) => {
                   const status = verifiedDocs[doc.key];
                   return (
                     <div key={doc.key} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md transition-colors group">
                       <div className="flex items-center gap-2.5">
                         {status.submitted ? (
                            <CheckCircle size={14} className="text-gray-400" />
                         ) : (
                            <AlertCircle size={14} className="text-red-400" />
                         )}
                         <span className={`text-sm tracking-tight font-medium ${status.submitted ? 'text-gray-700' : 'text-gray-400'}`}>
                           {doc.label}
                         </span>
                       </div>
                       
                       {status.submitted && (
                         <button 
                           onClick={() => handleVerifyDocument(doc.key)}
                           className="text-gray-400 hover:text-gray-900 transition-colors"
                         >
                           {status.verified ? (
                             <CheckSquare size={16} className="text-gray-900" />
                           ) : (
                             <Square size={16} />
                           )}
                         </button>
                       )}
                     </div>
                   );
                 })}
               </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default CandidateProfile;
