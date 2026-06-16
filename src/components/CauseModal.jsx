import React, { useEffect } from 'react';
import { BtnPrimary } from './Shared';

export default function CauseModal({ open, onClose, cause, t, openDonate }) {
  // Lock background scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open || !cause) return null;

  // Detect dark mode by checking if the white colour is dark
  const isDark = t.white === '#000000';

  const handleSupport = () => {
    onClose();
    setTimeout(() => openDonate && openDonate(), 200);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1.5rem', opacity: open ? 1 : 0, transition: 'opacity 0.3s',
      pointerEvents: open ? 'auto' : 'none',
    }} onClick={onClose}>

      {/* Outer glow ring — visible in dark mode */}
      {isDark && (
        <div style={{
          position: 'absolute',
          width: 'min(660px, calc(100% - 2rem))',
          borderRadius: 28,
          padding: 2,
          background: 'linear-gradient(135deg, rgba(29,111,66,0.7) 0%, rgba(29,111,66,0.15) 50%, rgba(29,111,66,0.5) 100%)',
          boxShadow: '0 0 40px rgba(29,111,66,0.35), 0 0 80px rgba(29,111,66,0.15)',
          pointerEvents: 'none',
          zIndex: 0,
          // Approximate modal height — content-driven
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          height: 'auto', minHeight: 420,
        }} />
      )}

      <div
        style={{
          background: t.white,
          borderRadius: 24,
          border: isDark
            ? '1.5px solid rgba(29,111,66,0.6)'
            : '1.5px solid rgba(29,111,66,0.15)',
          width: '100%', maxWidth: 600,
          overflow: 'hidden', position: 'relative', zIndex: 1,
          padding: '2rem', boxShadow: isDark
            ? '0 20px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(29,111,66,0.2)'
            : '0 20px 80px rgba(0,0,0,0.18)',
          animation: 'modal-in 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Subtle green corner accent in dark mode */}
        {isDark && (
          <div style={{
            position: 'absolute', top: 0, right: 0,
            width: 120, height: 120,
            background: 'radial-gradient(circle at top right, rgba(29,111,66,0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
        )}

        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 16, right: 16,
            background: t.surface, border: `1px solid ${t.border}`,
            width: 34, height: 34, borderRadius: '50%',
            cursor: 'pointer', fontSize: '1rem', color: t.text,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s', zIndex: 2,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#1D6F42'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.border = '1px solid #1D6F42'; }}
          onMouseLeave={e => { e.currentTarget.style.background = t.surface; e.currentTarget.style.color = t.text; e.currentTarget.style.border = `1px solid ${t.border}`; }}
        >✕</button>

        <div style={{
          fontSize: '2.5rem', marginBottom: '1rem',
          background: t.greenLight, width: 72, height: 72,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: 16, boxShadow: isDark
            ? '0 8px 24px rgba(29,111,66,0.25)'
            : '0 8px 24px rgba(29,111,66,0.1)',
        }}>{cause.icon}</div>

        <h2 style={{ fontSize: '1.7rem', fontFamily: "'Instrument Serif', serif", color: t.text, marginBottom: '0.6rem' }}>
          {cause.title}
        </h2>

        <div style={{
          display: 'inline-block', background: t.greenLight, color: '#1D6F42',
          padding: '4px 14px', borderRadius: 999, fontSize: '0.85rem', fontWeight: 700,
          marginBottom: '1rem',
        }}>
          {cause.details.metric}
        </div>

        <p style={{ fontSize: '0.95rem', color: t.textMuted, lineHeight: 1.55, marginBottom: '1.25rem' }}>
          {cause.details.longDesc}
        </p>

        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: t.textFaint, marginBottom: '0.75rem' }}>
            Key Highlights
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="modal-highlights">
            {cause.details.highlights.map((h, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'start' }}>
                <span style={{ color: '#1D6F42', fontSize: '1rem', flexShrink: 0 }}>✦</span>
                <span style={{ fontSize: '0.85rem', color: t.text, fontWeight: 500 }}>{h}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          borderTop: `1px solid ${t.border}`, paddingTop: '1.25rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          gap: '1rem', flexWrap: 'wrap',
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: t.textFaint }}>Fundraising Goal Achievement</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1D6F42' }}>{cause.pct}% Completed</div>
          </div>
          <BtnPrimary onClick={handleSupport}>
            Support this initiative
          </BtnPrimary>
        </div>
      </div>

      <style>{`
        .modal-highlights { grid-template-columns: 1fr 1fr; }
        @media (max-width: 600px) {
          .modal-highlights { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
