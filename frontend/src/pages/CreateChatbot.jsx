import React, { useState } from 'react';

const CreateChatbot = () => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [embedCode, setEmbedCode] = useState('');
  const [chatbotId, setChatbotId] = useState('');
  const [showTester, setShowTester] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  const token = localStorage.getItem('token');

  const handleCreate = async () => {
    if (!file) return alert('Upload a .txt file');

    // 1️⃣ Upload file
    const formData = new FormData();
    formData.append('file', file);

    const fileRes = await fetch('/api/files/upload', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token },
      body: formData,
    });
    const fileData = await fileRes.json();

    // 2️⃣ Create chatbot
    const botRes = await fetch('/api/chatbots/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({
        fileId: fileData.file._id,
        title,
      }),
    });

    const botData = await botRes.json();
    setEmbedCode(botData.chatbot.code);
    setChatbotId(botData.chatbot._id);
  };

  const sendMessage = async () => {
    if (!message) return;

    setMessages([...messages, { from: 'user', text: message }]);
    const userMsg = message;
    setMessage('');

    const res = await fetch(`/api/chatbots/chat/${chatbotId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg }),
    });

    const data = await res.json();
    setMessages((m) => [...m, { from: 'bot', text: data.answer }]);
  };

  return (
    <div style={{ padding: '20px' }}>
      {/* NAVBAR */}
      <div style={{ marginBottom: '20px' }}>
        <a href="/dashboard">Home</a>
      </div>

      <h2>Create New Chatbot</h2>

      <input
        placeholder="Chatbot title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <br />

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <br />
      <br />

      <button onClick={handleCreate}>Create Chatbot</button>

      {/* EMBED CODE */}
      {embedCode && (
        <>
          <h3>Embed Code</h3>
          <textarea
            value={embedCode}
            readOnly
            style={{ width: '100%', height: '200px' }}
          />
          <br />
          <button onClick={() => navigator.clipboard.writeText(embedCode)}>
            Copy Embed Code
          </button>
          <button
            onClick={() => setShowTester(true)}
            style={{ marginLeft: '10px' }}
          >
            Test Chatbot
          </button>
        </>
      )}

      {/* CHATBOT TESTER */}
      {showTester && (
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '300px',
            height: '400px',
            border: '1px solid #ccc',
            background: '#fff',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ padding: '5px', borderBottom: '1px solid #ccc' }}>
            Test Chatbot
            <button
              onClick={() => setShowTester(false)}
              style={{ float: 'right' }}
            >
              ✕
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '5px' }}>
            {messages.map((m, i) => (
              <div key={i}>
                <b>{m.from === 'user' ? 'You' : 'Bot'}:</b> {m.text}
              </div>
            ))}
          </div>

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask something..."
            style={{ borderTop: '1px solid #ccc', padding: '5px' }}
          />
        </div>
      )}
    </div>
  );
};

export default CreateChatbot;
