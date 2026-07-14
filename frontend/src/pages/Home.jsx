import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import { getAllContents } from "../lib/localAuth";

export default function Home() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const allContent = getAllContents();
  const featured = allContent.slice(0, 6);
  const [hoveredCard, setHoveredCard] = useState(null);

  const stats = [
    { value: allContent.length || "50+", label: t("home.totalContents") },
    { value: "2,400+", label: t("home.totalStudents") },
    { value: "10+", label: t("home.totalCategories") },
  ];

  const features = [
    { icon: "📝", title: t("home.feature1Title"), desc: t("home.feature1Desc") },
    { icon: "💸", title: t("home.feature2Title"), desc: t("home.feature2Desc") },
    { icon: "📅", title: t("home.feature3Title"), desc: t("home.feature3Desc") },
    { icon: "🔒", title: t("home.feature4Title"), desc: t("home.feature4Desc") },
    { icon: "🌐", title: t("home.feature5Title"), desc: t("home.feature5Desc") },
    { icon: "⭐", title: t("home.feature6Title"), desc: t("home.feature6Desc") },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* ── Hero ── */}
      <section style={heroSection} className="home-hero">
        <div style={heroContent}>
          <span style={heroBadge}>🎓 {t("home.heroBadge")}</span>
          <h1 style={heroTitle} className="hero-title">
            {t("home.heroTitle")}<br />
            <span style={{ color: "#FCD34D" }}>{t("home.heroTitleHighlight")}</span>
          </h1>
          <p style={heroSub}>{t("home.heroSubtitle")}</p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }} className="cta-btns">
            {user ? (
              <Link to="/explore" style={heroCta}>{t("home.exploreContent")}</Link>
            ) : (
              <>
                <Link to="/register" style={heroCta}>{t("home.getStarted")}</Link>
                <Link to="/explore" style={heroCtaOutline}>{t("home.exploreContent")}</Link>
              </>
            )}
          </div>
        </div>
        <div style={heroStats}>
          {stats.map((s, i) => (
            <div key={i} style={heroStatBox}>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#FCD34D" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section style={section}>
        <div style={sectionInner}>
          <h2 style={sectionTitle}>{t("home.whyTitle")}</h2>
          <div style={featuresGrid} className="features-grid">
            {features.map((f, i) => (
              <div key={i} style={featureCard}>
                <div style={featureIcon}>{f.icon}</div>
                <h3 style={featureTitle}>{f.title}</h3>
                <p style={featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured content ── */}
      {featured.length > 0 && (
        <section style={{ ...section, background: "#F8FAFC" }}>
          <div style={sectionInner}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <h2 style={{ ...sectionTitle, marginBottom: 0 }}>🔥 {t("explore.topRated")}</h2>
              <Link to="/explore" style={viewAllLink}>{t("home.viewAllContent")}</Link>
            </div>
            <div style={cardsGrid} className="cards-grid">
              {featured.map((item) => (
                <div
                  key={item.id}
                  style={{
                    ...contentCard,
                    transform: hoveredCard === item.id ? "translateY(-4px)" : "none",
                    boxShadow: hoveredCard === item.id ? "0 12px 32px rgba(30,58,138,0.18)" : "0 2px 10px rgba(0,0,0,0.07)",
                  }}
                  onMouseEnter={() => setHoveredCard(item.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => navigate(`/content/${item.id}`)}
                >
                  <div style={cardTopBar}>
                    <span style={categoryBadge}>{item.category}</span>
                    <span style={priceBadge}>₹{item.price}</span>
                  </div>
                  <h3 style={cardTitle}>{item.title}</h3>
                  <p style={cardSub}>{t("explore.by")} {item.uploaderName || "Contributor"}</p>
                  <div style={cardFooter}>
                    <span style={cardType}>{item.contentType}</span>
                    <span style={cardAccessBadge}>64 {t("content.daysLeft")}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      {!user && (
        <section style={ctaSection}>
          <div style={ctaInner}>
            <h2 style={ctaTitle}>{t("home.ctaHeading")}</h2>
            <p style={ctaSub}>{t("home.ctaSubtitle")}</p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }} className="cta-btns">
              <Link to="/register" style={heroCta}>{t("home.ctaRegister")}</Link>
              <Link to="/login" style={heroCtaOutline}>{t("home.ctaLogin")}</Link>
            </div>
          </div>
        </section>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }

        @media (max-width: 768px) {
          /* Hero adjustments */
          .home-hero { padding: 40px 16px 30px !important; }
          .hero-title { font-size: clamp(28px, 9vw, 42px) !important; }
          
          /* Grids */
          .features-grid { grid-template-columns: 1fr !important; }
          .cards-grid { grid-template-columns: 1fr !important; }
          
          /* CTA Buttons */
          .cta-btns { flex-direction: column !important; width: 100%; gap: 10px !important; }
          .cta-btns a { width: 100% !important; text-align: center !important; }
        }
      `}</style>
    </div>
  );
}

// Styles
const heroSection = { background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #1E40AF 100%)", padding: "80px 20px 40px", textAlign: "center", color: "#fff" };
const heroContent = { maxWidth: 760, margin: "0 auto 40px" };
const heroBadge = { display: "inline-block", background: "rgba(252,211,77,0.15)", color: "#FCD34D", border: "1px solid rgba(252,211,77,0.3)", borderRadius: 20, padding: "5px 14px", fontSize: 13, fontWeight: 600, marginBottom: 20 };
const heroTitle = { fontSize: "clamp(28px,5vw,52px)", fontWeight: 900, lineHeight: 1.15, margin: "0 0 18px", color: "#fff" };
const heroSub = { fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.7, maxWidth: 620, margin: "0 auto 32px" };
const heroCta = { display: "inline-block", padding: "13px 28px", background: "#FCD34D", color: "#1E3A8A", borderRadius: 12, fontWeight: 800, fontSize: 15, textDecoration: "none", transition: "all 0.2s" };
const heroCtaOutline = { display: "inline-block", padding: "13px 28px", border: "2px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none" };
const heroStats = { display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", maxWidth: 700, margin: "0 auto", padding: "20px 0" };
const heroStatBox = { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: "18px 28px", textAlign: "center", backdropFilter: "blur(4px)", minWidth: 150 };
const section = { padding: "64px 20px" };
const sectionInner = { maxWidth: 1100, margin: "0 auto" };
const sectionTitle = { fontSize: 28, fontWeight: 900, color: "#0F172A", textAlign: "center", marginBottom: 36 };
const featuresGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 20 };
const featureCard = { background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", padding: "24px 22px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", transition: "transform 0.2s" };
const featureIcon = { fontSize: 32, marginBottom: 12 };
const featureTitle = { fontSize: 16, fontWeight: 800, color: "#0F172A", margin: "0 0 8px" };
const featureDesc = { fontSize: 13, color: "#64748B", lineHeight: 1.6, margin: 0 };
const cardsGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 18 };
const contentCard = { background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", padding: "18px", cursor: "pointer", transition: "all 0.25s" };
const cardTopBar = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 };
const categoryBadge = { background: "#EEF2FF", color: "#4338CA", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 };
const priceBadge = { background: "#F0FDF4", color: "#16A34A", borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 700 };
const cardTitle = { fontSize: 15, fontWeight: 800, color: "#0F172A", margin: "0 0 6px", lineHeight: 1.35 };
const cardSub = { fontSize: 12, color: "#64748B", margin: "0 0 14px" };
const cardFooter = { display: "flex", justifyContent: "space-between", alignItems: "center" };
const cardType = { fontSize: 11, color: "#94A3B8", fontWeight: 500 };
const cardAccessBadge = { background: "#DBEAFE", color: "#1D4ED8", borderRadius: 20, padding: "3px 9px", fontSize: 11, fontWeight: 600 };
const viewAllLink = { color: "#1E3A8A", fontWeight: 700, fontSize: 13, textDecoration: "none" };
const ctaSection = { background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)", padding: "64px 20px" };
const ctaInner = { maxWidth: 700, margin: "0 auto", textAlign: "center", color: "#fff" };
const ctaTitle = { fontSize: 30, fontWeight: 900, marginBottom: 14 };
const ctaSub = { fontSize: 16, color: "rgba(255,255,255,0.8)", marginBottom: 28 };
