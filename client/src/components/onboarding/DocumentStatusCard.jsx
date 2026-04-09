import React from 'react';
import { FileText, CheckCircle2, XCircle, Clock, UploadCloud, FileCheck, Search } from 'lucide-react';

const DocumentStatusCard = ({ document, onUpload, onVerify, hideActions = false }) => {
  const getVerificationIcon = () => {
    switch (document.verificationStatus) {
      case 'Verified': return <CheckCircle2 size={16} className="text-green-500" />;
      case 'Rejected': return <XCircle size={16} className="text-red-500" />;
      case 'Pending': 
      default: return <Clock size={16} className="text-orange-500" />;
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-lg border flex-shrink-0 ${document.uploadStatus === 'Uploaded' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
            <FileText size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{document.type}</h4>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] uppercase tracking-wider font-bold text-gray-500">
               {getVerificationIcon()} {document.verificationStatus}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-gray-50 pt-4">
        {document.uploadStatus === 'Pending' ? (
          <button 
            onClick={() => onUpload && onUpload(document)} 
            disabled={hideActions}
            className="w-full flex items-center justify-center gap-2 py-2 bg-gray-50 hover:bg-gray-100 border border-dashed border-gray-300 text-gray-600 rounded-lg text-xs font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <UploadCloud size={16} /> Upload Doc
          </button>
        ) : (
          <div className="flex flex-col gap-3">
             <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                <span className="text-xs font-semibold text-gray-600 truncate mr-2" title={document.fileName}>{document.fileName}</span>
                <button className="text-blue-600 hover:text-blue-800 focus:outline-none"><Search size={14} /></button>
             </div>
             
             {!hideActions && document.verificationStatus === 'Pending' && (
               <div className="flex gap-2">
                 <button onClick={() => onVerify(document.id, true)} className="flex-1 flex justify-center items-center gap-1 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-md text-xs font-bold transition-colors">
                   <FileCheck size={14} /> Verify
                 </button>
                 <button onClick={() => onVerify(document.id, false)} className="flex-1 flex justify-center items-center gap-1 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-md text-xs font-bold transition-colors">
                   <XCircle size={14} /> Reject
                 </button>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentStatusCard;
