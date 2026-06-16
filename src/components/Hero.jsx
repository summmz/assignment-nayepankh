import React from 'react';
import { INITIATIVES } from '../data/constants';
import { BtnPrimary, BtnOutline, LiveBadge } from './Shared';

const HERO_STATS = [
  ['2L+', 'People helped'],
  ['UP', 'Govt. registered'],
  ['Kanpur', '& Ghaziabad'],
  ['80G', 'Tax exempt'],
];

const BADGES = ['🏛️ UP Govt. Registered', '📋 80G Certified', '✅ 12A Certified'];

export default function Hero({ t, dark, openDonate }) {
  const scrollToVolunteer = () =>
    document.getElementById('volunteer')?.scrollIntoView({ behavior: 'smooth' });

  const heroBg = dark
    ? 'linear-gradient(135deg, #0d1f13 0%, #111111 65%)'
    : 'linear-gradient(135deg, #edf7f1 0%, #ffffff 65%)';

  return (
    <section id="home" className="np-hero-section" style={{
      minHeight: 'calc(100vh - 60px)',
      display: 'flex', alignItems: 'center',
      background: heroBg,
      padding: '5rem clamp(1rem, 4vw, 2rem) 4rem',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background blobs */}
      <div style={{
        position: 'absolute', top: -100, right: -100,
        width: 600, height: 600,
        background: 'radial-gradient(circle, rgba(29,111,66,0.09) 0%, transparent 65%)',
        borderRadius: '50%', pointerEvents: 'none',
        animation: 'drift 20s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute', bottom: -60, left: -60,
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 65%)',
        borderRadius: '50%', pointerEvents: 'none',
        animation: 'drift-reverse 15s ease-in-out infinite'
      }} />

      <div style={{
        maxWidth: 1100, margin: '0 auto', width: '100%',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '4rem', alignItems: 'center',
      }} className="np-hero-grid">

        {/* ── Left ── */}
        <div>
          {/* Eyebrow */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: t.greenLight, color: '#1D6F42',
            fontSize: '0.75rem', fontWeight: 700,
            letterSpacing: '0.07em', textTransform: 'uppercase',
            padding: '5px 14px', borderRadius: 999,
            marginBottom: '1.25rem',
          }}>
            <span style={{
              width: 6, height: 6, background: '#1D6F42', borderRadius: '50%',
              animation: 'pulse-dot 1.8s infinite',
            }} />
            Uplifting Underprivileged Communities
          </div>

          <h1 style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
            lineHeight: 1.15, marginBottom: '1.25rem',
            color: t.text,
          }}>
            Giving{' '}
            <em style={{ color: '#1D6F42', fontStyle: 'italic' }}>wings</em>
            {' '}to every young dream
          </h1>

          <p style={{
            fontSize: '1rem', color: t.textMuted,
            marginBottom: '1.5rem', maxWidth: 480,
          }}>
            NayePankh Foundation is a UP Govt. registered NGO — one of India's biggest
            student-led organizations — working to uplift underprivileged communities through
            free food, education, clothes, and essential supplies.
          </p>

          {/* Badges */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            {BADGES.map(b => (
              <span key={b} style={{
                background: t.surface, border: `1px solid ${t.border}`,
                borderRadius: 999, padding: '4px 12px',
                fontSize: '0.78rem', fontWeight: 500, color: t.textMuted,
              }}>
                {b}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="np-cta-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <BtnPrimary onClick={scrollToVolunteer}>Volunteer with us →</BtnPrimary>
            <BtnOutline onClick={openDonate}>💚 Donate</BtnOutline>
          </div>

          {/* Stats */}
          <div className="np-hero-stats" style={{
            display: 'flex', gap: '2rem', flexWrap: 'wrap',
            paddingTop: '2rem', borderTop: `1px solid ${t.border}`,
          }}>
            {HERO_STATS.map(([num, label]) => (
              <div key={label} style={{
                textAlign: 'center', transition: 'transform 0.3s ease', cursor: 'default'
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; }}
              >
                <span style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: '2.1rem', color: '#1D6F42',
                  display: 'block', lineHeight: 1,
                  textShadow: '0 2px 10px rgba(29,111,66,0.1)'
                }}>
                  {num}
                </span>
                <span style={{ fontSize: '0.75rem', color: t.textFaint, marginTop: 4, display: 'block', fontWeight: 500 }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right card ── */}
        <div className="np-hero-visual" style={{
          background: t.white, border: `1px solid ${t.border}`,
          borderRadius: 20, padding: '1.75rem',
          boxShadow: t.shadowLg,
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'perspective(1000px) rotateY(-5deg) rotateX(2deg)';
            e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.18)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
            e.currentTarget.style.boxShadow = t.shadowLg;
          }}
        >
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            marginBottom: '1.25rem', paddingBottom: '1rem',
            borderBottom: `1px solid ${t.border}`,
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: '50%',
              background: t.greenLight,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.25rem',
              animation: 'pulse-soft 2s infinite'
            }}>🌱</div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: t.text }}>Live Initiatives</div>
              <div style={{ fontSize: '0.78rem', color: t.textFaint }}>Currently active programs</div>
            </div>
          </div>

          {INITIATIVES.map((init, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '11px 12px', margin: '0 -12px',
              borderRadius: 10,
              cursor: 'pointer',
              transition: 'all 0.2s',
              borderBottom: (i < INITIATIVES.length - 1 && !dark) ? `1px solid ${t.border}` : 'none',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.background = t.greenLight;
                e.currentTarget.style.transform = 'translateX(6px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: t.greenLight,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.95rem', flexShrink: 0,
                boxShadow: '0 2px 8px rgba(29,111,66,0.1)'
              }}>
                {init.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.86rem', color: t.text }}>{init.title}</div>
                <div style={{ fontSize: '0.74rem', color: t.textFaint }}>{init.sub}</div>
              </div>
              <LiveBadge label={init.badge} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes drift {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, 20px) scale(1.1); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes drift-reverse {
          0% { transform: translate(0, 0) scale(1.1); }
          50% { transform: translate(-40px, -15px) scale(0.9); }
          100% { transform: translate(0, 0) scale(1.1); }
        }
        @keyframes pulse-soft {
          0% { box-shadow: 0 0 0 0 rgba(29,111,66,0.2); }
          70% { box-shadow: 0 0 0 10px rgba(29,111,66,0); }
          100% { box-shadow: 0 0 0 0 rgba(29,111,66,0); }
        }

        @media (max-width: 900px) {
          .np-hero-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .np-hero-visual { max-width: 480px; margin: 0 auto; }
        }
        @media (max-width: 640px) {
          .np-hero-section { min-height: auto !important; padding-top: 3.5rem !important; }
          .np-hero-visual  { display: none !important; }
          .np-hero-stats   { gap: 1.25rem !important; }
          .np-hero-grid    { gap: 1.5rem !important; }
        }
        @media (max-width: 400px) {
          .np-hero-section { padding-top: 3rem !important; padding-bottom: 2.5rem !important; }
        }
        @media (max-height: 500px) and (orientation: landscape) {
          .np-hero-section { min-height: auto !important; padding: 2rem 1.25rem !important; }
          .np-hero-visual  { display: none !important; }
        }
      `}</style>
    </section>
  );
}
