import React from 'react';
import './PerformanceView.css';

// Mock data for performance
const mockPerformanceData = {
  results: [
    { id: 1, subject: 'Mathematics', grade: 'A' },
    { id: 2, subject: 'Science', grade: 'B+' },
    { id: 3, subject: 'History', grade: 'A-' },
  ],
  attendance: '95%',
};

const PerformanceView = () => {
  return (
    <div className="performance-view-container">
      <h3>Performance Overview</h3>
      <div className="performance-section">
        <h4>Results</h4>
        <table className="results-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {mockPerformanceData.results.map((result) => (
              <tr key={result.id}>
                <td>{result.subject}</td>
                <td>{result.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="performance-section">
        <h4>Attendance</h4>
        <p>{mockPerformanceData.attendance}</p>
      </div>
    </div>
  );
};

export default PerformanceView;
