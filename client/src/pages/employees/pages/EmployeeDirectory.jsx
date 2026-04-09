import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Upload, Download, Plus, FileSpreadsheet } from 'lucide-react';
import EmployeeFilters from '../components/EmployeeFilters';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeStats from '../components/EmployeeStats';
import AddEmployeeModal from '../modals/AddEmployeeModal';
import DeleteEmployeeModal from '../modals/DeleteEmployeeModal';
import { useEmployees } from '../../../components/employees/EmployeeContext';

const EmployeeDirectory = () => {
  const { employees, addEmployee, deleteEmployee } = useEmployees();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('desc');
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState(null);

  // Parse URL query on mount to handle Dashboard routing
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get('type');
    if (type) {
      if (type.toLowerCase() === 'teaching') setTypeFilter('Teaching');
      if (type.toLowerCase() === 'non-teaching') setTypeFilter('Non-Teaching');
    }
  }, [location.search]);

  const departments = useMemo(() => ['All', ...new Set(employees.map(e => e.department))], [employees]);
  const types = useMemo(() => ['All', ...new Set(employees.map(e => e.type))], [employees]);

  const filteredEmployees = useMemo(() => {
    let result = employees.filter(emp => {
      const matchSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          emp.designation.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDept = deptFilter === 'All' || emp.department === deptFilter;
      const matchType = typeFilter === 'All' || emp.type === typeFilter;
      return matchSearch && matchDept && matchType;
    });

    result.sort((a, b) => {
      const dateA = new Date(a.joiningDate);
      const dateB = new Date(b.joiningDate);
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [employees, searchTerm, deptFilter, typeFilter, sortOrder]);

  const handleAddSubmit = (data) => {
    addEmployee({
      name: `${data.firstName} ${data.lastName}`,
      department: data.department,
      designation: data.designation,
      type: data.type,
      joiningDate: data.joiningDate || new Date().toISOString().split('T')[0],
      status: 'Active',
      avatar: data.firstName[0] + data.lastName[0],
      email: data.email,
      phone: data.phone,
      salary: data.salary
    });
    setIsAddOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (selectedEmp) {
      deleteEmployee(selectedEmp.id);
    }
    setIsDeleteOpen(false);
  };

  const handleExport = () => {
    alert("Exporting Employee CSV (Mock)...");
  };

  const handleImport = () => {
    alert("Importing Employee CSV (Mock)...");
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-6 lg:p-8 min-h-screen font-sans">
      
      {/* PAGE HEADER */}
      <div className="flex items-center justify-between mb-6 animate-slide-up" style={{ animationDelay: '0ms' }}>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Employee Directory</h1>
          <p className="text-sm text-gray-500 mt-1">Search, filter, and manage staff records.</p>
        </div>
      </div>

      <EmployeeStats employees={employees} />

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden animate-slide-up" style={{ animationDelay: '100ms' }}>
        {/* TOOLBAR */}
        <div className="p-6 border-b border-gray-100 flex flex-col xl:flex-row items-center justify-between gap-4">
          <EmployeeFilters 
            searchTerm={searchTerm} setSearchTerm={setSearchTerm}
            deptFilter={deptFilter} setDeptFilter={setDeptFilter}
            typeFilter={typeFilter} setTypeFilter={setTypeFilter}
            sortOrder={sortOrder} setSortOrder={setSortOrder}
            departments={departments} types={types}
          />

          {/* Action Buttons */}
          <div className="flex items-center gap-3 w-full xl:w-auto shrink-0 justify-end">
            <button onClick={handleImport} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-bold transition-colors">
              <Upload size={16} />
              <span className="hidden sm:inline">Import CSV</span>
            </button>
            <button onClick={handleExport} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-bold transition-colors">
              <Download size={16} />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button 
              onClick={() => setIsAddOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white shadow-sm rounded-lg text-sm font-bold transition-colors"
            >
              <Plus size={16} />
              Add Employee
            </button>
          </div>
        </div>

        <EmployeeTable 
          employees={filteredEmployees}
          onSelectDelete={(emp) => {
            setSelectedEmp(emp);
            setIsDeleteOpen(true);
          }}
        />
      </div>

      <AddEmployeeModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onSubmit={handleAddSubmit} />
      <DeleteEmployeeModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} onConfirm={handleDeleteConfirm} employeeName={selectedEmp?.name} />
    </div>
  );
};

export default EmployeeDirectory;
