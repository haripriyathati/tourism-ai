import { useState } from "react";
import "./Login.css";

// ── Direct API calls — no mock, no fake auth ──
const API = "http://localhost:5000/api/auth";

async function apiLogin(email, password) {
  const res  = await fetch(`${API}/login`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login failed");
  localStorage.setItem("tourism_token", data.token);
  return data.user;
}

async function apiRegister(name, email, password) {
  const res  = await fetch(`${API}/register`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ name, email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Registration failed");
  localStorage.setItem("tourism_token", data.token);
  return data.user;
}

export default function Login({ onLogin }) {
  const [tab,      setTab]      = useState("login");
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const [shake,    setShake]    = useState(false);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const switchTab = (t) => {
    setTab(t);
    setError("");
    setName(""); setEmail(""); setPassword(""); setConfirm("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // ── Validate ──
    if (tab === "login") {
      if (!email.trim() || !password.trim()) {
        setError("Please enter your email and password.");
        triggerShake(); return;
      }
    } else {
      if (!name.trim() || !email.trim() || !password.trim() || !confirm.trim()) {
        setError("Please fill in all fields.");
        triggerShake(); return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        triggerShake(); return;
      }
      if (password !== confirm) {
        setError("Passwords do not match.");
        triggerShake(); return;
      }
    }

    setLoading(true);

    try {
      // ── Real backend call — no mock ──
      const user = tab === "login"
        ? await apiLogin(email.trim(), password)
        : await apiRegister(name.trim(), email.trim(), password);

      onLogin(user); // pass user up to App.jsx

    } catch (err) {
      // Shows the exact error message from your backend
      setError(err.message);
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />
      <div className="grid-overlay" />

      <div className="login-split">

        {/* ── LEFT BRAND PANEL ── */}
        <div className="login-brand">
          <div className="brand-inner">
            <div className="brand-logo">
              <div className="brand-logo-icon">🌏</div>
              <div>
                <div className="brand-logo-name">Tourism AI</div>
                <div className="brand-logo-sub">Analytics Platform</div>
              </div>
            </div>
            <div className="brand-headline">
              Explore the world<br />
              <span className="brand-accent">through data.</span>
            </div>
            <p className="brand-desc">
              Real-time tourism analytics, AI-powered insights, and global
              destination intelligence — all in one platform.
            </p>
            <div className="brand-stats">
              {[
                { val: "195",   label: "Countries" },
                { val: "1.48B", label: "Visitors tracked" },
                { val: "$1.9T", label: "Revenue insights" },
              ].map(s => (
                <div className="brand-stat" key={s.label}>
                  <div className="brand-stat-val">{s.val}</div>
                  <div className="brand-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="brand-badges">
              {["Power BI", "AI/NLP", "Real-time", "Secure", "MongoDB"].map(b => (
                <span key={b} className="brand-badge">{b}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT FORM PANEL ── */}
        <div className="login-form-side">
          <div className={`login-card${shake ? " shake" : ""}`}>

            {/* Tabs */}
            <div className="auth-tabs">
              <button
                className={`auth-tab${tab === "login" ? " active" : ""}`}
                onClick={() => switchTab("login")}
                type="button"
              >
                Sign In
              </button>
              <button
                className={`auth-tab${tab === "register" ? " active" : ""}`}
                onClick={() => switchTab("register")}
                type="button"
              >
                Create Account
              </button>
            </div>

            <div className="login-card-header">
              <span className="login-card-icon">🌏</span>
              <h1 className="login-title">
                {tab === "login" ? "Welcome back" : "Create your account"}
              </h1>
              <p className="login-subtitle">
                {tab === "login"
                  ? "Sign in to your Tourism AI account"
                  : "Join Tourism AI — free to get started"}
              </p>
            </div>

            {/* Error banner */}
            {error && (
              <div className="login-error">
                <span>⚠</span> {error}
              </div>
            )}

            <form className="login-form" onSubmit={handleSubmit} noValidate>

              {/* Name — register only */}
              {tab === "register" && (
                <div className="field-group">
                  <label className="field-label">Full name</label>
                  <div className="field-wrap">
                    <span className="field-icon">👤</span>
                    <input
                      className="field-input"
                      type="text"
                      placeholder="John Smith"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      disabled={loading}
                      autoComplete="name"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="field-group">
                <label className="field-label">Email address</label>
                <div className="field-wrap">
                  <span className="field-icon">✉</span>
                  <input
                    className="field-input"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    disabled={loading}
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="field-group">
                <div className="field-label-row">
                  <label className="field-label">Password</label>
                  {tab === "login" && (
                    <button type="button" className="forgot-link">Forgot password?</button>
                  )}
                </div>
                <div className="field-wrap">
                  <span className="field-icon">🔒</span>
                  <input
                    className="field-input"
                    type={showPass ? "text" : "password"}
                    placeholder={tab === "register" ? "Min. 6 characters" : "Enter your password"}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    disabled={loading}
                    autoComplete={tab === "login" ? "current-password" : "new-password"}
                  />
                  <button
                    type="button"
                    className="toggle-pass"
                    onClick={() => setShowPass(p => !p)}
                    tabIndex={-1}
                  >
                    {showPass ? "🙈" : "👁"}
                  </button>
                </div>
              </div>

              {/* Confirm password — register only */}
              {tab === "register" && (
                <div className="field-group">
                  <label className="field-label">Confirm password</label>
                  <div className="field-wrap">
                    <span className="field-icon">🔒</span>
                    <input
                      className="field-input"
                      type={showPass ? "text" : "password"}
                      placeholder="Re-enter your password"
                      value={confirm}
                      onChange={e => setConfirm(e.target.value)}
                      disabled={loading}
                      autoComplete="new-password"
                    />
                  </div>
                </div>
              )}

              {tab === "login" && (
                <div className="remember-row">
                  <label className="remember-label">
                    <input type="checkbox" className="remember-check" />
                    <span>Remember me for 30 days</span>
                  </label>
                </div>
              )}

              <button
                className={`login-btn${loading ? " loading" : ""}`}
                type="submit"
                disabled={loading}
              >
                {loading
                  ? <span className="login-spinner" />
                  : tab === "login"
                    ? <>Sign in <span className="btn-arrow">→</span></>
                    : <>Create account <span className="btn-arrow">→</span></>
                }
              </button>

            </form>

            {tab === "login" && (
              <>
                <div className="login-divider"><span>or continue with</span></div>
                <div className="social-btns">
                  <button className="social-btn"><span>G</span> Google</button>
                  <button className="social-btn"><span>M</span> Microsoft</button>
                </div>
              </>
            )}

            <p className="login-footer-text">
              {tab === "login" ? (
                <>Don't have an account?{" "}
                  <button className="signup-link" onClick={() => switchTab("register")}>
                    Create one
                  </button>
                </>
              ) : (
                <>Already have an account?{" "}
                  <button className="signup-link" onClick={() => switchTab("login")}>
                    Sign in
                  </button>
                </>
              )}
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}