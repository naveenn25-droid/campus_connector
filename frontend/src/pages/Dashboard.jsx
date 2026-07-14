import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAllContents, updateContent, deleteContent } from "../lib/localAuth";
import { useTranslation } from "react-i18next";

export default function Dashboard() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [allContent, setAllContent] = useState(getAllContents());
  const [copiedId, setCopiedId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [editForm, setEditForm] = useState({});

  const myContent = allContent.filter(
    (c) => c.uploaderId === user?.id || c.uploaderEmail === user?.email
  );

  const totalEarnings = myContent.reduce(
    (sum, c) => sum + (c.purchases || 0) * (c.priceNum || parseFloat(c.price.replace("₹", "")) || 0), 0
  );
  const totalStudents = myContent.reduce((sum, c) => sum + (c.purchases || 0), 0);

  function copyLink(id) {
    navigator.clipboard.writeText(`${window.location.origin}/content/${id}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  }

  function handleDelete(id) {
    deleteContent(id);
    setAllContent(getAllContents());
    setDeleteId(null);
  }

  function openEdit(item) {
    setEditItem(item);
    setEditForm({ title: item.title, description: item.description, price: item.price });
  }

  function saveEdit() {
    updateContent(editItem.id, { ...editForm, price: Number(editForm.price) });
    setAllContent(getAllContents());
    setEditItem(null);
  }

  const statCards = [
    { icon: "📤", label: t("dashboard.totalUploads"), value: myContent.length },
    { icon: "💰", label: t("dashboard.totalEarnings"), value: `₹${totalEarnings}` },
    { icon: "👥", label: t("dashboard.totalStudents"), value: totalStudents },
  ];

  return (
    <div style={pageWrap}>
      <div style={inner}>
        {/* Header */}
        <div style={pageHeader} className="dashboard-header">
          <div>
            <h1 style={heading}>{t("dashboard.myDashboard")}</h1>
            <p style={subheading}>{t("dashboard.manageKnowledge")}</p>
          </div>
          <Link to="/upload" style={uploadBtn}>＋ {t("dashboard.uploadNew")}</Link>
        </div>

        {/* Stat cards */}
        <div style={statsRow} className="stats-row">
          {statCards.map((s, i) => (
            <div key={i} style={statCard}>
              <div style={{ fontSize: 28 }}>{s.icon}</div>
              <div style={statValue}>{s.value}</div>
              <div style={statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        {myContent.length === 0 ? (
          <div style={emptyBox}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
            <p style={{ color: "#64748B", fontSize: 15, marginBottom: 20 }}>{t("dashboard.noUploads")}</p>
            <Link to="/upload" style={uploadBtn}>{t("dashboard.uploadFirst")}</Link>
          </div>
        ) : (
          <div style={tableWrap}>
            <div style={tableScroll}>
              <table style={table}>
                <thead>
                  <tr style={theadRow}>
                    <th style={th}>{t("dashboard.tableTitle")}</th>
                    <th style={th}>{t("dashboard.tableCategory")}</th>
                    <th style={th}>{t("dashboard.tableType")}</th>
                    <th style={th}>{t("dashboard.tablePrice")}</th>
                    <th style={th}>{t("dashboard.tablePurchases")}</th>
                    <th style={th}>{t("dashboard.tableUploaded")}</th>
                    <th style={th}>{t("dashboard.tableActions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {myContent.map((item) => (
                    <tr key={item.id} style={tbodyRow}>
                      <td style={td}>
                        <div style={{ fontWeight: 700, color: "#0F172A", fontSize: 13 }}>{item.title}</div>
                      </td>
                      <td style={td}><span style={catBadge}>{item.category}</span></td>
                      <td style={td}><span style={typeBadge}>{item.contentType || item.type || "—"}</span></td>
                      <td style={td}><span style={priceBadge}>{String(item.price).startsWith("₹") ? item.price : `₹${item.price}`}</span></td>
                      <td style={{ ...td, textAlign: "center", fontWeight: 700 }}>{item.purchases || 0}</td>
                      <td style={{ ...td, fontSize: 12, color: "#94A3B8" }}>
                        {item.uploadedAt ? new Date(item.uploadedAt).toLocaleDateString() : "—"}
                      </td>
                      <td style={td}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button onClick={() => navigate(`/content/${item.id}`)} style={viewBtn} title={t("dashboard.viewContent")}>👁</button>
                          <button onClick={() => copyLink(item.id)} style={copyLinkBtn} title={t("dashboard.copyLink")}>
                            {copiedId === item.id ? "✅" : "🔗"}
                          </button>
                          <button onClick={() => openEdit(item)} style={editBtn} title={t("dashboard.edit")}>✏️</button>
                          <button onClick={() => setDeleteId(item.id)} style={deleteBtn} title={t("dashboard.delete")}>🗑</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      {deleteId && (
        <div style={overlay}>
          <div style={modal}>
            <div style={{ fontSize: 36, textAlign: "center", marginBottom: 12 }}>🗑️</div>
            <h3 style={{ textAlign: "center", fontSize: 16, fontWeight: 700, marginBottom: 8, color: "#0F172A" }}>{t("dashboard.deleteConfirm")}</h3>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={() => setDeleteId(null)} style={cancelModalBtn}>{t("dashboard.deleteNo")}</button>
              <button onClick={() => handleDelete(deleteId)} style={confirmDeleteBtn}>{t("dashboard.deleteYes")}</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit modal */}
      {editItem && (
        <div style={overlay}>
          <div style={{ ...modal, maxWidth: 460 }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: "#0F172A", marginBottom: 20 }}>✏️ {t("dashboard.editContent")}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: t("dashboard.titleField"), key: "title", type: "text" },
                { label: t("dashboard.descField"), key: "description", type: "textarea" },
                { label: t("dashboard.priceField"), key: "price", type: "number" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label style={editLabel}>{label}</label>
                  {type === "textarea" ? (
                    <textarea
                      style={{ ...editInput, minHeight: 72 }}
                      value={editForm[key] || ""}
                      onChange={(e) => setEditForm((f) => ({ ...f, [key]: e.target.value }))}
                      rows={3}
                    />
                  ) : (
                    <input
                      style={editInput}
                      type={type}
                      value={editForm[key] || ""}
                      onChange={(e) => setEditForm((f) => ({ ...f, [key]: e.target.value }))}
                    />
                  )}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={() => setEditItem(null)} style={cancelModalBtn}>{t("dashboard.cancel")}</button>
              <button onClick={saveEdit} style={saveEditBtn}>{t("dashboard.saveChanges")}</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        tr:hover td { background: #F8FAFC; }
        
        @media (max-width: 768px) {
          .dashboard-header { flex-direction: column; align-items: stretch !important; gap: 16px; }
          .dashboard-header a { text-align: center; justify-content: center; }
          .stats-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const pageWrap = { minHeight: "100vh", background: "#F8FAFC", paddingBottom: 60 };
const inner = { maxWidth: 1100, margin: "0 auto", padding: "32px 20px" };
const pageHeader = { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 };
const heading = { fontSize: 26, fontWeight: 900, color: "#0F172A", margin: "0 0 4px" };
const subheading = { fontSize: 14, color: "#64748B", margin: 0 };
const uploadBtn = { display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 20px", background: "linear-gradient(135deg, #1E3A8A, #2563EB)", color: "#fff", borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: "none", boxShadow: "0 4px 14px rgba(30,58,138,0.3)" };
const statsRow = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16, marginBottom: 28 };
const statCard = { background: "#fff", borderRadius: 14, border: "1px solid #E2E8F0", padding: "20px 16px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const statValue = { fontSize: 26, fontWeight: 900, color: "#0F172A", margin: "6px 0 4px" };
const statLabel = { fontSize: 12, color: "#64748B", fontWeight: 500 };
const emptyBox = { textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0" };
const tableWrap = { background: "#fff", borderRadius: 16, border: "1px solid #E2E8F0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" };
const tableScroll = { overflowX: "auto" };
const table = { width: "100%", borderCollapse: "collapse" };
const theadRow = { background: "linear-gradient(90deg, #0F172A, #1E3A8A)" };
const th = { padding: "13px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.85)", whiteSpace: "nowrap" };
const tbodyRow = { borderBottom: "1px solid #F1F5F9", transition: "background 0.1s" };
const td = { padding: "13px 16px", fontSize: 13, color: "#374151", verticalAlign: "middle" };
const catBadge = { background: "#EEF2FF", color: "#4338CA", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 };
const typeBadge = { background: "#F0F9FF", color: "#0284C7", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 };
const priceBadge = { background: "#F0FDF4", color: "#16A34A", borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 700 };
const viewBtn = { background: "#EEF2FF", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 14 };
const copyLinkBtn = { background: "#F0F9FF", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 14 };
const editBtn = { background: "#FFF7ED", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 14 };
const deleteBtn = { background: "#FEF2F2", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 14 };
const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 };
const modal = { background: "#fff", borderRadius: 18, padding: "28px 28px", width: "100%", maxWidth: 380, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" };
const cancelModalBtn = { flex: 1, padding: "11px", borderRadius: 10, border: "1.5px solid #CBD5E1", background: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" };
const confirmDeleteBtn = { flex: 1, padding: "11px", borderRadius: 10, border: "none", background: "#DC2626", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" };
const saveEditBtn = { flex: 1, padding: "11px", borderRadius: 10, border: "none", background: "#1E3A8A", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" };
const editLabel = { display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 };
const editInput = { width: "100%", padding: "10px 12px", borderRadius: 8, border: "1.5px solid #CBD5E1", fontSize: 14, color: "#0F172A", resize: "vertical" };
