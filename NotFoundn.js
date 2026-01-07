import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundn() {
  return (
    <div style={{ background: "#fff", padding: 16, borderRadius: 16, border: "1px solid #e5e7eb" }}>
      <h2 style={{ marginTop: 0 }}>404</h2>
      <p>Page not found.</p>
      <Link to="/dashboard">Go to Dashboard</Link>
    </div>
  );
}
