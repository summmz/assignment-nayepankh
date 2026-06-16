import React, { useState, useRef, useEffect } from 'react';
import { AI_SYSTEM_PROMPT, QUICK_PROMPTS, AI_FEATURES } from '../data/constants';
import { SectionHeader } from './Shared';

export default function AiChat({ t }) {
  const [messages, setMessages] = useState([{
    role: 'bot',
    text: "Namaste! 🙏 I'm Pankh, NayePankh Foundation's AI assistant. Ask me anything about our programs, how to volunteer, or how we're creating impact across India!",
  }]);
  const [input, setInput]     = useState('');
  const [typing, setTyping]   = useState(false);
  const [history, setHistory] = useState([]);

  const msgEndRef     = useRef(null);
  const inputRef      = useRef(null);


  // Only auto-scroll when NEW messages arrive or typing starts
  // (prevents page jumping to AI section on load, especially in Strict Mode)
  useEffect(() => {
    if (messages.length > 1 || typing) {
      msgEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, typing]);

  const send = async (text) => {
    const userText = (text || input).trim();
    if (!userText || typing) return;

    setInput('');
    setMessages(m => [...m, { role: 'user', text: userText }]);
    const newHistory = [...history, { role: 'user', content: userText }];
    setHistory(newHistory);
    setTyping(true);

    try {
      const apiKey = process.env.REACT_APP_ANTHROPIC_API_KEY;

      if (!apiKey) {
        throw new Error('NO_KEY');
      }

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: AI_SYSTEM_PROMPT,
          messages: newHistory,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error?.message || `API error ${res.status}`);
      }

      const data  = await res.json();
      const reply = data.content?.[0]?.text || "Sorry, I couldn't respond right now. Please try again!";
      setHistory(h => [...h, { role: 'assistant', content: reply }]);
      setMessages(m => [...m, { role: 'bot', text: reply }]);
    } catch (err) {
      let errorMsg = 'Oops, something went wrong. Please try again.';

      if (err.message === 'NO_KEY') {
        errorMsg = '⚠️ API key not set. Add REACT_APP_ANTHROPIC_API_KEY to your .env file and restart the server.';
      } else if (err.message?.includes('401')) {
        errorMsg = '⚠️ Invalid API key. Please check your REACT_APP_ANTHROPIC_API_KEY in the .env file.';
      } else if (err.message?.includes('429')) {
        errorMsg = '⚠️ Rate limit reached. Please wait a moment and try again.';
      }

      setMessages(m => [...m, { role: 'bot', text: errorMsg }]);
    } finally {
      setTyping(false);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  };

  return (
    <section id="ai-chat" style={{ padding: '5rem 2rem', background: t.surface }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeader
          tag="Powered by AI"
          title="Ask our AI assistant"
          sub="Get instant answers about NayePankh — programs, volunteering, or how to get involved."
          t={t}
        />

        <div
          style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '4rem', alignItems: 'start' }}
          className="np-chat-grid"
        >
          {/* ── Chatbox ── */}
          <div style={{
            background: t.white, border: `1px solid ${t.border}`,
            borderRadius: 12, overflow: 'hidden', boxShadow: t.shadow,
          }}>
            {/* Header */}
            <div style={{
              background: '#1D6F42', color: 'white',
              padding: '0.9rem 1.25rem',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.1rem',
              }}>🤖</div>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Pankh AI</div>
                <div style={{ fontSize: '0.73rem', opacity: 0.8 }}>NayePankh virtual assistant · Powered by Claude</div>
              </div>
              <div style={{
                width: 8, height: 8, background: '#4ade80', borderRadius: '50%',
                marginLeft: 'auto',
                boxShadow: '0 0 0 2px rgba(74,222,128,0.3)',
                animation: 'pulse-dot 2s infinite',
              }} />
            </div>

            {/* Messages */}
            <div className="np-chat-messages" style={{
              height: 320, overflowY: 'auto',
              padding: '1.1rem',
              display: 'flex', flexDirection: 'column', gap: 9,
              background: t.surface,
            }}>
              {messages.map((m, i) => (
                <div key={i} style={{
                  maxWidth: '82%', padding: '9px 13px',
                  borderRadius: 16, fontSize: '0.86rem', lineHeight: 1.5,
                  animation: 'fadein 0.2s ease',
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  background: m.role === 'user' ? '#1D6F42' : t.white,
                  color:      m.role === 'user' ? 'white'   : t.text,
                  border: m.role === 'user' ? 'none' : `1px solid ${t.border}`,
                  borderBottomRightRadius: m.role === 'user' ? 4 : 16,
                  borderBottomLeftRadius:  m.role === 'bot'  ? 4 : 16,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}>
                  {m.text}
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div style={{
                  maxWidth: '82%', padding: '10px 14px',
                  borderRadius: 16, borderBottomLeftRadius: 4,
                  alignSelf: 'flex-start',
                  background: t.white, border: `1px solid ${t.border}`,
                  display: 'flex', gap: 4, alignItems: 'center',
                }}>
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <span key={i} style={{
                      width: 6, height: 6, background: t.textFaint,
                      borderRadius: '50%', display: 'inline-block',
                      animation: `bounce-dot 1.2s ${delay}s infinite`,
                    }} />
                  ))}
                </div>
              )}
              <div ref={msgEndRef} />
            </div>

            {/* Quick prompts */}
            <div style={{
              padding: '8px 12px 4px',
              display: 'flex', gap: 6, flexWrap: 'wrap',
              borderTop: `1px solid ${t.border}`,
            }}>
              {QUICK_PROMPTS.map(q => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  disabled={typing}
                  style={{
                    background: t.greenLight, color: '#1D6F42',
                    border: '1px solid rgba(29,111,66,0.2)',
                    borderRadius: 999, padding: '5px 11px',
                    fontSize: '0.75rem', fontWeight: 600,
                    cursor: typing ? 'not-allowed' : 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    transition: 'all 0.2s',
                    opacity: typing ? 0.5 : 1,
                  }}
                  onMouseEnter={e => { if (!typing) { e.currentTarget.style.background = '#1D6F42'; e.currentTarget.style.color = 'white'; } }}
                  onMouseLeave={e => { e.currentTarget.style.background = t.greenLight; e.currentTarget.style.color = '#1D6F42'; }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input row */}
            <div style={{
              display: 'flex', gap: 8, padding: '10px 12px',
              borderTop: `1px solid ${t.border}`, background: t.white,
            }}>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) send(); }}
                placeholder="Ask me anything..."
                disabled={typing}
                style={{
                  flex: 1, border: `1.5px solid ${t.border}`,
                  borderRadius: 999, padding: '8px 16px',
                  fontSize: '0.875rem', outline: 'none',
                  fontFamily: 'Inter, sans-serif',
                  color: t.text, background: t.surface,
                  transition: 'border-color 0.2s',
                }}
                onFocus={e  => { e.target.style.borderColor = '#1D6F42'; }}
                onBlur={e   => { e.target.style.borderColor = t.border; }}
              />
              <button
                onClick={() => send()}
                disabled={typing}
                style={{
                  background: '#1D6F42', color: 'white',
                  border: 'none', width: 36, height: 36,
                  borderRadius: '50%',
                  cursor: typing ? 'not-allowed' : 'pointer',
                  fontSize: '0.9rem', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, opacity: typing ? 0.5 : 1,
                }}
                onMouseEnter={e => { if (!typing) e.currentTarget.style.transform = 'scale(1.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
              >
                ➤
              </button>
            </div>
          </div>

          {/* ── Info panel ── */}
          <div>
            <h3 style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: '1.6rem', marginBottom: '0.75rem', color: t.text,
            }}>
              AI that knows our mission
            </h3>
            <p style={{ fontSize: '0.95rem', color: t.textMuted, marginBottom: '1.75rem' }}>
              Pankh AI is built on Claude and is deeply familiar with NayePankh's programs and
              values — giving you accurate, helpful answers instantly.
            </p>

            <div className="np-ai-features">
              {AI_FEATURES.map(f => (
                <div
                  key={f.heading}
                  className="np-ai-feature-card"
                  style={{
                    display: 'flex', gap: 12, marginBottom: '1rem',
                    padding: '1rem', background: t.white,
                    borderRadius: 8, border: `1px solid ${t.border}`,
                    transition: 'box-shadow 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = t.shadow; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ fontSize: '1.4rem', flexShrink: 0 }}>{f.icon}</div>
                  <div>
                    <h5 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 2, color: t.text }}>
                      {f.heading}
                    </h5>
                    <p style={{ fontSize: '0.82rem', color: t.textMuted, margin: 0 }}>{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { 
          .np-chat-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; } 
        }
        @media (max-width: 640px) {
          .np-chat-messages { height: 380px !important; }
          .np-ai-features { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
          .np-ai-feature-card { margin-bottom: 0 !important; padding: 0.75rem !important; }
        }
      `}</style>
    </section>
  );
}
