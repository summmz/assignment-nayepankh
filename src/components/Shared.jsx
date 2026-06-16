import React from 'react';

/* ── LiveDot ──────────────────────────────────────── */
export const LiveDot = () => (
  <span style={{
    width: 5, height: 5, background: '#1D6F42', borderRadius: '50%',
    display: 'inline-block', animation: 'pulse-dot 1.5s infinite',
    flexShrink: 0,
  }} />
);

/* ── LiveBadge ────────────────────────────────────── */
export const LiveBadge = ({ label = 'Active' }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', gap: 4,
    background: '#E8F5EE', color: '#1D6F42',
    fontSize: '0.68rem', fontWeight: 700,
    padding: '3px 8px', borderRadius: 999,
    marginLeft: 'auto', flexShrink: 0,
  }}>
    <LiveDot /> {label}
  </span>
);

/* ── BtnPrimary ───────────────────────────────────── */
export const BtnPrimary = ({ children, onClick, style = {}, disabled = false, type = 'button' }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    style={{
      background: '#1D6F42', color: 'white',
      padding: '13px 28px', borderRadius: 999,
      fontWeight: 600, fontSize: '0.95rem',
      border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'all 0.2s',
      display: 'inline-flex', alignItems: 'center', gap: 6,
      boxShadow: '0 4px 16px rgba(29,111,66,0.3)',
      fontFamily: 'Inter, sans-serif',
      opacity: disabled ? 0.7 : 1,
      ...style,
    }}
    onMouseEnter={e => { if (!disabled) e.currentTarget.style.background = '#2d8a55'; }}
    onMouseLeave={e => { e.currentTarget.style.background = '#1D6F42'; }}
  >
    {children}
  </button>
);

/* ── BtnOutline ───────────────────────────────────── */
export const BtnOutline = ({ children, onClick, style = {} }) => (
  <button
    onClick={onClick}
    style={{
      border: '1.5px solid #1D6F42', color: '#1D6F42',
      padding: '13px 28px', borderRadius: 999,
      fontWeight: 600, fontSize: '0.95rem',
      background: 'transparent', cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: 'Inter, sans-serif',
      ...style,
    }}
    onMouseEnter={e => { e.currentTarget.style.background = '#E8F5EE'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
  >
    {children}
  </button>
);

/* ── SectionHeader ────────────────────────────────── */
export const SectionHeader = ({ tag, title, sub, t, center = false }) => (
  <div style={{ marginBottom: '3rem', textAlign: center ? 'center' : 'left' }}>
    <div style={{
      fontSize: '0.75rem', fontWeight: 700,
      textTransform: 'uppercase', letterSpacing: '0.1em',
      color: '#1D6F42', marginBottom: '0.4rem',
    }}>
      {tag}
    </div>
    <h2 style={{
      fontFamily: "'Instrument Serif', serif",
      fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
      marginBottom: '0.6rem', color: t.text,
    }}>
      {title}
    </h2>
    {sub && (
      <p style={{
        fontSize: '0.975rem', color: t.textMuted,
        maxWidth: 520, margin: center ? '0 auto' : undefined,
      }}>
        {sub}
      </p>
    )}
  </div>
);

/* ── Toast ────────────────────────────────────────── */
export const Toast = ({ msg, visible, t }) => {
  if (!visible) return null;
  return (
    <div className="np-toast" style={{
      position: 'fixed', bottom: '1.5rem', left: '50%',
      transform: 'translateX(-50%)',
      background: t.text, color: t.white,
      padding: '10px 22px', borderRadius: 999,
      fontSize: '0.875rem', fontWeight: 500,
      zIndex: 999, pointerEvents: 'none',
      animation: 'toast-in 0.3s ease',
      whiteSpace: 'nowrap',
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    }}>
      {msg}
    </div>
  );
};

/* ── ScrollTopButton ──────────────────────────────── */
export const ScrollTopButton = ({ visible }) => {
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Back to top"
      style={{
        position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 300,
        width: 42, height: 42, borderRadius: '50%',
        background: '#1D6F42', color: 'white',
        border: 'none', cursor: 'pointer', fontSize: '1.1rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 16px rgba(29,111,66,0.4)',
        animation: 'scroll-top-in 0.3s ease',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
    >
      ↑
    </button>
  );
};
