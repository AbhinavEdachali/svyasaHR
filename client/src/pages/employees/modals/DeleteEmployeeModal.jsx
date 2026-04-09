import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

const DeleteModal = ({ isOpen, onClose, onConfirm, employeeName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="p-6 text-center pt-8">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={32} />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Employee</h2>
          <p className="text-sm text-gray-500">
            Are you sure you want to delete <span className="font-bold text-gray-900">{employeeName}</span>? This action cannot be undone and will permanently remove their record from the active directory.
          </p>
        </div>
        
        <div className="p-6 border-t border-gray-100 flex gap-3 bg-gray-50/50">
          <button onClick={onClose} type="button" className="flex-1 px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
            Cancel
          </button>
          <button onClick={onConfirm} type="button" className="flex-1 px-5 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm transition-colors">
            Delete Record
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
