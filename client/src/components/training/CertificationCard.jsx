import React from 'react';
import { Award, Calendar, AlertTriangle, ShieldCheck } from 'lucide-react';

const CertificationCard = ({ cert, onRenew, onRevoke }) => {
  const getStatusDisplay = (status) => {
    switch(status) {
      case 'Active': return { color: 'text-green-700 bg-green-50 border-green-200', icon: ShieldCheck };
      case 'Expired': return { color: 'text-red-700 bg-red-50 border-red-200', icon: AlertTriangle };
      case 'Pending Renewal': return { color: 'text-yellow-700 bg-yellow-50 border-yellow-200', icon: AlertTriangle };
      default: return { color: 'text-gray-700 bg-gray-50 border-gray-200', icon: Award };
    }
  };

  const { color, icon: StatusIcon } = getStatusDisplay(cert.status);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all group flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2.5 rounded-lg border ${color}`}>
            <StatusIcon size={20} />
          </div>
          <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${color}`}>
            {cert.status}
          </span>
        </div>
        
        <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors leading-tight mb-1">
          {cert.title}
        </h3>
        <p className="text-sm font-semibold text-gray-500">{cert.employeeName}</p>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-semibold text-gray-600">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-gray-400" /> Issued: {new Date(cert.issuedDate).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-gray-400" /> Expires: {new Date(cert.expirationDate).toLocaleDateString()}
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-50 flex gap-2">
        {cert.status === 'Expired' && onRenew && (
          <button onClick={() => onRenew(cert.id)} className="flex-1 py-2 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border border-yellow-200 rounded-lg text-xs font-bold transition-colors text-center">
            Renew
          </button>
        )}
        {cert.status === 'Active' && onRevoke && (
          <button onClick={() => onRevoke(cert.id)} className="flex-1 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg text-xs font-bold transition-colors text-center">
            Revoke
          </button>
        )}
      </div>
    </div>
  );
};

export default CertificationCard;
