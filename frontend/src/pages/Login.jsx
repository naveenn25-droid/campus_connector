import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { DEMO_USERS } from "../lib/localAuth";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

export default function Login() {
  const { login } = useAuth();
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const next = params.get("next") || "/explore";
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);

  function onSubmit(e) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const result = login({ email, password });
    setBusy(false);
    if (result.success) {
      // Apply language if user has a preference
      if (result.user.languageCode) {
        i18n.changeLanguage(result.user.languageCode);
      }
      nav(next, { replace: true });
    } else {
      setError(result.error || t("auth.invalidCredentials"));
    }
  }

  function copyToClipboard(text, idx) {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    });
  }

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={logoCircle}>🎓</div>
          <h1 style={logoTitle}>Campus Connector</h1>
          <p style={logoSubtitle}>{t("auth.loginHeading")}</p>
        </div>

        <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Email */}
          <div>
            <label style={labelStyle}>{t("auth.email")}</label>
            <input
              style={inputStyle}
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>

          {/* Password */}
          <div>
            <label style={labelStyle}>{t("auth.password")}</label>
            <div style={{ position: "relative" }}>
              <input
                style={{ ...inputStyle, paddingRight: 44 }}
                type={showPw ? "text" : "password"}
                placeholder={t("auth.password")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                style={eyeBtn}
                tabIndex={-1}
                aria-label="Toggle password visibility"
              >
                {showPw ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={errorStyle}>
              ❌ {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={busy}
            style={submitBtn}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#1e40af"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#1E3A8A"; e.currentTarget.style.transform = "none"; }}
          >
            {busy ? "..." : t("auth.loginButton")}
          </button>
        </form>

        {/* Register link */}
        <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "#64748B" }}>
          {t("auth.noAccount")}{" "}
          <Link to="/register" style={{ color: "#1E3A8A", fontWeight: 700, textDecoration: "underline" }}>
            {t("auth.registerButton")}
          </Link>
        </p>

        {/* Demo Accounts */}
        <div style={demoSection}>
          <button
            onClick={() => setDemoOpen((v) => !v)}
            style={demoToggleBtn}
          >
            <span>🔑 {t("auth.demoAccounts")}</span>
            <span style={{ transition: "transform 0.2s", display: "inline-block", transform: demoOpen ? "rotate(180deg)" : "none" }}>▼</span>
          </button>

          {demoOpen && (
            <div style={demoListStyle}>
              <p style={{ fontSize: 12, color: "#64748B", marginBottom: 10 }}>
                {t("auth.clickToCopy")}
              </p>
              {DEMO_USERS.map((u, i) => (
                <div key={i} style={demoRowStyle}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontWeight: 600, fontSize: 13, color: "#0F172A" }}>{u.name}</span>
                    <div style={{ fontSize: 11, color: "#64748B" }}>{u.email}</div>
                    <div style={{ fontSize: 11, color: "#475569", fontFamily: "monospace" }}>🔒 {u.password}</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <button
                      onClick={() => { setEmail(u.email); setPassword(u.password); }}
                      style={fillBtn}
                    >
                      {t("auth.fill")}
                    </button>
                    <button
                      onClick={() => copyToClipboard(`${u.email} / ${u.password}`, i)}
                      style={copyBtn}
                    >
                      {copiedIdx === i ? `✅ ${t("auth.copied")}` : `📋 ${t("auth.copyCredentials")}`}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        input:focus { outline: none; border-color: #1E3A8A !important; box-shadow: 0 0 0 3px rgba(30,58,138,0.12); }
        ::placeholder { color: #94A3B8; }
      `}</style>
    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #EEF2FF 0%, #F0F9FF 50%, #FFF7ED 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "24px 16px",
};

const cardStyle = {
  background: "#fff",
  borderRadius: 20,
  boxShadow: "0 20px 60px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06)",
  padding: "40px 36px",
  width: "100%",
  maxWidth: 440,
};

const logoCircle = {
  width: 64,
  height: 64,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 28,
  margin: "0 auto 12px",
  boxShadow: "0 8px 24px rgba(30,58,138,0.3)",
};

const logoTitle = {
  margin: 0,
  fontSize: 24,
  fontWeight: 800,
  color: "#0F172A",
  letterSpacing: -0.5,
};

const logoSubtitle = {
  margin: "6px 0 0",
  fontSize: 14,
  color: "#64748B",
};

const labelStyle = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  color: "#374151",
  marginBottom: 6,
};

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  borderRadius: 10,
  border: "1.5px solid #CBD5E1",
  fontSize: 14,
  color: "#0F172A",
  background: "#F8FAFC",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

const eyeBtn = {
  position: "absolute",
  right: 12,
  top: "50%",
  transform: "translateY(-50%)",
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: 18,
  padding: 0,
  lineHeight: 1,
};



const errorStyle = {
  background: "#FEF2F2",
  border: "1px solid #FECACA",
  borderRadius: 8,
  padding: "10px 14px",
  fontSize: 13,
  color: "#DC2626",
  fontWeight: 500,
};

const submitBtn = {
  width: "100%",
  padding: "13px",
  borderRadius: 10,
  border: "none",
  background: "#1E3A8A",
  color: "#fff",
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
  transition: "all 0.2s ease",
  letterSpacing: 0.3,
  boxShadow: "0 4px 14px rgba(30,58,138,0.35)",
};

const demoSection = {
  marginTop: 24,
  borderTop: "1px solid #E2E8F0",
  paddingTop: 20,
};

const demoToggleBtn = {
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#F1F5F9",
  border: "1px solid #CBD5E1",
  borderRadius: 8,
  padding: "9px 14px",
  fontSize: 13,
  fontWeight: 600,
  color: "#334155",
  cursor: "pointer",
};

const demoListStyle = {
  marginTop: 10,
  background: "#F8FAFC",
  border: "1px solid #E2E8F0",
  borderRadius: 8,
  padding: 12,
  maxHeight: 300,
  overflowY: "auto",
};

const demoRowStyle = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 0",
  borderBottom: "1px solid #E2E8F0",
};

const fillBtn = {
  background: "#EEF2FF",
  border: "1px solid #C7D2FE",
  color: "#3730A3",
  borderRadius: 6,
  padding: "3px 8px",
  fontSize: 11,
  fontWeight: 700,
  cursor: "pointer",
};

const copyBtn = {
  background: "#F0FDF4",
  border: "1px solid #BBF7D0",
  color: "#166534",
  borderRadius: 6,
  padding: "3px 8px",
  fontSize: 11,
  cursor: "pointer",
};
