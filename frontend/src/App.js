import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import './App.css';
import Auth from './components/Auth';
import StudentDashboard from './pages/StudentDashboard';
import ParentDashboard from './pages/ParentDashboard';
import TutorDashboard from './pages/TutorDashboard';
import TuitionManagerDashboard from './pages/TuitionManagerDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/parent/dashboard" element={<ParentDashboard />} />
          <Route path="/tutor/dashboard" element={<TutorDashboard />} />
          <Route path="/tuition-manager/dashboard" element={<TuitionManagerDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

const LandingPage = () => (
  <>
    <header className="App-header">
      <div className="logo">KANDY</div>
      <nav>
        <Link to="/login" className="login-button">Login / Sign Up</Link>
      </nav>
    </header>
    <main className="App-main">
      <div className="hero">
        <h1>Welcome to KANDY Learning Management System</h1>
        <p>Your one-stop solution for managing and tracking learning.</p>
        <Link to="/login" className="cta-button">Get Started</Link>
      </div>
    </main>
    <footer className="App-footer">
      <p>&copy; 2024 KANDY LMS. All Rights Reserved.</p>
    </footer>
  </>
);

export default App;
