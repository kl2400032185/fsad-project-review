import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('tourist');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const newUser = { name, email, role };
    localStorage.setItem('user', JSON.stringify(newUser));
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="auth-container">
      <h2 className="text-center mb-20">Join Way2Stay</h2>
      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label>Full Name</label>
          <input 
            type="text" 
            className="form-control" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            required 
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            className="form-control" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" class="form-control" required />
        </div>
        <div className="form-group">
          <label>I am a...</label>
          <select 
            className="form-control" 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="tourist">Tourist</option>
            <option value="host">Homestay Host</option>
            <option value="guide">Local Guide</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Register</button>
      </form>
    </div>
  );
};

export default Register;