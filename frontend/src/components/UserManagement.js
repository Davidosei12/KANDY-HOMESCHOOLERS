import React, { useState, useMemo } from 'react';
import './UserManagement.css';

// Mock data for users
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: 'student' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'parent' },
  { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com', role: 'tutor' },
  { id: 4, name: 'Admin User', email: 'admin@example.com', role: 'administrator' },
  { id: 5, name: 'Manager User', email: 'manager@example.com', role: 'tuition_manager' },
  { id: 6, name: 'Another Student', email: 'student2@example.com', role: 'student' },
];

const UserManagement = () => {
  const [filter, setFilter] = useState('all');

  const filteredUsers = useMemo(() => {
    if (filter === 'all') {
      return mockUsers;
    }
    return mockUsers.filter((user) => user.role === filter);
  }, [filter]);

  return (
    <div className="user-management-container">
      <h3>User Management</h3>
      <div className="filter-container">
        <label>Filter by role: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="student">Student</option>
          <option value="parent">Parent</option>
          <option value="tutor">Tutor</option>
          <option value="tuition_manager">Tuition Manager</option>
          <option value="administrator">Administrator</option>
        </select>
      </div>
      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role.replace('_', ' ')}</td>
              <td>
                <button className="action-btn edit-btn">Edit</button>
                <button className="action-btn delete-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;
