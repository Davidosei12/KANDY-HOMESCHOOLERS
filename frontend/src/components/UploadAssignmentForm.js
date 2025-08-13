import React, { useState } from 'react';
import './UploadAssignmentForm.css';

const UploadAssignmentForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    file: null,
  });

  const { title, description, dueDate } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onFileChange = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd handle the file upload to the backend.
    console.log(formData);
    alert('Assignment uploaded successfully! (Check console for data)');
  };

  return (
    <div className="form-container">
      <h3>Upload a New Assignment</h3>
      <form onSubmit={onSubmit} className="upload-form">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={title}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={description}
            onChange={onChange}
            required
          ></textarea>
        </div>
        <div className="form-group">
          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={dueDate}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Assignment File</label>
          <input
            type="file"
            name="file"
            onChange={onFileChange}
            required
          />
        </div>
        <button type="submit" className="submit-btn">Upload Assignment</button>
      </form>
    </div>
  );
};

export default UploadAssignmentForm;
