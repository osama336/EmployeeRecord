import React from 'react';

const EmployeeRecord = ({ salary, position, company }) => {
  const labelStyle = { color: 'red', fontWeight: 'bold' };
  
  return (
    <div style={{ marginBottom: '5px', fontSize: '18px' }}>
      <span style={labelStyle}>Salary:</span> {salary} - 
      <span style={labelStyle}> Position:</span> {position} - 
      <span style={labelStyle}> Company:</span> {company}
    </div>
  );
};

// Main App component calling three records
const App = () => {
  return (
    <div style={{ padding: '20px' }}>
      <EmployeeRecord salary="90000" position="Senior SDE" company="Amazon" />
      <EmployeeRecord salary="12000" position="Junior SDE" company="Google" />
      <EmployeeRecord salary="10000" position="Project Manager" company="Netflix" />
    </div>
  );
};

export default App;