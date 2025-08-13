import React from 'react';
import './TimetableView.css';

// Mock data for timetable
const mockTimetable = [
  { id: 1, date: '2024-08-14', time: '10:00 AM', subject: 'Mathematics', tutor: 'Peter Jones' },
  { id: 2, date: '2024-08-14', time: '11:00 AM', subject: 'Science', tutor: 'Sarah Williams' },
  { id: 3, date: '2024-08-15', time: '09:00 AM', subject: 'History', tutor: 'Robert Brown' },
  { id: 4, date: '2024-08-15', time: '10:00 AM', subject: 'Mathematics', tutor: 'Peter Jones' },
];

const TimetableView = () => {
  return (
    <div className="timetable-container">
      <h3>Class Timetable</h3>
      <table className="timetable-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Subject</th>
            <th>Tutor</th>
          </tr>
        </thead>
        <tbody>
          {mockTimetable.map((item) => (
            <tr key={item.id}>
              <td>{item.date}</td>
              <td>{item.time}</td>
              <td>{item.subject}</td>
              <td>{item.tutor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TimetableView;
