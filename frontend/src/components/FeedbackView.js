import React, { useState, useMemo } from 'react';
import './FeedbackView.css';

// Mock data for feedback
const mockFeedback = [
  { id: 1, sender: 'John Doe', role: 'student', subject: 'Issue with assignment', message: 'I cannot access the new assignment.' },
  { id: 2, sender: 'Jane Smith', role: 'parent', subject: 'Question about results', message: 'When will the latest results be published?' },
  { id: 3, sender: 'Peter Jones', role: 'tutor', subject: 'Timetable clash', message: 'I have a clash in my schedule for next week.' },
];

const FeedbackView = () => {
  const [filter, setFilter] = useState('all');

  const filteredFeedback = useMemo(() => {
    if (filter === 'all') {
      return mockFeedback;
    }
    return mockFeedback.filter((item) => item.role === filter);
  }, [filter]);

  return (
    <div className="feedback-container">
      <h3>View Feedback</h3>
      <div className="filter-container">
        <label>Filter by sender role: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="student">Student</option>
          <option value="parent">Parent</option>
          <option value="tutor">Tutor</option>
        </select>
      </div>
      <div className="feedback-list">
        {filteredFeedback.map((item) => (
          <div key={item.id} className="feedback-item">
            <div className="feedback-header">
              <strong>From: {item.sender} ({item.role})</strong>
              <span>Subject: {item.subject}</span>
            </div>
            <div className="feedback-body">
              <p>{item.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackView;
