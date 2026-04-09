import React, { useState } from 'react';
import { X, AlertCircle } from 'lucide-react';

const AttendanceCorrectionModal = ({ isOpen, onClose, onSubmit, record }) => {
  const [reason, setReason] = useState('');

  if (!isOpen || !record) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      employeeId: record.employeeId,
      employeeName: record.employeeName,
      recordId: record.id,
      date: record.date,
      requestedChange: reason,
    });
    setReason('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <AlertCircle size={18} className="text-orange-500"/> Request Correction
          </h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-lg transition-colors"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="bg-orange-50 p-4 rounded-lg border border-orange-200 flex items-start gap-3">
             <AlertCircle size={16} className="text-orange-500 mt-0.5 flex-shrink-0" />
             <div>
               <p className="text-sm font-bold text-gray-900 leading-tight">Correcting Record for {record.date}</p>
               <p className="text-xs text-gray-600 mt-1">Current times: IN {record.checkIn || '--:--'} / OUT {record.checkOut || '--:--'}</p>
             </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Reason & Requested Change</label>
            <textarea 
              required
              rows="4" 
              value={reason} 
              onChange={e => setReason(e.target.value)} 
              placeholder="e.g., Forgot to clock in, arrived at 08:50 AM." 
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none resize-none" 
            />
          </div>
        </form>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">Cancel</button>
          <button onClick={handleSubmit} disabled={!reason.trim()} className="px-5 py-2 text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">Submit Request</button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceCorrectionModal;
