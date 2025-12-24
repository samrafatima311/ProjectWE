import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Auth.css';
import '../styles/Navbar.css';

const API_URL = process.env.API_URL;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (data.token) {
        localStorage.setItem('token', data.token);

        // Redirect based on role
        if (data.user.role === 'admin') {
          window.location.href = '/admin'; // AdminDashboard route
        } else {
          window.location.href = '/dashboard'; // UserDashboard route
        }
      } else {
        setMsg(data.msg || 'Login failed');
      }
    } catch (err) {
      setMsg('Login failed');
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <h2>Build A Bot</h2>
        <div className="nav-links">
          <Link to="/register">Sign Up</Link>
        </div>
      </header>

      {/* LOGIN FORM */}
      <div className="auth-container">
        <form className="auth-card" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />

          <button type="submit">Login</button>

          {msg && <p className="auth-msg">{msg}</p>}
        </form>
      </div>
    </>
  );
};

export default Login;
