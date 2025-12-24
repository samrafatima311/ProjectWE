import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Auth.css';
import '../styles/Navbar.css';
import { API_URL } from "../services/api";

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      setMsg(data.msg || 'Registered successfully');
    } catch (err) {
      setMsg('Registration failed');
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <h2>Build A Bot</h2>
        <div className="nav-links">
          <Link to="/login">Login</Link>
        </div>
      </header>

      {/* REGISTER FORM */}
      <div className="auth-container">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Create Account</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Register</button>

          {msg && <p className="auth-msg">{msg}</p>}
        </form>
      </div>
    </>
  );
}

export default Register;
