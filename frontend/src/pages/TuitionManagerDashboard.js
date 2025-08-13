import React, { useState } from 'react';
import './TuitionManagerDashboard.css';
import UploadQuestionForm from '../components/UploadQuestionForm';
import UploadAssignmentForm from '../components/UploadAssignmentForm';
import AssessPerformance from '../components/AssessPerformance';
import SendFeedbackForm from '../components/SendFeedbackForm';
import UploadResultsForm from '../components/UploadResultsForm';
import SubmitSheetForm from '../components/SubmitSheetForm';

const TuitionManagerDashboard = () => {
  const [activeTab, setActiveTab] = useState('uploadQuestions');

  const renderContent = () => {
    switch (activeTab) {
      case 'uploadQuestions':
        return <UploadQuestionForm />;
      case 'uploadAssignments':
        return <UploadAssignmentForm />;
      case 'assessPerformance':
        return <AssessPerformance />;
      case 'sendFeedback':
        return <SendFeedbackForm />;
      case 'uploadResults':
        return <UploadResultsForm />;
      case 'submitSheets':
        return <SubmitSheetForm />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Tuition Manager Dashboard</h1>
        <div className="logo">KANDY</div>
      </header>
      <nav className="dashboard-nav">
        <button onClick={() => setActiveTab('uploadQuestions')} className={activeTab === 'uploadQuestions' ? 'active' : ''}>Upload Questions</button>
        <button onClick={() => setActiveTab('uploadAssignments')} className={activeTab === 'uploadAssignments' ? 'active' : ''}>Upload Assignments</button>
        <button onClick={() => setActiveTab('assessPerformance')} className={activeTab === 'assessPerformance' ? 'active' : ''}>Assess Performance</button>
        <button onClick={() => setActiveTab('sendFeedback')} className={activeTab === 'sendFeedback' ? 'active' : ''}>Send Feedback</button>
        <button onClick={() => setActiveTab('uploadResults')} className={activeTab === 'uploadResults' ? 'active' : ''}>Upload Results</button>
        <button onClick={() => setActiveTab('submitSheets')} className={activeTab === 'submitSheets' ? 'active' : ''}>Submit Sheets</button>
      </nav>
      <main className="dashboard-main">
        {renderContent()}
      </main>
    </div>
  );
};

export default TuitionManagerDashboard;
