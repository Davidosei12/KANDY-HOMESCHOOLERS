import React, { useState } from 'react';
import axios from 'axios';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'student',
    specialCode: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { username, email, password, role, specialCode } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const switchModeHandler = () => {
    setIsLogin((prevMode) => !prevMode);
    setError('');
    setSuccess('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const url = isLogin
      ? 'http://localhost:5000/api/auth/login'
      : 'http://localhost:5000/api/auth/signup';

    try {
      const res = await axios.post(url, formData);

      if (isLogin) {
        localStorage.setItem('token', res.data.token);
        setSuccess('Logged in successfully!');
        // Redirect to dashboard or home page
      } else {
        setSuccess(`Signed up successfully! Your special code is: ${res.data.specialCode}`);
      }
    } catch (err) {
      setError(err.response.data.msg || 'Something went wrong');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>
        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">{success}</p>}
        <form onSubmit={onSubmit}>
          {!isLogin && (
            <div className="form-control">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={username}
                onChange={onChange}
                required
              />
            </div>
          )}
          <div className="form-control">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-control">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-control">
            <label htmlFor="role">I am a...</label>
            <select
              id="role"
              name="role"
              value={role}
              onChange={onChange}
              required
            >
              <option value="student">Student</option>
              <option value="parent">Parent</option>
              <option value="tutor">Tutor</option>
              <option value="tuition_manager">Tuition Manager</option>
              <option value="administrator">Administrator</option>
            </select>
          </div>
          {isLogin && (
            <div className="form-control">
              <label htmlFor="specialCode">Special Code</label>
              <input
                type="text"
                id="specialCode"
                name="specialCode"
                value={specialCode}
                onChange={onChange}
                required
              />
            </div>
          )}
          <div className="form-actions">
            <button type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
          </div>
        </form>
        <button onClick={switchModeHandler} className="switch-button">
          Switch to {isLogin ? 'Sign Up' : 'Login'}
        </button>
      </div>
    </div>
  );
};

export default Auth;
