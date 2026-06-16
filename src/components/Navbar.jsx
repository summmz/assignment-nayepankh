import React, { useState } from 'react';
import { NAV_LINKS } from '../data/constants';
import { BtnPrimary } from './Shared';
import useActiveSection from '../hooks/useActiveSection';

const SECTION_IDS = ['home', 'causes', 'how', 'impact', 'testimonials', 'ai-chat', 'volunteer'];

export default function Navbar({ dark, toggleDark, t, openDonate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  const navBg = dark
    ? 'rgba(17,17,17,0.94)'
    : 'rgba(255,255,255,0.94)';

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav className="np-navbar" style={{
        position: 'sticky', top: 0, zIndex: 200,
        background: navBg,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${t.border}`,
        padding: '0 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 60,
        transition: 'background 0.2s',
      }}>
        {/* Logo */}
        <a href="#home" style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: '1.25rem', color: '#1D6F42',
          textDecoration: 'none',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          🌿 NayePankh
        </a>

        {/* Desktop links */}
        <ul style={{
          display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center',
        }} className="np-desktop-nav">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  position: 'relative',
                  textDecoration: 'none',
                  fontSize: '0.875rem', fontWeight: 500,
                  color: active === link.href.slice(1) ? '#1D6F42' : t.textMuted,
                  transition: 'color 0.2s',
                }}
                className="np-nav-link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={toggleDark}
            title={dark ? 'Light mode' : 'Dark mode'}
            style={{
              background: 'none',
              border: `1px solid ${t.border}`,
              borderRadius: 999, width: 36, height: 36,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', fontSize: '1rem',
              color: t.textMuted, transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#1D6F42'; e.currentTarget.style.color = '#1D6F42'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.textMuted; }}
          >
            {dark ? '☀️' : '🌙'}
          </button>

          <BtnPrimary onClick={openDonate} style={{ padding: '8px 20px', fontSize: '0.85rem' }} className="np-donate-btn">
            Donate
          </BtnPrimary>

          {/* Hamburger — visible only on mobile via CSS */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="np-hamburger"
            style={{
              display: 'none',
              background: 'none', border: 'none',
              cursor: 'pointer', fontSize: '1.4rem',
              color: t.text, padding: 4,
            }}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile drawer overlay */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(4px)',
        zIndex: 198,
        opacity: mobileOpen ? 1 : 0,
        pointerEvents: mobileOpen ? 'auto' : 'none',
        transition: 'opacity 0.3s ease',
      }} onClick={closeMobile} />

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: '80%', maxWidth: 300,
        background: t.white,
        padding: '5rem 2rem 2rem',
        display: 'flex', flexDirection: 'column', gap: '0.8rem',
        zIndex: 199,
        boxShadow: t.shadowLg,
        transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
      }}>
        <button
          onClick={closeMobile}
          style={{
            position: 'absolute', top: 12, right: 20,
            background: 'none', border: 'none', fontSize: '1.8rem',
            color: t.text, cursor: 'pointer'
          }}
        >✕</button>

        {NAV_LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMobile}
            style={{
              textDecoration: 'none',
              color: active === link.href.slice(1) ? '#1D6F42' : t.text,
              fontSize: '1.2rem', fontWeight: 600,
              padding: '0.8rem 0',
              borderBottom: `1px solid ${t.border}`,
              transition: 'all 0.2s',
              opacity: mobileOpen ? 1 : 0,
              transform: mobileOpen ? 'translateX(0)' : 'translateX(20px)',
              transitionDelay: `${i * 0.05}s`,
            }}
          >
            {link.label}
          </a>
        ))}

        <div style={{ marginTop: 'auto' }}>
          <BtnPrimary onClick={() => { closeMobile(); openDonate(); }} style={{ width: '100%', justifyContent: 'center' }}>
            💚 Donate
          </BtnPrimary>
        </div>
      </div>

      <style>{`
        .np-nav-link::after {
          content: '';
          position: absolute; bottom: -2px; left: 0; right: 0;
          height: 2px; background: #1D6F42;
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.25s ease;
        }
        .np-nav-link:hover { color: #1D6F42 !important; }
        .np-nav-link:hover::after { transform: scaleX(1); }

        @media (max-width: 850px) {
          .np-desktop-nav { display: none !important; }
          .np-hamburger  { display: block !important; }
          .np-donate-btn { display: none !important; }
          .np-navbar     { padding: 0 1rem !important; }
        }

        @media (max-width: 400px) {
          .np-navbar { padding: 0 0.75rem !important; }
        }
      `}</style>
    </>
  );
}
