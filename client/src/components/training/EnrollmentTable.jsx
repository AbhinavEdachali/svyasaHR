import React from 'react';
import { Award, CheckCircle2, Clock, BookOpen } from 'lucide-react';

const EnrollmentTable = ({ enrollments, programs = [], onComplete, onIssueCert, onRemove }) => {

  const getProgramName = (programId) => {
    const p = programs.find(pr => pr.id === programId);
    return p ? p.name : `Program #${programId}`;
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Completed': return 'text-green-700 bg-green-50 border-green-200';
      case 'In Progress': return 'text-orange-700 bg-orange-50 border-orange-200';
      case 'Enrolled': default: return 'text-blue-700 bg-blue-50 border-blue-200';
    }
  };

  if (!enrollments || enrollments.length === 0) {
    return <p className="text-sm text-gray-400 py-8 text-center">No enrollments found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Program</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Enrolled</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Score</th>
            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {enrollments.map(en => (
            <tr key={en.id} className="hover:bg-blue-50/30 transition-colors">
              <td className="px-6 py-4">
                <div className="font-bold text-gray-900">{en.employeeName}</div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-700">{getProgramName(en.programId)}</div>
              </td>
              <td className="px-6 py-4 text-sm font-medium text-gray-600">
                {new Date(en.enrollmentDate).toLocaleDateString()}
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusBadge(en.status)}`}>
                  {en.status}
                </span>
              </td>
              <td className="px-6 py-4">
                {en.score !== null ? (
                  <span className="text-sm font-bold text-gray-900 flex items-center gap-1"><Award size={14} className="text-yellow-500" /> {en.score}%</span>
                ) : (
                  <span className="text-xs text-gray-400">—</span>
                )}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  {en.status !== 'Completed' && onComplete && (
                    <button onClick={() => onComplete(en.id)} className="px-3 py-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-200 hover:bg-green-100 rounded transition-colors">
                      Complete
                    </button>
                  )}
                  {en.status === 'Completed' && !en.certified && onIssueCert && (
                    <button onClick={() => onIssueCert(en)} className="px-3 py-1.5 text-xs font-bold text-purple-700 bg-purple-50 border border-purple-200 hover:bg-purple-100 rounded transition-colors flex items-center gap-1">
                      <Award size={12} /> Certify
                    </button>
                  )}
                  {en.certified && (
                    <span className="px-2 py-1 text-[10px] font-bold text-green-600 bg-green-50 rounded border border-green-100 flex items-center gap-1">
                      <CheckCircle2 size={12} /> Certified
                    </span>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EnrollmentTable;
