import React, { useState, useRef, useEffect } from 'react'
import { URL } from '../src/constants'

// ⚠️ Replace with your actual image or remove if not using
// import userimg from "./assets/haseeb.png";
const userimg = null // Set to null if no image, or import your image

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Cabinet+Grotesk:wght@400;500;700;800;900&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #060610;
    --sidebar: #0c0c1a;
    --surface: #13131f;
    --surface2: #1a1a2e;
    --surface3: #20203a;
    --border: #252540;
    --accent: #6366f1;
    --accent2: #8b5cf6;
    --accent3: #06b6d4;
    --accent-glow: rgba(99,102,241,0.25);
    --accent2-glow: rgba(139,92,246,0.2);
    --text: #f0f0ff;
    --text-muted: #7878a8;
    --text-dim: #363660;
    --green: #10b981;
    --rose: #f43f5e;
    --amber: #f59e0b;
    --grad1: linear-gradient(135deg, #6366f1, #8b5cf6);
    --grad2: linear-gradient(135deg, #6366f1, #06b6d4);
    --shadow: 0 8px 32px rgba(0,0,0,0.4);
  }

  [data-theme="light"] {
    --bg: #f8f8ff;
    --sidebar: #f0f0fc;
    --surface: #ffffff;
    --surface2: #eeeef8;
    --surface3: #e6e6f4;
    --border: #d8d8ee;
    --accent: #6366f1;
    --accent2: #8b5cf6;
    --accent3: #06b6d4;
    --accent-glow: rgba(99,102,241,0.15);
    --accent2-glow: rgba(139,92,246,0.12);
    --text: #1a1a3e;
    --text-muted: #6868a0;
    --text-dim: #b0b0d0;
    --green: #059669;
    --shadow: 0 8px 32px rgba(99,102,241,0.1);
  }

  body {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    height: 100vh;
    overflow: hidden;
    transition: background 0.3s, color 0.3s;
    /* Remove default electron drag handle */
    -webkit-user-select: none;
    user-select: none;
  }

  /* Allow text selection in chat bubbles */
  .bubble { -webkit-user-select: text; user-select: text; }
  textarea { -webkit-user-select: text; user-select: text; }

  .shell { display: flex; height: 100vh; overflow: hidden; }

  /* SIDEBAR */
  .sidebar {
    width: 270px; min-width: 270px;
    background: var(--sidebar);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    transition: transform 0.3s cubic-bezier(.4,0,.2,1);
    z-index: 50;
    position: relative;
  }
  .sidebar::after {
    content: '';
    position: absolute; top: 0; right: 0;
    width: 1px; height: 100%;
    background: linear-gradient(180deg, transparent, var(--accent) 40%, var(--accent2) 60%, transparent);
    opacity: 0.3;
  }
  .sidebar.mobile-open { transform: translateX(0) !important; }

  .sidebar-header { padding: 22px 16px 14px; border-bottom: 1px solid var(--border); }

  .brand {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Cabinet Grotesk', sans-serif;
    font-size: 1.15rem; font-weight: 900;
    color: var(--text); letter-spacing: -0.5px;
    margin-bottom: 14px;
  }

  .brand-icon {
    width: 34px; height: 34px; border-radius: 10px;
    background: var(--grad1);
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
    box-shadow: 0 0 20px var(--accent-glow), 0 0 40px var(--accent2-glow);
    animation: iconPulse 3s ease-in-out infinite;
  }
  @keyframes iconPulse {
    0%,100% { box-shadow: 0 0 20px var(--accent-glow), 0 0 40px var(--accent2-glow); }
    50% { box-shadow: 0 0 30px rgba(99,102,241,0.5), 0 0 60px rgba(139,92,246,0.3); }
  }

  .brand-text {
    background: var(--grad1);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }

  .new-chat-btn {
    width: 100%; padding: 11px 14px;
    background: var(--grad1);
    border: none; border-radius: 12px;
    color: #fff;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 0.85rem; font-weight: 700;
    cursor: pointer;
    display: flex; align-items: center; gap: 8px; justify-content: center;
    transition: all 0.25s;
    box-shadow: 0 4px 20px var(--accent-glow);
    letter-spacing: 0.2px;
  }
  .new-chat-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(99,102,241,0.45); }
  .new-chat-btn:active { transform: translateY(0); }

  .sidebar-section {
    padding: 14px 16px 6px;
    font-size: 0.65rem; font-weight: 800;
    letter-spacing: 2px; color: var(--text-dim);
    text-transform: uppercase;
  }

  .history-list { flex: 1; overflow-y: auto; padding: 4px 8px 8px; }
  .history-list::-webkit-scrollbar { width: 3px; }
  .history-list::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

  .hist-item {
    padding: 9px 12px; border-radius: 10px;
    cursor: pointer; transition: all 0.15s;
    font-size: 0.82rem; color: var(--text-muted);
    display: flex; align-items: center; gap: 9px;
    margin-bottom: 2px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    position: relative;
  }
  .hist-item:hover { background: var(--surface2); color: var(--text); }
  .hist-item.active {
    background: linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1));
    color: var(--accent2);
    border: 1px solid rgba(99,102,241,0.2);
  }

  .hist-icon { font-size: 0.75rem; flex-shrink: 0; opacity: 0.6; }
  .hist-item.active .hist-icon { opacity: 1; }

  .sidebar-footer { padding: 12px; border-top: 1px solid var(--border); }

  .creator-card {
    background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(6,182,212,0.06));
    border: 1px solid rgba(99,102,241,0.2);
    border-radius: 12px; padding: 14px;
    position: relative; overflow: hidden;
  }
  .creator-card::before {
    content: '';
    position: absolute; top: -20px; right: -20px;
    width: 70px; height: 70px; border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.2), transparent);
  }
  .creator-label { font-size: 0.65rem; color: var(--text-muted); margin-bottom: 3px; letter-spacing: 0.5px; text-transform: uppercase; }
  .creator-name {
    font-family: 'Cabinet Grotesk', sans-serif;
    font-size: 1rem; font-weight: 900;
    background: var(--grad1);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .creator-role { font-size: 0.73rem; color: var(--text-muted); margin-top: 2px; }
  .creator-tag {
    display: inline-flex; align-items: center; gap: 4px;
    margin-top: 8px; padding: 3px 8px;
    border-radius: 20px;
    background: rgba(16,185,129,0.1);
    border: 1px solid rgba(16,185,129,0.2);
    font-size: 0.65rem; color: var(--green); font-weight: 700;
  }

  /* TOPBAR */
  .topbar {
    padding: 10px 16px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    background: rgba(6,6,16,0.85);
    backdrop-filter: blur(20px);
    position: sticky; top: 0; z-index: 10;
    transition: background 0.3s;
    gap: 8px;
    /* Electron drag region */
    -webkit-app-region: drag;
  }
  [data-theme="light"] .topbar { background: rgba(248,248,255,0.85); }
  .topbar-left { display: flex; align-items: center; gap: 8px; flex-shrink: 0; -webkit-app-region: no-drag; }
  .topbar-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; -webkit-app-region: no-drag; }
  .topbar-center { -webkit-app-region: drag; display: flex; align-items: center; gap: 8px; font-family: 'Cabinet Grotesk', sans-serif; font-size: 1rem; font-weight: 900; letter-spacing: -0.3px; flex: 1; justify-content: center; }

  .hamburger {
    display: none;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 8px; color: var(--text-muted);
    cursor: pointer; font-size: 1rem; padding: 6px 8px;
    transition: all 0.2s;
  }
  .hamburger:hover { color: var(--text); border-color: var(--accent); }

  .model-badge {
    display: flex; align-items: center; gap: 6px;
    padding: 6px 12px; border-radius: 20px;
    background: var(--surface2); border: 1px solid var(--border);
    font-size: 0.78rem; font-weight: 700;
    color: var(--text-muted); cursor: pointer;
    transition: all 0.2s; letter-spacing: 0.2px;
    white-space: nowrap;
  }
  .model-badge:hover { border-color: var(--accent); color: var(--accent2); background: var(--surface3); }

  .status-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--green); flex-shrink: 0;
    animation: pulse 2s infinite;
  }
  @keyframes pulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.5); }
    50%      { box-shadow: 0 0 0 5px rgba(16,185,129,0); }
  }

  .topbar-center-label {
    background: var(--grad1);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    white-space: nowrap;
  }

  .topbar-user-img {
    width: 40px; height: 40px; border-radius: 50%;
    object-fit: cover; object-position: center top;
    border: 2px solid var(--accent);
    box-shadow: 0 0 10px var(--accent-glow);
    flex-shrink: 0;
  }

  .avatar-placeholder {
    width: 40px; height: 40px; border-radius: 50%;
    background: var(--grad1);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem; font-weight: 800; color: #fff;
    border: 2px solid var(--accent);
    box-shadow: 0 0 10px var(--accent-glow);
    flex-shrink: 0;
  }

  .icon-btn {
    width: 34px; height: 34px; border-radius: 9px;
    background: var(--surface); border: 1px solid var(--border);
    color: var(--text-muted); cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.88rem; transition: all 0.2s;
  }
  .icon-btn:hover { background: var(--surface3); color: var(--text); border-color: var(--accent); transform: translateY(-1px); }

  .theme-btn {
    display: flex; align-items: center; gap: 6px;
    padding: 6px 12px; border-radius: 20px;
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--text-muted); cursor: pointer;
    font-size: 0.78rem; font-weight: 600;
    font-family: 'Plus Jakarta Sans', sans-serif;
    transition: all 0.2s; white-space: nowrap;
  }
  .theme-btn:hover { border-color: var(--accent2); color: var(--accent2); background: var(--surface3); }

  /* CHAT */
  .chat-area {
    flex: 1; overflow-y: auto;
    padding: 28px 24px;
    display: flex; flex-direction: column; gap: 22px;
    min-height: 0;
  }
  .chat-area::-webkit-scrollbar { width: 3px; }
  .chat-area::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

  .empty-state {
    flex: 1; display: flex; align-items: center; justify-content: center;
    flex-direction: column; gap: 10px;
    color: var(--text-dim); font-size: 0.85rem; opacity: 0.6;
    pointer-events: none; user-select: none;
  }
  .empty-state-icon { font-size: 2rem; opacity: 0.4; }

  .message { display: flex; gap: 12px; animation: fadeUp 0.35s cubic-bezier(.4,0,.2,1); }
  .message.user { flex-direction: row-reverse; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .avatar {
    width: 36px; height: 36px; border-radius: 11px;
    flex-shrink: 0; display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem; font-weight: 800;
  }
  .avatar.ai { background: var(--grad1); color: #fff; box-shadow: 0 0 16px var(--accent-glow); }
  .avatar.user {
    background: linear-gradient(135deg, rgba(6,182,212,0.2), rgba(99,102,241,0.2));
    color: var(--accent3); border: 1px solid rgba(6,182,212,0.3); font-size: 0.75rem;
  }

  .bubble {
    max-width: 70%; padding: 13px 18px; border-radius: 16px;
    font-size: 0.88rem; line-height: 1.75; white-space: pre-wrap;
  }
  .bubble.ai { background: var(--surface); border: 1px solid var(--border); color: var(--text); border-top-left-radius: 4px; box-shadow: var(--shadow); }
  .bubble.user { background: linear-gradient(135deg, rgba(99,102,241,0.18), rgba(139,92,246,0.12)); border: 1px solid rgba(99,102,241,0.25); color: var(--text); border-top-right-radius: 4px; }

  .typing { display: flex; gap: 5px; padding: 4px 0; align-items: center; }
  .typing span { width: 7px; height: 7px; border-radius: 50%; animation: bounce 1.3s infinite; }
  .typing span:nth-child(1) { background: var(--accent); }
  .typing span:nth-child(2) { animation-delay: 0.2s; background: var(--accent2); }
  .typing span:nth-child(3) { animation-delay: 0.4s; background: var(--accent3); }
  @keyframes bounce {
    0%,60%,100% { transform: translateY(0) scale(1); }
    30%          { transform: translateY(-7px) scale(1.1); }
  }

  /* INPUT */
  .input-area { padding: 14px 20px 18px; border-top: 1px solid var(--border); background: var(--bg); }

  .input-wrap {
    max-width: 780px; margin: 0 auto;
    background: var(--surface); border: 1.5px solid var(--border); border-radius: 18px;
    display: flex; align-items: flex-end; gap: 8px;
    padding: 10px 10px 10px 16px;
    transition: border-color 0.25s, box-shadow 0.25s;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  }
  .input-wrap:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow), 0 4px 20px rgba(0,0,0,0.2); }

  .input-wrap textarea {
    flex: 1; background: none; border: none; outline: none;
    color: var(--text); font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 0.9rem; line-height: 1.6;
    resize: none; max-height: 160px; min-height: 24px; padding: 2px 0;
    -webkit-user-select: text; user-select: text;
  }
  .input-wrap textarea::placeholder { color: var(--text-dim); }

  .send-btn {
    width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0;
    background: var(--grad1); border: none; color: #fff;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    font-size: 1rem; font-weight: 700; transition: all 0.2s;
    box-shadow: 0 4px 16px var(--accent-glow);
  }
  .send-btn:hover { transform: scale(1.08) translateY(-1px); box-shadow: 0 8px 24px rgba(99,102,241,0.45); }
  .send-btn:active { transform: scale(0.97); }
  .send-btn:disabled { opacity: 0.35; cursor: not-allowed; transform: none; box-shadow: none; }

  .input-footer { text-align: center; font-size: 0.68rem; color: var(--text-dim); margin-top: 8px; max-width: 780px; margin-left: auto; margin-right: auto; }

  .overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 40; backdrop-filter: blur(4px); }
  .overlay.show { display: block; }

  @media (max-width: 768px) {
    .sidebar {
      position: fixed; left: 0; top: 0;
      height: 100vh;
      transform: translateX(-100%);
      width: 78vw; min-width: unset; max-width: 290px;
    }
    .hamburger { display: flex !important; }
    .bubble { max-width: 86%; font-size: 0.84rem; padding: 10px 13px; }
    .chat-area { padding: 12px 10px; gap: 14px; }
    .input-area { padding: 8px 10px 12px; }
  }
`

const App = () => {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem('ahHistory') || '[]'))
  const [currentId, setCurrentId] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('ahTheme') || 'dark')
  const chatRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('ahTheme', theme)
  }, [theme])

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [messages, loading])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  const saveHistory = (msgs, title) => {
    setHistory(prev => {
      const updated = currentId
        ? prev.map(h => h.id === currentId ? { ...h, messages: msgs, title } : h)
        : [...prev, { id: Date.now().toString(), title, messages: msgs }]
      localStorage.setItem('ahHistory', JSON.stringify(updated))
      if (!currentId) setCurrentId(updated[updated.length - 1].id)
      return updated
    })
  }

  const askQuestion = async (q) => {
    const text = q || question.trim()
    if (!text || loading) return
    setQuestion('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'

    const userMsg = { role: 'user', text }
    const newMsgs = [...messages, userMsg]
    setMessages(newMsgs)
    setLoading(true)

    try {
      const payload = { contents: [{ parts: [{ text }] }] }
      let res = await fetch(URL, { method: 'POST', body: JSON.stringify(payload) })
      res = await res.json()
      const answer = res.candidates[0].content.parts[0].text
      const final = [...newMsgs, { role: 'ai', text: answer }]
      setMessages(final)
      saveHistory(final, text.length > 40 ? text.slice(0, 40) + '...' : text)
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: '⚠️ API error. Check your Gemini API key in src/constants.js' }])
    }
    setLoading(false)
    textareaRef.current?.focus()
  }

  const newChat = () => { setMessages([]); setCurrentId(null); setSidebarOpen(false) }

  const loadChat = (id) => {
    const item = history.find(h => h.id === id)
    if (!item) return
    setMessages(item.messages); setCurrentId(id); setSidebarOpen(false)
  }

  const deleteChat = (e, id) => {
    e.stopPropagation()
    const updated = history.filter(h => h.id !== id)
    setHistory(updated)
    localStorage.setItem('ahHistory', JSON.stringify(updated))
    if (currentId === id) newChat()
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askQuestion() }
  }

  const autoResize = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 160) + 'px'
  }

  return (
    <>
      <style>{styles}</style>
      <div className="shell">
        <div className={`overlay ${sidebarOpen ? 'show' : ''}`} onClick={() => setSidebarOpen(false)} />

        {/* SIDEBAR */}
        <aside className={`sidebar ${sidebarOpen ? 'mobile-open' : ''}`}>
          <div className="sidebar-header">
            <div className="brand">
              <div className="brand-icon">✦</div>
              <span className="brand-text">Abdul Haseeb</span>
            </div>
            <button className="new-chat-btn" onClick={newChat}>＋ New Chat</button>
          </div>

          <div className="sidebar-section">Recent Chats</div>
          <div className="history-list">
            {history.length === 0
              ? <div style={{ padding: '14px 16px', fontSize: '0.8rem', color: 'var(--text-dim)', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>💬</div>
                  No chats yet
                </div>
              : [...history].reverse().map(item => (
                <div
                  key={item.id}
                  className={`hist-item ${item.id === currentId ? 'active' : ''}`}
                  onClick={() => loadChat(item.id)}
                  style={{ justifyContent: 'space-between' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                    <span className="hist-icon">💬</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</span>
                  </div>
                  <button
                    onClick={(e) => deleteChat(e, item.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontSize: '0.75rem', flexShrink: 0, padding: '2px 4px', borderRadius: '4px', opacity: 0 }}
                    onMouseEnter={e => e.target.style.opacity = 1}
                    onMouseLeave={e => e.target.style.opacity = 0}
                  >✕</button>
                </div>
              ))
            }
          </div>

          <div className="sidebar-footer">
            <div className="creator-card">
              <div className="creator-label">Developed by</div>
              <div className="creator-name">Abdul Haseeb</div>
              <div className="creator-role">Full Stack Developer</div>
              <div className="creator-tag">⚡ Available for hire</div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

          {/* TOPBAR */}
          <div className="topbar">
            <div className="topbar-left">
              <button className="hamburger" onClick={() => setSidebarOpen(o => !o)}>☰</button>
              <div className="model-badge">
                <span className="status-dot" />
                <span>Gemini API</span>
              </div>
            </div>

            <div className="topbar-center">
              {userimg
                ? <img src={userimg} alt="Abdul Haseeb" className="topbar-user-img" />
                : <div className="avatar-placeholder">AH</div>
              }
              <span className="topbar-center-label">Abdul Haseeb AI</span>
            </div>

            <div className="topbar-right">
              <button className="theme-btn" onClick={toggleTheme}>
                {theme === 'dark' ? '☀️' : '🌙'}
                <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
              <button className="icon-btn" onClick={newChat} title="New chat">🗑</button>
            </div>
          </div>

          {/* CHAT AREA */}
          <div className="chat-area" ref={chatRef}>
            {messages.length === 0 && !loading && (
              <div className="empty-state">
                <div className="empty-state-icon">✦</div>
                <span>Ask me anything…</span>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.role}`}>
                <div className={`avatar ${msg.role}`}>{msg.role === 'ai' ? '✦' : 'AH'}</div>
                <div className={`bubble ${msg.role}`}>{msg.text}</div>
              </div>
            ))}
            {loading && (
              <div className="message ai">
                <div className="avatar ai">✦</div>
                <div className="bubble ai">
                  <div className="typing"><span /><span /><span /></div>
                </div>
              </div>
            )}
          </div>

          {/* INPUT */}
          <div className="input-area">
            <div className="input-wrap">
              <textarea
                ref={textareaRef}
                value={question}
                onChange={e => { setQuestion(e.target.value); autoResize() }}
                onKeyDown={handleKey}
                placeholder="Ask Abdul Haseeb AI anything…"
                rows={1}
              />
              <button className="send-btn" onClick={() => askQuestion()} disabled={loading || !question.trim()}>
                ➤
              </button>
            </div>
            <div className="input-footer">Abdul Haseeb AI · Powered by Gemini · Desktop App by Abdul Haseeb</div>
          </div>

        </main>
      </div>
    </>
  )
}

export default App
