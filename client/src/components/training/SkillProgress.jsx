import React from 'react';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
const LEVEL_WIDTHS = { Beginner: '25%', Intermediate: '50%', Advanced: '75%', Expert: '100%' };
const LEVEL_COLORS = { Beginner: 'bg-red-400', Intermediate: 'bg-yellow-400', Advanced: 'bg-blue-500', Expert: 'bg-green-500' };

const SkillProgress = ({ skill }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all group">
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{skill.skillName}</h4>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
          {skill.category}
        </span>
      </div>
      <p className="text-xs font-semibold text-gray-500 mb-3">{skill.employeeName}</p>

      <div className="flex items-center gap-3">
        <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${LEVEL_COLORS[skill.level] || 'bg-gray-400'}`}
            style={{ width: LEVEL_WIDTHS[skill.level] || '0%' }}
          ></div>
        </div>
        <span className={`text-xs font-black ${skill.level === 'Expert' ? 'text-green-600' : skill.level === 'Advanced' ? 'text-blue-600' : 'text-gray-600'}`}>
          {skill.level}
        </span>
      </div>

      <div className="mt-3 flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
        {LEVELS.map(l => <span key={l}>{l.substring(0, 3)}</span>)}
      </div>
    </div>
  );
};

export default SkillProgress;
