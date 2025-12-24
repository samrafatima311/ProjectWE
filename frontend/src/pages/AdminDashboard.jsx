import React, { useEffect, useState } from 'react';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [chatbots, setChatbots] = useState([]);

  useEffect(() => {
    fetch('/api/admin/users', {
      headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
    })
      .then((res) => res.json())
      .then(setUsers);

    fetch('/api/admin/chatbots', {
      headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
    })
      .then((res) => res.json())
      .then(setChatbots);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Dashboard</h1>

      <h3>Stats</h3>
      <p>Total Users: {users.length}</p>
      <p>Total Chatbots: {chatbots.length}</p>

      <h3>Users</h3>
      {users.map((u) => (
        <div key={u._id}>{u.email}</div>
      ))}

      <h3>Chatbots</h3>
      {chatbots.map((c) => (
        <div key={c._id}>{c.title}</div>
      ))}
    </div>
  );
};

export default AdminDashboard;
