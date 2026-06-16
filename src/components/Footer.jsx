import React from 'react';
import { SOCIALS, FOOTER_COLS } from '../data/constants';

export default function Footer({ openDonate }) {
  return (
    <footer style={{
      background: '#0e0e0e',
      color: 'rgba(255,255,255,0.75)',
      padding: '3.5rem 2rem 1.5rem',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* ── Grid ── */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}
          className="np-footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: '1.25rem', color: 'white',
              display: 'flex', alignItems: 'center', gap: 8,
              marginBottom: '0.75rem',
            }}>
              🌿 NayePankh Foundation
            </div>
            <p style={{
              fontSize: '0.83rem', color: 'rgba(255,255,255,0.45)',
              maxWidth: 220, lineHeight: 1.6,
            }}>
              Giving new wings to underprivileged people across India, one life at a time.
            </p>

            {/* Socials */}
            <div style={{ display: 'flex', gap: 10, marginTop: '1.25rem' }}>
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.9rem', textDecoration: 'none',
                    color: 'rgba(255,255,255,0.6)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = '#1D6F42';
                    e.currentTarget.style.borderColor = '#1D6F42';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map(col => (
            <div key={col.heading}>
              <h4 style={{
                color: 'white', fontSize: '0.85rem',
                fontWeight: 600, marginBottom: '1rem',
              }}>
                {col.heading}
              </h4>
              <ul style={{ listStyle: 'none' }}>
                {col.links.map(link => (
                  <li key={link.label} style={{ marginBottom: '0.5rem' }}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={link.href === '#donate'
                        ? e => { e.preventDefault(); openDonate(); }
                        : undefined
                      }
                      style={{
                        color: 'rgba(255,255,255,0.5)',
                        textDecoration: 'none',
                        fontSize: '0.83rem',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'white'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="np-footer-bottom" style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '1.5rem',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
        }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>
            © 2025 NayePankh Foundation — Made with ❤️ ~Sumit
          </p>
          <div className="np-footer-badges" style={{ display: 'flex', gap: 8 }}>
            {['🏛️ UP Govt. Reg.', '📋 80G', '✅ 12A'].map(badge => (
              <span key={badge} style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 999, padding: '3px 10px',
                fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)',
                fontWeight: 500,
              }}>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .np-footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .np-footer-grid > div:first-child {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 640px) {
          .np-footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
