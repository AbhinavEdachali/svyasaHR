import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Edit, Mail, Phone, MapPin, Briefcase, Calendar,
  Clock, FileText, CheckCircle, Star, Award, TrendingUp
} from 'lucide-react';

const EmployeeProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');

  const emp = {
    id: id || 'E1001',
    name: 'Dr. Alan Turing',
    department: 'Computer Science',
    designation: 'Professor',
    type: 'Teaching',
    joiningDate: '2020-08-15',
    status: 'Active',
    email: 'alan.turing@svyasa.edu',
    phone: '+1 415 555 1234',
    location: 'Building A, Room 402',
    salary: '$120,000',
    manager: 'Dr. Katherine Johnson',
    avatar: 'AT',
  };

  const tabs = [
    'Overview',
    'Personal Details',
    'Job Information',
    'Attendance',
    'Leave History',
    'Payroll',
    'Documents',
    'Employment History',
    'Performance Reviews',
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-6 lg:p-8 min-h-screen font-sans">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between animate-slide-up" style={{ animationDelay: '0ms' }}>
        <button onClick={() => navigate('/employees/directory')} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors">
          <ArrowLeft size={16} /> Back to Directory
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-bold rounded-lg transition-colors shadow-sm">
          <Edit size={16} /> Edit Profile
        </button>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6 animate-slide-up" style={{ animationDelay: '50ms' }}>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-black text-3xl shadow-inner border border-orange-200 rotate-3">
            {emp.avatar}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">{emp.name}</h1>
            <p className="text-sm font-semibold text-gray-500 mb-4">{emp.designation} • {emp.department}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-medium text-gray-600">
              <span className="flex items-center gap-1.5"><Mail size={16} className="text-gray-400" /> {emp.email}</span>
              <span className="flex items-center gap-1.5"><Phone size={16} className="text-gray-400" /> {emp.phone}</span>
              <span className="flex items-center gap-1.5"><MapPin size={16} className="text-gray-400" /> {emp.location}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 min-w-[160px]">
            <div className={`px-4 py-2 rounded-lg font-bold text-sm text-center border ${emp.status === 'Active' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
              {emp.status}
            </div>
            <div className={`px-4 py-2 rounded-lg font-bold text-sm text-center border ${emp.type === 'Teaching' ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
              {emp.type}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-t-xl border-b border-gray-200 px-6 pt-4 mb-6 sticky top-0 z-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
        <div className="flex gap-1 overflow-x-auto no-scrollbar pb-0">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-3 text-sm font-bold whitespace-nowrap transition-all duration-200 relative ${activeTab === tab ? 'text-orange-600' : 'text-gray-500 hover:text-gray-800'}`}
            >
              {tab}
              {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500 rounded-t-full"></span>}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-slide-up" style={{ animationDelay: '150ms' }}>

        {activeTab === 'Overview' && (
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <QuickStat label="Present Days" value="22" sub="This month" color="bg-green-50 text-green-600 border-green-100" />
              <QuickStat label="Leave Balance" value="12" sub="Days remaining" color="bg-blue-50 text-blue-600 border-blue-100" />
              <QuickStat label="Projects" value="3" sub="Active" color="bg-purple-50 text-purple-600 border-purple-100" />
              <QuickStat label="Rating" value="4.8" sub="Out of 5.0" color="bg-amber-50 text-amber-600 border-amber-100" />
            </div>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Briefcase size={18} className="text-orange-500" /> Job Summary</h3>
                <div className="space-y-3 text-sm">
                  <InfoRow label="Department" value={emp.department} />
                  <InfoRow label="Designation" value={emp.designation} />
                  <InfoRow label="Joining Date" value={emp.joiningDate} />
                  <InfoRow label="Reports To" value={emp.manager} />
                  <InfoRow label="Salary" value={emp.salary} />
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Mail size={18} className="text-orange-500" /> Contact Info</h3>
                <div className="space-y-3 text-sm">
                  <InfoRow label="Email" value={emp.email} />
                  <InfoRow label="Phone" value={emp.phone} />
                  <InfoRow label="Office" value={emp.location} />
                  <InfoRow label="Emergency" value="Joan Clarke — +1 415 555 9876" />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Personal Details' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Basic Info</h3>
              <div className="space-y-4">
                <Field label="Employee ID" value={emp.id} />
                <Field label="Date of Birth" value="June 23, 1980" />
                <Field label="Gender" value="Male" />
                <Field label="Blood Group" value="O+" />
                <Field label="Nationality" value="British" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Emergency Contact</h3>
              <div className="space-y-4">
                <Field label="Name" value="Joan Clarke (Spouse)" />
                <Field label="Phone" value="+1 415 555 9876" />
                <Field label="Address" value="123 Turing Avenue, Bletchley Park" />
                <Field label="Relation" value="Spouse" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Job Information' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Employment Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InfoCard icon={Briefcase} color="text-orange-500" label="Department" value={emp.department} />
              <InfoCard icon={Calendar} color="text-blue-500" label="Joining Date" value={emp.joiningDate} />
              <InfoCard icon={Clock} color="text-purple-500" label="Reports To" value={emp.manager} />
            </div>
          </div>
        )}

        {activeTab === 'Attendance' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Attendance — Current Month</h3>
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-green-50 text-green-700 p-5 rounded-xl border border-green-100 text-center">
                <p className="text-sm font-bold uppercase">Present</p>
                <p className="text-3xl font-black mt-2">22</p>
              </div>
              <div className="bg-orange-50 text-orange-700 p-5 rounded-xl border border-orange-100 text-center">
                <p className="text-sm font-bold uppercase">Absent</p>
                <p className="text-3xl font-black mt-2">1</p>
              </div>
              <div className="bg-blue-50 text-blue-700 p-5 rounded-xl border border-blue-100 text-center">
                <p className="text-sm font-bold uppercase">Leave</p>
                <p className="text-3xl font-black mt-2">2</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Leave History' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Leave Records</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-xs font-bold text-gray-400 uppercase">
                    <th className="py-3 pr-4">Date Range</th>
                    <th className="py-3 pr-4">Type</th>
                    <th className="py-3 pr-4">Days</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="font-medium text-gray-800">
                  <tr className="border-b border-gray-50"><td className="py-3 pr-4">Oct 10–11, 2023</td><td className="pr-4">Sick Leave</td><td className="pr-4">2</td><td><span className="text-green-600 flex items-center gap-1"><CheckCircle size={14} />Approved</span></td></tr>
                  <tr className="border-b border-gray-50"><td className="py-3 pr-4">Sep 01–05, 2023</td><td className="pr-4">Casual Leave</td><td className="pr-4">5</td><td><span className="text-green-600 flex items-center gap-1"><CheckCircle size={14} />Approved</span></td></tr>
                  <tr><td className="py-3 pr-4">Jul 15–16, 2023</td><td className="pr-4">Personal Leave</td><td className="pr-4">2</td><td><span className="text-green-600 flex items-center gap-1"><CheckCircle size={14} />Approved</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'Payroll' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Compensation</h3>
              <div className="space-y-3">
                <InfoRow label="Base Salary" value={`${emp.salary} / year`} />
                <InfoRow label="Bank" value="National Bank" />
                <InfoRow label="Account" value="XXXX XXXX 1234" />
                <InfoRow label="PAN" value="ABCDE1234F" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Recent Payslips</h3>
              <ul className="space-y-3">
                {['September 2023', 'August 2023', 'July 2023'].map(m => (
                  <li key={m} className="flex items-center justify-between text-sm py-2.5 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition">
                    <span className="font-bold text-gray-700 flex items-center gap-2"><FileText size={16} className="text-orange-500" />{m}</span>
                    <span className="text-orange-500 font-bold text-xs hover:underline">Download</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'Documents' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Uploaded Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'ID Proof (Passport)', date: 'Aug 2020', color: 'bg-blue-50 text-blue-500' },
                { name: 'Degree Certificates', date: 'Aug 2020', color: 'bg-green-50 text-green-500' },
                { name: 'Offer Letter', date: 'Aug 2020', color: 'bg-orange-50 text-orange-500' },
                { name: 'PAN Card', date: 'Sep 2020', color: 'bg-purple-50 text-purple-500' },
              ].map((doc, i) => (
                <div key={i} className="flex items-center gap-3 py-3 px-4 border border-gray-100 rounded-lg hover:shadow-sm cursor-pointer transition">
                  <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${doc.color}`}><FileText size={18} /></div>
                  <div className="flex-1"><p className="font-bold text-sm text-gray-900">{doc.name}</p><p className="text-xs text-gray-500">Uploaded {doc.date}</p></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Employment History' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Career Timeline</h3>
            <div className="relative pl-6 border-l-2 border-orange-200 space-y-8 mt-4">
              <TimelineItem active title="Professor, Computer Science" org="S-Vyasa University" period="2020 – Present" />
              <TimelineItem title="Associate Professor" org="Bletchley Institute" period="2015 – 2020" />
              <TimelineItem title="Assistant Professor" org="Cambridge Labs" period="2010 – 2015" />
            </div>
          </div>
        )}

        {activeTab === 'Performance Reviews' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Performance Reviews</h3>
            <div className="space-y-4">
              {[
                { period: 'H1 2023', rating: 4.8, reviewer: 'Dr. Katherine Johnson', summary: 'Excellent contributions to curriculum design and research publications.' },
                { period: 'H2 2022', rating: 4.5, reviewer: 'Dr. Katherine Johnson', summary: 'Strong mentorship of junior faculty. Needs improvement on admin deadlines.' },
              ].map((r, i) => (
                <div key={i} className="border border-gray-100 rounded-xl p-5 hover:shadow-sm transition">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-900 flex items-center gap-2"><Award size={16} className="text-orange-500" />{r.period}</h4>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={14} fill="currentColor" />
                      <span className="text-sm font-bold">{r.rating}/5.0</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{r.summary}</p>
                  <p className="text-xs text-gray-400 mt-2">Reviewed by {r.reviewer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

/* ─── Reusable Helpers ──────────────────────────────────────── */

const Field = ({ label, value }) => (
  <div>
    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</p>
    <p className="font-semibold text-gray-900 mt-0.5">{value}</p>
  </div>
);

const InfoRow = ({ label, value }) => (
  <div className="flex justify-between border-b border-gray-50 pb-2">
    <span className="font-semibold text-gray-500">{label}</span>
    <span className="font-semibold text-gray-900">{value}</span>
  </div>
);

const InfoCard = ({ icon: Icon, color, label, value }) => (
  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-start gap-3">
    <Icon className={`${color} mt-0.5`} size={20} />
    <div>
      <p className="text-xs font-bold text-gray-500 uppercase">{label}</p>
      <p className="font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const QuickStat = ({ label, value, sub, color }) => (
  <div className={`rounded-xl border p-4 text-center ${color}`}>
    <p className="text-2xl font-black">{value}</p>
    <p className="text-sm font-bold mt-1">{label}</p>
    <p className="text-xs opacity-75 mt-0.5">{sub}</p>
  </div>
);

const TimelineItem = ({ active, title, org, period }) => (
  <div className="relative">
    <div className={`absolute w-4 h-4 rounded-full -left-[31px] top-1 ${active ? 'bg-orange-500' : 'bg-gray-300'}`}></div>
    <h4 className="text-md font-bold text-gray-900">{title}</h4>
    <p className="text-sm font-semibold text-gray-500">{org} • {period}</p>
  </div>
);

export default EmployeeProfile;
