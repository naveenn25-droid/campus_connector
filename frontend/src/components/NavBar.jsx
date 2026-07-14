import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

const languageMap = {
  "English": "en",
  "Tamil": "ta",
  "Hindi": "hi",
  "Malayalam": "ml",
  "Telugu": "te",
  "Kannada": "kn",
  "French": "fr",
  "German": "de",
  "Spanish": "es",
  "Arabic": "ar"
};

const languages = Object.keys(languageMap);

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        fontSize: 13,
        fontWeight: 600,
        color: isActive ? "#FCD34D" : "rgba(255,255,255,0.88)",
        textDecoration: "none",
        transition: "color 0.15s",
        paddingBottom: 2,
        borderBottom: isActive ? "2px solid #FCD34D" : "2px solid transparent",
      })}
    >
      {children}
    </NavLink>
  );
}

export function NavBar() {
  const { user, logout, setUser } = useAuth();
  const { t } = useTranslation();
  const nav = useNavigate();
  const [dropOpen, setDropOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropRef = useRef(null);
  const langRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handler(e) {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handleLogout() {
    logout();
    setDropOpen(false);
    nav("/login");
  }

  function handleLangChange(lang) {
    const code = languageMap[lang];
    i18n.changeLanguage(code);
    setLangOpen(false);

    // Save to localStorage if logged in
    const session = JSON.parse(localStorage.getItem("campusconnector_session"));
    if (session) {
      session.language = lang;
      session.languageCode = code;
      localStorage.setItem("campusconnector_session", JSON.stringify(session));
      setUser(session);

      // Also update in users master array
      const users = JSON.parse(localStorage.getItem("campusconnector_users") || "[]");
      const uIdx = users.findIndex(u => String(u.id) === String(session.id));
      if (uIdx !== -1) {
        users[uIdx].language = lang;
        users[uIdx].languageCode = code;
        localStorage.setItem("campusconnector_users", JSON.stringify(users));
      }
    } else {
      // For guest, persist in a separate local key so i18n-detector picks it up
      localStorage.setItem("campusconnector_lang", code);
    }
  }

  const currentLangLabel = languages.find(l => languageMap[l] === i18n.language) || "English";

  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <header style={headerStyle}>
      <div style={innerStyle}>
        {/* Logo */}
        <Link to="/" style={logoStyle}>
          <span style={logoIconStyle}>🎓</span>
          <span>Campus Connector</span>
        </Link>

        {/* Desktop Nav links */}
        <nav className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <NavItem to="/">{t("nav.home") || "Home"}</NavItem>
          <NavItem to="/explore">{t("nav.explore")}</NavItem>
        </nav>

        {/* Desktop Auth area */}
        <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 16 }}>
          
          {/* Language Selector */}
          <div ref={langRef} style={{ position: "relative" }}>
            <button 
              onClick={() => setLangOpen(!langOpen)}
              style={langBtnStyle}
            >
              <span>🌐</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{currentLangLabel}</span>
              <span style={{ fontSize: 10, opacity: 0.7 }}>▼</span>
            </button>
            {langOpen && (
              <div style={langDropdownStyle}>
                {languages.map(lang => (
                  <button
                    key={lang}
                    onClick={() => handleLangChange(lang)}
                    style={{
                      ...dropItemStyle,
                      width: "100%",
                      border: "none",
                      background: languageMap[lang] === i18n.language ? "#F1F5F9" : "transparent"
                    }}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>

          {!user ? (
            <>
              <Link to="/login" style={loginBtnStyle}>{t("nav.login")}</Link>
              <Link to="/register" style={registerBtnStyle}>{t("nav.register")}</Link>
            </>
          ) : (
            <>
              <Link 
                to="/upload" 
                style={navUploadBtnStyle}
                onMouseEnter={(e) => e.currentTarget.style.background = "#1e40af"}
                onMouseLeave={(e) => e.currentTarget.style.background = "#0F172A"}
              >
                <span style={{ fontSize: 16 }}>＋</span>
                <span>{t("nav.upload")}</span>
              </Link>

              <div ref={dropRef} style={{ position: "relative" }}>
                <button
                  onClick={() => setDropOpen((v) => !v)}
                  style={avatarBtnStyle}
                  title={user.name}
                >
                  <div style={avatarStyle}>{initials}</div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#fff", maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {user.name.split(" ")[0]}
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>▼</span>
                </button>

              {dropOpen && (
                <div style={dropdownStyle}>
                  <div style={dropHeaderStyle}>
                    <div style={dropAvatarLargeStyle}>{initials}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#0F172A" }}>{user.name}</div>
                      <div style={{ fontSize: 11, color: "#64748B" }}>{user.email}</div>
                    </div>
                  </div>
                  <div style={dropDivider} />
                  {[
                    { icon: "👤", label: t("nav.myProfile"),    to: "/profile"        },
                    { icon: "📚", label: t("nav.myPurchases"),  to: "/my-purchases"   },
                    { icon: "📊", label: t("nav.dashboard"),    to: "/dashboard"      },
                    { icon: "⚙️", label: t("nav.settings"),     to: "/profile"        },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      style={dropItemStyle}
                      onClick={() => setDropOpen(false)}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#F1F5F9"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  ))}
                  <div style={dropDivider} />
                  <button
                    onClick={handleLogout}
                    style={logoutItemStyle}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#FEF2F2"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    <span>🚪</span>
                    <span>{t("nav.logout")}</span>
                  </button>
                </div>
              )}
              </div>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ background: "transparent", border: "none", color: "#fff", fontSize: 28, cursor: "pointer", display: "none" }}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" style={mobileMenuOverlayStyle}>
          <nav style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 30 }}>
            <Link to="/" onClick={() => setMobileMenuOpen(false)} style={mobileNavItemStyle}>{t("nav.home") || "Home"}</Link>
            <Link to="/explore" onClick={() => setMobileMenuOpen(false)} style={mobileNavItemStyle}>{t("nav.explore")}</Link>
          </nav>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Language Selector Mobile */}
            <div style={{ marginBottom: 10 }}>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginBottom: 8 }}>{t("nav.language") || "Language"}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {languages.map(lang => (
                  <button
                    key={lang}
                    onClick={() => { handleLangChange(lang); setMobileMenuOpen(false); }}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 20,
                      border: languageMap[lang] === i18n.language ? "1px solid #FCD34D" : "1px solid rgba(255,255,255,0.2)",
                      background: languageMap[lang] === i18n.language ? "rgba(252,211,77,0.15)" : "transparent",
                      color: languageMap[lang] === i18n.language ? "#FCD34D" : "#fff",
                      fontSize: 12,
                      cursor: "pointer"
                    }}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div style={dropDivider} />

            {!user ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} style={{ ...loginBtnStyle, textAlign: "center", padding: "10px" }}>{t("nav.login")}</Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} style={{ ...registerBtnStyle, textAlign: "center", padding: "10px" }}>{t("nav.register")}</Link>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <div style={{ ...avatarStyle, width: 40, height: 40 }}>{initials}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#fff" }}>{user.name}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{user.email}</div>
                  </div>
                </div>
                
                <Link to="/upload" onClick={() => setMobileMenuOpen(false)} style={{ ...navUploadBtnStyle, justifyContent: "center", padding: "10px" }}>
                  <span style={{ fontSize: 16 }}>＋</span>
                  <span>{t("nav.upload")}</span>
                </Link>

                {[
                  { icon: "👤", label: t("nav.myProfile"),    to: "/profile"        },
                  { icon: "📚", label: t("nav.myPurchases"),  to: "/my-purchases"   },
                  { icon: "📊", label: t("nav.dashboard"),    to: "/dashboard"      },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ ...mobileNavItemStyle, fontSize: 16 }}
                  >
                    <span style={{ marginRight: 10 }}>{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
                
                <button
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  style={{ ...mobileNavItemStyle, color: "#FCA5A5", border: "none", background: "transparent", textAlign: "left", cursor: "pointer", marginTop: 10 }}
                >
                  <span style={{ marginRight: 10 }}>🚪</span>
                  {t("nav.logout")}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const headerStyle = {
  background: "linear-gradient(90deg, #0F172A 0%, #1E3A8A 100%)",
  boxShadow: "0 2px 16px rgba(0,0,0,0.2)",
  position: "sticky",
  top: 0,
  zIndex: 100,
};

const innerStyle = {
  maxWidth: 1200,
  margin: "0 auto",
  padding: "0 20px",
  height: 60,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

const logoStyle = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  textDecoration: "none",
  color: "#fff",
  fontWeight: 800,
  fontSize: 16,
  letterSpacing: -0.3,
};

const logoIconStyle = {
  fontSize: 22,
};

const navUploadBtnStyle = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "6px 14px",
  borderRadius: 8,
  background: "#0F172A",
  color: "#fff",
  textDecoration: "none",
  fontSize: 13,
  fontWeight: 700,
  transition: "all 0.15s",
  border: "1.5px solid rgba(255,255,255,0.2)",
};

const langBtnStyle = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "6px 12px",
  borderRadius: 8,
  background: "rgba(255,255,255,0.08)",
  color: "#fff",
  border: "1px solid rgba(255,255,255,0.15)",
  cursor: "pointer",
  transition: "all 0.2s",
};

const langDropdownStyle = {
  position: "absolute",
  top: "calc(100% + 8px)",
  right: 0,
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
  minWidth: 160,
  overflow: "hidden",
  animation: "fadeIn 0.2s ease",
  border: "1px solid #E2E8F0",
  zIndex: 200,
};

const loginBtnStyle = {
  padding: "6px 16px",
  borderRadius: 8,
  border: "1.5px solid rgba(255,255,255,0.3)",
  color: "#fff",
  fontSize: 13,
  fontWeight: 600,
  textDecoration: "none",
  transition: "all 0.15s",
  background: "transparent",
};

const registerBtnStyle = {
  padding: "6px 16px",
  borderRadius: 8,
  border: "none",
  color: "#1E3A8A",
  background: "#FCD34D",
  fontSize: 13,
  fontWeight: 700,
  textDecoration: "none",
  transition: "all 0.15s",
  boxShadow: "0 2px 8px rgba(252,211,77,0.4)",
};

const avatarBtnStyle = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  background: "rgba(255,255,255,0.1)",
  border: "1.5px solid rgba(255,255,255,0.2)",
  borderRadius: 50,
  padding: "5px 12px 5px 6px",
  cursor: "pointer",
  transition: "background 0.15s",
};

const avatarStyle = {
  width: 32,
  height: 32,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #FCD34D, #F97316)",
  color: "#1E3A8A",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 13,
  fontWeight: 800,
};

const dropdownStyle = {
  position: "absolute",
  top: "calc(100% + 8px)",
  right: 0,
  background: "#fff",
  borderRadius: 14,
  boxShadow: "0 20px 60px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.08)",
  minWidth: 220,
  overflow: "hidden",
  animation: "fadeIn 0.15s ease",
  border: "1px solid #E2E8F0",
};

const dropHeaderStyle = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "14px 16px",
  background: "linear-gradient(135deg, #EEF2FF, #F0F9FF)",
};

const dropAvatarLargeStyle = {
  width: 40,
  height: 40,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #FCD34D, #F97316)",
  color: "#1E3A8A",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 15,
  fontWeight: 800,
  flexShrink: 0,
};

const dropDivider = {
  height: 1,
  background: "#E2E8F0",
  margin: "4px 0",
};

const dropItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "10px 16px",
  fontSize: 13,
  color: "#374151",
  fontWeight: 500,
  textDecoration: "none",
  transition: "background 0.1s",
  background: "transparent",
  cursor: "pointer",
};

const logoutItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "10px 16px",
  fontSize: 13,
  color: "#DC2626",
  fontWeight: 600,
  background: "transparent",
  border: "none",
  width: "100%",
  cursor: "pointer",
  transition: "background 0.1s",
  textAlign: "left",
};

const mobileMenuOverlayStyle = {
  position: "absolute",
  top: 60,
  left: 0,
  right: 0,
  background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
  padding: "24px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
  borderTop: "1px solid rgba(255,255,255,0.1)",
  maxHeight: "calc(100vh - 60px)",
  overflowY: "auto",
};

const mobileNavItemStyle = {
  fontSize: 20,
  fontWeight: 700,
  color: "#fff",
  textDecoration: "none",
  paddingBottom: 8,
  borderBottom: "1px solid rgba(255,255,255,0.1)",
};
