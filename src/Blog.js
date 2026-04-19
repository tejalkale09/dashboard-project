import React from "react";

function Blog({ data }) {
  const blogs = data.filter(d => d["Workflow Name"] === "Blog Automation");

  return (
    <div>
      <h1>Blog Data</h1>

      {blogs.map((b, i) => (
        <div className="card full" key={i}>
          <h3>{b.Title}</h3>
          <p>{b.Description}</p>
          <p>Tokens: {b.Tokens}</p>
          <p>Impressions: {b.Impressions}</p>
          <p>Clicks: {b.clicks}</p>
          <p>CTR: {b.CTR}</p>
        </div>
      ))}
    </div>
  );
}

export default Blog;