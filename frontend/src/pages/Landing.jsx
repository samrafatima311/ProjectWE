import { Link } from 'react-router-dom';
import '../styles/Landing.css';
import '../styles/Navbar.css';

export default function Landing() {
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <h2>Build A Bot</h2>
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </header>

      {/* HERO */}
      <div className="hero">
        <h1>Create Chatbots for Your Website</h1>
        <p>
          Upload a simple text file, train your chatbot, and embed it into your
          website in minutes — no AI knowledge required.
        </p>
        <Link to="/register">
          <button className="primary-btn">Create Your Chatbot</button>
        </Link>
      </div>

      {/* HOW IT WORKS */}
      <section className="section">
        <h2>How It Works</h2>
        <div className="cards">
          <div className="card">Upload a .txt file with Q&A</div>
          <div className="card">We build your chatbot instantly</div>
          <div className="card">Embed it on your website</div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section light">
        <h2>Trusted by Businesses</h2>
        <div className="cards">
          <div className="card">⭐ Super easy to use!</div>
          <div className="card">⭐ Saved us support time</div>
          <div className="card">⭐ Perfect for FAQs</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>Email: support@buildabot.com</p>
        <p>© 2025 Build A Bot</p>
      </footer>
    </>
  );
}
