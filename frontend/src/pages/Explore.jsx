import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getPurchaseStatus, purchaseContent, getAllContents } from "../lib/localAuth";
import { useTranslation } from "react-i18next";

// Static dataset moved to lib/staticContents.js

const CATEGORIES = ["All", "Programming", "Core CS", "Web Development", "Mathematics", "Electronics", "Business", "Science", "Other"];

const BADGE_STYLES = {
  Bestseller: { bg: "#FFF3CD", color: "#856404", border: "#FFD84D" },
  Trending:   { bg: "#FFEEE0", color: "#B84600", border: "#FFA45B" },
  "Top Rated":{ bg: "#D4EDDA", color: "#155724", border: "#57C97A" },
  Popular:    { bg: "#D0E8FF", color: "#0050A0", border: "#5EB0FF" },
};

const CATEGORY_STYLES = {
  Programming:       { bg: "#DCFCE7", color: "#166534" },
  "Core CS":         { bg: "#EDE9FE", color: "#5B21B6" },
  "Web Development": { bg: "#DBEAFE", color: "#1D4ED8" },
  Mathematics:       { bg: "#FEF3C7", color: "#92400E" },
  Electronics:       { bg: "#FCE7F3", color: "#9D174D" },
  Business:          { bg: "#F1F5F9", color: "#334155" },
};

function Stars({ rating }) {
  const full  = Math.floor(rating);
  const half  = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span style={{ fontSize: "13px", letterSpacing: "1px" }}>
      <span style={{ color: "#F59E0B" }}>{"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(empty)}</span>
      <span style={{ marginLeft: 4, fontWeight: 600, color: "#92400E" }}>{rating.toFixed(1)}</span>
    </span>
  );
}

// ─── Modal: Not Logged In ─────────────────────────────────────────────────────
function GuestModal({ onClose, onLogin, onRegister }) {
  const { t } = useTranslation();
  return (
    <Overlay onClose={onClose}>
      <div style={modalCard} className="modal-card">
        <div style={{ fontSize: 52, textAlign: "center" }}>🔒</div>
        <h2 style={{ margin: "12px 0 8px", fontSize: 20, fontWeight: 800, color: "#0F172A", textAlign: "center" }}>
          {t("explore.loginRequired")}
        </h2>
        <p style={{ color: "#64748B", fontSize: 14, textAlign: "center", margin: "0 0 24px" }}>
          {t("explore.loginRequiredMsg")}
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={modalPrimaryBtn} onClick={onLogin}>{t("nav.login")}</button>
          <button style={modalSecondaryBtn} onClick={onRegister}>{t("nav.register")}</button>
        </div>
        <button style={closeXBtn} onClick={onClose}>✕</button>
      </div>
    </Overlay>
  );
}

// ─── Modal: Content Preview + Purchase ───────────────────────────────────────
function PreviewModal({ item, onClose, onBuy }) {
  const { t } = useTranslation();
  const catStyle = CATEGORY_STYLES[item.category] || { bg: "#F1F5F9", color: "#334155" };
  return (
    <Overlay onClose={onClose}>
      <div style={{ ...modalCard, maxWidth: 520 }} className="modal-card">
        <button style={closeXBtn} onClick={onClose}>✕</button>
        <div style={{ fontSize: 64, textAlign: "center", marginBottom: 8 }}>{item.thumbnail}</div>
        <span style={{ ...catChip, background: catStyle.bg, color: catStyle.color }}>{item.category}</span>
        <h2 style={{ margin: "10px 0 4px", fontSize: 18, fontWeight: 800, color: "#0F172A", lineHeight: 1.3 }}>{item.title}</h2>
        <p style={{ fontSize: 13, color: "#64748B", margin: "0 0 6px" }}>👤 {item.contributor || item.uploaderName || t("explore.anonymous")}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14, flexWrap: "wrap" }}>
          <Stars rating={item.rating} />
          <span style={{ fontSize: 12, color: "#64748B" }}>👥 {item.purchases} {t("explore.students")}</span>
        </div>
        <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.6, margin: "0 0 20px" }}>{item.description}</p>
        <div style={priceRow} className="price-row">
          <div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#1E3A8A" }}>{item.price}</div>
            <div style={{ fontSize: 11, color: "#64748B" }}>{t("explore.oneTimePayment")}</div>
          </div>
          <button style={buyBtn} onClick={onBuy}>{t("explore.buyAccess")}</button>
        </div>
        <p style={{ fontSize: 11, color: "#94A3B8", textAlign: "center", marginTop: 12 }}>
          🔒 {t("explore.accessNote")}
        </p>
      </div>
    </Overlay>
  );
}

// ─── Modal: Fake Payment ──────────────────────────────────────────────────────
function PaymentModal({ item, onClose, onConfirm }) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleConfirm() {
    setLoading(true);
    setTimeout(() => {
      onConfirm();
      setSuccess(true);
      setLoading(false);
    }, 1800);
  }

  return (
    <Overlay onClose={onClose}>
      <div style={{ ...modalCard, maxWidth: 420 }} className="modal-card">
        {!success ? (
          <>
            <button style={closeXBtn} onClick={onClose}>✕</button>
            <div style={{ fontSize: 40, textAlign: "center" }}>💳</div>
            <h2 style={{ margin: "10px 0 4px", fontSize: 18, fontWeight: 800, textAlign: "center", color: "#0F172A" }}>{t("explore.confirmPayment")}</h2>
            <p style={{ fontSize: 13, color: "#64748B", textAlign: "center", margin: "0 0 20px" }}>{t("explore.reviewOrder")}</p>

            {/* Order Summary */}
            <div style={orderBox}>
              <div style={orderRow}><span>📦 {t("explore.orderContent")}</span><span style={{ fontWeight: 600, fontSize: 12 }}>{item.title.slice(0, 30)}{item.title.length > 30 ? "…" : ""}</span></div>
              <div style={orderRow}><span>⏱️ {t("explore.orderAccess")}</span><span style={{ fontWeight: 600 }}>64 {t("explore.orderDays")}</span></div>
              <div style={orderRow}><span>💰 {t("explore.orderAmount")}</span><span style={{ fontWeight: 800, color: "#1E3A8A", fontSize: 16 }}>{item.price}</span></div>
              <div style={orderRow}><span>🔒 {t("explore.orderMode")}</span><span style={{ fontWeight: 600 }}>{t("explore.orderModeValue")}</span></div>
            </div>

            <button
              style={{ ...buyBtn, width: "100%", marginTop: 16 }}
              onClick={handleConfirm}
              disabled={loading}
            >
              {loading ? t("explore.processing") : `✅ ${t("explore.confirmPaymentBtn")}`}
            </button>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "16px 0" }}>
            <div style={{ fontSize: 64, marginBottom: 12 }}>🎉</div>
            <h2 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 800, color: "#166534" }}>{t("explore.accessGranted")}</h2>
            <p style={{ fontSize: 14, color: "#475569", margin: "0 0 20px" }}>
              {t("explore.accessGrantedMsg")}
            </p>
            <button style={buyBtn} onClick={onClose}>{t("explore.viewContent")} →</button>
          </div>
        )}
      </div>
    </Overlay>
  );
}

function Overlay({ children, onClose }) {
  return (
    <div
      style={overlayStyle}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {children}
    </div>
  );
}

// ─── Content Card ─────────────────────────────────────────────────────────────
function ContentCard({ item, user, onCardClick }) {
  const { t } = useTranslation();
  const badgeStyle = item.badge ? BADGE_STYLES[item.badge] : null;
  const catStyle   = CATEGORY_STYLES[item.category] || { bg: "#F1F5F9", color: "#334155" };
  const isOwner = user && String(item.uploaderId) === String(user.id);

  return (
    <div style={cardStyle} className="explore-card">
      {/* Thumbnail */}
      <div style={thumbWrapStyle}>
        <span style={{ fontSize: "52px", lineHeight: 1 }}>{item.thumbnail}</span>
        
        {isOwner && (
          <span style={{
            position: "absolute", top: 12, left: 12,
            background: "#4F46E5", color: "#fff",
            borderRadius: 20, padding: "3px 10px",
            fontSize: 10, fontWeight: 800,
            boxShadow: "0 2px 8px rgba(79,70,229,0.4)",
            border: "1px solid rgba(255,255,255,0.2)"
          }}>
            👤 {t("explore.yourContent").toUpperCase()}
          </span>
        )}

        {item.badge && (
          <span style={{
            position: "absolute", top: 12, right: 12,
            background: badgeStyle.bg, color: badgeStyle.color,
            border: `1px solid ${badgeStyle.border}`,
            borderRadius: 20, padding: "3px 10px",
            fontSize: 11, fontWeight: 700,
          }}>
            {item.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "16px 18px 20px", display: "flex", flexDirection: "column", flex: 1 }}>
        <span style={{ display: "inline-block", background: catStyle.bg, color: catStyle.color, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600, marginBottom: 8 }}>
          {item.category}
        </span>
        <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 700, color: "#0F172A", lineHeight: 1.4 }}>{item.title}</h3>
        <p style={{ margin: "0 0 8px", fontSize: 13, color: "#475569" }}>👤 {item.contributor || item.uploaderName || t("explore.anonymous")}</p>
        <p style={{ margin: "0 0 12px", fontSize: 13, color: "#64748B", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: 1.5 }}>
          {item.description}
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <Stars rating={item.rating} />
          <span style={{ fontSize: 12, color: "#64748B" }}>👥 {item.purchases}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#1E3A8A" }}>{item.price}</span>
          <button
            style={accessBtn}
            onClick={() => onCardClick(item)}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#1e40af"; e.currentTarget.style.transform = "scale(1.04)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#1E3A8A"; e.currentTarget.style.transform = "scale(1)"; }}
          >
            {t("explore.getAccess")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Explore Page ────────────────────────────────────────────────────────
export default function Explore() {
  const { user, refreshUser } = useAuth();
  const { t } = useTranslation();
  const nav = useNavigate();

  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");

  const contents = useMemo(() => getAllContents(), []);

  const [modal, setModal]     = useState(null);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return contents.filter((c) => {
      const matchCat    = category === "All" || c.category === category;
      const matchSearch = !q || 
        c.title.toLowerCase().includes(q) || 
        (c.contributor || c.uploaderName || "").toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [search, category, contents]);

  function handleCardClick(item) {
    setSelected(item);

    if (!user) {
      setModal("guest");
      return;
    }

    const isOwner = String(item.uploaderId) === String(user.id);
    if (isOwner) {
      nav(`/content/${item.id}`);
      return;
    }

    const status = getPurchaseStatus(item.id);
    if (!status.purchased) {
      setModal("preview");
      return;
    }

    // Purchased — check expiry
    nav(`/content/${item.id}`);
  }

  function handleBuy() {
    setModal("payment");
  }

  const [paymentToast, setPaymentToast] = useState(null);

  function handleConfirmPayment() {
    if (!selected) return;
    const updated = purchaseContent(selected.id);
    if (updated && refreshUser) refreshUser();

    setPaymentToast(t("explore.paymentSuccess"));
    
    setTimeout(() => {
      setModal(null);
      setPaymentToast(null);
      nav(`/content/${selected.id}`);
    }, 1500);
  }

  function closeModal() {
    setModal(null);
    setSelected(null);
  }

  function goToContent() {
    closeModal();
    if (selected) nav(`/content/${selected.id}`);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", paddingBottom: 60 }}>
      {/* Hero */}
      <div style={heroStyle}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ margin: 0, fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
            📚 {t("explore.heading")}
          </h1>
          <p style={{ margin: "12px 0 0", fontSize: 16, color: "#475569" }}>
            {t("explore.subheading")}
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
        {/* Payment Success Toast */}
        {paymentToast && (
          <div style={toastStyle}>
            {paymentToast}
          </div>
        )}

        {/* Search */}
        <div style={{ position: "relative", maxWidth: 520, margin: "0 auto 28px" }}>
          <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 18, pointerEvents: "none" }}>🔍</span>
          <input
            type="text"
            placeholder={t("explore.searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={searchStyle}
          />
        </div>

        {/* Category Filters */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 36 }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={category === cat ? { ...filterBtnBase, ...filterBtnActive } : filterBtnBase}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Count */}
        <p style={{ textAlign: "center", color: "#94A3B8", fontSize: 13, marginBottom: 24 }}>
          {t("explore.showing")} <strong style={{ color: "#334155" }}>{filtered.length}</strong> {t("explore.of")} {contents.length} {t("explore.resources")}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <p style={{ fontSize: 48 }}>😔</p>
            <p style={{ fontSize: 18, fontWeight: 600, color: "#334155" }}>{t("explore.noResults")}</p>
            <p style={{ color: "#94A3B8", marginTop: 6 }}>{t("explore.noResultsHint")}</p>
          </div>
        ) : (
          <div style={gridStyle} className="explore-grid">
            {filtered.map((item) => (
              <ContentCard key={item.id} item={item} user={user} onCardClick={handleCardClick} />
            ))}
          </div>
        )}
      </div>

      {/* ── Modals ── */}
      {modal === "guest" && (
        <GuestModal
          onClose={closeModal}
          onLogin={() => { closeModal(); nav("/login"); }}
          onRegister={() => { closeModal(); nav("/register"); }}
        />
      )}

      {modal === "preview" && selected && (
        <PreviewModal item={selected} onClose={closeModal} onBuy={handleBuy} />
      )}

      {modal === "payment" && selected && (
        <PaymentModal item={selected} onClose={goToContent} onConfirm={handleConfirmPayment} />
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        .explore-card { transition: transform 0.22s ease, box-shadow 0.22s ease; }
        .explore-card:hover { transform: translateY(-6px); box-shadow: 0 18px 44px rgba(0,0,0,0.13) !important; }
        
        @media (max-width: 640px) { 
          .explore-grid { grid-template-columns: 1fr !important; } 
          .modal-card { padding: 24px 16px !important; }
          .price-row { flex-direction: column; text-align: center; gap: 12px; }
          .price-row button { width: 100%; }
        }
        @media (min-width: 641px) and (max-width: 1023px) { 
          .explore-grid { grid-template-columns: repeat(2, 1fr) !important; } 
        }
      `}</style>
    </div>
  );
}

// ─── Shared Modal Styles ──────────────────────────────────────────────────────
const overlayStyle = {
  position: "fixed", inset: 0,
  background: "rgba(15,23,42,0.6)",
  backdropFilter: "blur(4px)",
  display: "flex", alignItems: "center", justifyContent: "center",
  zIndex: 1000, padding: 20,
};

const modalCard = {
  background: "#fff",
  borderRadius: 20,
  padding: "32px 28px",
  width: "100%",
  maxWidth: 440,
  position: "relative",
  boxShadow: "0 24px 80px rgba(0,0,0,0.25)",
  animation: "popup 0.2s ease",
};

const closeXBtn = {
  position: "absolute", top: 14, right: 16,
  background: "#F1F5F9", border: "none",
  borderRadius: "50%", width: 32, height: 32,
  display: "flex", alignItems: "center", justifyContent: "center",
  fontSize: 14, cursor: "pointer", color: "#475569", fontWeight: 700,
  lineHeight: 1,
};

const modalPrimaryBtn = {
  flex: 1, padding: "12px", borderRadius: 10,
  border: "none", background: "#1E3A8A", color: "#fff",
  fontSize: 14, fontWeight: 700, cursor: "pointer",
};

const modalSecondaryBtn = {
  flex: 1, padding: "12px", borderRadius: 10,
  border: "1.5px solid #CBD5E1", background: "#fff", color: "#334155",
  fontSize: 14, fontWeight: 700, cursor: "pointer",
};

const catChip = {
  display: "inline-block", borderRadius: 20, padding: "2px 10px",
  fontSize: 11, fontWeight: 600,
};

const priceRow = {
  display: "flex", alignItems: "center",
  justifyContent: "space-between", gap: 16,
  background: "#F8FAFC", borderRadius: 12,
  padding: "14px 16px",
};

const buyBtn = {
  padding: "12px 20px", borderRadius: 10,
  border: "none", background: "#1E3A8A", color: "#fff",
  fontSize: 13, fontWeight: 700, cursor: "pointer",
  letterSpacing: 0.3, boxShadow: "0 4px 14px rgba(30,58,138,0.35)",
  transition: "all 0.2s",
};

const orderBox = {
  background: "#F8FAFC", border: "1px solid #E2E8F0",
  borderRadius: 12, padding: "4px 0",
};

const orderRow = {
  display: "flex", justifyContent: "space-between", alignItems: "center",
  padding: "10px 16px", fontSize: 13, color: "#374151",
  borderBottom: "1px solid #E2E8F0",
};

// ─── Page Styles ──────────────────────────────────────────────────────────────
const heroStyle = {
  background: "linear-gradient(135deg, #EEF2FF 0%, #F0F9FF 50%, #FFF7ED 100%)",
  padding: "52px 20px 44px",
  marginBottom: 36,
  borderBottom: "1px solid #E2E8F0",
};

const searchStyle = {
  width: "100%", padding: "13px 18px 13px 48px",
  borderRadius: 50, border: "1.5px solid #CBD5E1",
  fontSize: 14, outline: "none", background: "#fff",
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)", boxSizing: "border-box",
};

const filterBtnBase = {
  padding: "7px 18px", borderRadius: 50,
  border: "1.5px solid #CBD5E1", background: "#fff",
  color: "#475569", fontSize: 13, fontWeight: 600,
  cursor: "pointer", transition: "all 0.15s ease",
};

const filterBtnActive = {
  background: "#1E3A8A", color: "#fff",
  border: "1.5px solid #1E3A8A",
  boxShadow: "0 2px 10px rgba(30,58,138,0.35)",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 24,
};

const cardStyle = {
  background: "#fff", borderRadius: 16,
  border: "1px solid #E2E8F0", overflow: "hidden",
  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  display: "flex", flexDirection: "column",
};

const thumbWrapStyle = {
  position: "relative",
  background: "linear-gradient(135deg, #F1F5F9, #E2E8F0)",
  height: 120, display: "flex",
  alignItems: "center", justifyContent: "center",
};

const toastStyle = {
  position: "fixed",
  top: 80,
  left: "50%",
  transform: "translateX(-50%)",
  background: "#16A34A",
  color: "#fff",
  padding: "12px 24px",
  borderRadius: 12,
  fontWeight: 700,
  fontSize: 14,
  boxShadow: "0 10px 30px rgba(22,163,74,0.4)",
  zIndex: 10000,
  animation: "fadeInUp 0.3s ease"
};

const accessBtn = {
  background: "#1E3A8A", color: "#fff",
  border: "none", borderRadius: 8,
  padding: "9px 18px", fontSize: 13,
  fontWeight: 700, cursor: "pointer",
  transition: "all 0.15s ease",
};
