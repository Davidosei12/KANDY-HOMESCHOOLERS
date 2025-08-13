import React, { useState } from 'react';
import './ParentDashboard.css';
import SendFeedbackForm from '../components/SendFeedbackForm';
import PerformanceView from '../components/PerformanceView';


const ParentDashboard = () => {
  const [activeTab, setActiveTab] = useState('performance');

  const renderContent = () => {
    switch (activeTab) {
      case 'performance':
        return <PerformanceView />;
      case 'feedback':
        // Configuring SendFeedbackForm for parents
        return <SendFeedbackForm />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Parent Dashboard</h1>
        <div className="logo">KANDY</div>
      </header>
      <nav className="dashboard-nav">
        <button onClick={() => setActiveTab('performance')} className={activeTab === 'performance' ? 'active' : ''}>Student Performance</button>
        <button onClick={() => setActiveTab('feedback')} className={activeTab === 'feedback' ? 'active' : ''}>Send Feedback</button>
      </nav>
      <main className="dashboard-main">
        {renderContent()}
      </main>
    </div>
  );
};

export default ParentDashboard;
