import React from 'react';
import { useNavigate } from 'react-router-dom';

const TrainingStats = ({ stats }) => {
  const navigate = useNavigate();

  const cards = [
    { label: 'Total Programs', value: stats.totalPrograms, color: 'text-blue-600 bg-blue-50 border-blue-200', route: '/training/programs' },
    { label: 'Active Trainings', value: stats.activeTrainings, color: 'text-orange-600 bg-orange-50 border-orange-200', route: '/training/programs' },
    { label: 'Completed', value: stats.completedTrainings, color: 'text-green-600 bg-green-50 border-green-200', route: '/training/enrollments' },
    { label: 'Enrolled', value: stats.totalEnrollments, color: 'text-indigo-600 bg-indigo-50 border-indigo-200', route: '/training/enrollments' },
    { label: 'Certified', value: stats.certifiedEmployees, color: 'text-purple-600 bg-purple-50 border-purple-200', route: '/training/certifications' },
    { label: 'Avg Score', value: `${Math.round(stats.averageTrainingScore)}%`, color: 'text-teal-600 bg-teal-50 border-teal-200', route: '/training/analytics' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, idx) => (
        <div
          key={idx}
          onClick={() => navigate(card.route)}
          className={`rounded-xl border shadow-sm p-5 cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] ${card.color}`}
        >
          <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">{card.label}</p>
          <p className="text-2xl font-black">{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default TrainingStats;
