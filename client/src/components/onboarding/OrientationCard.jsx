import React from 'react';
import { Calendar, Clock, MapPin, Users, User, Edit2, XCircle } from 'lucide-react';

const OrientationCard = ({ session, onEdit, onCancel }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-lg">{session.sessionName}</h3>
          <div className="flex items-center gap-2 mt-1 text-xs font-bold text-gray-500 uppercase tracking-wider">
             <User size={14} className="text-gray-400"/> Trainer: <span className="text-gray-700">{session.trainer}</span>
          </div>
        </div>
        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
           <button onClick={() => onEdit && onEdit(session)} className="p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-colors"><Edit2 size={16} /></button>
           <button onClick={() => onCancel && onCancel(session.id)} className="p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors"><XCircle size={16} /></button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-y-3 gap-x-4 pb-4 border-b border-gray-50">
         <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
            <Calendar size={16} className="text-gray-400" /> {new Date(session.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric'})}
         </div>
         <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
            <Clock size={16} className="text-gray-400" /> {session.time}
         </div>
         <div className="flex items-center gap-2 text-sm font-semibold text-gray-600 col-span-2">
            <MapPin size={16} className="text-gray-400" /> {session.location}
         </div>
      </div>

      <div className="pt-4 flex items-center justify-between">
         <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <Users size={16} className="text-gray-400" /> {session.participants?.length || 0} Participants Scheduled
         </div>
      </div>
    </div>
  );
};

export default OrientationCard;
