import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [chatbots, setChatbots] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/chatbots', {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      },
    })
      .then((res) => res.json())
      .then((data) => setChatbots(data));
  }, []);

  const deleteChatbot = async (id) => {
    await fetch(`/api/chatbots/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      },
    });
    setChatbots(chatbots.filter((bot) => bot._id !== id));
  };

  return (
    <div>
      {/* Top Navbar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '15px',
          background: '#222',
          color: 'white',
        }}
      >
        <h3>Chatbot SaaS</h3>
        <button onClick={() => navigate('/create')}>Create New Chatbot</button>
      </div>

      {/* Main */}
      <div style={{ padding: '20px' }}>
        <h2>Welcome 👋</h2>

        {chatbots.map((bot) => (
          <div
            key={bot._id}
            style={{
              border: '1px solid #ccc',
              padding: '15px',
              marginBottom: '10px',
              borderRadius: '8px',
            }}
          >
            <h4>{bot.title}</h4>

            <button onClick={() => navigator.clipboard.writeText(bot.code)}>
              Copy Embed Code
            </button>

            <button onClick={() => navigate(`/test/${bot._id}`)}>
              Test Chatbot
            </button>

            <button onClick={() => deleteChatbot(bot._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
