import React, { useState, useEffect } from 'react';
import { DONATE_AMOUNTS } from '../data/constants';
import { BtnPrimary } from './Shared';

export default function DonateModal({ open, onClose, showToast, t }) {
  const [selected, setSelected] = useState('500');
  const [custom, setCustom] = useState('');

  /* Close on Escape */
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  const handleDonate = () => {
    const amount = custom || selected;
    if (!amount || parseInt(amount) < 1) {
      showToast('Please select or enter a donation amount.');
      return;
    }
    onClose();
    showToast(`💚 Thank you! Redirecting to payment for ₹${parseInt(amount).toLocaleString('en-IN')}...`);
    setTimeout(() => window.open('https://nayepankh.com', '_blank'), 1200);
  };

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0, zIndex: 500,
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div className="np-donate-modal" style={{
        background: t.white, borderRadius: 16,
        padding: '2.25rem', maxWidth: 460, width: '100%',
        position: 'relative',
        animation: 'modal-in 0.25s ease',
        boxShadow: t.shadowLg, color: t.text,
      }}>
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 14, right: 16,
            background: t.surface, border: `1px solid ${t.border}`,
            borderRadius: 999, width: 30, height: 30,
            cursor: 'pointer', fontSize: '0.9rem', color: t.textMuted,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          ✕
        </button>

        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💚</div>
        <h3 style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: '1.5rem', marginBottom: '0.5rem',
        }}>
          Support NayePankh
        </h3>
        <p style={{ fontSize: '0.9rem', color: t.textMuted, marginBottom: '1.5rem' }}>
          Your donation directly funds free food, education, and supplies for underprivileged
          communities. Every rupee counts.
        </p>

        {/* Preset amounts */}
        <div className="np-donate-amounts" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8, marginBottom: '1.25rem',
        }}>
          {DONATE_AMOUNTS.map(a => {
            const isSelected = selected === a && !custom;
            return (
              <button
                key={a}
                onClick={() => { setSelected(a); setCustom(''); }}
                style={{
                  border: `1.5px solid ${isSelected ? '#1D6F42' : t.border}`,
                  borderRadius: 8, padding: 10, textAlign: 'center',
                  cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem',
                  background: isSelected ? t.greenLight : t.white,
                  color: isSelected ? '#1D6F42' : t.text,
                  fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (!isSelected) { e.currentTarget.style.borderColor = '#1D6F42'; e.currentTarget.style.color = '#1D6F42'; } }}
                onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.text; } }}
              >
                ₹{parseInt(a).toLocaleString('en-IN')}
              </button>
            );
          })}
        </div>

        {/* Custom amount */}
        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: 5, color: t.text }}>
            Or enter custom amount (₹)
          </label>
          <input
            type="number"
            placeholder="e.g. 1500"
            min="1"
            value={custom}
            onChange={e => { setCustom(e.target.value); setSelected(''); }}
            style={{
              width: '100%', border: `1.5px solid ${t.border}`,
              borderRadius: 8, padding: '10px 14px',
              fontSize: '0.9rem', fontFamily: 'Inter, sans-serif',
              outline: 'none', color: t.text, background: t.white,
              transition: 'border-color 0.2s',
            }}
            onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
            onBlur={e => { e.target.style.borderColor = t.border; }}
          />
        </div>

        <BtnPrimary onClick={handleDonate} style={{ width: '100%', justifyContent: 'center' }}>
          Donate Now →
        </BtnPrimary>

        <p style={{ fontSize: '0.78rem', color: t.textFaint, marginTop: '1rem', textAlign: 'center' }}>
          🔒 Secure payment · 80G tax exemption · Funds go directly to programs
        </p>
      </div>
      <style>{`
        @media (max-width: 480px) {
          .np-donate-modal { padding: 1.5rem !important; }
        }
        @media (max-width: 360px) {
          .np-donate-amounts { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
