import { useState, useRef, useEffect } from "react";
import "./AISidebar.css";

const SUGGESTIONS = [
  { icon: "🏆", text: "Which country has the highest tourism receipts?" },
  { icon: "📅", text: "What is the average stay duration?" },
  { icon: "🌍", text: "Which region gets the most visitors?" },
  { icon: "📈", text: "What are the top growing destinations?" },
  { icon: "💰", text: "Which country earns most from tourism?" },
  { icon: "🗺️", text: "Compare Asia vs Europe tourism?" },
];

export default function AISidebar({ open, onClose }) {
  const [msgs,    setMsgs]    = useState([]);
  const [input,   setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef   = useRef(null);
  const textareaRef = useRef(null);
  const inputRowRef = useRef(null);

  // Auto-scroll on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading]);

  // Focus input when panel opens
  useEffect(() => {
    if (open) setTimeout(() => textareaRef.current?.focus(), 300);
  }, [open]);

  const send = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;

    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    setMsgs(prev => [...prev, { role: "user", text: q }]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("tourism_token")}`
        },
        body: JSON.stringify({ question: q }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMsgs(prev => [...prev, { role: "ai", text: data.answer }]);

    } catch {
      setMsgs(prev => [...prev, {
        role: "ai",
        text: "⚠️ Could not reach the server. Make sure your backend is running on localhost:5000.",
        error: true,
      }]);
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const onTextareaChange = (e) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px";
  };

  const clearChat = () => setMsgs([]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`ai-backdrop${open ? " visible" : ""}`}
        onClick={onClose}
      />

      {/* Sliding panel */}
      <div className={`ai-sidebar${open ? " open" : ""}`}>

        {/* ── Header ── */}
        <div className="ai-header">
          <div className="ai-header-left">
            <div className="ai-avatar">✦</div>
            <div>
              <div className="ai-title">Tourism AI Assistant</div>
              <div className="ai-status">
                <span className="ai-dot" /> Powered by Groq · LLaMA 3
              </div>
            </div>
          </div>
          <div className="ai-header-right">
            {msgs.length > 0 && (
              <button className="ai-clear-btn" onClick={clearChat} title="Clear chat">
                🗑
              </button>
            )}
            <button className="ai-close-btn" onClick={onClose} title="Close">✕</button>
          </div>
        </div>

        {/* ── Messages ── */}
        <div className="ai-messages">

          {/* Empty state with suggestions */}
          {msgs.length === 0 && !loading && (
            <div className="ai-empty">
              <div className="ai-empty-icon">🌏</div>
              <div className="ai-empty-title">Ask me anything about tourism</div>
              <div className="ai-empty-sub">
                I have access to real tourism data — visitors, revenue, stay duration and more.
              </div>
              <div className="ai-suggestions">
                {SUGGESTIONS.map(s => (
                  <button
                    key={s.text}
                    className="ai-suggestion"
                    onClick={() => send(s.text)}
                  >
                    <span>{s.icon}</span> {s.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {msgs.map((m, i) => (
            <div key={i} className={`ai-msg ${m.role}${m.error ? " error" : ""}`}>
              <div className={`ai-msg-av ${m.role}`}>
                {m.role === "ai" ? "✦" : "U"}
              </div>
              <div className="ai-msg-bubble">
                <div className="ai-msg-text">{m.text}</div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="ai-msg ai">
              <div className="ai-msg-av ai">✦</div>
              <div className="ai-msg-bubble">
                <div className="ai-typing">
                  <span /><span /><span />
                </div>
              </div>
            </div>
          )}

          {/* Quick suggestions after first message */}
          {msgs.length > 0 && !loading && (
            <div className="ai-quick-chips">
              {SUGGESTIONS.slice(0, 3).map(s => (
                <button
                  key={s.text}
                  className="ai-chip"
                  onClick={() => send(s.text)}
                >
                  {s.icon} {s.text}
                </button>
              ))}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* ── Input ── */}
        <div className="ai-input-area" ref={inputRowRef}>
          <div className="ai-input-wrap">
            <textarea
              ref={textareaRef}
              className="ai-input"
              rows={1}
              placeholder="Ask about tourism data…"
              value={input}
              onChange={onTextareaChange}
              onKeyDown={onKeyDown}
              disabled={loading}
            />
            <button
              className={`ai-send-btn${input.trim() && !loading ? " active" : ""}`}
              onClick={() => send()}
              disabled={loading || !input.trim()}
            >
              ➤
            </button>
          </div>
          <div className="ai-input-hint">Enter to send · Shift+Enter for new line</div>
        </div>

      </div>
    </>
  );
}