import React, { useState } from 'react';
import { X, UploadCloud, FileText } from 'lucide-react';

const UploadDocumentModal = ({ isOpen, onClose, onSubmit, document }) => {
  const [fileName, setFileName] = useState('');

  if (!isOpen || !document) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(document.id, fileName || `${document.type.replace(' ', '_')}.pdf`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Upload Document</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto text-center">
          <div className="mb-4">
             <div className="text-sm font-bold text-gray-700">{document.type}</div>
             <div className="text-xs text-gray-500 font-medium mt-1">Please provide a clear, color scan.</div>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 hover:bg-gray-50 hover:border-blue-300 transition-colors cursor-pointer group">
             <UploadCloud size={32} className="mx-auto text-gray-400 group-hover:text-blue-500 mb-3" />
             <p className="text-sm font-semibold text-gray-600">Click to browse or drag and drop</p>
             <p className="text-xs text-gray-400 mt-1 pb-4 border-b border-gray-200">PDF, JPG, PNG up to 10MB</p>
             
             <div className="mt-4 pt-2">
               <label className="block text-xs font-bold text-gray-500 mb-1.5 text-left">Internal File Reference (Optional)</label>
               <div className="relative">
                 <FileText size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 <input 
                   type="text" 
                   value={fileName}
                   onChange={e => setFileName(e.target.value)}
                   placeholder="e.g. Emma_ID_Final.pdf" 
                   className="w-full pl-8 pr-3 py-1.5 bg-white border border-gray-200 rounded text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                 />
               </div>
             </div>
          </div>
        </form>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit} className="px-5 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm">
            Upload
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadDocumentModal;
