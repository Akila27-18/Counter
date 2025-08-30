// src/components/EmployeeList.jsx
import React, { useState } from 'react';
import EmployeeCard from './EmployeeCard';

const EmployeeList = () => {
  // Sample employee data
  const [employees, setEmployees] = useState([
    {
      name: 'John Doe',
      designation: 'Junior Developer',
      department: 'Engineering',
      isActive: true,
    },
    {
      name: 'Jane Smith',
      designation: 'Marketing Manager',
      department: 'Marketing',
      isActive: false,
    },
    {
      name: 'Bob Johnson',
      designation: 'Senior Developer',
      department: 'Engineering',
      isActive: true,
    },
  ]);

  // Handle promotion logic
  const promoteEmployee = (index) => {
    setEmployees((prevEmployees) => {
      const newEmployees = [...prevEmployees];
      const employee = newEmployees[index];
      employee.designation = `Senior ${employee.designation.split(' ')[1]}`; // Promote to Senior role
      return newEmployees;
    });
  };

  return (
    <div className="employee-list">
      <h1>Employee Directory</h1>
      {employees.map((employee, index) => (
        <EmployeeCard
          key={index}
          name={employee.name}
          designation={employee.designation}
          department={employee.department}
          isActive={employee.isActive}
          onPromote={() => promoteEmployee(index)} // Pass callback function
        />
      ))}
    </div>
  );
};

export default EmployeeList;
