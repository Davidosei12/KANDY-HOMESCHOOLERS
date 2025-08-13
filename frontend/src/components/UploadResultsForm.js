import React, { useState } from 'react';
import './UploadResultsForm.css';

// Mock data
const mockStudents = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
];
const mockSubjects = ['Mathematics', 'Science', 'History'];

const UploadResultsForm = () => {
  const [selectedStudent, setSelectedStudent] = useState(mockStudents[0].id);
  const [selectedSubject, setSelectedSubject] = useState(mockSubjects[0]);
  const [result, setResult] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      studentId: selectedStudent,
      subject: selectedSubject,
      result,
    });
    alert('Result uploaded successfully!');
    setResult('');
  };

  return (
    <div className="form-container">
      <h3>Upload Student Result</h3>
      <form onSubmit={handleSubmit} className="results-form">
        <div className="form-group">
          <label>Select Student</label>
          <select value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)}>
            {mockStudents.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Select Subject/Assignment</label>
          <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
            {mockSubjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Result/Grade</label>
          <input
            type="text"
            value={result}
            onChange={(e) => setResult(e.target.value)}
            placeholder="e.g., A+, 95%, Pass"
            required
          />
        </div>
        <button type="submit" className="submit-btn">Upload Result</button>
      </form>
    </div>
  );
};

export default UploadResultsForm;
