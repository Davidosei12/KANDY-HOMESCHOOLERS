import React, { useState } from 'react';
import './SendFeedbackForm.css';

// Mock data for parents
const mockParents = [
  { id: 'parent1', name: 'Mr. Doe (Parent of John)' },
  { id: 'parent2', name: 'Mrs. Smith (Parent of Jane)' },
];

const SendFeedbackForm = () => {
  const [recipient, setRecipient] = useState('administrator');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      recipient,
      subject,
      message,
    });
    alert('Feedback sent successfully!');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="form-container">
      <h3>Send Feedback</h3>
      <form onSubmit={handleSubmit} className="feedback-form">
        <div className="form-group">
          <label>Recipient</label>
          <select value={recipient} onChange={(e) => setRecipient(e.target.value)}>
            <option value="administrator">Administrator</option>
            {mockParents.map((parent) => (
              <option key={parent.id} value={parent.id}>
                {parent.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" className="submit-btn">Send Feedback</button>
      </form>
    </div>
  );
};

export default SendFeedbackForm;
