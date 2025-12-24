import React from "react";

const ChatbotCard = ({ bot }) => {
  return (
    <div style={{
      border: "1px solid #ccc",
      margin: "10px",
      padding: "10px",
      width: "250px",
      borderRadius: "8px"
    }}>
      <h3>{bot.title}</h3>
      <p>ID: {bot._id}</p>
      <button onClick={() => navigator.clipboard.writeText(bot.code)}>Copy Embed Code</button>
    </div>
  );
};

export default ChatbotCard;
