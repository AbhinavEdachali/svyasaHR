import React, { useState } from 'react';
import { useOnboarding } from './context/OnboardingContext';
import DocumentStatusCard from '../../components/onboarding/DocumentStatusCard';
import { Search, Filter, ShieldCheck, Mail } from 'lucide-react';

const DocumentCollection = () => {
  const { documents, newHires, verifyDocument } = useOnboarding();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Augment document data with hire details
  const augmentedDocs = documents.map(d => {
    const hire = newHires.find(h => h.id === d.hireId);
    return { ...d, hireName: hire?.name, hireDept: hire?.department };
  });

  const filteredDocs = augmentedDocs.filter(d => {
    const matchSearch = d.hireName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        d.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Status filter combines upload and verification statuses for simplicity
    if (statusFilter === 'All') return matchSearch;
    if (statusFilter === 'Pending Upload') return matchSearch && d.uploadStatus === 'Pending';
    if (statusFilter === 'Needs Verification') return matchSearch && d.uploadStatus === 'Uploaded' && d.verificationStatus === 'Pending';
    if (statusFilter === 'Verified') return matchSearch && d.verificationStatus === 'Verified';
    if (statusFilter === 'Rejected') return matchSearch && d.verificationStatus === 'Rejected';
    
    return matchSearch;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Document Compliance Tracker</h1>
          <p className="text-sm text-gray-500 mt-1">Global view of all required new-hire documents requiring verification.</p>
        </div>
        <button 
          className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-bold rounded-lg transition-colors shadow-sm"
        >
          <Mail size={18} />
          <span>Send Reminders</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        {/* Tool bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-8 pb-6 border-b border-gray-100">
           <div className="relative max-w-sm w-full">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
             <input 
               type="text" 
               placeholder="Search by employee or doc type..." 
               value={searchTerm}
               onChange={e => setSearchTerm(e.target.value)}
               className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
             />
           </div>
           <select
             value={statusFilter}
             onChange={e => setStatusFilter(e.target.value)}
             className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
           >
             <option value="All">All Documents</option>
             <option value="Needs Verification">Needs Verification</option>
             <option value="Pending Upload">Pending Upload</option>
             <option value="Verified">Verified</option>
             <option value="Rejected">Rejected</option>
           </select>
        </div>

        {filteredDocs.length === 0 ? (
           <div className="py-12 flex flex-col items-center justify-center text-center">
             <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 text-gray-300 border border-gray-100">
               <ShieldCheck size={32} />
             </div>
             <h3 className="text-lg font-bold text-gray-900 mb-2">No documents found</h3>
             <p className="text-sm text-gray-500">There are no documents matching your specific criteria.</p>
           </div>
        ) : (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
             {filteredDocs.map(doc => (
               <div key={doc.id} className="relative">
                 {/* Small badge to show who this belongs to over the standard card */}
                 <div className="absolute -top-3 left-4 bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-600 border border-blue-200 rounded shadow-sm z-10 w-max max-w-[80%] truncate">
                   {doc.hireName}
                 </div>
                 <DocumentStatusCard 
                   document={doc} 
                   hideActions={doc.uploadStatus === 'Pending'} // In global view, HR verifies, doesn't upload for them usually, but we keep the button if we want
                   onVerify={verifyDocument}
                 />
               </div>
             ))}
           </div>
        )}
      </div>

    </div>
  );
};

export default DocumentCollection;
