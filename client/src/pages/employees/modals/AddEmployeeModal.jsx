import React from 'react';
import { X, UserPlus } from 'lucide-react';

const inputClass = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm";
const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5";

const AddEmployeeModal = ({ isOpen, onClose, onSubmit }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
              <UserPlus size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Add New Employee</h2>
              <p className="text-xs text-gray-500">Fill in details to create a new staff record.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto flex-1">
          <form id="add-employee-form" className="space-y-6" onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            onSubmit(Object.fromEntries(formData.entries()));
          }}>
            {/* Personal Info */}
            <fieldset>
              <legend className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-orange-500 rounded-full inline-block"></span>
                Personal Information
              </legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Employee ID</label>
                  <input name="employeeId" type="text" className={inputClass} placeholder="Auto-generated" disabled />
                </div>
                <div></div>
                <div>
                  <label className={labelClass}>First Name *</label>
                  <input name="firstName" required type="text" className={inputClass} placeholder="John" />
                </div>
                <div>
                  <label className={labelClass}>Last Name *</label>
                  <input name="lastName" required type="text" className={inputClass} placeholder="Doe" />
                </div>
                <div>
                  <label className={labelClass}>Email *</label>
                  <input name="email" required type="email" className={inputClass} placeholder="john@example.com" />
                </div>
                <div>
                  <label className={labelClass}>Phone *</label>
                  <input name="phone" required type="text" className={inputClass} placeholder="+1 234 567 8900" />
                </div>
              </div>
            </fieldset>

            {/* Job Info */}
            <fieldset>
              <legend className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-blue-500 rounded-full inline-block"></span>
                Job Information
              </legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Department *</label>
                  <select name="department" className={inputClass}>
                    <option>Computer Science</option>
                    <option>Mechanical</option>
                    <option>Administration</option>
                    <option>Library</option>
                    <option>Accounts</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Position *</label>
                  <input name="designation" required type="text" className={inputClass} placeholder="e.g. Assistant Professor" />
                </div>
                <div>
                  <label className={labelClass}>Employment Type *</label>
                  <select name="type" className={inputClass}>
                    <option>Teaching</option>
                    <option>Non-Teaching</option>
                    <option>Administrative</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Joining Date *</label>
                  <input name="joiningDate" required type="date" className={inputClass} />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Salary (Annual) *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-sm">$</span>
                    <input name="salary" required type="number" className={`${inputClass} pl-8`} placeholder="60000" />
                  </div>
                </div>
              </div>
            </fieldset>

            {/* Emergency Contact */}
            <fieldset>
              <legend className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-red-500 rounded-full inline-block"></span>
                Emergency Contact
              </legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Contact Name</label>
                  <input name="emergencyContactName" type="text" className={inputClass} placeholder="Jane Doe" />
                </div>
                <div>
                  <label className={labelClass}>Contact Phone</label>
                  <input name="emergencyContactPhone" type="text" className={inputClass} placeholder="+1 234 567 0000" />
                </div>
              </div>
            </fieldset>
          </form>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50/50">
          <button onClick={onClose} type="button" className="px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
            Cancel
          </button>
          <button form="add-employee-form" type="submit" className="px-6 py-2.5 text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-lg shadow-sm transition-colors">
            Create Employee
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEmployeeModal;
