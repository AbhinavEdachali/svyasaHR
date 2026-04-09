import React, { createContext, useContext, useState, useMemo } from 'react';

const EmployeeContext = createContext();

const INITIAL_EMPLOYEES = [
  { id: 'E1001', name: 'Dr. Alan Turing', department: 'Computer Science', designation: 'Professor', type: 'Teaching', joiningDate: '2020-08-15', status: 'Active', avatar: 'AT' },
  { id: 'E1002', name: 'Sarah Connor', department: 'Administration', designation: 'HR Manager', type: 'Non-Teaching', joiningDate: '2019-03-10', status: 'Active', avatar: 'SC' },
  { id: 'E1003', name: 'John Smith', department: 'Mechanical', designation: 'Lab Instructor', type: 'Non-Teaching', joiningDate: '2021-01-20', status: 'On Leave', avatar: 'JS' },
  { id: 'E1004', name: 'Emma Davis', department: 'Library', designation: 'Librarian', type: 'Non-Teaching', joiningDate: '2018-07-01', status: 'Active', avatar: 'ED' },
  { id: 'E1005', name: 'Michael Chen', department: 'Accounts', designation: 'Financial Officer', type: 'Non-Teaching', joiningDate: '2022-11-05', status: 'Active', avatar: 'MC' },
  { id: 'E1006', name: 'Prof. Marie Curie', department: 'Mechanical', designation: 'Professor', type: 'Teaching', joiningDate: '2017-09-01', status: 'Active', avatar: 'MC' },
];

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);

  const addEmployee = (newEmp) => {
    setEmployees(prev => [{...newEmp, id: `E${1000 + prev.length + 1}`}, ...prev]);
  };

  const updateEmployee = (id, updatedData) => {
    setEmployees(prev => prev.map(emp => emp.id === id ? { ...emp, ...updatedData } : emp));
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  // Dashboard Stats logic
  const stats = useMemo(() => {
    const total = employees.length;
    const teaching = employees.filter(e => e.type === 'Teaching').length;
    const nonTeaching = employees.filter(e => e.type === 'Non-Teaching' || e.type === 'Administrative').length;
    
    // Simplistic logic for New Joiners - anyone joined in the last 30 days, or just mock it:
    const newJoiners = 12; // Static mock for dashboard layout consistency, or can be dynamic
    
    const onLeave = employees.filter(e => e.status === 'On Leave').length;

    return { total, teaching, nonTeaching, newJoiners, onLeave };
  }, [employees]);

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee, updateEmployee, deleteEmployee, stats }}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployees = () => useContext(EmployeeContext);
