import React, { useState } from 'react';
import axios from 'axios';

const Register = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    place: '',
    password: ''
  });
  const [message, setMessage] = useState('');

 const handleRegister = async (e) => {
  e.preventDefault();
  try {
    // This connects your frontend to the backend port 5000
    const response = await axios.post("http://localhost:5000/api/register", formData);
    
    if (response.status === 201) {
      alert("Registration Successful!");
      onSwitchToLogin(); // Go back to login screen
    }
  } catch (err) {
    console.error("Registration Error:", err);
    alert(err.response?.data?.message || "Server error during registration");
  }
};

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="login-wrapper">
      <h2>🎬 CREATE ACCOUNT</h2>
      {message && <p className="status-msg">{message}</p>}
      <form onSubmit={handleRegister} className="auth-form">
        <input type="text" name="name" placeholder="Full Name" required onChange={handleChange} />
        <input type="email" name="email" placeholder="Email Address" required onChange={handleChange} />
        <input type="text" name="place" placeholder="Place / City" required onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" required onChange={handleChange} />
        
        <button type="submit" className="primary-btn">Register</button>
      </form>
      <button className="secondary-btn" onClick={onSwitchToLogin} style={{marginTop: '10px'}}>
        Back to Login
      </button>
    </div>
  );
};

export default Register;