import React, { useState } from 'react';
import { X, Calendar, DollarSign, Gift, FileText } from 'lucide-react';

const OfferLetterModal = ({ isOpen, onClose, onSubmit, candidates = [] }) => {
  const [formData, setFormData] = useState({
    candidateId: '',
    salary: '',
    expectedJoiningDate: '',
    expiryDate: '',
    benefits: 'Standard Health + 401k',
    notes: 'Please review and accept within the expiry timeframe.'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const candidate = candidates.find(c => c.id === parseInt(formData.candidateId));
    onSubmit({
      ...formData,
      candidateId: candidate ? candidate.id : 0,
      candidateName: candidate ? candidate.name : 'Unknown',
      jobRole: candidate ? candidate.jobApplied : 'Unknown',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <h2 className="text-lg font-bold text-gray-900">Draft Offer Letter</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[70vh]">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Candidate</label>
              <select 
                required
                value={formData.candidateId} 
                onChange={e => setFormData({...formData, candidateId: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none cursor-pointer"
              >
                <option value="" disabled>Select a candidate</option>
                {candidates.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.jobApplied})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Salary Component</label>
              <div className="relative">
                <DollarSign size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  required 
                  type="text" 
                  value={formData.salary}
                  onChange={e => setFormData({...formData, salary: e.target.value})}
                  placeholder="e.g. $120,000" 
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Expected Joining</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    required 
                    type="date" 
                    value={formData.expectedJoiningDate}
                    onChange={e => setFormData({...formData, expectedJoiningDate: e.target.value})}
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Offer Expiry</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    required 
                    type="date" 
                    value={formData.expiryDate}
                    onChange={e => setFormData({...formData, expiryDate: e.target.value})}
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Benefits</label>
              <div className="relative">
                <Gift size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  value={formData.benefits}
                  onChange={e => setFormData({...formData, benefits: e.target.value})}
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Sign-on Notes</label>
              <div className="relative">
                <FileText size={16} className="absolute left-3 top-[14px] text-gray-400" />
                <textarea 
                  rows={3}
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none resize-y"
                />
              </div>
            </div>
          </div>
        </form>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-5 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit} className="px-5 py-2 text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors shadow-sm flex items-center gap-2">
            Send Offer <FileText size={16}/>
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfferLetterModal;
