import React, { useState, useEffect } from "react";
import "./App.css";
import Dashboard from "./Dashboard";
import Blog from "./Blog";
import Chatbot from "./Chatbot";
import Proposal from "./Proposal";

const SHEET_URL = "https://opensheet.elk.sh/1_sFP7v4RcQgGDItyjS3o_zeXMdfm84xv2RrnNIBZfnE/Sheet1";

function App() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState("dashboard");

  useEffect(() => {
    fetch(SHEET_URL)
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="app">
      <div className="sidebar">
        <h2>Helpy</h2>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("blog")}>Blog</button>
        <button onClick={() => setPage("chatbot")}>Chatbot</button>
        <button onClick={() => setPage("proposal")}>Proposal</button>
      </div>

      <div className="main">
        {page === "dashboard" && <Dashboard data={data} />}
        {page === "blog" && <Blog data={data} />}
        {page === "chatbot" && <Chatbot data={data} />}
        {page === "proposal" && <Proposal data={data} />}
      </div>
    </div>
  );
}

export default App;