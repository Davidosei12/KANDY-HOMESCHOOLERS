import React, { useState } from 'react';
import './UploadQuestionForm.css';

const UploadQuestionForm = () => {
  const [formData, setFormData] = useState({
    question: '',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctAnswer: 'A',
    subject: '',
  });

  const { question, optionA, optionB, optionC, optionD, correctAnswer, subject } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd send this data to the backend.
    console.log(formData);
    alert('Question uploaded successfully! (Check console for data)');
  };

  return (
    <div className="form-container">
      <h3>Upload a New Question</h3>
      <form onSubmit={onSubmit} className="upload-form">
        <div className="form-group">
          <label>Subject/Topic</label>
          <input
            type="text"
            name="subject"
            value={subject}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Question</label>
          <textarea
            name="question"
            value={question}
            onChange={onChange}
            required
          ></textarea>
        </div>
        <div className="form-group">
          <label>Option A</label>
          <input
            type="text"
            name="optionA"
            value={optionA}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Option B</label>
          <input
            type="text"
            name="optionB"
            value={optionB}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Option C</label>
          <input
            type="text"
            name="optionC"
            value={optionC}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Option D</label>
          <input
            type="text"
            name="optionD"
            value={optionD}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Correct Answer</label>
          <select name="correctAnswer" value={correctAnswer} onChange={onChange}>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </div>
        <button type="submit" className="submit-btn">Upload Question</button>
      </form>
    </div>
  );
};

export default UploadQuestionForm;
