import { NavBar } from "./components/NavBar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import i18n from "./i18n";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useTranslation } from "react-i18next";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Explore from "./pages/Explore";
import ContentView from "./pages/ContentView";
import Upload from "./pages/Upload";
import Dashboard from "./pages/Dashboard";
import MyPurchases from "./pages/MyPurchases";
import Profile from "./pages/Profile";

function Shell({ children }) {
  const { t } = useTranslation();
  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", display: "flex", flexDirection: "column" }}>
      <NavBar />
      <main style={{ flex: 1 }}>{children}</main>
      <footer style={{ borderTop: "1px solid #E2E8F0", padding: "16px 20px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", fontSize: 12, color: "#94A3B8", textAlign: "center" }}>
          🎓 Campus Connector — {t("footer.educationalOnly")}. {t("footer.rights")} © {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    // Apply language from session (for logged-in users) — takes priority over localStorage lang key
    const session = JSON.parse(localStorage.getItem("campusconnector_session") || "null");
    const savedLang = session?.languageCode || localStorage.getItem("campusconnector_lang");
    if (savedLang) {
      i18n.changeLanguage(savedLang);
    }

    // RTL support for Arabic
    const applyDir = (lng) => {
      document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lng;
    };

    applyDir(i18n.language);
    i18n.on("languageChanged", applyDir);
    return () => i18n.off("languageChanged", applyDir);
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <Shell>
          <Routes>
            {/* Public routes */}
            <Route path="/"          element={<Home />} />
            <Route path="/login"     element={<Login />} />
            <Route path="/register"  element={<Register />} />
            <Route path="/explore"   element={<Explore />} />

            {/* Protected: content view */}
            <Route
              path="/content/:id"
              element={
                <ProtectedRoute>
                  <ContentView />
                </ProtectedRoute>
              }
            />

            {/* Protected: upload */}
            <Route
              path="/upload"
              element={
                <ProtectedRoute>
                  <Upload />
                </ProtectedRoute>
              }
            />

            {/* Protected: dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Protected: my purchases */}
            <Route
              path="/my-purchases"
              element={
                <ProtectedRoute>
                  <MyPurchases />
                </ProtectedRoute>
              }
            />

            {/* Protected: profile */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* Catch-all → explore */}
            <Route path="*" element={<Explore />} />
          </Routes>
        </Shell>
      </AuthProvider>
    </BrowserRouter>
  );
}
