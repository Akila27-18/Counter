// src/components/EmployeeCard.jsx
import React, { Component } from 'react';

class EmployeeCard extends Component {
  render() {
    const { name, designation, department, isActive, onPromote } = this.props;

    return (
      <div className="employee-card">
        <h3>{name}</h3>
        <p>Designation: {designation}</p>
        <p>Department: {department}</p>
        <p style={{ color: isActive ? 'green' : 'red' }}>
          {isActive ? 'Active' : 'Not Available'}
        </p>

        <button onClick={onPromote}>Promote</button>
      </div>
    );
  }
}

export default EmployeeCard;
