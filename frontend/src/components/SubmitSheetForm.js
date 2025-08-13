import React, { useState } from 'react';
import './SubmitSheetForm.css';

const SubmitSheetForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    file: null,
  });

  const { title, description } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onFileChange = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Sheet submitted successfully!');
  };

  return (
    <div className="form-container">
      <h3>Submit a New Sheet</h3>
      <form onSubmit={onSubmit} className="submit-form">
        <div className="form-group">
          <label>Sheet Title</label>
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
          <label>File (e.g., PDF, Word, Excel)</label>
          <input
            type="file"
            name="file"
            onChange={onFileChange}
            required
          />
        </div>
        <button type="submit" className="submit-btn">Submit Sheet</button>
      </form>
    </div>
  );
};

export default SubmitSheetForm;
