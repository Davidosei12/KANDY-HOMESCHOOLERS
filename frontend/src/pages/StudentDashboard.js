import React, { useState } from 'react';
import './StudentDashboard.css';
import PerformanceView from '../components/PerformanceView';
import SendFeedbackForm from '../components/SendFeedbackForm';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('performance');

  const renderContent = () => {
    switch (activeTab) {
      case 'performance':
        return <PerformanceView />;
      case 'feedback':
        return <SendFeedbackForm />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Student Dashboard</h1>
        <div className="logo">KANDY</div>
      </header>
      <nav className="dashboard-nav">
        <button onClick={() => setActiveTab('performance')} className={activeTab === 'performance' ? 'active' : ''}>My Performance</button>
        <button onClick={() => setActiveTab('feedback')} className={activeTab === 'feedback' ? 'active' : ''}>Send Feedback</button>
      </nav>
      <main className="dashboard-main">
        {renderContent()}
      </main>
    </div>
  );
};

export default StudentDashboard;
