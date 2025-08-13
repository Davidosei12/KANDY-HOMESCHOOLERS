import React, { useState } from 'react';
import './AdminDashboard.css';
import UserManagement from '../components/UserManagement';
import TimetableView from '../components/TimetableView';
import FeedbackView from '../components/FeedbackView';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('userManagement');

  const renderContent = () => {
    switch (activeTab) {
      case 'userManagement':
        return <UserManagement />;
      case 'timetables':
        return <TimetableView />;
      case 'viewFeedback':
        return <FeedbackView />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Administrator Dashboard</h1>
        <div className="logo">KANDY</div>
      </header>
      <nav className="dashboard-nav">
        <button onClick={() => setActiveTab('userManagement')} className={activeTab === 'userManagement' ? 'active' : ''}>User Management</button>
        <button onClick={() => setActiveTab('timetables')} className={activeTab === 'timetables' ? 'active' : ''}>Timetables</button>
        <button onClick={() => setActiveTab('viewFeedback')} className={activeTab === 'viewFeedback' ? 'active' : ''}>View Feedback</button>
      </nav>
      <main className="dashboard-main">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;
