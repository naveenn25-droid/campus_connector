import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAllContents } from "../lib/localAuth";
import { useTranslation } from "react-i18next";

export default function MyPurchases() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const allContent = getAllContents();
  const now = new Date();

  const purchases = (user?.purchasedContent || []).map((p) => {
    const content = allContent.find(
      (c) => String(c.id) === String(p.contentId) || String(c.id) === String(p.id)
    );
    const expiry = new Date(p.expiryDate);
    const isActive = expiry > now;
    const daysLeft = Math.max(0, Math.ceil((expiry - now) / (1000 * 60 * 60 * 24)));
    const totalDays = 64;
    const elapsed = totalDays - daysLeft;
    const progress = Math.min(100, Math.round((elapsed / totalDays) * 100));
    return { ...p, content, isActive, daysLeft, progress, expiry };
  });

  const active = purchases.filter((p) => p.isActive).length;
  const expired = purchases.filter((p) => !p.isActive).length;

  return (
    <div style={pageWrap}>
      <div style={inner}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={heading}>{t("purchases.heading")}</h1>
          <p style={subheading}>{t("purchases.subtitle")}</p>
        </div>

        {/* Stats */}
        <div style={statsRow}>
          {[
            { icon: "🛒", label: t("purchases.totalPurchased"), value: purchases.length, color: "#4338CA", bg: "#EEF2FF" },
            { icon: "✅", label: t("purchases.activeAccess"), value: active, color: "#16A34A", bg: "#F0FDF4" },
            { icon: "⏰", label: t("purchases.expired"), value: expired, color: "#DC2626", bg: "#FEF2F2" },
          ].map((s, i) => (
            <div key={i} style={{ ...statCard, background: s.bg, border: `1px solid ${s.color}20` }}>
              <div style={{ fontSize: 26 }}>{s.icon}</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: s.color, margin: "6px 0 2px" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#64748B", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Purchase cards */}
        {purchases.length === 0 ? (
          <div style={emptyBox}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>🛍️</div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>{t("purchases.noPurchases")}</h3>
            <p style={{ fontSize: 14, color: "#64748B", marginBottom: 24, lineHeight: 1.6 }}>{t("purchases.noPurchasesHint")}</p>
            <Link to="/explore" style={exploreBtn}>{t("purchases.browseContent")}</Link>
          </div>
        ) : (
          <div style={cardsGrid}>
            {purchases.map((p, i) => (
              <div key={i} style={{ ...purchaseCard, borderTop: `4px solid ${p.isActive ? "#16A34A" : "#94A3B8"}` }}>
                {/* Title & badge */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, gap: 8 }}>
                  <h3 style={cardTitle}>{p.content?.title || p.contentTitle || "—"}</h3>
                  <span style={p.isActive ? activeBadge : expiredBadge}>
                    {p.isActive ? `${p.daysLeft} ${t("purchases.daysLeft")}` : t("purchases.expiredLabel")}
                  </span>
                </div>

                {/* Meta */}
                <div style={metaRow}>
                  <span style={metaTag}>{p.content?.category || "—"}</span>
                  <span style={metaTag}>{p.content?.contentType || p.content?.type || "—"}</span>
                </div>

                {/* Dates */}
                <div style={datesRow}>
                  <div style={dateBox}>
                    <div style={dateLabel}>{t("purchases.purchasedOn")}</div>
                    <div style={dateValue}>{p.purchasedAt ? new Date(p.purchasedAt).toLocaleDateString() : "—"}</div>
                  </div>
                  <div style={dateBox}>
                    <div style={dateLabel}>{t("purchases.expiresOn")}</div>
                    <div style={{ ...dateValue, color: p.isActive ? "#16A34A" : "#DC2626" }}>
                      {p.expiry ? p.expiry.toLocaleDateString() : "—"}
                    </div>
                  </div>
                </div>

                {/* Progress */}
                {p.isActive && (
                  <div style={{ marginTop: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#64748B", marginBottom: 4 }}>
                      <span>{t("purchases.accessProgress")}</span>
                      <span>{p.progress}%</span>
                    </div>
                    <div style={progressTrack}>
                      <div style={{ ...progressFill, width: `${p.progress}%`, background: p.progress > 75 ? "#EF4444" : p.progress > 50 ? "#F59E0B" : "#16A34A" }} />
                    </div>
                  </div>
                )}

                {/* Action */}
                <div style={{ marginTop: 14 }}>
                  {p.isActive && p.content ? (
                    <Link to={`/content/${p.content.id}`} style={openBtn}>{t("purchases.openContent")}</Link>
                  ) : (
                    <Link to="/explore" style={repurchaseBtn}>{t("purchases.repurchase")}</Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
      `}</style>
    </div>
  );
}

const pageWrap = { minHeight: "100vh", background: "#F8FAFC", paddingBottom: 60 };
const inner = { maxWidth: 1000, margin: "0 auto", padding: "32px 20px" };
const heading = { fontSize: 26, fontWeight: 900, color: "#0F172A", margin: "0 0 4px" };
const subheading = { fontSize: 14, color: "#64748B", margin: 0 };
const statsRow = { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 14, marginBottom: 28 };
const statCard = { borderRadius: 14, padding: "18px 14px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const emptyBox = { textAlign: "center", padding: "64px 24px", background: "#fff", borderRadius: 20, border: "1px solid #E2E8F0", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const exploreBtn = { display: "inline-block", padding: "12px 28px", background: "linear-gradient(135deg, #1E3A8A, #2563EB)", color: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" };
const cardsGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 };
const purchaseCard = { background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", padding: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", transition: "transform 0.2s" };
const cardTitle = { fontSize: 15, fontWeight: 800, color: "#0F172A", margin: 0, lineHeight: 1.3 };
const activeBadge = { background: "#DCFCE7", color: "#16A34A", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", flexShrink: 0 };
const expiredBadge = { background: "#FEE2E2", color: "#DC2626", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, flexShrink: 0 };
const metaRow = { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 };
const metaTag = { background: "#F1F5F9", color: "#475569", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 };
const datesRow = { display: "flex", gap: 16 };
const dateBox = { flex: 1 };
const dateLabel = { fontSize: 11, color: "#94A3B8", fontWeight: 600, marginBottom: 2 };
const dateValue = { fontSize: 13, fontWeight: 700, color: "#0F172A" };
const progressTrack = { height: 6, background: "#E2E8F0", borderRadius: 99, overflow: "hidden" };
const progressFill = { height: "100%", borderRadius: 99, transition: "width 0.5s ease" };
const openBtn = { display: "block", textAlign: "center", padding: "10px", background: "linear-gradient(135deg, #1E3A8A, #2563EB)", color: "#fff", borderRadius: 10, fontWeight: 700, fontSize: 13, textDecoration: "none" };
const repurchaseBtn = { display: "block", textAlign: "center", padding: "10px", background: "#FFF7ED", color: "#D97706", border: "1.5px solid #FCD34D", borderRadius: 10, fontWeight: 700, fontSize: 13, textDecoration: "none" };
