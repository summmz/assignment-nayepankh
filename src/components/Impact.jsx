import React from 'react';
import { IMPACT } from '../data/constants';

export default function Impact() {
  return (
    <section id="impact" style={{ padding: '5rem 2rem', background: '#1D6F42', color: 'white' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="np-impact-header" style={{ marginBottom: '3rem' }}>
          <div style={{
            fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.1em', color: 'rgba(255,255,255,0.6)', marginBottom: '0.4rem',
          }}>
            Our numbers
          </div>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            marginBottom: '0.6rem',
          }}>
            Impact at a glance
          </h2>
          <p style={{ fontSize: '0.975rem', color: 'rgba(255,255,255,0.7)', maxWidth: 520 }}>
            Every number represents a life touched, a meal served, or a future changed.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1.25rem',
        }}>
          {IMPACT.map(item => (
            <div
              key={item.num}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: 12, padding: '1.5rem', textAlign: 'center',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: '2.6rem', color: 'white',
                display: 'block', lineHeight: 1,
              }}>
                {item.num}
              </span>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.72)', marginTop: 6 }}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #impact { padding: 3rem 1.5rem !important; }
          #impact h2 { text-align: center; }
          #impact p { text-align: center; max-width: 100% !important; margin-left: auto; margin-right: auto; }
          #impact .np-impact-header { text-align: center; }
        }
      `}</style>
    </section>
  );
}
