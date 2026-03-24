import { useState, useRef, useEffect } from "react";
import "./Chat.css";

const SUGGESTIONS = [
  "Which country has the highest tourism receipts?",
  "What is the average stay duration?",
  "Which region gets the most visitors?",
  "What are the top growing destinations?",
];

export default function Chat() {
  const [msgs,    setMsgs]    = useState([]);
  const [input,   setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef   = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading]);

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

    } catch (err) {
      setMsgs(prev => [...prev, {
        role: "ai",
        text: "⚠️ Could not reach the server. Make sure your backend is running on localhost:5000.",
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
    e.target.style.height = Math.min(e.target.scrollHeight, 110) + "px";
  };

  const clearChat = () => setMsgs([]);

  return (
    <div className="chat-wrap">
      <div className="chat-msgs">

        {msgs.length === 0 && !loading && (
          <div className="chat-empty">
            <div className="chat-empty-icon">🌐</div>
            <strong>Ask the AI anything</strong>
            <span>Explore global tourism data through conversation</span>
            <div className="chips">
              {SUGGESTIONS.map(s => (
                <button key={s} className="chip" onClick={() => send(s)}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {msgs.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            <div className={`av ${m.role}`}>{m.role === "ai" ? "✦" : "U"}</div>
            <div className="bubble">{m.text}</div>
          </div>
        ))}

        {loading && (
          <div className="msg ai">
            <div className="av ai">✦</div>
            <div className="bubble">
              <div className="typing"><span /><span /><span /></div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="chat-input-row">
        {msgs.length > 0 && (
          <button className="clear-btn" onClick={clearChat} title="Clear chat">✕</button>
        )}
        <textarea
          ref={textareaRef}
          className="chat-input"
          rows={1}
          placeholder="Ask about tourism data… (Enter to send, Shift+Enter for newline)"
          value={input}
          onChange={onTextareaChange}
          onKeyDown={onKeyDown}
        />
        <button
          className="send-btn"
          onClick={() => send()}
          disabled={loading || !input.trim()}
        >
          ➤
        </button>
      </div>
    </div>
  );
}