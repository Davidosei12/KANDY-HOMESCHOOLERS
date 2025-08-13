import React, { useState } from 'react';
import './TutorDashboard.css';
import TimetableView from '../components/TimetableView';
import AssessPerformance from '../components/AssessPerformance';
import FeedbackView from '../components/FeedbackView';

// Mock data filtered for a specific tutor
const mockTutorTimetable = {
  // Assuming TimetableView can be filtered or receives filtered data
  // For now, we'll just show the full timetable as a placeholder
};

const TutorDashboard = () => {
  const [activeTab, setActiveTab] = useState('myTimetable');

  const renderContent = () => {
    switch (activeTab) {
      case 'myTimetable':
        // In a real app, we would pass a prop to TimetableView to filter by tutor
        return <TimetableView />;
      case 'assessStudents':
        // Similarly, this would be filtered for the tutor's students
        return <AssessPerformance />;
      case 'viewComments':
        // This would be filtered for comments directed at the tutor
        return <FeedbackView />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Tutor Dashboard</h1>
        <div className="logo">KANDY</div>
      </header>
      <nav className="dashboard-nav">
        <button onClick={() => setActiveTab('myTimetable')} className={activeTab === 'myTimetable' ? 'active' : ''}>My Timetable</button>
        <button onClick={() => setActiveTab('assessStudents')} className={activeTab === 'assessStudents' ? 'active' : ''}>Assess Students</button>
        <button onClick={() => setActiveTab('viewComments')} className={activeTab === 'viewComments' ? 'active' : ''}>View Comments</button>
      </nav>
      <main className="dashboard-main">
        {renderContent()}
      </main>
    </div>
  );
};

export default TutorDashboard;
