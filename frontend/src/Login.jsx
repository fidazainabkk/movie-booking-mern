import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onLoginSuccess, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', { email, password });
      localStorage.setItem('userId', res.data.userId);
      onLoginSuccess();
    } catch (err) { alert("Login failed!"); }
  };

  return (
    <div className="login-wrapper" style={{color: 'white', textAlign: 'center', marginTop: '50px'}}>
      <h2>🎬 MOVIE PORTAL LOGIN</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" required onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="primary-btn">Enter Cinema</button>
      </form>
      <p style={{marginTop: '20px'}}>
        New? <span onClick={onSwitchToRegister} style={{color: '#60a5fa', cursor: 'pointer', textDecoration: 'underline'}}>Create Account</span>
      </p>
    </div>
  );
};
export default Login;