import React, { useState } from 'react';
import './AssessPerformance.css';

// Mock data for students
const mockStudents = [
  { id: 1, name: 'John Doe', lastActivity: 'Submitted Assignment 1' },
  { id: 2, name: 'Jane Smith', lastActivity: 'Took Quiz 2' },
  { id: 3, name: 'Peter Jones', lastActivity: 'Submitted Assignment 2' },
];

const AssessPerformance = () => {
  const [students, setStudents] = useState(mockStudents);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [assessment, setAssessment] = useState('');
  const [grade, setGrade] = useState('');

  const handleAssessClick = (student) => {
    setSelectedStudent(student);
  };

  const handleModalClose = () => {
    setSelectedStudent(null);
    setAssessment('');
    setGrade('');
  };

  const handleAssessmentSubmit = (e) => {
    e.preventDefault();
    console.log({
      studentId: selectedStudent.id,
      assessment,
      grade,
    });
    alert('Assessment submitted successfully!');
    handleModalClose();
  };

  return (
    <div className="performance-container">
      <h3>Assess Student Performance</h3>
      <table className="students-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Last Activity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.lastActivity}</td>
              <td>
                <button onClick={() => handleAssessClick(student)}>Assess</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedStudent && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h4>Assessing: {selectedStudent.name}</h4>
            <form onSubmit={handleAssessmentSubmit}>
              <div className="form-group">
                <label>Assessment/Feedback</label>
                <textarea
                  value={assessment}
                  onChange={(e) => setAssessment(e.target.value)}
                  required
                ></textarea>
              </div>
              <div className="form-group">
                <label>Grade (e.g., A+, B, 85%)</label>
                <input
                  type="text"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="submit">Submit Assessment</button>
                <button type="button" onClick={handleModalClose}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessPerformance;
