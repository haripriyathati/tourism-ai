import { useState, useEffect } from "react";
import Chat from "./components/Chat";
import Login from "./components/Login";
import DownloadDataset from "./components/DownloadDataset";
import AISidebar from "./components/AISidebar";
import { getMe, logout } from "./services/authService";
import "./App.css";

const POWERBI_SRC = `https://app.powerbi.com/reportEmbed?reportId=a4436ef8-5bf6-4dbf-89ea-e8b6feb05c74&autoAuth=true&ctid=0f251b86-362c-4e4b-a564-d0fbcf40aa9c`;

const STATS = [
  { icon: "✈️", cls: "gold",   label: "Total Visitors",   val: "1.48B", trend: "+12.4%", up: true  },
  { icon: "💰", cls: "blue",   label: "Revenue (USD)",     val: "$1.9T", trend: "+8.7%",  up: true  },
  { icon: "🌍", cls: "teal",   label: "Countries Tracked", val: "195",   trend: "100%",   up: true  },
  { icon: "📉", cls: "purple", label: "Avg Stay (days)",   val: "6.2",   trend: "-0.3%",  up: false },
];

const REPORTS = [
  { name: "Q1 2024 Tourism Summary",       region: "Global",       date: "Mar 31 2024", status: "done",  size: "2.4 MB" },
  { name: "Southeast Asia Visitor Trends", region: "Asia-Pacific", date: "Apr 10 2024", status: "done",  size: "1.8 MB" },
  { name: "European Summer Forecast",      region: "Europe",       date: "May 1 2024",  status: "prog",  size: "—"      },
  { name: "Annual World Tourism Report",   region: "Global",       date: "Jan 1 2025",  status: "sched", size: "—"      },
  { name: "Middle East Hospitality Index", region: "MENA",         date: "Apr 22 2024", status: "done",  size: "3.1 MB" },
];

const CONTACTS = [
  { name: "Aria Patel",   role: "Data Analyst",    emoji: "👩‍💼", color: "#4d8fe8" },
  { name: "Marco Liu",    role: "BI Engineer",      emoji: "👨‍💻", color: "#9b7fe8" },
  { name: "Sara Okonkwo", role: "Tourism Lead",     emoji: "🌍", color: "#3ecfb2" },
  { name: "James Ruiz",   role: "Product Manager",  emoji: "🧭", color: "#e8a94d" },
];

const BARS = [55, 72, 60, 85, 68, 90, 78, 95, 82, 70, 88, 100];

const NAV_ITEMS = [
  { id: "home",      icon: "⌂",  label: "Home" },
  { id: "dashboard", icon: "◫",  label: "Dashboard",     badge: "Live", badgeCls: "blue" },
  { id: "analytics", icon: "⌇",  label: "Analytics" },
  { id: "download",  icon: "⬇",  label: "Download Data", badge: "New",  badgeCls: "" },
  { id: "about",     icon: "✦",  label: "About Project" },
  { id: "contact",   icon: "👥", label: "Contact" },
];

const PAGE_TITLES = {
  home:      ["Overview",        "Welcome back — here's what's happening today"],
  dashboard: ["Live Dashboard",  "Real-time Power BI analytics"],
  analytics: ["Analytics",       "Trends, forecasts & regional insights"],
  download:  ["Download Dataset","Filter, configure and export tourism data"],
  about:     ["About Project",   "Platform overview & tech stack"],
  contact:   ["Contact",         "Team directory & collaboration"],
};

function MiniChart({ blue }) {
  return (
    <div className="mini-chart">
      {BARS.map((h, i) => (
        <div key={i} className={`bar${blue ? " blue" : ""}`} style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

function StatCards() {
  return (
    <div className="stats-grid">
      {STATS.map(s => (
        <div className="stat-card" key={s.label}>
          <div className="stat-top">
            <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
            <div className={`stat-trend ${s.up ? "up" : "down"}`}>
              {s.up ? "↑" : "↓"} {s.trend}
            </div>
          </div>
          <div className="stat-val">{s.val}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function Modal({ modal, setModal, onLogout }) {
  if (!modal) return null;
  return (
    <div className="modal-overlay" onClick={() => setModal(null)}>
      <div className="modal" onClick={e => e.stopPropagation()}>

        {modal === "logout" && <>
          <h3>⏻ Confirm Logout</h3>
          <p>Are you sure you want to log out? Your session will be ended.</p>
          <button className="modal-btn danger" onClick={onLogout}>Yes, Logout</button>
          <button className="modal-btn" onClick={() => setModal(null)}>Cancel</button>
        </>}

        {modal === "export" && <>
          <h3>⬇ Export Data</h3>
          <p>Choose a format to export the current view's data.</p>
          {["CSV (.csv)", "Excel (.xlsx)", "PDF Report (.pdf)", "JSON (.json)"].map(f => (
            <button key={f} className="modal-btn" onClick={() => setModal(null)}>{f}</button>
          ))}
        </>}

        {modal === "settings" && <>
          <h3>⚙ Settings</h3>
          <p>Platform settings and preferences will be available here in the next release.</p>
          <button className="modal-btn" onClick={() => setModal(null)}>Close</button>
        </>}

      </div>
    </div>
  );
}

export default function App() {
  const [active,   setActive]   = useState("home");
  const [modal,    setModal]    = useState(null);
  const [user,     setUser]     = useState(null);
  const [checking, setChecking] = useState(true);
  const [aiOpen,   setAiOpen]   = useState(false); // AI sidebar state

  // Verify stored token on first load
  useEffect(() => {
    getMe().then(u => {
      if (u) setUser(u);
      setChecking(false);
    });
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
    setModal(null);
    setActive("home");
  };

  // Loading screen while checking token
  if (checking) {
    return (
      <div style={{
        width: "100vw", height: "100vh", background: "#0a0d13",
        display: "flex", alignItems: "center", justifyContent: "center",
        gap: 12, color: "#6b7a92", fontFamily: "Sora,sans-serif", fontSize: 14
      }}>
        <div style={{
          width: 18, height: 18, border: "2px solid #232c3b",
          borderTopColor: "#e8a94d", borderRadius: "50%",
          animation: "spin 0.7s linear infinite"
        }} />
        Loading Tourism AI...
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    );
  }

  if (!user) return <Login onLogin={(u) => setUser(u)} />;

  const [title, subtitle] = PAGE_TITLES[active] || ["Tourism AI", ""];

  return (
    <div className="app">

      {/* ── SIDEBAR ── */}
      <aside className="sb">
        <div className="sb-logo">
          <div className="sb-logo-icon">🌏</div>
          <div>
            <div className="sb-logo-text">Tourism AI</div>
            <div className="sb-logo-sub">Analytics Platform</div>
          </div>
        </div>

        <div className="sb-section-label">Menu</div>

        <nav className="sb-nav">
          {NAV_ITEMS.map(n => (
            <div
              key={n.id}
              className={`nav-item${active === n.id ? " active" : ""}`}
              onClick={() => setActive(n.id)}
            >
              <span className="nav-icon">{n.icon}</span>
              {n.label}
              {n.badge && (
                <span className={`nav-badge${n.badgeCls ? " " + n.badgeCls : ""}`}>
                  {n.badge}
                </span>
              )}
            </div>
          ))}
        </nav>

        <div className="sb-footer">
          <div className="user-chip">
            <div className="user-av">{user.name?.[0]?.toUpperCase() || "U"}</div>
            <div>
              <div className="user-name">{user.name || user.email}</div>
              <div className="user-role" style={{ textTransform: "capitalize" }}>{user.role}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={() => setModal("logout")}>
            <span>⏻</span> Logout
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="main">

        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-left">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
          <div className="topbar-right">
            {/* AI Assistant trigger button */}
            <button className="tb-btn ai-trigger-btn" onClick={() => setAiOpen(true)}>
              ✦ Ask AI
            </button>
            <button className="tb-btn" onClick={() => setModal("export")}>⬇ Export</button>
            <button className="tb-btn" onClick={() => setModal("settings")}>⚙ Settings</button>
            <div className="live-badge"><div className="live-dot" /> Live</div>
          </div>
        </header>

        {/* Content */}
        <div className={`content${active === "dashboard" || active === "analytics" ? " dashboard-content" : ""}`}>

          {/* HOME */}
          {active === "home" && <>
            <StatCards />
            <div className="two-col">
              <div className="card">
                <div className="card-header">
                  <div className="card-title"><span className="accent">📈</span> Monthly Visitors</div>
                  <span className="card-meta">Jan–Dec 2024</span>
                </div>
                <div className="card-body"><MiniChart /></div>
              </div>
              <div className="card">
                <div className="card-header">
                  <div className="card-title"><span className="accent">💵</span> Revenue Trend</div>
                  <span className="card-meta">Jan–Dec 2024</span>
                </div>
                <div className="card-body"><MiniChart blue /></div>
              </div>
            </div>
            <div className="card">
              <div className="card-header">
                <div className="card-title"><span className="accent">✦</span> AI Quick-Ask</div>
              </div>
              <Chat />
            </div>
          </>}

          {/* DASHBOARD */}
          {active === "dashboard" && (
            <div className="dashboard-frame-wrap">
              <div className="dashboard-topbar">
                <div className="card-title"><span className="accent">◫</span> Power BI Dashboard</div>
                <div className="year-pills">
                  {["2024", "2023", "All Time"].map(y => (
                    <button key={y} className="pill">{y}</button>
                  ))}
                </div>
              </div>
              <iframe title="powerbi" src={POWERBI_SRC} className="powerbi-frame" allowFullScreen />
            </div>
          )}

          {/* ANALYTICS */}
          {active === "analytics" && (
            <div className="dashboard-frame-wrap">
              <div className="dashboard-topbar">
                <div className="card-title"><span className="accent">⌇</span> Analytics Report</div>
              </div>
              <iframe title="powerbi-analytics" src={POWERBI_SRC} className="powerbi-frame" allowFullScreen />
            </div>
          )}

          {/* DOWNLOAD DATASET */}
          {active === "download" && <DownloadDataset />}

          {/* ABOUT */}
          {active === "about" && <>
            <div className="about-hero">
              <h2>Tourism AI Platform</h2>
              <p>
                A unified analytics platform for exploring global tourism data.
                Built with real-time Power BI integration and an AI-powered assistant
                to surface insights instantly.
              </p>
              <div className="tech-tags">
                {["React", "Power BI", "Node.js", "REST API", "AI/NLP", "Recharts"].map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
            <div className="about-features">
              {[
                { icon: "📊", title: "Live Dashboards", desc: "Embedded Power BI reports refresh with real-world tourism data streams." },
                { icon: "🤖", title: "AI Assistant",    desc: "Ask natural language questions and get instant, data-backed answers." },
                { icon: "📋", title: "Report Engine",   desc: "Schedule, generate, and download analytics reports by region or date." },
                { icon: "🌍", title: "195 Countries",   desc: "Complete global coverage across all continents and territories." },
                { icon: "⚡", title: "Real-time Data",  desc: "Data pipelines update every hour from verified international sources." },
                { icon: "🔒", title: "Secure Access",   desc: "Role-based auth with audit logs and enterprise SSO support." },
              ].map(f => (
                <div className="feat-card" key={f.title}>
                  <div className="feat-icon">{f.icon}</div>
                  <div className="feat-title">{f.title}</div>
                  <div className="feat-desc">{f.desc}</div>
                </div>
              ))}
            </div>
          </>}

          {/* CONTACT */}
{active === "contact" && (
  <div className="contact-page">

    {/* Hero */}
    <div className="contact-hero">
      <div className="contact-hero-icon">🌏</div>
      <h2 className="contact-hero-title">Get in Touch</h2>
      <p className="contact-hero-sub">
        Have questions about global tourism data, partnerships, or platform access?
        Reach out to the Tourism AI team.
      </p>
    </div>

    {/* Contact cards */}
    <div className="contact-cards-grid">

      <div className="contact-info-card">
        <div className="contact-info-icon" style={{background:"rgba(232,169,77,0.12)", color:"#e8a94d"}}>✉</div>
        <div className="contact-info-label">Email Us</div>
        <div className="contact-info-value">info@tourismanalytics.ai</div>
        <div className="contact-info-sub">support@tourismanalytics.ai</div>
        <a className="contact-info-btn" href="mailto:info@tourismanalytics.ai">Send Email →</a>
      </div>

      <div className="contact-info-card">
        <div className="contact-info-icon" style={{background:"rgba(77,143,232,0.12)", color:"#4d8fe8"}}>🌐</div>
        <div className="contact-info-label">Website</div>
        <div className="contact-info-value">www.tourismanalytics.ai</div>
        <div className="contact-info-sub">Documentation & API access</div>
        <a className="contact-info-btn" href="https://www.tourismanalytics.ai" target="_blank" rel="noreferrer">Visit Site →</a>
      </div>

      <div className="contact-info-card">
        <div className="contact-info-icon" style={{background:"rgba(62,207,178,0.12)", color:"#3ecfb2"}}>𝕏</div>
        <div className="contact-info-label">Twitter / X</div>
        <div className="contact-info-value">@TourismAI</div>
        <div className="contact-info-sub">Updates, insights & announcements</div>
        <a className="contact-info-btn" href="https://twitter.com/TourismAI" target="_blank" rel="noreferrer">Follow Us →</a>
      </div>

      <div className="contact-info-card">
        <div className="contact-info-icon" style={{background:"rgba(77,143,232,0.12)", color:"#5890f8"}}>f</div>
        <div className="contact-info-label">Facebook</div>
        <div className="contact-info-value">Tourism Analytics AI</div>
        <div className="contact-info-sub">Community, events & reports</div>
        <a className="contact-info-btn" href="https://facebook.com/TourismAnalyticsAI" target="_blank" rel="noreferrer">Like Page →</a>
      </div>

    </div>

    {/* Office info */}
    <div className="contact-office-card">
      <div className="contact-office-left">
        <div className="contact-office-title">🏢 Tourism Analytics AI — HQ</div>
        <div className="contact-office-detail">📍 42 Global Insights Avenue, Tech District, Singapore 018956</div>
        <div className="contact-office-detail">📞 +65 6800 1234</div>
        <div className="contact-office-detail">🕐 Mon – Fri, 9:00 AM – 6:00 PM SGT</div>
      </div>
      <div className="contact-office-right">
        <div className="contact-office-badge">🟢 Support Available</div>
        <div className="contact-office-res">Avg. response time: <strong>2 hours</strong></div>
      </div>
    </div>

  </div>
)}

        </div>
      </div>

      {/* ── AI SIDEBAR ── */}
      <AISidebar open={aiOpen} onClose={() => setAiOpen(false)} />

      {/* ── MODAL ── */}
      <Modal modal={modal} setModal={setModal} onLogout={handleLogout} />

    </div>
  );
}