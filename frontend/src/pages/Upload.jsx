import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { uploadContent } from "../lib/localAuth";
import { useTranslation } from "react-i18next";

const CATEGORIES = [
  "Programming", "Core CS", "Web Development", "Mathematics", 
  "Electronics", "Business", "Science", "Other"
];

const CONTENT_TYPES = ["PDF", "Video", "Notes (Text)", "External Link", "Slides/PPT", "ZIP (Mixed Resources)"];

const CATEGORY_EMOJIS = {
  "Programming": "💻",
  "Core CS": "🖥️",
  "Web Development": "🌐",
  "Mathematics": "📐",
  "Electronics": "🔌",
  "Business": "💼",
  "Science": "🔬",
  "Other": "📁"
};

export default function Upload() {
  // eslint-disable-next-line no-unused-vars
  const { user } = useAuth();
  const { t } = useTranslation();
  const nav = useNavigate();
  // eslint-disable-next-line no-unused-vars
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    type: "",
    price: "",
    externalUrl: "",
    file: null,
    thumbnail: "",
    confirmed: false
  });

  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);

  const fileInputRef = useRef(null);
  const formRef = useRef(null);

  // Auto-scroll to error
  const scrollToFirstError = (newErrors) => {
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      const el = document.getElementById(`field-${firstError}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const validateField = (name, value) => {
    let error = "";
    if (name === "title") {
      if (!value) error = t("upload.titleError");
      else if (value.length > 100) error = "Max 100 characters";
    }
    if (name === "description") {
      if (!value) error = t("upload.descError");
      else if (value.length > 500) error = "Max 500 characters";
    }
    if (name === "category" && !value) error = t("upload.categoryError");
    if (name === "type" && !value) error = t("upload.typeError");
    if (name === "price") {
      const p = parseFloat(value);
      if (isNaN(p)) error = t("upload.priceError");
      else if (p < 10) error = t("upload.priceMin");
      else if (p > 999) error = t("upload.priceMax");
    }
    if (name === "externalUrl" && formData.type === "External Link") {
      if (!value) error = t("upload.linkRequired");
      else if (!/^https?:\/\/.+/.test(value)) error = t("upload.linkError");
    }
    if (name === "file" && formData.type !== "External Link" && !value) {
      error = t("upload.fileError");
    }

    setErrors(prev => ({ ...prev, [name]: error }));
    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
    if (errors[name]) validateField(name, val);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, file }));
      setErrors(prev => ({ ...prev, file: "" }));
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, file }));
      setErrors(prev => ({ ...prev, file: "" }));
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    // Validate all
    const fields = ["title", "description", "category", "type", "price", "confirmed"];
    if (formData.type === "External Link") fields.push("externalUrl");
    else fields.push("file");

    fields.forEach(f => {
      const err = validateField(f, formData[f]);
      if (err) newErrors[f] = err;
    });

    if (!formData.confirmed) newErrors.confirmed = t("upload.confirmError");

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      scrollToFirstError(newErrors);
      return;
    }

    // Fake progress
    setBusy(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        handleFinalSubmit();
      }
    }, 100);
  };

  const handleFinalSubmit = () => {
    const contentData = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      contentType: formData.type, // Map 'type' to 'contentType' for dashboard consistency
      price: formData.price.startsWith("₹") ? formData.price : `₹${formData.price}`,
      priceNum: parseFloat(formData.price),
      thumbnail: CATEGORY_EMOJIS[formData.category] || "📁",
      fileUrl: formData.type === "External Link" ? formData.externalUrl : "simulated-local-file",
      fileName: formData.file?.name || "external-link"
    };

    const result = uploadContent(contentData);
    if (result.success) {
      setSuccess(true);
      setBusy(false);
    }
  };

  if (success) {
    return (
      <div style={successContainer}>
        <div style={successCard}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
          <h2 style={{ fontSize: 28, fontWeight: 900, color: "#0F172A", marginBottom: 12 }}>{t("upload.uploadSuccess")}</h2>
          <p style={{ color: "#64748B", marginBottom: 32 }}>
            {t("upload.uploadSuccessMsg")}
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <button style={secondaryBtn} onClick={() => nav("/dashboard")}>{t("upload.viewDashboard")}</button>
            <button style={primaryBtn} onClick={() => window.location.reload()}>{t("upload.uploadAnother")}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={headerSection}>
        <h1 style={pageTitle}>{t("upload.heading")}</h1>
        <p style={pageSubTitle}>{t("upload.subtitle")}</p>
        
        {/* Steps Visual */}
        <div style={stepsContainer}>
          <div style={stepItem(step >= 1)}>{t("upload.stepDetails")}</div>
          <div style={stepLine} />
          <div style={stepItem(step >= 2)}>{t("upload.stepFile")}</div>
          <div style={stepLine} />
          <div style={stepItem(step >= 3)}>{t("upload.stepConfirm")}</div>
        </div>
      </div>

      <div style={cardStyle}>
        <form onSubmit={onSubmit} ref={formRef}>
          {/* Field 1: Title */}
          <div style={formGroup} id="field-title">
            <label style={labelStyle}>{t("upload.titleLabel")}</label>
            <input 
              style={{ ...inputStyle, borderColor: errors.title ? "#EF4444" : "#CBD5E1" }}
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder={t("upload.titlePlaceholder")}
              onBlur={() => validateField("title", formData.title)}
            />
            <div style={helperRow}>
              <span style={errorTxt}>{errors.title}</span>
              <span style={counterTxt}>{formData.title.length}/100</span>
            </div>
          </div>

          {/* Field 2: Description */}
          <div style={formGroup} id="field-description">
            <label style={labelStyle}>{t("upload.descLabel")}</label>
            <textarea 
              style={{ ...textareaStyle, borderColor: errors.description ? "#EF4444" : "#CBD5E1" }}
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder={t("upload.descPlaceholder")}
              onBlur={() => validateField("description", formData.description)}
            />
            <div style={helperRow}>
              <span style={errorTxt}>{errors.description}</span>
              <span style={counterTxt}>{formData.description.length}/500</span>
            </div>
          </div>

          <div style={gridRow}>
            {/* Field 3: Category */}
            <div style={formGroup} id="field-category">
              <label style={labelStyle}>{t("upload.categoryLabel")}</label>
              <select 
                style={{ ...inputStyle, borderColor: errors.category ? "#EF4444" : "#CBD5E1" }}
                name="category"
                value={formData.category}
                onChange={handleChange}
                onBlur={() => validateField("category", formData.category)}
              >
                <option value="" disabled>{t("upload.categoryDefault")}</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <span style={errorTxt}>{errors.category}</span>
            </div>

            {/* Field 4: Content Type */}
            <div style={formGroup} id="field-type">
              <label style={labelStyle}>{t("upload.typeLabel")}</label>
              <select 
                style={{ ...inputStyle, borderColor: errors.type ? "#EF4444" : "#CBD5E1" }}
                name="type"
                value={formData.type}
                onChange={handleChange}
                onBlur={() => validateField("type", formData.type)}
              >
                <option value="" disabled>{t("upload.typeDefault")}</option>
                {CONTENT_TYPES.map(ct => <option key={ct} value={ct}>{ct}</option>)}
              </select>
              <span style={errorTxt}>{errors.type}</span>
            </div>
          </div>

          {/* Field 5: Price */}
          <div style={formGroup} id="field-price">
            <label style={labelStyle}>{t("upload.priceLabel")}</label>
            <input 
              style={{ ...inputStyle, borderColor: errors.price ? "#EF4444" : "#CBD5E1" }}
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder={t("upload.pricePlaceholder")}
              onBlur={() => validateField("price", formData.price)}
            />
            <div style={helperRow}>
              <span style={errorTxt}>{errors.price}</span>
              <span style={helperTxt}>{t("upload.priceHint")}</span>
            </div>
          </div>

          {/* Field 6: File or Link */}
          {formData.type === "External Link" ? (
            <div style={formGroup} id="field-externalUrl">
              <label style={labelStyle}>{t("upload.linkLabel")}</label>
              <input 
                style={{ ...inputStyle, borderColor: errors.externalUrl ? "#EF4444" : "#CBD5E1" }}
                name="externalUrl"
                value={formData.externalUrl}
                onChange={handleChange}
                placeholder={t("upload.linkPlaceholder")}
                onBlur={() => validateField("externalUrl", formData.externalUrl)}
              />
              <span style={errorTxt}>{errors.externalUrl}</span>
            </div>
          ) : (
            <div style={formGroup} id="field-file">
              <label style={labelStyle}>{t("upload.fileLabel")}</label>
              <div 
                style={{ ...dropzone, borderColor: errors.file ? "#EF4444" : "#CBD5E1" }}
                onDragOver={e => e.preventDefault()}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                {formData.file ? (
                  <div style={fileUploaded}>
                    <span style={{ fontSize: 24 }}>📄</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#0F172A" }}>{formData.file.name} ✅</div>
                      <div style={{ fontSize: 11, color: "#64748B" }}>{(formData.file.size / 1024 / 1024).toFixed(2)} MB</div>
                    </div>
                    <button type="button" style={removeBtn} onClick={(e) => { e.stopPropagation(); setFormData(prev => ({ ...prev, file: null })); }}>✕ {t("upload.fileRemove")}</button>
                  </div>
                ) : (
                  <>
                    <span style={{ fontSize: 40, marginBottom: 8 }}>☁️</span>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#1E3A8A" }}>{t("upload.fileDrag")}</div>
                    <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 4 }}>{t("upload.fileSupported")}</div>
                  </>
                )}
                <input type="file" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />
              </div>
              <span style={errorTxt}>{errors.file}</span>
            </div>
          )}

          {/* Field 8: Confirmation */}
          <div style={{ ...formGroup, marginTop: 12 }} id="field-confirmed">
            <label style={checkboxRow}>
              <input 
                type="checkbox" 
                name="confirmed" 
                checked={formData.confirmed} 
                onChange={handleChange}
                style={{ ...checkInput, borderColor: errors.confirmed ? "#EF4444" : "#CBD5E1" }}
              />
              <span style={{ fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                {t("upload.confirmLabel")}
              </span>
            </label>
            <span style={errorTxt}>{errors.confirmed}</span>
          </div>

          {/* Submit */}
          {busy ? (
            <div style={progressBox}>
              <div style={progressHeader}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>{t("upload.uploadProgress")}</span>
                <span>{progress}%</span>
              </div>
              <div style={progressBarBg}>
                <div style={progressBarFill(progress)} />
              </div>
            </div>
          ) : (
            <button type="submit" style={submitBtn}>{t("upload.uploadButton")}</button>
          )}
        </form>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        input:focus, select:focus, textarea:focus { outline: none; border-color: #1E3A8A !important; box-shadow: 0 0 0 3px rgba(30,58,138,0.12); }
      `}</style>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const pageStyle = { minHeight: "100vh", background: "#F8FAFC", padding: "40px 16px 100px" };

const headerSection = { textAlign: "center", marginBottom: 32 };
const pageTitle = { margin: "0 0 8px", fontSize: 28, fontWeight: 900, color: "#0F172A" };
const pageSubTitle = { margin: 0, fontSize: 15, color: "#64748B" };

const stepsContainer = { display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 24 };
const stepItem = (active) => ({
  fontSize: 12, fontWeight: 800, color: active ? "#1E3A8A" : "#94A3B8", textTransform: "uppercase", letterSpacing: 1
});
const stepLine = { width: 40, height: 2, background: "#E2E8F0" };

const cardStyle = {
  maxWidth: 640, margin: "0 auto", background: "#fff", 
  borderRadius: 24, boxShadow: "0 20px 60px rgba(0,0,0,0.08)", 
  padding: "36px 32px", border: "1px solid #E2E8F0"
};

const formGroup = { marginBottom: 20 };
const labelStyle = { display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 8 };

const inputStyle = {
  width: "100%", padding: "12px 14px", borderRadius: 12,
  border: "1.5px solid #CBD5E1", fontSize: 14, color: "#0F172A",
  background: "#F8FAFC", transition: "all 0.2s"
};

const textareaStyle = {
  ...inputStyle, resize: "none"
};

const gridRow = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 };

const helperRow = { display: "flex", justifyContent: "space-between", marginTop: 4 };
const helperTxt = { fontSize: 11, color: "#64748B" };
const errorTxt = { fontSize: 11, color: "#DC2626", fontWeight: 600 };
const counterTxt = { fontSize: 11, color: "#94A3B8", fontWeight: 500 };

const dropzone = {
  border: "2px dashed #CBD5E1", borderRadius: 16, padding: "32px 20px",
  textAlign: "center", background: "#F8FAFC", cursor: "pointer",
  display: "flex", flexDirection: "column", alignItems: "center",
  transition: "all 0.2s"
};

const fileUploaded = {
  display: "flex", alignItems: "center", gap: 16, width: "100%", textAlign: "left"
};

const removeBtn = { background: "#FEE2E2", color: "#DC2626", border: "none", borderRadius: "50%", width: 24, height: 24, cursor: "pointer", fontSize: 11 };

const checkboxRow = { display: "flex", gap: 12, cursor: "pointer" };
const checkInput = { marginTop: 4, width: 18, height: 18, cursor: "pointer" };

const submitBtn = {
  width: "100%", padding: "15px", borderRadius: 14, border: "none",
  background: "#1E3A8A", color: "#fff", fontSize: 16, fontWeight: 800,
  cursor: "pointer", boxShadow: "0 4px 20px rgba(30,58,138,0.35)",
  transition: "all 0.2s", marginTop: 12
};

const progressBox = { marginTop: 20, padding: 4 };
const progressHeader = { display: "flex", justifyContent: "space-between", marginBottom: 10, color: "#1E3A8A" };
const progressBarBg = { height: 8, background: "#E2E8F0", borderRadius: 4, overflow: "hidden" };
const progressBarFill = (p) => ({ width: `${p}%`, height: "100%", background: "#1E3A8A", transition: "width 0.2s ease" });

const successContainer = { minHeight: "90vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 };
const successCard = { maxWidth: 500, width: "100%", background: "#fff", borderRadius: 32, padding: "48px 32px", textAlign: "center", boxShadow: "0 30px 100px rgba(0,0,0,0.12)" };
const primaryBtn = { flex: 1, padding: "14px", borderRadius: 14, border: "none", background: "#1E3A8A", color: "#fff", fontWeight: 800, fontSize: 14, cursor: "pointer" };
const secondaryBtn = { flex: 1, padding: "14px", borderRadius: 14, border: "1.5px solid #CBD5E1", background: "#fff", color: "#374151", fontWeight: 800, fontSize: 14, cursor: "pointer" };
