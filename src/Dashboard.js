import React from "react";
import "./App.css";

function Dashboard({ data }) {

  const blogs = data.filter(d => d["Workflow Name"] === "Blog Automation");
  const chatbot = data.filter(d => d["Workflow Name"] === "Chatbot Automation");
  const proposal = data.filter(d => d["Workflow Name"] === "Proposal");

  const blogTokens = blogs.reduce((sum, b) => sum + Number(b.Tokens || 0), 0);
  const chatbotTokens = chatbot.reduce((sum, b) => sum + Number(b.Tokens || 0), 0);
  const proposalTokens = proposal.reduce((sum, b) => sum + Number(b.Tokens || 0), 0);

  const totalTokens = blogTokens + chatbotTokens + proposalTokens;
  const maxTokens=Math.max(blogTokens,chatbotTokens,proposalTokens);

  return (
    <div className="dashboard">

      <h1 className="title">Dashboard</h1>

      {/* TOP CARDS */}
      <div className="cards">

        <div className="card gradient1">
          <h3>Blogs</h3>
          <p>{blogs.length}</p>
          <span>{blogTokens} Tokens Used</span>
        </div>

        <div className="card gradient2">
          <h3>Chatbot</h3>
          <p>{chatbot.length}</p>
          <span>{chatbotTokens} Tokens Used</span>
        </div>

        <div className="card gradient3">
          <h3>Proposal</h3>
          <p>{proposal.length}</p>
          <span>{proposalTokens} Tokens Used</span>
        </div>

        <div className="card gradient4">
          <h3>Total</h3>
          <p>{totalTokens}</p>
          <span>Overall Tokens</span>
        </div>

      </div>

      {/* GRAPH SECTION */}
      <div className="graphs">

        {/* TRAFFIC GRAPH */}
        <div className="graphBox">
          <h3>Traffic Analytics</h3>

          <div className="barGraph">
            {blogs.map((b, i) => (
              <div key={i} className="barWrap">

                <div
                  className="bar blue"
                  style={{ height: (b.Impressions || 0) * 5 }}
                ></div>

                <div
                  className="bar green"
                  style={{ height: (b.Clicks || 0) * 10 }}
                ></div>

                <span>{i + 1}</span>
              </div>
            ))}
          </div>

          <div className="legend">
            <span className="dot blue"></span> Impressions
            <span className="dot green"></span> Clicks
          </div>
        </div>

        {/* TOKEN USAGE GRAPH */}
        <div className="graphBox">
          <h3>Token Usage by Workflow</h3>

          <div className="tokenChart">

            <div className="tokenItem">
              <span>Blog</span>
              <div className="tokenBar">
                <div
                  className="fill blue"
                 style={{ width: (blogTokens / maxTokens) * 100 + "%" }}
                ></div>
              </div>
              <span>{blogTokens}</span>
            </div>

            <div className="tokenItem">
              <span>Chatbot</span>
              <div className="tokenBar">
                <div
                  className="fill pink"
                  style={{ width: (chatbotTokens / maxTokens) * 100 + "%" }}
                ></div>
              </div>
              <span>{chatbotTokens}</span>
            </div>

            <div className="tokenItem">
              <span>Proposal</span>
              <div className="tokenBar">
                <div
                  className="fill green"
                  style={{ width: (proposalTokens / maxTokens) * 100 + "%" }}
                ></div>
              </div>
              <span>{proposalTokens}</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;