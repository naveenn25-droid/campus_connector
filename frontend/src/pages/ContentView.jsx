import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { purchaseContent, getAllContents } from "../lib/localAuth";
import { contentBodies } from "../lib/contentData";
import { useTranslation } from "react-i18next";

function daysLeft(expiryDate) {
  const ms = new Date(expiryDate).getTime() - Date.now();
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    day: "2-digit", month: "long", year: "numeric",
  });
}

const CATEGORY_STYLES = {
  Programming:       { bg: "#DCFCE7", color: "#166534" },
  "Core CS":         { bg: "#EDE9FE", color: "#5B21B6" },
  "Web Development": { bg: "#DBEAFE", color: "#1D4ED8" },
  Mathematics:       { bg: "#FEF3C7", color: "#92400E" },
  Electronics:       { bg: "#FCE7F3", color: "#9D174D" },
  Business:          { bg: "#F1F5F9", color: "#334155" },
  Science:           { bg: "#F0FDF4", color: "#166534" },
  Other:             { bg: "#FAFAF9", color: "#44403C" },
};

export default function ContentView() {
  const { id } = useParams();
  const nav = useNavigate();
  const { refreshUser } = useAuth();
  const { t } = useTranslation();

  const [canView, setCanView] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [expiryDate, setExpiryDate] = useState(null);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const freshSession = JSON.parse(localStorage.getItem("campusconnector_session"));
    const allContents = getAllContents();
    const freshContent = allContents.find(c => String(c.id) === String(id));

    if (!freshContent) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setContent(null);
      setLoading(false);
      return;
    }

    setContent(freshContent);

    if (!freshSession) {
      nav("/login");
      return;
    }

    const isOwner = String(freshContent.uploaderId) === String(freshSession.id);
    const purchase = freshSession.purchasedContent?.find(
      (p) => String(p.contentId) === String(id)
    );
    
    const isActive = purchase && new Date(purchase.expiryDate) > new Date();

    if (isOwner || isActive) {
      setCanView(true);
      setExpiryDate(purchase?.expiryDate || null);
      setIsExpired(false);
    } else if (purchase && !isActive) {
      setCanView(false);
      setIsExpired(true);
      setExpiryDate(purchase.expiryDate);
    } else {
      setCanView(false);
      setIsExpired(false);
    }
    
    setLoading(false);
  }, [id, nav]);

  const handleRepurchase = () => {
    if (!content) return;
    const updated = purchaseContent(content.id);
    if (updated && refreshUser) refreshUser();
    window.location.reload();
  };

  if (loading) return <div style={centeredMsg}>{t("content.loading")}</div>;

  if (!content) {
    return (
      <div style={centeredMsg}>
        <div style={{ fontSize: 64 }}>😕</div>
        <h2 style={{ color: "#0F172A", margin: "12px 0 6px" }}>{t("content.notFound")}</h2>
        <p style={{ color: "#64748B" }}>{t("content.notFoundMsg")}</p>
        <button style={backBtn} onClick={() => nav("/explore")}>← {t("content.backToExplore")}</button>
      </div>
    );
  }

  const catStyle = CATEGORY_STYLES[content.category] || { bg: "#F1F5F9", color: "#334155" };
  const body = contentBodies[content.id];
  const freshSession = JSON.parse(localStorage.getItem("campusconnector_session"));
  const isOwner = freshSession && String(content.uploaderId) === String(freshSession.id);

  // If not owner and no active purchase
  if (!canView && !isOwner) {
    if (isExpired) {
      return (
        <div style={pageWrap}>
          <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 20px" }}>
            <button style={backBtnSmall} onClick={() => nav("/explore")}>← {t("content.backToExplore")}</button>
            <div style={{ ...bannerBase, background: "#FEF2F2", border: "1px solid #FECACA", color: "#991B1B", marginBottom: 24 }}>
              ⛔ {t("content.expiredBanner")} <strong>{formatDate(expiryDate)}</strong>. {t("content.repurchaseBanner")}
            </div>
            <div style={{ ...itemHeader }}>
              <span style={{ fontSize: 52 }}>{content.thumbnail}</span>
              <div>
                <span style={{ display: "inline-block", background: catStyle.bg, color: catStyle.color, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600, marginBottom: 6 }}>{content.category}</span>
                <h1 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 800, color: "#0F172A" }}>{content.title}</h1>
                <p style={{ margin: 0, fontSize: 13, color: "#64748B" }}>👤 {content.contributor || content.uploaderName}</p>
              </div>
            </div>
            <button style={buyNowBtn} onClick={handleRepurchase}>
              🔄 {t("content.repurchase")} – ₹{content.price}
            </button>
          </div>
        </div>
      );
    }

    return (
      <div style={centeredMsg}>
        <div style={{ fontSize: 64 }}>{content.thumbnail}</div>
        <h2 style={{ color: "#0F172A", margin: "12px 0 6px" }}>{content.title}</h2>
        <p style={{ color: "#64748B", marginBottom: 24 }}>{t("content.notPurchased")}</p>
        <button style={buyNowBtn} onClick={() => nav("/explore")}>
          {t("content.goToExplore")}
        </button>
      </div>
    );
  }

  // ─── Render Full Content ───────────────────────────────────────────────────
  const remaining = expiryDate ? daysLeft(expiryDate) : 0;
  const usedPercent = expiryDate ? Math.min(100, Math.max(0, ((64 - remaining) / 64) * 100)) : 0;

  return (
    <div style={pageWrap}>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "32px 20px 80px" }}>
        {/* Back */}
        <button style={backBtnSmall} onClick={() => nav("/explore")}>← {t("content.backToExplore")}</button>

        {/* Hero Metadata */}
        <div style={heroCard}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>{content.thumbnail}</div>
          <span style={{ display: "inline-block", background: catStyle.bg, color: catStyle.color, borderRadius: 20, padding: "3px 12px", fontSize: 12, fontWeight: 600, marginBottom: 12 }}>{content.category}</span>
          <h1 style={{ margin: "0 0 8px", fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 900, color: "#0F172A", lineHeight: 1.25 }}>{content.title}</h1>
          <p style={{ margin: "0 0 14px", fontSize: 14, color: "#64748B" }}>👤 {content.contributor || content.uploaderName}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            <span style={{ fontSize: 13, color: "#F59E0B" }}>
              {"★".repeat(Math.floor(content.rating || 4.5))}
              <span style={{ color: "#92400E", fontWeight: 700, marginLeft: 4 }}>{(content.rating || 4.5).toFixed(1)}</span>
            </span>
            <span style={{ fontSize: 13, color: "#64748B" }}>👥 {content.purchases || 0} {t("explore.students")}</span>
          </div>
        </div>

        {/* Access Banner */}
        {isOwner ? (
          <div style={{ ...bannerBase, background: "#EEF2FF", border: "1px solid #C7D2FE", color: "#3730A3" }}>
            ✏️ {t("content.creatorAccess")}
          </div>
        ) : (
          <div style={{ ...bannerBase, background: "#F0FDF4", border: "1px solid #86EFAC", color: "#166534" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
              <span>✅ <strong>{t("content.accessValid")} {formatDate(expiryDate)}</strong></span>
              <span style={{ background: "#16A34A", color: "#fff", borderRadius: 20, padding: "3px 12px", fontSize: 12, fontWeight: 700 }}>
                ⏳ {remaining} {remaining !== 1 ? t("content.daysLeft") : t("content.dayLeft")}
              </span>
            </div>
            {/* Progress Bar */}
            <div style={{ height: 6, background: "rgba(22, 163, 74, 0.2)", borderRadius: 10, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${100 - usedPercent}%`, background: "#16A34A", borderRadius: 10, transition: "width 0.5s ease" }} />
            </div>
          </div>
        )}

        {/* Content Body */}
        {body ? (
          body.sections.map((section, idx) => (
            <div key={idx} style={sectionCard}>
              <div style={sectionHeader}>
                <div style={sectionIndex}>{idx + 1}</div>
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#0F172A" }}>{section.heading}</h2>
              </div>
              <pre style={preStyle}>{section.body}</pre>
            </div>
          ))
        ) : (
          <div style={{ ...sectionCard, textAlign: "center", color: "#64748B", padding: 60 }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>📑</div>
            <p style={{ margin: 0 }}>{t("content.contentUploaded")}</p>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button style={backBtn} onClick={() => nav("/explore")}>← {t("content.backToExplore")}</button>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; margin: 0; }
      `}</style>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const pageWrap = { minHeight: "100vh", background: "#F8FAFC" };
const centeredMsg = { minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", textAlign: "center" };
const heroCard = { background: "linear-gradient(135deg, #EEF2FF 0%, #F0F9FF 60%, #FFF7ED 100%)", borderRadius: 20, border: "1px solid #E2E8F0", padding: "36px 32px", textAlign: "center", marginBottom: 20 };
const bannerBase = { borderRadius: 12, padding: "14px 18px", fontSize: 14, fontWeight: 500, marginBottom: 24 };
const itemHeader = { display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 24 };
const sectionCard = { background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", marginBottom: 20, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const sectionHeader = { display: "flex", alignItems: "center", gap: 14, padding: "16px 24px", background: "linear-gradient(90deg, #EEF2FF, #F8FAFC)", borderBottom: "1px solid #E2E8F0" };
const sectionIndex = { width: 32, height: 32, borderRadius: "50%", background: "#1E3A8A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, flexShrink: 0 };
const preStyle = { margin: 0, padding: "20px 24px", fontSize: 13.5, lineHeight: 1.8, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "pre-wrap", wordBreak: "break-word", color: "#1E293B", background: "#fff" };
const backBtnSmall = { background: "none", border: "1.5px solid #CBD5E1", borderRadius: 8, padding: "7px 14px", fontSize: 13, fontWeight: 600, color: "#475569", cursor: "pointer", marginBottom: 20, display: "inline-flex", alignItems: "center", gap: 6 };
const backBtn = { background: "#1E3A8A", border: "none", borderRadius: 10, padding: "12px 28px", fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer", boxShadow: "0 4px 14px rgba(30,58,138,0.3)" };
const buyNowBtn = { background: "#1E3A8A", border: "none", borderRadius: 10, padding: "13px 28px", fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer", boxShadow: "0 4px 14px rgba(30,58,138,0.3)", marginTop: 16 };
