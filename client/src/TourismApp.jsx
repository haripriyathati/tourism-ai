import { useState, useRef, useEffect } from "react";

const POWERBI_SRC = `https://app.powerbi.com/reportEmbed?reportId=a4436ef8-5bf6-4dbf-89ea-e8b6feb05c74&autoAuth=true&ctid=0f251b86-362c-4e4b-a564-d0fbcf40aa9c`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#0e1117;--sb:#0a0d13;--s1:#141920;--s2:#1c2230;--s3:#232c3b;
  --border:rgba(255,255,255,0.07);--border2:rgba(255,255,255,0.12);
  --gold:#e8a94d;--gold2:#f0c070;--blue:#4d8fe8;--teal:#3ecfb2;--red:#e85d5d;--purple:#9b7fe8;
  --text:#dde4f0;--muted:#6b7a92;--muted2:#8a9ab5;
  --r:12px;
}
body{margin:0;background:var(--bg);font-family:'Sora',sans-serif;color:var(--text);overflow:hidden;}

.app{display:flex;height:100vh;overflow:hidden;}

/* SIDEBAR */
.sb{width:230px;flex-shrink:0;background:var(--sb);border-right:1px solid var(--border);display:flex;flex-direction:column;padding:22px 14px;gap:4px;}
.sb-logo{display:flex;align-items:center;gap:10px;padding:8px 10px 18px;border-bottom:1px solid var(--border);margin-bottom:10px;}
.sb-logo-icon{width:34px;height:34px;border-radius:8px;background:linear-gradient(135deg,#e8a94d,#9b7fe8);display:flex;align-items:center;justify-content:center;font-size:16px;}
.sb-logo-text{font-family:'Playfair Display',serif;font-size:16px;font-weight:700;}
.sb-section-label{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);padding:4px 10px;margin-top:8px;}
.nav-item{display:flex;align-items:center;gap:11px;padding:9px 12px;border-radius:9px;cursor:pointer;font-size:13px;color:var(--muted2);font-weight:400;transition:all 0.15s;border:1px solid transparent;position:relative;}
.nav-item:hover{background:var(--s1);color:var(--text);}
.nav-item.active{background:var(--s2);color:var(--text);border-color:var(--border2);}
.nav-item.active::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:3px;height:60%;border-radius:2px;background:var(--gold);}
.nav-icon{font-size:15px;width:20px;text-align:center;}
.nav-badge{margin-left:auto;background:var(--gold);color:#0e1117;font-size:10px;font-weight:700;padding:2px 7px;border-radius:20px;}
.nav-badge.blue{background:var(--blue);color:white;}
.sb-footer{margin-top:auto;padding-top:14px;border-top:1px solid var(--border);}
.logout-btn{width:100%;padding:9px 14px;border-radius:9px;background:var(--s1);border:1px solid var(--border);color:var(--muted2);font-size:13px;cursor:pointer;display:flex;align-items:center;gap:9px;font-family:'Sora',sans-serif;transition:all 0.15s;}
.logout-btn:hover{background:#2a1a1a;border-color:var(--red);color:var(--red);}
.user-chip{display:flex;align-items:center;gap:9px;padding:10px;border-radius:9px;background:var(--s1);border:1px solid var(--border);margin-bottom:8px;}
.user-av{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--purple));display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;}
.user-name{font-size:12px;font-weight:500;}
.user-role{font-size:10px;color:var(--muted);}

/* MAIN */
.main{flex:1;display:flex;flex-direction:column;overflow:hidden;}
.topbar{display:flex;align-items:center;justify-content:space-between;padding:14px 28px;border-bottom:1px solid var(--border);background:var(--bg);flex-shrink:0;}
.topbar-left h1{font-family:'Playfair Display',serif;font-size:19px;font-weight:700;}
.topbar-left p{font-size:12px;color:var(--muted);margin-top:2px;}
.topbar-right{display:flex;align-items:center;gap:10px;}
.tb-btn{padding:7px 14px;border-radius:8px;border:1px solid var(--border);background:var(--s1);color:var(--muted2);font-size:12px;cursor:pointer;font-family:'Sora',sans-serif;transition:all 0.15s;display:flex;align-items:center;gap:6px;}
.tb-btn:hover{border-color:var(--gold);color:var(--gold);}
.live-badge{display:flex;align-items:center;gap:6px;background:var(--s2);border:1px solid var(--border);padding:6px 12px;border-radius:20px;font-size:11px;color:var(--muted2);}
.live-dot{width:7px;height:7px;border-radius:50%;background:#3ecfb2;box-shadow:0 0 8px #3ecfb2;animation:pulse 2s infinite;}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}

.content{flex:1;overflow-y:auto;padding:24px 28px;display:flex;flex-direction:column;gap:20px;scrollbar-width:thin;scrollbar-color:var(--s3) transparent;}
.content::-webkit-scrollbar{width:4px;}
.content::-webkit-scrollbar-thumb{background:var(--s3);border-radius:4px;}

/* CARDS */
.card{background:var(--s1);border:1px solid var(--border);border-radius:var(--r);overflow:hidden;}
.card-header{display:flex;align-items:center;justify-content:space-between;padding:13px 18px;border-bottom:1px solid var(--border);}
.card-title{font-size:13px;font-weight:500;display:flex;align-items:center;gap:8px;}
.card-title .accent{color:var(--gold);}
.card-body{padding:18px;}

/* STATS */
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
.stat-card{background:var(--s1);border:1px solid var(--border);border-radius:var(--r);padding:16px 18px;transition:border-color 0.2s;}
.stat-card:hover{border-color:var(--border2);}
.stat-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}
.stat-icon{width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;}
.stat-icon.gold{background:rgba(232,169,77,0.15);}
.stat-icon.blue{background:rgba(77,143,232,0.15);}
.stat-icon.teal{background:rgba(62,207,178,0.15);}
.stat-icon.purple{background:rgba(155,127,232,0.15);}
.stat-trend{font-size:11px;padding:3px 7px;border-radius:20px;font-weight:500;}
.stat-trend.up{background:rgba(62,207,178,0.15);color:var(--teal);}
.stat-trend.down{background:rgba(232,93,93,0.12);color:var(--red);}
.stat-val{font-size:24px;font-weight:700;font-family:'Playfair Display',serif;line-height:1;}
.stat-label{font-size:11px;color:var(--muted);margin-top:5px;}

.powerbi-frame{width:100%;height:430px;border:none;display:block;}

/* REPORTS */
.reports-table{width:100%;border-collapse:collapse;font-size:13px;}
.reports-table th{text-align:left;padding:10px 14px;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--border);font-weight:500;}
.reports-table td{padding:11px 14px;border-bottom:1px solid var(--border);}
.reports-table tr:last-child td{border-bottom:none;}
.reports-table tr:hover td{background:var(--s2);}
.rep-status{padding:3px 10px;border-radius:20px;font-size:11px;font-weight:500;display:inline-block;}
.rep-status.done{background:rgba(62,207,178,0.15);color:var(--teal);}
.rep-status.prog{background:rgba(232,169,77,0.15);color:var(--gold);}
.rep-status.sched{background:rgba(107,122,146,0.2);color:var(--muted2);}
.rep-btn{padding:5px 11px;border-radius:7px;border:1px solid var(--border);background:transparent;color:var(--muted2);font-size:11px;cursor:pointer;font-family:'Sora',sans-serif;transition:all 0.15s;}
.rep-btn:hover:not(:disabled){border-color:var(--gold);color:var(--gold);}
.rep-btn:disabled{opacity:0.3;cursor:default;}

/* CHAT */
.chat-wrap{display:flex;flex-direction:column;}
.chat-msgs{overflow-y:auto;padding:16px 18px;display:flex;flex-direction:column;gap:12px;scrollbar-width:thin;scrollbar-color:var(--s3) transparent;min-height:180px;max-height:320px;}
.chat-msgs::-webkit-scrollbar{width:3px;}
.chat-msgs::-webkit-scrollbar-thumb{background:var(--s3);}
.msg{display:flex;gap:9px;animation:fadeUp 0.22s ease;}
.msg.user{flex-direction:row-reverse;}
@keyframes fadeUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.av{width:28px;height:28px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;}
.av.ai{background:linear-gradient(135deg,var(--gold),#c47a20);color:#0e1117;}
.av.user{background:linear-gradient(135deg,var(--blue),var(--purple));color:white;}
.bubble{max-width:74%;padding:9px 13px;border-radius:11px;font-size:13px;line-height:1.6;border:1px solid var(--border);}
.msg.ai .bubble{background:var(--s2);border-bottom-left-radius:3px;}
.msg.user .bubble{background:var(--blue);border:none;color:white;border-bottom-right-radius:3px;}
.typing{display:flex;gap:4px;align-items:center;padding:3px 0;}
.typing span{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:bounce 1.2s infinite;}
.typing span:nth-child(2){animation-delay:.2s;}
.typing span:nth-child(3){animation-delay:.4s;}
@keyframes bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}
.chat-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--muted);font-size:13px;text-align:center;padding:24px 20px;}
.chat-empty-icon{font-size:26px;margin-bottom:4px;}
.chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px;}
.chip{padding:5px 12px;border-radius:20px;border:1px solid var(--border);background:var(--s2);font-size:11px;color:var(--muted2);cursor:pointer;font-family:'Sora',sans-serif;transition:all 0.15s;}
.chip:hover{border-color:var(--gold);color:var(--gold);}
.chat-input-row{display:flex;gap:9px;padding:12px 14px;border-top:1px solid var(--border);background:var(--sb);align-items:flex-end;}
.chat-input{flex:1;background:var(--s2);border:1px solid var(--border);border-radius:9px;padding:9px 13px;font-size:13px;color:var(--text);font-family:'Sora',sans-serif;resize:none;outline:none;min-height:40px;max-height:100px;line-height:1.5;transition:border-color 0.15s;}
.chat-input::placeholder{color:var(--muted);}
.chat-input:focus{border-color:rgba(232,169,77,0.4);}
.send-btn{background:var(--gold);color:#0e1117;border:none;border-radius:9px;width:40px;height:40px;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.15s;}
.send-btn:hover:not(:disabled){background:var(--gold2);transform:scale(1.05);}
.send-btn:disabled{opacity:0.35;cursor:not-allowed;}

/* CONTACT */
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.contact-card{background:var(--s2);border:1px solid var(--border);border-radius:var(--r);padding:18px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;transition:border-color 0.2s;}
.contact-card:hover{border-color:var(--gold);}
.contact-av{width:50px;height:50px;border-radius:50%;font-size:22px;display:flex;align-items:center;justify-content:center;margin-bottom:4px;}
.contact-name{font-size:14px;font-weight:600;}
.contact-role{font-size:11px;color:var(--muted);}
.contact-links{display:flex;gap:8px;margin-top:6px;}
.contact-link{padding:5px 11px;border-radius:7px;border:1px solid var(--border);background:transparent;color:var(--muted2);font-size:11px;cursor:pointer;font-family:'Sora',sans-serif;transition:all 0.15s;}
.contact-link:hover{border-color:var(--blue);color:var(--blue);}

/* ABOUT */
.about-hero{background:linear-gradient(135deg,rgba(232,169,77,0.1),rgba(77,143,232,0.08));border:1px solid var(--border);border-radius:var(--r);padding:28px;text-align:center;}
.about-hero h2{font-family:'Playfair Display',serif;font-size:26px;color:var(--gold);margin-bottom:8px;}
.about-hero p{font-size:13px;color:var(--muted2);line-height:1.7;max-width:580px;margin:0 auto;}
.tech-tags{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px;}
.tag{padding:5px 13px;border-radius:20px;border:1px solid var(--border);background:var(--s2);font-size:11px;color:var(--muted2);}
.about-features{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
.feat-card{background:var(--s1);border:1px solid var(--border);border-radius:var(--r);padding:18px;text-align:center;}
.feat-icon{font-size:24px;margin-bottom:8px;}
.feat-title{font-size:13px;font-weight:600;margin-bottom:4px;}
.feat-desc{font-size:11px;color:var(--muted);line-height:1.6;}

/* MINI CHART */
.mini-chart{display:flex;align-items:flex-end;gap:4px;height:60px;padding:0 2px;}
.bar{flex:1;border-radius:4px 4px 0 0;background:linear-gradient(180deg,var(--gold),rgba(232,169,77,0.25));min-width:8px;}
.bar.blue{background:linear-gradient(180deg,var(--blue),rgba(77,143,232,0.25));}

/* MODAL */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:100;animation:fadeIn 0.15s ease;}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.modal{background:var(--s1);border:1px solid var(--border2);border-radius:16px;padding:28px;width:400px;max-width:90vw;animation:slideUp 0.2s ease;}
@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.modal h3{font-family:'Playfair Display',serif;font-size:18px;margin-bottom:14px;color:var(--gold);}
.modal p{font-size:13px;color:var(--muted2);line-height:1.7;margin-bottom:14px;}
.modal-btn{width:100%;padding:10px;border-radius:9px;background:var(--s2);border:1px solid var(--border);color:var(--text);font-size:13px;cursor:pointer;font-family:'Sora',sans-serif;transition:all 0.15s;margin-bottom:8px;text-align:left;display:block;}
.modal-btn:hover{border-color:var(--gold);color:var(--gold);}
.modal-btn.danger{background:#2a1414;border-color:var(--red);color:var(--red);}
`;

const SUGGESTIONS = ["Top 5 destinations 2024?","Europe vs Asia tourism?","Growth leaders last year?","Avg spend by region?"];
const REPORTS = [
  { name:"Q1 2024 Tourism Summary", region:"Global", date:"Mar 31 2024", status:"done", size:"2.4 MB" },
  { name:"Southeast Asia Visitor Trends", region:"Asia-Pacific", date:"Apr 10 2024", status:"done", size:"1.8 MB" },
  { name:"European Summer Forecast", region:"Europe", date:"May 1 2024", status:"prog", size:"—" },
  { name:"Annual World Tourism Report", region:"Global", date:"Jan 1 2025", status:"sched", size:"—" },
  { name:"Middle East Hospitality Index", region:"MENA", date:"Apr 22 2024", status:"done", size:"3.1 MB" },
];
const CONTACTS = [
  { name:"Aria Patel", role:"Data Analyst", emoji:"👩‍💼", color:"#4d8fe8" },
  { name:"Marco Liu", role:"BI Engineer", emoji:"👨‍💻", color:"#9b7fe8" },
  { name:"Sara Okonkwo", role:"Tourism Lead", emoji:"🌍", color:"#3ecfb2" },
  { name:"James Ruiz", role:"Product Manager", emoji:"🧭", color:"#e8a94d" },
];
const STATS = [
  { icon:"✈️", cls:"gold", label:"Total Visitors", val:"1.48B", trend:"+12.4%", up:true },
  { icon:"💰", cls:"blue", label:"Revenue (USD)", val:"$1.9T", trend:"+8.7%", up:true },
  { icon:"🌍", cls:"teal", label:"Countries Tracked", val:"195", trend:"100%", up:true },
  { icon:"📉", cls:"purple", label:"Avg Stay (days)", val:"6.2", trend:"-0.3%", up:false },
];
const BARS = [55,72,60,85,68,90,78,95,82,70,88,100];

function MiniChart({ blue }) {
  return (
    <div className="mini-chart">
      {BARS.map((h,i) => <div key={i} className={`bar${blue?" blue":""}`} style={{height:`${h}%`}}/>)}
    </div>
  );
}

function Chat() {
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({behavior:"smooth"}); }, [msgs, loading]);

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");
    setMsgs(p => [...p, {role:"user", text:q}]);
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/ask", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({question:q}),
      });
      const data = await res.json();
      setMsgs(p => [...p, {role:"ai", text:data.answer}]);
    } catch {
      setMsgs(p => [...p, {role:"ai", text:"⚠️ Backend unavailable — make sure localhost:5000 is running."}]);
    } finally { setLoading(false); }
  };

  const onKey = (e) => { if (e.key==="Enter" && !e.shiftKey) { e.preventDefault(); send(); } };

  return (
    <div className="chat-wrap">
      <div className="chat-msgs">
        {msgs.length===0 && !loading && (
          <div className="chat-empty">
            <div className="chat-empty-icon">🌐</div>
            <strong style={{color:"var(--text)",fontSize:14}}>Ask the AI anything</strong>
            <span style={{fontSize:12}}>Explore tourism data through conversation</span>
            <div className="chips">
              {SUGGESTIONS.map(s => <button key={s} className="chip" onClick={() => send(s)}>{s}</button>)}
            </div>
          </div>
        )}
        {msgs.map((m,i) => (
          <div key={i} className={`msg ${m.role}`}>
            <div className={`av ${m.role}`}>{m.role==="ai"?"✦":"U"}</div>
            <div className="bubble">{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className="msg ai">
            <div className="av ai">✦</div>
            <div className="bubble"><div className="typing"><span/><span/><span/></div></div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>
      <div className="chat-input-row">
        <textarea
          className="chat-input" rows={1}
          placeholder="Ask about tourism data…  (Enter to send)"
          value={input}
          onChange={e => { setInput(e.target.value); e.target.style.height="auto"; e.target.style.height=Math.min(e.target.scrollHeight,100)+"px"; }}
          onKeyDown={onKey}
        />
        <button className="send-btn" onClick={() => send()} disabled={loading||!input.trim()}>➤</button>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("home");
  const [modal, setModal] = useState(null);

  const navItems = [
    { id:"home",      icon:"⌂",  label:"Home" },
    { id:"dashboard", icon:"◫",  label:"Dashboard", badge:"Live", badgeCls:"blue" },
    { id:"analytics", icon:"⌇",  label:"Analytics" },
    { id:"reports",   icon:"📋", label:"Reports",   badge:"5" },
    { id:"about",     icon:"✦",  label:"About Project" },
    { id:"contact",   icon:"👥", label:"Contact" },
  ];

  const titles = {
    home:["Overview","Welcome back — here's what's happening today"],
    dashboard:["Live Dashboard","Real-time Power BI analytics"],
    analytics:["Analytics","Trends, forecasts & regional insights"],
    reports:["Reports","Scheduled & generated data reports"],
    about:["About Project","Platform overview & tech stack"],
    contact:["Contact","Team directory & collaboration"],
  };
  const [title, subtitle] = titles[active] || ["Tourism AI",""];

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {/* SIDEBAR */}
        <div className="sb">
          <div className="sb-logo">
            <div className="sb-logo-icon">🌏</div>
            <div>
              <div className="sb-logo-text">Tourism AI</div>
              <div style={{fontSize:10,color:"var(--muted)"}}>Analytics Platform</div>
            </div>
          </div>
          <div className="sb-section-label">Menu</div>
          {navItems.map(n => (
            <div key={n.id} className={`nav-item${active===n.id?" active":""}`} onClick={() => setActive(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
              {n.badge && <span className={`nav-badge${n.badgeCls?" "+n.badgeCls:""}`}>{n.badge}</span>}
            </div>
          ))}
          <div className="sb-footer">
            <div className="user-chip">
              <div className="user-av">A</div>
              <div>
                <div className="user-name">Admin User</div>
                <div className="user-role">Administrator</div>
              </div>
            </div>
            <button className="logout-btn" onClick={() => setModal("logout")}>
              <span>⏻</span> Logout
            </button>
          </div>
        </div>

        {/* MAIN */}
        <div className="main">
          <div className="topbar">
            <div className="topbar-left">
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
            <div className="topbar-right">
              <button className="tb-btn" onClick={() => setModal("export")}>⬇ Export</button>
              <button className="tb-btn" onClick={() => setModal("settings")}>⚙ Settings</button>
              <div className="live-badge"><div className="live-dot"/>Live</div>
            </div>
          </div>

          <div className="content">

            {active==="home" && <>
              <div className="stats-grid">
                {STATS.map(s => (
                  <div className="stat-card" key={s.label}>
                    <div className="stat-top">
                      <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
                      <div className={`stat-trend ${s.up?"up":"down"}`}>{s.up?"↑":"↓"} {s.trend}</div>
                    </div>
                    <div className="stat-val">{s.val}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                <div className="card">
                  <div className="card-header">
                    <div className="card-title"><span className="accent">📈</span> Monthly Visitors</div>
                    <span style={{fontSize:11,color:"var(--muted)"}}>Jan–Dec 2024</span>
                  </div>
                  <div className="card-body"><MiniChart/></div>
                </div>
                <div className="card">
                  <div className="card-header">
                    <div className="card-title"><span className="accent">💵</span> Revenue Trend</div>
                    <span style={{fontSize:11,color:"var(--muted)"}}>Jan–Dec 2024</span>
                  </div>
                  <div className="card-body"><MiniChart blue/></div>
                </div>
              </div>
              <div className="card">
                <div className="card-header">
                  <div className="card-title"><span className="accent">✦</span> AI Quick-Ask</div>
                </div>
                <Chat/>
              </div>
            </>}

            {active==="dashboard" && (
              <div className="card">
                <div className="card-header">
                  <div className="card-title"><span className="accent">◫</span> Power BI Dashboard</div>
                  <div style={{display:"flex",gap:8}}>
                    {["2024","2023","All Time"].map(y=>(
                      <button key={y} className="tb-btn" style={{padding:"4px 10px",fontSize:11}}>{y}</button>
                    ))}
                  </div>
                </div>
                <iframe title="powerbi" src={POWERBI_SRC} className="powerbi-frame" allowFullScreen/>
              </div>
            )}

            {active==="analytics" && <>
              <div className="stats-grid">
                {STATS.map(s => (
                  <div className="stat-card" key={s.label}>
                    <div className="stat-top">
                      <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
                      <div className={`stat-trend ${s.up?"up":"down"}`}>{s.up?"↑":"↓"} {s.trend}</div>
                    </div>
                    <div className="stat-val">{s.val}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="card">
                <div className="card-header">
                  <div className="card-title"><span className="accent">⌇</span> Analytics Report</div>
                </div>
                <iframe title="powerbi-analytics" src={POWERBI_SRC} className="powerbi-frame" allowFullScreen/>
              </div>
            </>}

            {active==="reports" && (
              <div className="card">
                <div className="card-header">
                  <div className="card-title"><span className="accent">📋</span> Generated Reports</div>
                  <button className="tb-btn">+ New Report</button>
                </div>
                <table className="reports-table">
                  <thead><tr><th>Report Name</th><th>Region</th><th>Date</th><th>Size</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {REPORTS.map(r => (
                      <tr key={r.name}>
                        <td style={{fontWeight:500}}>{r.name}</td>
                        <td style={{color:"var(--muted2)"}}>{r.region}</td>
                        <td style={{color:"var(--muted2)"}}>{r.date}</td>
                        <td style={{color:"var(--muted2)"}}>{r.size}</td>
                        <td><span className={`rep-status ${r.status}`}>{r.status==="done"?"✓ Done":r.status==="prog"?"⟳ In Progress":"○ Scheduled"}</span></td>
                        <td><button className="rep-btn" disabled={r.status!=="done"}>{r.status==="done"?"⬇ Download":"—"}</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {active==="about" && <>
              <div className="about-hero">
                <h2>Tourism AI Platform</h2>
                <p>A unified analytics platform for exploring global tourism data. Built with real-time Power BI integration and an AI-powered assistant to surface insights instantly.</p>
                <div className="tech-tags">
                  {["React","Power BI","Node.js","REST API","AI/NLP","Recharts"].map(t=>(
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="about-features">
                {[
                  {icon:"📊",title:"Live Dashboards",desc:"Embedded Power BI reports refresh with real-world tourism data streams."},
                  {icon:"🤖",title:"AI Assistant",desc:"Ask natural language questions and get instant, data-backed answers."},
                  {icon:"📋",title:"Report Engine",desc:"Schedule, generate, and download analytics reports by region or date."},
                  {icon:"🌍",title:"195 Countries",desc:"Complete global coverage across all continents and territories."},
                  {icon:"⚡",title:"Real-time Data",desc:"Data pipelines update every hour from verified international sources."},
                  {icon:"🔒",title:"Secure Access",desc:"Role-based auth with audit logs and enterprise SSO support."},
                ].map(f => (
                  <div className="feat-card" key={f.title}>
                    <div className="feat-icon">{f.icon}</div>
                    <div className="feat-title">{f.title}</div>
                    <div className="feat-desc">{f.desc}</div>
                  </div>
                ))}
              </div>
            </>}

            {active==="contact" && (
              <div className="card">
                <div className="card-header">
                  <div className="card-title"><span className="accent">👥</span> Team Members</div>
                  <button className="tb-btn">+ Invite</button>
                </div>
                <div className="card-body">
                  <div className="contact-grid">
                    {CONTACTS.map(c => (
                      <div className="contact-card" key={c.name}>
                        <div className="contact-av" style={{background:c.color+"22"}}>{c.emoji}</div>
                        <div className="contact-name">{c.name}</div>
                        <div className="contact-role">{c.role}</div>
                        <div className="contact-links">
                          <button className="contact-link">✉ Email</button>
                          <button className="contact-link">💬 Slack</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* MODALS */}
      {modal==="logout" && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h3>⏻ Confirm Logout</h3>
            <p>Are you sure you want to log out? Your session will be ended.</p>
            <button className="modal-btn danger" onClick={()=>setModal(null)}>Yes, Logout</button>
            <button className="modal-btn" onClick={()=>setModal(null)}>Cancel</button>
          </div>
        </div>
      )}
      {modal==="export" && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h3>⬇ Export Data</h3>
            <p>Choose a format to export the current view's data.</p>
            {["CSV (.csv)","Excel (.xlsx)","PDF Report (.pdf)","JSON (.json)"].map(f=>(
              <button key={f} className="modal-btn" onClick={()=>setModal(null)}>{f}</button>
            ))}
          </div>
        </div>
      )}
      {modal==="settings" && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h3>⚙ Settings</h3>
            <p>Platform settings and preferences will be available here in the next release.</p>
            <button className="modal-btn" onClick={()=>setModal(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
