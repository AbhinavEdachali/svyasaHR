import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Users,
  Briefcase,
  MapPin,
  Clock,
  AlertCircle,
  ChevronRight,
  MoreVertical,
  CheckCircle,
  X,
  Plus
} from 'lucide-react';

const styles = `
  @keyframes slideInUpFade {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-slide-up {
    animation: slideInUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }
`;

// --- MOCK DATA ---
const mockJoinersData = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@company.com', phone: '+1-555-0101', jobTitle: 'Senior Product Manager', department: 'Product', officeLocation: 'New York', joiningDate: '2025-02-15', stage: 'documents_submitted', daysInStage: 2, profileImage: 'SJ' },
  { id: 2, name: 'Michael Chen', email: 'michael.c@company.com', phone: '+1-555-0102', jobTitle: 'Full Stack Developer', department: 'Engineering', officeLocation: 'San Francisco', joiningDate: '2025-02-20', stage: 'offer_accepted', daysInStage: 5, profileImage: 'MC' },
  { id: 3, name: 'Emily Rodriguez', email: 'emily.r@company.com', phone: '+1-555-0103', jobTitle: 'HR Specialist', department: 'Human Resources', officeLocation: 'Chicago', joiningDate: '2025-02-10', stage: 'verified', daysInStage: 7, profileImage: 'ER' },
  { id: 4, name: 'James Wilson', email: 'james.w@company.com', phone: '+1-555-0104', jobTitle: 'Senior Marketing Manager', department: 'Marketing', officeLocation: 'Boston', joiningDate: '2025-02-05', stage: 'training_assigned', daysInStage: 14, profileImage: 'JW' },
  { id: 5, name: 'Lisa Thompson', email: 'lisa.t@company.com', phone: '+1-555-0105', jobTitle: 'Data Analyst', department: 'Analytics', officeLocation: 'Seattle', joiningDate: '2025-02-18', stage: 'documents_submitted', daysInStage: 0, profileImage: 'LT' },
  { id: 6, name: 'David Kumar', email: 'david.k@company.com', phone: '+1-555-0106', jobTitle: 'UX Designer', department: 'Design', officeLocation: 'Austin', joiningDate: '2025-02-22', stage: 'offer_accepted', daysInStage: 2, profileImage: 'DK' },
  { id: 7, name: 'Anna Simmons', email: 'anna.s@company.com', phone: '+1-555-0107', jobTitle: 'Account Executive', department: 'Sales', officeLocation: 'New York', joiningDate: '2025-02-25', stage: 'induction_completed', daysInStage: 1, profileImage: 'AS' },
  { id: 8, name: 'Robert Fox', email: 'robert.f@company.com', phone: '+1-555-0108', jobTitle: 'DevOps Engineer', department: 'Engineering', officeLocation: 'Remote', joiningDate: '2025-03-01', stage: 'offer_accepted', daysInStage: 8, profileImage: 'RF' },
];

const ONBOARDING_STAGES = {
  'offer_accepted': { label: 'Offer Accepted', dot: 'bg-emerald-400' },
  'documents_submitted': { label: 'Documents Pending', dot: 'bg-blue-400' },
  'verified': { label: 'Verified', dot: 'bg-indigo-400' },
  'induction_completed': { label: 'Induction Done', dot: 'bg-purple-400' },
  'training_assigned': { label: 'Training Active', dot: 'bg-orange-500' },
};

export const NewJoiners = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');

  const departments = useMemo(() => ['all', ...new Set(mockJoinersData.map(j => j.department))], []);
  const stages = useMemo(() => ['all', ...Object.keys(ONBOARDING_STAGES)], []);

  const filteredJoiners = useMemo(() => {
    return mockJoinersData.filter(joiner => {
      const matchesSearch = 
        joiner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        joiner.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStage = filterStage === 'all' || joiner.stage === filterStage;
      const matchesDept = filterDepartment === 'all' || joiner.department === filterDepartment;
      
      return matchesSearch && matchesStage && matchesDept;
    });
  }, [searchTerm, filterStage, filterDepartment]);


  return (
    <>
      <style>{styles}</style>
      <div className="flex-1 overflow-y-auto bg-gray-50/30 min-h-screen font-sans text-gray-900 selection:bg-orange-100 selection:text-orange-900 pb-12">
        <div className="max-w-7xl mx-auto px-6 py-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 animate-slide-up" style={{ animationDelay: '0ms' }}>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Joiners Directory</h1>
              <p className="text-sm text-gray-500 mt-1.5 font-medium">Manage all candidates currently in the onboarding pipeline.</p>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate(-1)}
                className="px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm"
              >
                Back to Dashboard
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-gray-900/20 transition-all duration-300 transform hover:-translate-y-0.5">
                <Plus size={16} />
                Manual Entry
              </button>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="bg-white border text-left border-gray-200 rounded-xl shadow-sm p-4 mb-6 flex flex-col sm:flex-row gap-4 justify-between items-center animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="relative w-full sm:w-1/3 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search by name or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border-gray-200 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all bg-gray-50 hover:bg-white"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            
            <div className="flex w-full sm:w-auto items-center gap-3">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="pl-9 pr-8 py-2 text-sm border-gray-200 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-gray-50 hover:bg-white transition-colors cursor-pointer appearance-none"
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept === 'all' ? 'All Departments' : dept}</option>
                  ))}
                </select>
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <select
                  value={filterStage}
                  onChange={(e) => setFilterStage(e.target.value)}
                  className="pl-9 pr-8 py-2 text-sm border-gray-200 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-gray-50 hover:bg-white transition-colors cursor-pointer appearance-none"
                >
                  {stages.map(stage => (
                    <option key={stage} value={stage}>
                      {stage === 'all' ? 'All Stages' : ONBOARDING_STAGES[stage].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Directory List Container */}
          <div className="bg-white border text-left border-gray-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden animate-slide-up" style={{ animationDelay: '150ms' }}>
            
            {/* Header Row */}
            <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50/80 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider backdrop-blur-sm">
              <div className="col-span-4">Candidate & Role</div>
              <div className="col-span-3">Department & Location</div>
              <div className="col-span-3">Pipeline Stage</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>

            {/* List Body */}
            <div className="divide-y divide-gray-100">
              {filteredJoiners.length === 0 ? (
                <div className="px-6 py-12 text-center flex flex-col items-center justify-center text-gray-500">
                  <AlertCircle size={32} className="text-gray-300 mb-3" />
                  <p className="text-sm font-semibold">No joiners match your filters.</p>
                  <button onClick={() => {setSearchTerm(''); setFilterStage('all'); setFilterDepartment('all');}} className="mt-3 text-sm text-orange-600 hover:text-orange-700 font-medium hover:underline">Clear filters</button>
                </div>
              ) : (
                filteredJoiners.map((joiner, index) => {
                  const stageInfo = ONBOARDING_STAGES[joiner.stage];
                  return (
                    <div 
                      key={joiner.id} 
                      onClick={() => navigate(`/onboarding/joiner/${joiner.id}`)}
                      className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-orange-50/20 transition-all duration-300 group cursor-pointer animate-slide-up"
                      style={{ animationDelay: `${150 + (index * 40)}ms` }}
                    >
                      
                      {/* Column 1: Profile */}
                      <div className="col-span-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-sm font-bold text-gray-700 tracking-tighter group-hover:bg-orange-50 group-hover:text-orange-600 group-hover:border-orange-200 transition-colors shadow-sm">
                          {joiner.profileImage}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{joiner.name}</p>
                          <p className="text-xs text-gray-500 font-medium mt-0.5">{joiner.jobTitle}</p>
                        </div>
                      </div>

                      {/* Column 2: Dept / Location */}
                      <div className="col-span-3 space-y-1">
                        <p className="text-sm text-gray-700 font-medium flex items-center gap-2">
                          <Briefcase size={12} className="text-gray-400" />
                          {joiner.department}
                        </p>
                        <p className="text-xs text-gray-500 flex items-center gap-2">
                          <MapPin size={12} className="text-gray-400" />
                          {joiner.officeLocation}
                        </p>
                      </div>

                      {/* Column 3: Stage */}
                      <div className="col-span-3">
                        <div className="flex items-center gap-2">
                           <span className={`w-2 h-2 rounded-full shadow-sm ${stageInfo.dot}`}></span>
                           <span className="text-sm font-semibold text-gray-800">{stageInfo.label}</span>
                        </div>
                        <p className="text-xs text-gray-500 font-medium mt-1 flex items-center gap-1.5">
                          {joiner.daysInStage > 7 ? (
                            <span className="text-red-500 flex items-center gap-1"><AlertCircle size={10} /> Active for {joiner.daysInStage} days</span>
                          ) : (
                            <span>In stage {joiner.daysInStage} days</span>
                          )}
                        </p>
                      </div>

                      {/* Column 4: Actions */}
                      <div className="col-span-2 flex items-center justify-end gap-3">
                        <button 
                          className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors border border-transparent hover:border-orange-200"
                          title="Quick View"
                          onClick={(e) => { e.stopPropagation(); navigate(`/onboarding/joiner/${joiner.id}`); }}
                        >
                          <ChevronRight size={18} className="transform group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>

                    </div>
                  );
                })
              )}
            </div>
          </div>
          
        </div>
      </div>
    </>
  );
};

export default NewJoiners;
