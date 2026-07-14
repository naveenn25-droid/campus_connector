import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ContentShare() {
  const { shareId } = useParams();
  const nav = useNavigate();

  return (
    <div style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, textAlign: "center" }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🔗</div>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", margin: "0 0 8px" }}>Shared Resource</h1>
      <p style={{ color: "#64748B", marginBottom: 20 }}>Resource ID: {shareId}</p>
      <p style={{ maxWidth: 400, color: "#64748B", marginBottom: 32 }}>
        This link leads to a shared educational resource. Please log in to your dashboard to view your purchased content.
      </p>
      <button 
        style={{ padding: "12px 24px", background: "#1E3A8A", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}
        onClick={() => nav("/explore")}
      >
        Explore Subjects
      </button>
    </div>
  );
}
