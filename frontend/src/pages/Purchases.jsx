import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAllContents } from "../lib/localAuth";

function daysLeft(expiryDate) {
  const ms = new Date(expiryDate).getTime() - Date.now();
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });
}

export default function Purchases() {
  const { user } = useAuth();
  const nav = useNavigate();
  const contents = useMemo(() => getAllContents(), []);

  const purchased = (user?.purchasedContent || []).map((p) => {
    const content = contents.find((c) => c.id === p.contentId);
    const left = daysLeft(p.expiryDate);
    const active = left > 0;
    return { ...p, content, left, active };
  }).filter((p) => p.content); // only show valid items

  return (
    <div style={pageStyle}>
      <div style={innerStyle}>
        {/* Header */}
        <div style={pageHeader}>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900, color: "#0F172A" }}>📚 My Purchases</h1>
          <p style={{ margin: "6px 0 0", color: "#64748B", fontSize: 14 }}>
            Your purchased content — each valid for 64 days from purchase date.
          </p>
        </div>

        {purchased.length === 0 ? (
          <div style={emptyState}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
            <h2 style={{ margin: "0 0 8px", color: "#0F172A", fontSize: 20 }}>No purchases yet</h2>
            <p style={{ margin: "0 0 24px", color: "#64748B" }}>
              Explore content and get access to study materials.
            </p>
            <button style={exploreBtn} onClick={() => nav("/explore")}>
              Browse Explore →
            </button>
          </div>
        ) : (
          <div style={gridStyle}>
            {purchased.map((p) => (
              <div key={p.contentId} style={cardStyle} className="purchase-card">
                {/* Thumbnail */}
                <div style={thumbStyle(p.active)}>
                  <span style={{ fontSize: 44 }}>{p.content.thumbnail}</span>
                  <span style={badgePill(p.active)}>
                    {p.active ? `⏳ ${p.left}d left` : "⛔ Expired"}
                  </span>
                </div>

                {/* Body */}
                <div style={{ padding: "16px 18px 18px" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#64748B", marginBottom: 5 }}>
                    {p.content.category}
                  </div>
                  <h3 style={{ margin: "0 0 6px", fontSize: 14, fontWeight: 700, color: "#0F172A", lineHeight: 1.4 }}>
                    {p.content.title}
                  </h3>
                  <p style={{ margin: "0 0 10px", fontSize: 12, color: "#64748B" }}>
                    👤 {p.content.contributor}
                  </p>
                  <div style={{ fontSize: 11, color: p.active ? "#16A34A" : "#DC2626", marginBottom: 14, fontWeight: 600 }}>
                    {p.active
                      ? `✅ Valid until ${formatDate(p.expiryDate)}`
                      : `⛔ Expired on ${formatDate(p.expiryDate)}`
                    }
                  </div>
                  <button
                    style={p.active ? viewBtn : repurchaseBtn}
                    onClick={() => nav(`/content/${p.contentId}`)}
                  >
                    {p.active ? "View Content →" : "Repurchase Access"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {purchased.length > 0 && (
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button style={{ ...exploreBtn, background: "none", border: "1.5px solid #1E3A8A", color: "#1E3A8A" }} onClick={() => nav("/explore")}>
              ＋ Explore More Content
            </button>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        .purchase-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .purchase-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.12) !important; }
      `}</style>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const pageStyle = {
  minHeight: "100vh",
  background: "#F8FAFC",
  paddingBottom: 80,
};

const innerStyle = {
  maxWidth: 1100,
  margin: "0 auto",
  padding: "40px 20px",
};

const pageHeader = {
  marginBottom: 36,
  paddingBottom: 24,
  borderBottom: "1px solid #E2E8F0",
};

const emptyState = {
  textAlign: "center",
  padding: "80px 20px",
  background: "#fff",
  borderRadius: 20,
  border: "1px solid #E2E8F0",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
  gap: 24,
};

const cardStyle = {
  background: "#fff",
  borderRadius: 16,
  border: "1px solid #E2E8F0",
  overflow: "hidden",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
};

function thumbStyle(active) {
  return {
    position: "relative",
    background: active
      ? "linear-gradient(135deg, #F0FDF4, #DCFCE7)"
      : "linear-gradient(135deg, #FEF2F2, #FEE2E2)",
    height: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
}

function badgePill(active) {
  return {
    position: "absolute",
    top: 10,
    right: 10,
    background: active ? "#16A34A" : "#DC2626",
    color: "#fff",
    fontSize: 10,
    fontWeight: 700,
    borderRadius: 20,
    padding: "3px 9px",
  };
}

const viewBtn = {
  width: "100%",
  padding: "9px",
  borderRadius: 8,
  border: "none",
  background: "#1E3A8A",
  color: "#fff",
  fontSize: 13,
  fontWeight: 700,
  cursor: "pointer",
};

const repurchaseBtn = {
  width: "100%",
  padding: "9px",
  borderRadius: 8,
  border: "1.5px solid #DC2626",
  background: "#FEF2F2",
  color: "#DC2626",
  fontSize: 13,
  fontWeight: 700,
  cursor: "pointer",
};

const exploreBtn = {
  padding: "12px 28px",
  borderRadius: 10,
  border: "none",
  background: "#1E3A8A",
  color: "#fff",
  fontSize: 14,
  fontWeight: 700,
  cursor: "pointer",
  boxShadow: "0 4px 14px rgba(30,58,138,0.3)",
};
