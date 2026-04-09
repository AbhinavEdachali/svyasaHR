import React, { useState } from 'react';
import { X, Award } from 'lucide-react';

const IssueCertificateModal = ({ isOpen, onClose, onSubmit, enrollment }) => {
  const [expirationDate, setExpirationDate] = useState('');

  if (!isOpen || !enrollment) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(enrollment.id, {
      title: `Certificate: Program #${enrollment.programId}`,
      expirationDate: expirationDate || new Date(Date.now() + 2 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
    setExpirationDate('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Award size={20} className="text-purple-500" /> Issue Certificate</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-lg transition-colors"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Employee</p>
            <p className="text-sm font-bold text-gray-900">{enrollment.employeeName}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Score Achieved</p>
            <p className="text-sm font-bold text-gray-900">{enrollment.score ?? 'N/A'}%</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Expiration Date</label>
            <input type="date" value={expirationDate} onChange={e => setExpirationDate(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" />
            <p className="text-xs text-gray-400 mt-1">Leave blank for default 2-year validity.</p>
          </div>
        </form>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">Cancel</button>
          <button onClick={handleSubmit} className="px-5 py-2 text-sm font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors shadow-sm">Issue Certificate</button>
        </div>
      </div>
    </div>
  );
};

export default IssueCertificateModal;
