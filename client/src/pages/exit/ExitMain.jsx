import React, { useState, useMemo, useEffect } from 'react';
import {
  Users,
  LogOut,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  FileText,
  TrendingUp,
  Briefcase,
  Phone,
  Filter,
  Search,
  ChevronRight
} from 'lucide-react';

const styles = `
  @keyframes slideUpFade {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-slide-up {
    animation: slideUpFade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }
`;

const EXIT_STAGES = [
  { id: 'resignation_submitted', label: 'Resignation Submitted', description: 'Initial resignation received', color: 'bg-blue-50', textColor: 'text-blue-600', borderColor: 'border-blue-100', icon: FileText },
  { id: 'notice_period', label: 'Notice Period', description: 'During notice period', color: 'bg-amber-50', textColor: 'text-amber-600', borderColor: 'border-amber-100', icon: Clock },
  { id: 'clearance_pending', label: 'Clearance Pending', description: 'Awaiting exit clearance', color: 'bg-purple-50', textColor: 'text-purple-600', borderColor: 'border-purple-100', icon: AlertCircle },
  { id: 'exit_interview', label: 'Exit Interview', description: 'Exit interview scheduled', color: 'bg-cyan-50', textColor: 'text-cyan-600', borderColor: 'border-cyan-100', icon: Users },
  { id: 'exit_completed', label: 'Exit Completed', description: 'All formalities completed', color: 'bg-green-50', textColor: 'text-green-600', borderColor: 'border-green-100', icon: CheckCircle },
];

const mockExitRecords = [
  { id: 1, name: 'Robert Thompson', email: 'robert.thompson@company.com', phone: '+1-555-0150', jobTitle: 'Senior Developer', department: 'Engineering', resignationDate: '2025-02-10', lastWorkingDay: '2025-03-10', exitStatus: 'notice_period', reasonForExit: 'Better opportunity elsewhere', manager: 'David Kumar', severanceEligible: true, profileImage: 'RT' },
  { id: 2, name: 'Patricia White', email: 'patricia.white@company.com', phone: '+1-555-0151', jobTitle: 'Product Manager', department: 'Product', resignationDate: '2025-02-08', lastWorkingDay: '2025-03-08', exitStatus: 'clearance_pending', reasonForExit: 'Pursuing further studies', manager: 'Sarah Johnson', severanceEligible: true, profileImage: 'PW' },
  { id: 3, name: 'Charles Davis', email: 'charles.davis@company.com', phone: '+1-555-0152', jobTitle: 'Business Analyst', department: 'Analytics', resignationDate: '2025-02-02', lastWorkingDay: '2025-02-28', exitStatus: 'exit_interview', reasonForExit: 'Relocation to another city', manager: 'Emily Rodriguez', severanceEligible: false, profileImage: 'CD' },
  { id: 4, name: 'Michelle Lewis', email: 'michelle.lewis@company.com', phone: '+1-555-0153', jobTitle: 'UX Designer', department: 'Design', resignationDate: '2025-01-28', lastWorkingDay: '2025-02-28', exitStatus: 'exit_completed', reasonForExit: 'Starting own business', manager: 'Jessica Lee', severanceEligible: true, profileImage: 'ML' },
  { id: 5, name: 'James Harris', email: 'james.harris@company.com', phone: '+1-555-0154', jobTitle: 'QA Engineer', department: 'Quality Assurance', resignationDate: '2025-02-12', lastWorkingDay: '2025-03-12', exitStatus: 'resignation_submitted', reasonForExit: 'Health reasons', manager: 'Michael Chen', severanceEligible: true, profileImage: 'JH' },
  { id: 6, name: 'Victoria Martinez', email: 'victoria.martinez@company.com', phone: '+1-555-0155', jobTitle: 'Marketing Specialist', department: 'Marketing', resignationDate: '2025-02-15', lastWorkingDay: '2025-03-15', exitStatus: 'notice_period', reasonForExit: 'Better compensation package', manager: 'James Wilson', severanceEligible: false, profileImage: 'VM' },
];

const getExitMetrics = (records) => {
  return {
    activeResignations: { label: 'Active Resignations', value: records.filter((r) => r.exitStatus !== 'exit_completed' && r.exitStatus !== 'exit_interview').length, icon: LogOut, color: 'bg-red-50', textColor: 'text-red-500' },
    noticePeriodOngoing: { label: 'Notice Period Ongoing', value: records.filter((r) => r.exitStatus === 'notice_period').length, icon: Clock, color: 'bg-amber-50', textColor: 'text-amber-500' },
    pendingClearance: { label: 'Pending Exit Clearance', value: records.filter((r) => r.exitStatus === 'clearance_pending').length, icon: AlertCircle, color: 'bg-purple-50', textColor: 'text-purple-500' },
    exitsCompleted: { label: 'Exits Completed', value: records.filter((r) => r.exitStatus === 'exit_completed').length, icon: CheckCircle, color: 'bg-green-50', textColor: 'text-green-500' },
  };
};

export const ExitMain = () => {
  const [loading, setLoading] = useState(true);
  const [exitRecords, setExitRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setExitRecords(mockExitRecords);
      setLoading(false);
    }, 800);
  }, []);

  const departments = useMemo(() => ['all', ...new Set(exitRecords.map((r) => r.department))], [exitRecords]);
  const exitMetrics = useMemo(() => getExitMetrics(exitRecords), [exitRecords]);
  
  const exitPipelineWithCount = useMemo(() => {
    return EXIT_STAGES.map((stage) => ({ ...stage, count: exitRecords.filter((r) => r.exitStatus === stage.id).length }));
  }, [exitRecords]);

  const filteredRecords = useMemo(() => {
    return exitRecords.filter((record) => {
      const matchesSearch = searchTerm === '' || record.name.toLowerCase().includes(searchTerm.toLowerCase()) || record.email.toLowerCase().includes(searchTerm.toLowerCase()) || record.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartment = departmentFilter === 'all' || record.department === departmentFilter;
      const matchesStatus = statusFilter === 'all' || record.exitStatus === statusFilter;
      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [exitRecords, searchTerm, departmentFilter, statusFilter]);

  const handleViewExitProfile = (recordId) => alert(`Viewing exit profile for employee ID: ${recordId}`);

  if (loading) {
    return (
      <div className="flex-1 overflow-y-auto bg-gray-50/30 p-8 min-h-screen flex items-center justify-center animate-pulse">
        <div className="flex flex-col items-center gap-4 text-orange-500">
          <LogOut size={48} className="animate-bounce" />
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Exit Data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="flex-1 overflow-y-auto bg-gray-50/50 p-8 min-h-screen font-sans">
        
        {/* PAGE HEADER */}
        <div className="flex items-center justify-between mb-8 animate-slide-up" style={{ animationDelay: '0ms' }}>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Exit Management</h1>
            <p className="text-sm text-gray-500 mt-1">Manage resignations, notice periods, and clearance processes.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-orange-500/20">
            <LogOut size={16} />
            <span>Initiate Offboarding</span>
          </button>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-slide-up" style={{ animationDelay: '50ms' }}>
          {Object.entries(exitMetrics).map(([key, metric]) => {
            const IconComponent = metric.icon;
            return (
              <div key={key} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{metric.label}</p>
                    <h3 className="text-3xl font-bold text-gray-900 mt-2">{metric.value}</h3>
                  </div>
                  <div className={`p-3 rounded-lg ${metric.bg} ${metric.textColor}`}>
                    <IconComponent size={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
            
            {/* EXIT PIPELINE SNAPSHOT */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <TrendingUp size={20} className="text-orange-500" /> Total Exit Pipeline
                </h2>
              </div>
              
              <div className="relative pt-6 pb-2">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-50 -translate-y-1/2 rounded-full hidden md:block"></div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 relative z-10">
                  {exitPipelineWithCount.map((stage) => {
                    const StageIcon = stage.icon;
                    return (
                      <div key={stage.id} className="relative group text-center cursor-pointer transition-transform hover:-translate-y-1">
                        <div className={`w-14 h-14 mx-auto rounded-full ${stage.color} ${stage.textColor} flex items-center justify-center font-black text-xl shadow-md mb-3 ring-4 ring-white border ${stage.borderColor} transition-colors group-hover:bg-orange-50 group-hover:text-orange-600 group-hover:border-orange-200`}>
                          {stage.count}
                        </div>
                        <p className={`text-xs font-bold text-gray-900 group-hover:text-orange-600 transition-colors`}>{stage.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* EXIT RECORDS TABLE */}
            <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-gray-900">Active Exit Records</h2>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                   <div className="relative flex-1 sm:w-64">
                    <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search employees..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium bg-gray-50/50 focus:bg-white"
                    />
                  </div>
                  <button className="p-2 border border-gray-200 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                    <Filter size={18} />
                  </button>
                </div>
              </div>

              {/* FILTERS BAR */}
              <div className="px-6 py-3 bg-gray-50/50 border-b border-gray-100 flex gap-4 overflow-x-auto">
                 <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="text-xs font-bold text-gray-600 bg-transparent uppercase tracking-wider focus:outline-none cursor-pointer hover:text-orange-600 transition-colors"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>{dept === 'all' ? 'All Departments' : dept}</option>
                  ))}
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-xs font-bold text-gray-600 bg-transparent uppercase tracking-wider focus:outline-none cursor-pointer hover:text-orange-600 transition-colors"
                >
                  <option value="all">All Statuses</option>
                  {EXIT_STAGES.map((stage) => (
                    <option key={stage.id} value={stage.id}>{stage.label}</option>
                  ))}
                </select>
              </div>

              {filteredRecords.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                     <LogOut size={24} />
                  </div>
                  <p className="text-gray-900 font-bold">No exit records found</p>
                  <p className="text-gray-500 text-sm mt-1">Adjust filters or search term to see records.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-white border-b border-gray-100">
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Employee</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Role</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Resignation / LWD</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredRecords.map((record) => {
                        const stageConfig = EXIT_STAGES.find((s) => s.id === record.exitStatus);
                        return (
                          <tr key={record.id} className="hover:bg-orange-50/30 transition-colors group cursor-pointer" onClick={() => handleViewExitProfile(record.id)}>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-bold text-sm border border-gray-200 shadow-sm group-hover:bg-orange-100 group-hover:text-orange-600 group-hover:border-orange-200 transition-colors">
                                   {record.profileImage}
                                </div>
                                <div>
                                  <p className="font-bold text-sm text-gray-900 group-hover:text-orange-600 transition-colors">{record.name}</p>
                                  <p className="text-xs font-medium text-gray-500">{record.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 px-2">
                               <p className="font-semibold text-sm text-gray-700">{record.jobTitle}</p>
                               <p className="text-xs text-gray-400 font-medium">{record.department}</p>
                            </td>
                            <td className="px-6 py-4 px-2">
                               <p className="font-semibold text-sm text-gray-700">{record.resignationDate}</p>
                               <p className="text-xs text-orange-500 font-medium">{record.lastWorkingDay}</p>
                            </td>
                            <td className="px-6 py-4 px-2">
                              {stageConfig && (
                                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold text-[10px] uppercase tracking-wider ${stageConfig.color} ${stageConfig.textColor} border ${stageConfig.borderColor}`}>
                                  {stageConfig.label}
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '150ms' }}>
            
            {/* ACTION CENTER */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
               <h2 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Exit Workflows</h2>
               <div className="space-y-2">
                  <button className="w-full flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-orange-200 hover:bg-orange-50 group transition-all text-left">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-50 text-gray-500 rounded-lg group-hover:bg-orange-100 group-hover:text-orange-600 transition-colors">
                           <FileText size={16} />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-gray-900 group-hover:text-orange-700 transition-colors">Clearance Forms</p>
                           <p className="text-xs text-gray-500 font-medium mt-0.5">Manage departmental sign-offs</p>
                        </div>
                     </div>
                     <ChevronRight size={16} className="text-gray-300 group-hover:text-orange-500 transition-colors" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-orange-200 hover:bg-orange-50 group transition-all text-left">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-50 text-gray-500 rounded-lg group-hover:bg-orange-100 group-hover:text-orange-600 transition-colors">
                           <Users size={16} />
                        </div>
                        <div>
                           <p className="text-sm font-bold text-gray-900 group-hover:text-orange-700 transition-colors">Exit Interviews</p>
                           <p className="text-xs text-gray-500 font-medium mt-0.5">Schedule and record feedback</p>
                        </div>
                     </div>
                     <ChevronRight size={16} className="text-gray-300 group-hover:text-orange-500 transition-colors" />
                  </button>
               </div>
            </div>

            {/* INFO PANEL */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-xl text-white">
              <h3 className="text-sm font-bold mb-3 flex items-center gap-2 text-white">
                <AlertCircle size={16} className="text-orange-400" />
                Workflow Guidelines
              </h3>
              <p className="text-sm leading-relaxed mb-4 text-gray-300">
                All exiting employees must complete IT asset returns and knowledge transfer documentation prior to the final Exit Interview stage.
              </p>
              <div className="mt-4 pt-4 border-t border-gray-700/50">
                 <button className="text-xs font-bold text-orange-400 hover:text-white transition-colors uppercase tracking-wider flex items-center gap-1">
                   View Standard Policy <ArrowRight size={12} />
                 </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default ExitMain;
