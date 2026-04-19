import React from "react";

function Chatbot({ data }) {
  const chatbot = data.filter(d => d["Workflow Name"] === "Chatbot Automation");

  return (
    <div>
      <h1>Chatbot Data</h1>

      {chatbot.length === 0 ? (
        <p>No chatbot data found</p>
      ) : (
        chatbot.map((c, i) => (
          <div className="card full" key={i}>
            <h3>{c.Title}</h3>
            <p>{c.Description}</p>
            <p>Tokens: {c.Tokens}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Chatbot;