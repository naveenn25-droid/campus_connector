import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUsers } from "../lib/localAuth";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

const LANGUAGE_MAP = {
  "English": "en", "Tamil": "ta", "Hindi": "hi", "Malayalam": "ml",
  "Telugu": "te", "Kannada": "kn", "French": "fr", "German": "de",
  "Spanish": "es", "Arabic": "ar"
};
const LANGUAGES = Object.keys(LANGUAGE_MAP);

export default function Profile() {
  const { user, setUser } = useAuth();
  const { t } = useTranslation();
  const [name, setName] = useState(user?.name || "");
  const [language, setLanguage] = useState(user?.language || "English");
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  function onSave() {
    setBusy(true);
    setMsg(null);

    const langCode = LANGUAGE_MAP[language] || "en";

    // Update users array in localStorage
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx !== -1) {
      users[idx].name = name;
      users[idx].language = language;
      users[idx].languageCode = langCode;
      localStorage.setItem("campusconnector_users", JSON.stringify(users));

      // Update session
      const updatedSession = { ...users[idx] };
      delete updatedSession.password;
      localStorage.setItem("campusconnector_session", JSON.stringify(updatedSession));
      setUser(updatedSession);
    }

    // Apply language change
    i18n.changeLanguage(langCode);
    localStorage.setItem("campusconnector_lang", langCode);

    setTimeout(() => {
      setBusy(false);
      setMsg(t("settings.saveSuccess"));
      setTimeout(() => setMsg(null), 3000);
    }, 600);
  }

  // Stats
  const purchasedCount = (user?.purchasedContent || []).length;
  const activeCount = (user?.purchasedContent || []).filter((p) => new Date(p.expiryDate) > new Date()).length;

  return (
    <div style={pageStyle}>
      <div style={innerStyle}>
        {/* Header */}
        <div style={headerCard}>
          <div style={avatarBig}>
            {user?.name?.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2) || "U"}
          </div>
          <div>
            <h1 style={{ margin: "0 0 4px", fontSize: 24, fontWeight: 900, color: "#fff" }}>{user?.name}</h1>
            <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.75)" }}>{user?.email}</p>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "rgba(255,255,255,0.6)" }}>
              {t("settings.memberSince")} {user?.registeredAt ? new Date(user.registeredAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : "—"}
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div style={statsRow}>
          <StatBox icon="📚" value={purchasedCount} label={t("settings.totalPurchases")} />
          <StatBox icon="✅" value={activeCount} label={t("settings.activeAccess")} />
          <StatBox icon="🌐" value={user?.language || "English"} label={t("settings.language")} />
        </div>

        {/* Edit Form */}
        <div style={formCard}>
          <h2 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 800, color: "#0F172A" }}>✏️ {t("settings.editProfile")}</h2>

          <div style={formGroup}>
            <label style={labelStyle}>{t("settings.fullName")}</label>
            <input
              style={inputStyle}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("settings.fullName")}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>{t("settings.email")}</label>
            <input
              style={{ ...inputStyle, background: "#F1F5F9", color: "#64748B", cursor: "not-allowed" }}
              value={user?.email || ""}
              readOnly
            />
            <p style={{ fontSize: 11, color: "#94A3B8", margin: "4px 0 0" }}>{t("settings.emailNote")}</p>
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>{t("settings.languageSection")}</label>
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

          {msg && (
            <div style={{ background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#166534", marginBottom: 14 }}>
              ✅ {msg}
            </div>
          )}

          <button
            onClick={onSave}
            disabled={busy}
            style={saveBtn}
            onMouseEnter={(e) => e.currentTarget.style.background = "#1e40af"}
            onMouseLeave={(e) => e.currentTarget.style.background = "#1E3A8A"}
          >
            {busy ? t("settings.saving") : t("settings.saveChanges")}
          </button>
        </div>

        {/* Account Info */}
        <div style={infoCard}>
          <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: "#0F172A" }}>ℹ️ {t("settings.accountInfo")}</h2>
          <div style={infoRow}>
            <span style={infoLabel}>{t("settings.accountId")}</span>
            <span style={{ fontFamily: "monospace", fontSize: 13, color: "#475569" }}>#{user?.id}</span>
          </div>
          <div style={infoRow}>
            <span style={infoLabel}>{t("settings.authMode")}</span>
            <span style={greenBadge}>{t("settings.authModeValue")}</span>
          </div>
          <div style={infoRow}>
            <span style={infoLabel}>{t("settings.passwordLabel")}</span>
            <span style={{ fontSize: 12, color: "#94A3B8" }}>{t("settings.passwordStored")}</span>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        input:focus, select:focus { outline: none; border-color: #1E3A8A !important; box-shadow: 0 0 0 3px rgba(30,58,138,0.12); }
      `}</style>
    </div>
  );
}

function StatBox({ icon, value, label }) {
  return (
    <div style={statBox}>
      <div style={{ fontSize: 28 }}>{icon}</div>
      <div style={{ fontSize: 22, fontWeight: 900, color: "#0F172A", margin: "4px 0 2px" }}>{value}</div>
      <div style={{ fontSize: 12, color: "#64748B", fontWeight: 500 }}>{label}</div>
    </div>
  );
}

const pageStyle = { minHeight: "100vh", background: "#F8FAFC", paddingBottom: 80 };
const innerStyle = { maxWidth: 680, margin: "0 auto", padding: "40px 20px" };
const headerCard = { background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)", borderRadius: 20, padding: "28px 28px", display: "flex", alignItems: "center", gap: 20, marginBottom: 20, boxShadow: "0 8px 32px rgba(30,58,138,0.3)" };
const avatarBig = { width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg, #FCD34D, #F97316)", color: "#1E3A8A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900, flexShrink: 0, border: "3px solid rgba(255,255,255,0.2)" };
const statsRow = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 };
const statBox = { background: "#fff", borderRadius: 14, border: "1px solid #E2E8F0", padding: "18px 12px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const formCard = { background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", padding: "24px 24px", marginBottom: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const infoCard = { background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const formGroup = { marginBottom: 16 };
const labelStyle = { display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 };
const inputStyle = { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1.5px solid #CBD5E1", fontSize: 14, color: "#0F172A", background: "#F8FAFC", transition: "border-color 0.2s, box-shadow 0.2s" };
const saveBtn = { width: "100%", padding: "13px", borderRadius: 10, border: "none", background: "#1E3A8A", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "background 0.2s", boxShadow: "0 4px 14px rgba(30,58,138,0.3)" };
const infoRow = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #F1F5F9", fontSize: 13 };
const infoLabel = { color: "#64748B", fontWeight: 600, fontSize: 13 };
const greenBadge = { background: "#DCFCE7", color: "#166534", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700 };
