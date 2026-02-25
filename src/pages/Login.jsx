import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { users } from '../data/mockData';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('tourist');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple mock authentication
    const user = users.find(u => u.email === email && u.role === role);
    
    // For prototype, we allow login if email matches mock data or just generic success for testing
    // To make it easy for user, let's just simulate success and store role
    const mockUser = { name: "Test User", email, role };
    localStorage.setItem('user', JSON.stringify(mockUser));
    
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="auth-container">
      <h2 className="text-center mb-20">Login to Way2Stay</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            className="form-control" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@way2stay.com"
            required 
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            className="form-control" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>
        <div className="form-group">
          <label>Select Role</label>
          <select 
            className="form-control" 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="host">Homestay Host</option>
            <option value="tourist">Tourist</option>
            <option value="guide">Local Guide</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Login</button>
      </form>
      <p className="text-center mt-20">
        Don't have an account? <a href="/register" style={{color: 'var(--primary-color)'}}>Register</a>
      </p>
    </div>
  );
};

export default Login;