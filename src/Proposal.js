import React from "react";

function Proposal({ data }) {
  const proposal = data.filter(d => d["Workflow Name"] === "Proposal");

  return (
    <div>
      <h1>Proposal Data</h1>

      {proposal.map((p, i) => (
        <div className="card full" key={i}>
          <h3>{p.Title}</h3>
          <p>{p.Description}</p>
          <p>Tokens: {p.Tokens}</p>
          <p>Status: {p.Status}</p>
        </div>
      ))}
    </div>
  );
}

export default Proposal;