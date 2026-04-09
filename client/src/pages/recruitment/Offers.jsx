import React, { useState } from 'react';
import { useRecruitment } from './context/RecruitmentContext';
import OfferLetterModal from '../../components/recruitment/modals/OfferLetterModal';
import { Plus, Search, FileText, CheckCircle, Clock, XCircle, AlertCircle, RefreshCw } from 'lucide-react';

const Offers = () => {
  const { offers, candidates, sendOffer, convertToEmployee, updateOfferStatus } = useRecruitment();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // We only show candidates who are in "Interview", "Shortlisted", "Offer" stage as eligible for new offers
  const eligibleCandidates = candidates.filter(c => ['Interview', 'Shortlisted', 'Offer'].includes(c.stage));

  const filteredOffers = offers.filter((o) => {
    const searchMatch = o.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        o.jobRole.toLowerCase().includes(searchTerm.toLowerCase());
    const statusMatch = statusFilter === 'All' || o.status === statusFilter;
    return searchMatch && statusMatch;
  });

  const getStatusDisplay = (status) => {
    switch(status) {
      case 'Pending': return { color: 'text-orange-700 bg-orange-50 border-orange-200', icon: Clock };
      case 'Accepted': return { color: 'text-green-700 bg-green-50 border-green-200', icon: CheckCircle };
      case 'Declined': return { color: 'text-red-700 bg-red-50 border-red-200', icon: XCircle };
      case 'Expired': return { color: 'text-gray-700 bg-gray-50 border-gray-200', icon: AlertCircle };
      default: return { color: 'text-gray-700 bg-gray-50 border-gray-200', icon: Clock };
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 min-h-screen p-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Offer Management</h1>
          <p className="text-sm text-gray-500 mt-1">Draft, send, and track candidate job offers.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm shadow-orange-500/20"
        >
          <Plus size={18} />
          <span>Draft New Offer</span>
        </button>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        {['Pending', 'Accepted', 'Declined', 'Expired'].map((status) => {
           const count = offers.filter(o => o.status === status).length;
           const { icon: Icon, color } = getStatusDisplay(status);
           return (
             <div key={status} onClick={() => setStatusFilter(status === statusFilter ? 'All' : status)} className={`bg-white p-4 justify-between items-center flex rounded-xl border border-gray-100 shadow-sm cursor-pointer hover:border-orange-200 transition-colors ${status === statusFilter ? 'ring-2 ring-orange-500/20 border-orange-300' : ''}`}>
                <div>
                  <p className="text-sm font-bold text-gray-500">{status}</p>
                  <p className="text-2xl font-black text-gray-900">{count}</p>
                </div>
                <div className={`p-3 rounded-lg border ${color}`}>
                  <Icon size={20} />
                </div>
             </div>
           );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="relative max-w-sm w-full">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search candidate or role..." 
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
            />
          </div>
          {statusFilter !== 'All' && (
             <button onClick={() => setStatusFilter('All')} className="text-sm font-bold text-orange-600 hover:text-orange-700">Clear Filter</button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Candidate / Role</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Salary</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joining Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOffers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500 text-sm">
                     <FileText size={32} className="mx-auto text-gray-300 mb-2" />
                     <p>No offers found.</p>
                  </td>
                </tr>
              ) : (
                filteredOffers.map((offer) => {
                  const { icon: DisplayIcon, color } = getStatusDisplay(offer.status);
                  return (
                    <tr key={offer.id} className="hover:bg-orange-50/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900">{offer.candidateName}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{offer.jobRole}</div>
                        <div className="text-[10px] text-gray-400 mt-1 uppercase font-semibold tracking-wider">Offer ID: {offer.id}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-gray-900">{offer.salary}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-700 font-medium">{new Date(offer.expectedJoiningDate).toLocaleDateString()}</div>
                        <div className="text-[10px] font-semibold text-gray-400 mt-0.5 uppercase tracking-wider">Expires: {new Date(offer.expiryDate).toLocaleDateString()}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded border flex items-center gap-1.5 w-max ${color}`}>
                           <DisplayIcon size={12} /> {offer.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {offer.status === 'Pending' && (
                           <div className="flex items-center justify-end gap-2">
                             <button onClick={() => updateOfferStatus(offer.id, 'Accepted')} className="px-3 py-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-200 hover:bg-green-100 rounded transition-colors">Accept</button>
                             <button onClick={() => updateOfferStatus(offer.id, 'Declined')} className="px-3 py-1.5 text-xs font-bold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 rounded transition-colors">Decline</button>
                           </div>
                        )}
                        {offer.status === 'Accepted' && (
                           <button 
                             onClick={() => convertToEmployee(offer.candidateId, offer.id)} 
                             className="px-4 py-2 text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-sm flex items-center justify-center gap-2 ml-auto transition-colors"
                           >
                             <RefreshCw size={14} /> Convert to Employee
                           </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <OfferLetterModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={sendOffer}
        candidates={eligibleCandidates}
      />
    </div>
  );
};

export default Offers;
