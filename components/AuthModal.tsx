"use client";
// ============================================================
// AuthModal — Login + Register with animated tab switching
// Uses AuthContext for state management
// Closes on overlay click or Escape key
// ============================================================
import { useState, useEffect, useRef } from "react";
import { X, Eye, EyeOff, Loader2, CheckCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface AuthModalProps {
  mode:     "login" | "register";
  onClose:  () => void;
  onSwitch: (m: "login" | "register") => void;
}

// ── Shared Input component ────────────────────────────────────
function Field({
  label, type = "text", value, onChange, placeholder, error, required,
}: {
  label: string; type?: string; value: string;
  onChange: (v: string) => void; placeholder?: string;
  error?: string; required?: boolean;
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputType  = isPassword ? (show ? "text" : "password") : type;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--gray-700)" }}>
        {label}{required && <span style={{ color: "#dc2626", marginLeft: "2px" }}>*</span>}
      </label>
      <div style={{ position: "relative" }}>
        <input
          className="input-base"
          type={inputType}
          value={value}
          placeholder={placeholder}
          onChange={e => onChange(e.target.value)}
          style={{ paddingRight: isPassword ? "44px" : "16px" }}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(s => !s)} style={{
            position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", cursor: "pointer",
            color: "var(--gray-400)", padding: "2px",
          }}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && (
        <span style={{ fontSize: "12px", color: "#dc2626" }}>{error}</span>
      )}
    </div>
  );
}

const SPECIALIZATIONS = [
  "Data Science (DS)", "CSE-AI", "CSE-AI/ML", "AI/ML",
  "Computer Science (CSE)", "Information Technology (IT)",
  "Big Data Analytics", "Computer Engineering (CE)",
  "BCA Full Stack", "BCA Cloud & DevOps", "BCA Mobile",
  "Executive MBA — Tech Leadership", "Executive MBA — AI for Business",
];

export default function AuthModal({ mode, onClose, onSwitch }: AuthModalProps) {
  const { login, register, isLoading } = useAuth();

  // Login fields
  const [loginEmail,    setLoginEmail]    = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register fields
  const [regName,     setRegName]     = useState("");
  const [regEmail,    setRegEmail]    = useState("");
  const [regPhone,    setRegPhone]    = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regProgram,  setRegProgram]  = useState("");
  const [regConfirm,  setRegConfirm]  = useState("");

  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");
  const firstInput = useRef<HTMLInputElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent body scroll while modal open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // ── Login submit ────────────────────────────────────────────
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!loginEmail || !loginPassword) {
      setError("Please fill in all fields."); return;
    }
    const res = await login(loginEmail, loginPassword);
    if (!res.ok) { setError(res.error || "Login failed."); return; }
    setSuccess("Welcome back!");
    setTimeout(onClose, 900);
  };

  // ── Register submit ─────────────────────────────────────────
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!regName || !regEmail || !regPhone || !regPassword) {
      setError("Please fill in all required fields."); return;
    }
    if (regPassword !== regConfirm) {
      setError("Passwords do not match."); return;
    }
    const res = await register({ name: regName, email: regEmail, phone: regPhone, password: regPassword, program: regProgram });
    if (!res.ok) { setError(res.error || "Registration failed."); return; }
    setSuccess("Account created! Welcome to CodingPro 🎉");
    setTimeout(onClose, 1100);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>

        {/* ── Close button ── */}
        <button onClick={onClose} style={{
          position: "absolute", top: "16px", right: "16px",
          background: "var(--gray-100)", border: "none", borderRadius: "50%",
          width: "32px", height: "32px", display: "flex", alignItems: "center",
          justifyContent: "center", cursor: "pointer", color: "var(--gray-500)",
          transition: "all 0.15s",
        }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--gray-200)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--gray-100)"; }}>
          <X size={16} />
        </button>

        {/* ── Logo ── */}
        <div style={{ fontFamily: "var(--font-heading)", fontSize: "22px", fontWeight: 800,
          letterSpacing: "-0.5px", marginBottom: "24px" }}>
          Coding<span style={{ color: "var(--blue-600)" }}>Pro</span>
        </div>

        {/* ── Tab switcher ── */}
        <div style={{ display: "flex", background: "var(--gray-100)", borderRadius: "10px",
          padding: "3px", marginBottom: "28px", gap: "3px" }}>
          {(["login", "register"] as const).map(t => (
            <button key={t} onClick={() => { onSwitch(t); setError(""); setSuccess(""); }}
              style={{
                flex: 1, padding: "9px", borderRadius: "8px", border: "none",
                fontSize: "14px", fontWeight: 500, cursor: "pointer",
                fontFamily: "var(--font-body)", transition: "all 0.2s",
                background:  mode === t ? "var(--white)" : "transparent",
                color:       mode === t ? "var(--text-primary)" : "var(--text-muted)",
                boxShadow:   mode === t ? "var(--shadow-sm)" : "none",
              }}>
              {t === "login" ? "Log In" : "Create Account"}
            </button>
          ))}
        </div>

        {/* ── Success message ── */}
        {success && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px",
            background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px",
            padding: "12px 16px", marginBottom: "20px", fontSize: "14px", color: "#15803d" }}>
            <CheckCircle size={16} />
            {success}
          </div>
        )}

        {/* ── Error message ── */}
        {error && (
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px",
            padding: "12px 16px", marginBottom: "20px", fontSize: "14px", color: "#dc2626" }}>
            {error}
          </div>
        )}

        {/* ── Login Form ── */}
        {mode === "login" && (
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Field label="Email Address" type="email" value={loginEmail}
              onChange={setLoginEmail} placeholder="you@example.com" required />
            <Field label="Password" type="password" value={loginPassword}
              onChange={setLoginPassword} placeholder="Enter your password" required />

            <div style={{ textAlign: "right" }}>
              <button type="button" style={{ background: "none", border: "none",
                fontSize: "13px", color: "var(--blue-600)", cursor: "pointer" }}>
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn-primary"
              disabled={isLoading}
              style={{ width: "100%", padding: "13px", fontSize: "15px", marginTop: "4px",
                opacity: isLoading ? 0.75 : 1 }}>
              {isLoading ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Signing in…</> : "Log In"}
            </button>

            <p style={{ textAlign: "center", fontSize: "14px", color: "var(--text-muted)" }}>
              Don't have an account?{" "}
              <button type="button" onClick={() => onSwitch("register")}
                style={{ background: "none", border: "none", color: "var(--blue-600)",
                  fontWeight: 500, cursor: "pointer", fontSize: "14px" }}>
                Create one
              </button>
            </p>
          </form>
        )}

        {/* ── Register Form ── */}
        {mode === "register" && (
          <form onSubmit={handleRegister}
            style={{ display: "flex", flexDirection: "column", gap: "14px", maxHeight: "65vh", overflowY: "auto", paddingRight: "4px" }}>
            <Field label="Full Name" value={regName} onChange={setRegName}
              placeholder="Mayank Rawat" required />
            <Field label="Email Address" type="email" value={regEmail}
              onChange={setRegEmail} placeholder="you@example.com" required />
            <Field label="WhatsApp Number" type="tel" value={regPhone}
              onChange={setRegPhone} placeholder="+91 98765 43210" required />

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--gray-700)" }}>
                Program of Interest
              </label>
              <select className="input-base" value={regProgram}
                onChange={e => setRegProgram(e.target.value)}
                style={{ color: regProgram ? "var(--text-primary)" : "var(--text-muted)" }}>
                <option value="">Select specialization (optional)</option>
                <optgroup label="B.Tech">
                  {SPECIALIZATIONS.slice(0, 8).map(s =>
                    <option key={s} value={s}>{s}</option>
                  )}
                </optgroup>
                <optgroup label="BCA">
                  {SPECIALIZATIONS.slice(8, 11).map(s =>
                    <option key={s} value={s}>{s}</option>
                  )}
                </optgroup>
                <optgroup label="Executive MBA">
                  {SPECIALIZATIONS.slice(11).map(s =>
                    <option key={s} value={s}>{s}</option>
                  )}
                </optgroup>
              </select>
            </div>

            <Field label="Password" type="password" value={regPassword}
              onChange={setRegPassword} placeholder="Min. 6 characters" required />
            <Field label="Confirm Password" type="password" value={regConfirm}
              onChange={setRegConfirm} placeholder="Re-enter password" required />

            <p style={{ fontSize: "12px", color: "var(--text-muted)", lineHeight: 1.6 }}>
              By registering you agree to our{" "}
              <span style={{ color: "var(--blue-600)" }}>Terms & Conditions</span> and{" "}
              <span style={{ color: "var(--blue-600)" }}>Privacy Policy</span>.
            </p>

            <button type="submit" className="btn-primary"
              disabled={isLoading}
              style={{ width: "100%", padding: "13px", fontSize: "15px",
                opacity: isLoading ? 0.75 : 1 }}>
              {isLoading
                ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Creating account…</>
                : "Create Account"}
            </button>

            <p style={{ textAlign: "center", fontSize: "14px", color: "var(--text-muted)" }}>
              Already have an account?{" "}
              <button type="button" onClick={() => onSwitch("login")}
                style={{ background: "none", border: "none", color: "var(--blue-600)",
                  fontWeight: 500, cursor: "pointer", fontSize: "14px" }}>
                Log in
              </button>
            </p>
          </form>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .modal-card { position: relative; }
      `}</style>
    </div>
  );
}
