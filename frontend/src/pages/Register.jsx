import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

const LANGUAGE_MAP = {
  "English": "en", "Tamil": "ta", "Hindi": "hi", "Malayalam": "ml",
  "Telugu": "te", "Kannada": "kn", "French": "fr", "German": "de",
  "Spanish": "es", "Arabic": "ar"
};
const LANGUAGES = Object.keys(LANGUAGE_MAP);

function validatePassword(pw) {
  return {
    minLength:  pw.length >= 8,
    hasUpper:   /[A-Z]/.test(pw),
    hasLower:   /[a-z]/.test(pw),
    hasNumber:  /[0-9]/.test(pw),
    hasSymbol:  /[^A-Za-z0-9]/.test(pw),
  };
}

function RuleItem({ met, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: met ? "#16A34A" : "#DC2626" }}>
      <span style={{ fontSize: 14 }}>{met ? "✅" : "❌"}</span>
      <span style={{ fontWeight: 500 }}>{label}</span>
    </div>
  );
}

export default function Register() {
  const { register } = useAuth();
  const { t } = useTranslation();
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState("English");
  const [password, setPassword] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [pwTouched, setPwTouched] = useState(false);

  const rules = useMemo(() => validatePassword(password), [password]);
  const allRulesPassed = Object.values(rules).every(Boolean);

  function onSubmit(e) {
    e.preventDefault();
    setError(null);
    setPwTouched(true);

    if (!allRulesPassed) {
      setError(t("auth.doesNotMeetRequirements"));
      return;
    }
    if (password !== confirmPw) {
      setError(t("auth.passwordMismatch"));
      return;
    }

    setBusy(true);
    const langCode = LANGUAGE_MAP[language] || "en";
    const result = register({ name, email, password, language, languageCode: langCode });
    setBusy(false);

    if (result.success) {
      i18n.changeLanguage(langCode);
      localStorage.setItem("campusconnector_lang", langCode);
      nav("/explore", { replace: true });
    } else {
      setError(result.error || t("auth.registrationFailed"));
    }
  }

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={logoCircle}>🎓</div>
          <h1 style={logoTitle}>{t("auth.registerHeading")}</h1>
          <p style={logoSubtitle}>{t("auth.registerSubtitle")}</p>
        </div>

        <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Full Name */}
          <div>
            <label style={labelStyle}>{t("auth.fullName")}</label>
            <input
              style={inputStyle}
              type="text"
              placeholder={t("auth.fullNamePlaceholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>

          {/* Email */}
          <div>
            <label style={labelStyle}>{t("auth.email")}</label>
            <input
              style={inputStyle}
              type="email"
              placeholder={t("auth.emailPlaceholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Language */}
          <div>
            <label style={labelStyle}>{t("auth.languagePreference")}</label>
            <select
              style={{ ...inputStyle, cursor: "pointer" }}
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>

          {/* Password */}
          <div>
            <label style={labelStyle}>{t("auth.password")}</label>
            <div style={{ position: "relative" }}>
              <input
                style={{ ...inputStyle, paddingRight: 44 }}
                type={showPw ? "text" : "password"}
                placeholder={t("auth.passwordPlaceholder")}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setPwTouched(true); }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                style={eyeBtn}
                tabIndex={-1}
                aria-label={showPw ? t("auth.hidePassword") : t("auth.showPassword")}
              >
                {showPw ? "🙈" : "👁️"}
              </button>
            </div>

            {/* Live validation rules */}
            {pwTouched && (
              <div style={rulesBox}>
                <RuleItem met={rules.minLength}  label={t("auth.ruleLength")} />
                <RuleItem met={rules.hasUpper}   label={t("auth.ruleUppercase")} />
                <RuleItem met={rules.hasLower}   label={t("auth.ruleLowercase")} />
                <RuleItem met={rules.hasNumber}  label={t("auth.ruleNumber")} />
                <RuleItem met={rules.hasSymbol}  label={t("auth.ruleSymbol")} />
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label style={labelStyle}>{t("auth.confirmPassword")}</label>
            <div style={{ position: "relative" }}>
              <input
                style={{
                  ...inputStyle,
                  paddingRight: 44,
                  borderColor: confirmPw && confirmPw !== password ? "#EF4444" : undefined,
                }}
                type={showConfirmPw ? "text" : "password"}
                placeholder={t("auth.confirmPasswordPlaceholder")}
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPw((v) => !v)}
                style={eyeBtn}
                tabIndex={-1}
              >
                {showConfirmPw ? "🙈" : "👁️"}
              </button>
            </div>
            {confirmPw && confirmPw !== password && (
              <div style={{ marginTop: 4, fontSize: 12, color: "#DC2626" }}>❌ {t("auth.passwordMismatch")}</div>
            )}
            {confirmPw && confirmPw === password && (
              <div style={{ marginTop: 4, fontSize: 12, color: "#16A34A" }}>✅ {t("auth.passwordsMatch")}</div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div style={errorStyle}>❌ {error}</div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={busy}
            style={submitBtn}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#1e40af"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#1E3A8A"; e.currentTarget.style.transform = "none"; }}
          >
            {busy ? t("auth.creatingAccount") : t("auth.registerButton")}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "#64748B" }}>
          {t("auth.haveAccount")}{" "}
          <Link to="/login" style={{ color: "#1E3A8A", fontWeight: 700, textDecoration: "underline" }}>
            {t("auth.loginButton")}
          </Link>
        </p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        input:focus, select:focus { outline: none; border-color: #1E3A8A !important; box-shadow: 0 0 0 3px rgba(30,58,138,0.12); }
        ::placeholder { color: #94A3B8; }
      `}</style>
    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const pageStyle = { minHeight: "100vh", background: "linear-gradient(135deg, #EEF2FF 0%, #F0F9FF 50%, #FFF7ED 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px" };
const cardStyle = { background: "#fff", borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06)", padding: "36px 36px", width: "100%", maxWidth: 460 };
const logoCircle = { width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 10px", boxShadow: "0 8px 24px rgba(30,58,138,0.3)" };
const logoTitle = { margin: 0, fontSize: 22, fontWeight: 800, color: "#0F172A", letterSpacing: -0.5 };
const logoSubtitle = { margin: "5px 0 0", fontSize: 13, color: "#64748B" };
const labelStyle = { display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 };
const inputStyle = { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #CBD5E1", fontSize: 14, color: "#0F172A", background: "#F8FAFC", transition: "border-color 0.2s, box-shadow 0.2s" };
const eyeBtn = { position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 18, padding: 0, lineHeight: 1 };
const rulesBox = { marginTop: 10, background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, padding: "10px 14px", display: "flex", flexDirection: "column", gap: 5 };
const errorStyle = { background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#DC2626", fontWeight: 500 };
const submitBtn = { width: "100%", padding: "13px", borderRadius: 10, border: "none", background: "#1E3A8A", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "all 0.2s ease", letterSpacing: 0.3, boxShadow: "0 4px 14px rgba(30,58,138,0.35)" };
