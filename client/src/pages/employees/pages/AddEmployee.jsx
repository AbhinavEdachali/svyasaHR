import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployees } from "../../../components/employees/EmployeeContext";
import { ArrowLeft, UserPlus } from "lucide-react";

const inputClass =
  "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm";

const labelClass =
  "block text-sm font-semibold text-gray-700 mb-1.5";

const sectionTitle =
  "text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2";

const AddEmployee = () => {
  const navigate = useNavigate();
  const { addEmployee } = useEmployees();

  const [activeTab, setActiveTab] = useState("personal");
  const [employeeType, setEmployeeType] = useState("Staff");

  // ✅ SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));

    addEmployee({
      name: `${data.firstName} ${data.lastName}`,
      department: data.department,
      designation: data.designation,
      type: employeeType,
      joiningDate: data.joiningDate,
      status: "Active",
      avatar: data.firstName?.[0] + data.lastName?.[0],
      email: data.email,
      phone: data.phone,
      salary: data.salary,
    });

    navigate("/employees/directory");
  };


  return (
    <div className="flex-1 bg-gray-50/50 min-h-screen p-6 lg:p-8">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Add Employee
            </h1>
            <p className="text-sm text-gray-500">
  {employeeType === "Staff" ? "Teaching Staff" : "Non-Teaching Staff"}
</p>
          </div>
        </div>

        
      </div>


      {/* STAFF TYPE SWITCH */}
<div className="flex gap-4 mb-4">
  <button
    type="button"
    onClick={() => setEmployeeType("Staff")}
    className={`px-5 py-2 rounded-lg font-semibold border transition
      ${
        employeeType === "Staff"
          ? "bg-orange-500 text-white border-orange-500"
          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
      }`}
  >
    Staff
  </button>

  <button
    type="button"
    onClick={() => setEmployeeType("Non-Staff")}
    className={`px-5 py-2 rounded-lg font-semibold border transition
      ${
        employeeType === "Non-Staff"
          ? "bg-blue-500 text-white border-blue-500"
          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
      }`}
  >
    Non-Staff
  </button>
</div>

      {/* TABS */}
      <div className="flex gap-3 mb-6 flex-wrap">
        {[
          { key: "personal", label: "Personal" },
          { key: "education", label: "Education" },
          { key: "job", label: "Job" },
          { key: "bank", label: "Bank" },
          { key: "documents", label: "Documents" },
          { key: "auth", label: "Authentication" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition
              ${
                activeTab === tab.key
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-8 w-full"
      >

        {/* PERSONAL */}
        {activeTab === "personal" && (
          <div>
            <h2 className={sectionTitle}>Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input name="firstName" placeholder="First Name" required className={inputClass}/>
              <input name="lastName" placeholder="Last Name" required className={inputClass}/>
              <input name="dob" type="date" className={inputClass}/>
              <select name="gender" className={inputClass}>
                <option>Male</option>
                <option>Female</option>
              </select>
              <input name="email" type="email" placeholder="Email" required className={inputClass}/>
              <input name="phone" placeholder="Phone" required className={inputClass}/>
              <input name="address" placeholder="Address" className={inputClass}/>
              <input name="emergencyContact" placeholder="Emergency Contact" className={inputClass}/>
              <input name="emergencyEmail" type="email" placeholder="Emergency Email" className={inputClass}/>
              <input name="maritalStatus" placeholder="Marital Status" className={inputClass}/>
              <div>
  <label className={labelClass}>Photo</label>
  <input type="file" name="photo" className={inputClass} />
</div>
            </div>
          </div>
        )}

        {/* EDUCATION */}
        {activeTab === "education" && (
          <div>
            <h2 className={sectionTitle}>Education</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input name="qualification" placeholder="Qualification" className={inputClass} />
                <input name="year" placeholder="Year of Pass Out" className={inputClass} />
              </div>

              {employeeType === "Staff" && (
                <div className="space-y-6">
                  <div className="border border-gray-200 rounded-xl p-5">
                    <p className="text-sm font-semibold text-gray-700 mb-4">10th</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <input
                        name="tenthPercentage"
                        placeholder="10th % / CGPA"
                        className={inputClass}
                      />
                      <input
                        name="tenthYear"
                        placeholder="Year of Pass Out"
                        className={inputClass}
                      />
                      <input
                        type="file"
                        name="tenthMarksheet"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-xl p-5">
                    <p className="text-sm font-semibold text-gray-700 mb-4">12th</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <input
                        name="twelfthPercentage"
                        placeholder="12th % / CGPA"
                        className={inputClass}
                      />
                      <input
                        name="twelfthYear"
                        placeholder="Year of Pass Out"
                        className={inputClass}
                      />
                      <input
                        type="file"
                        name="twelfthMarksheet"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-xl p-5">
                    <p className="text-sm font-semibold text-gray-700 mb-4">UG</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <input
                        name="ugCourse"
                        placeholder="UG Course / Degree"
                        className={inputClass}
                      />
                      <input
                        name="ugSpecialization"
                        placeholder="UG Specialization"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
                      <input
                        name="ugPercentage"
                        placeholder="UG % / CGPA"
                        className={inputClass}
                      />
                      <input
                        name="ugYear"
                        placeholder="Year of Pass Out"
                        className={inputClass}
                      />
                      <input
                        type="file"
                        name="ugMarksheet"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-xl p-5">
                    <p className="text-sm font-semibold text-gray-700 mb-4">PG</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <input
                        name="pgCourse"
                        placeholder="PG Course / Degree"
                        className={inputClass}
                      />
                      <input
                        name="pgSpecialization"
                        placeholder="PG Specialization"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
                      <input
                        name="pgPercentage"
                        placeholder="PG % / CGPA"
                        className={inputClass}
                      />
                      <input
                        name="pgYear"
                        placeholder="Year of Pass Out"
                        className={inputClass}
                      />
                      <input
                        type="file"
                        name="pgMarksheet"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-xl p-5">
                    <p className="text-sm font-semibold text-gray-700 mb-4">PhD</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <input
                        name="phdSpecialization"
                        placeholder="PhD Specialization"
                        className={inputClass}
                      />
                      <input
                        name="phdPercentage"
                        placeholder="PhD % / CGPA"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                      <input
                        name="phdYear"
                        placeholder="Year of Pass Out"
                        className={inputClass}
                      />
                      <input
                        type="file"
                        name="phdMarksheet"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* JOB */}
        {activeTab === "job" && (
          <div>
            <h2 className={sectionTitle}>Job Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input name="department" placeholder="Department" className={inputClass}/>
              <input name="designation" placeholder="Designation" className={inputClass}/>
              <input name="joiningDate" type="date" className={inputClass}/>
              <input name="location" placeholder="Work Location" className={inputClass}/>
              <input name="manager" placeholder="Reporting Manager" className={inputClass}/>
              <input name="salary" type="number" placeholder="Salary" className={inputClass}/>
            </div>

            {/* STAFF */}
            {employeeType === "Staff" && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                <input name="subjects" placeholder="Subjects" className={inputClass}/>
                <input name="experience" placeholder="Teaching Experience" className={inputClass}/>
                <input name="research" placeholder="Research Papers" className={inputClass}/>
                <input name="certs" placeholder="NET / SET / PhD" className={inputClass}/>
              </div>
            )}
          </div>
        )}

        {/* BANK */}
        {activeTab === "bank" && (
          <div>
            <h2 className={sectionTitle}>Bank Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input name="accountNumber" placeholder="Account Number" className={inputClass}/>
              <input name="ifsc" placeholder="IFSC Code" className={inputClass}/>
              <input name="bankName" placeholder="Bank Name" className={inputClass}/>
              <input name="branch" placeholder="Branch" className={inputClass}/>
              <input name="pf" placeholder="PF Number" className={inputClass}/>
              <input name="uan" placeholder="UAN Number" className={inputClass}/>
            </div>
          </div>
        )}

        {/* DOCUMENTS */}
        {activeTab === "documents" && (
          <div>
            <h2 className={sectionTitle}>Documents</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="file" name="aadharFile" className={inputClass}/>
              <input type="file" name="panFile" className={inputClass}/>
              <input type="file" name="resume" className={inputClass}/>
              <input type="file" name="degreeFile" className={inputClass}/>
              <input type="file" name="experienceFile" className={inputClass}/>
            </div>
          </div>
        )}

        {/* AUTH */}
        {activeTab === "auth" && (
          <div>
            <h2 className={sectionTitle}>Authentication</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input name="aadhar" placeholder="Aadhar Number" className={inputClass}/>
              <input name="pan" placeholder="PAN Number" className={inputClass}/>
            </div>
          </div>
        )}

        {/* ACTION */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <button type="button" onClick={() => navigate(-1)} className="px-5 py-2.5 border rounded-lg">
            Cancel
          </button>

          <button type="submit" className="px-6 py-2.5 bg-orange-500 text-white rounded-lg flex items-center gap-2">
            <UserPlus size={16} />
            Create Employee
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEmployee;