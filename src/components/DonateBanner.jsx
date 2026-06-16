import React from 'react';

export default function DonateBanner({ openDonate }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #155232, #1D6F42)',
      color: 'white', padding: '4rem 2rem', textAlign: 'center',
    }}>
      <h2 style={{
        fontFamily: "'Instrument Serif', serif",
        fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
        marginBottom: '0.75rem',
      }}>
        Make a difference today
      </h2>
      <p style={{
        color: 'rgba(255,255,255,0.75)',
        marginBottom: '1.75rem', maxWidth: 460,
        margin: '0 auto 1.75rem',
      }}>
        Your contribution directly funds free food, education, and essential supplies.
        All donations are 80G tax exempt.
      </p>
      <button
        onClick={openDonate}
        style={{
          background: 'white', color: '#1D6F42',
          padding: '13px 32px', borderRadius: 999,
          fontWeight: 700, fontSize: '0.95rem',
          border: 'none', cursor: 'pointer',
          transition: 'all 0.2s',
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontFamily: 'Inter, sans-serif',
          boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = '#E8F5EE'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'white'; }}
      >
        💚 Donate Now
      </button>
    </div>
  );
}
