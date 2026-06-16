import React, { useState, useRef, useEffect } from 'react';
import { STEPS } from '../data/constants';
import { SectionHeader } from './Shared';

function StepCard({ s, t, index, isActive, onClick }) {
  const isDark = t.white === '#000000';

  const icons = ['📝', '🤝', '🎓', '🌱'];

  return (
    <div
      onClick={() => onClick(index)}
      style={{
        textAlign: 'center', position: 'relative', cursor: 'pointer',
        transition: 'transform 0.3s ease',
        transform: isActive ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      {/* Number circle */}
      <div style={{
        width: 58, height: 58, borderRadius: '50%',
        background: isActive ? '#1D6F42' : t.surface,
        border: isActive
          ? '2px solid #1D6F42'
          : `2px solid ${isDark ? 'rgba(29,111,66,0.3)' : '#c8e6d3'}`,
        color: isActive ? '#fff' : '#1D6F42',
        fontWeight: 700, fontSize: '1.3rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 0.75rem',
        boxShadow: isActive
          ? '0 6px 24px rgba(29,111,66,0.45)'
          : isDark ? '0 2px 12px rgba(0,0,0,0.4)' : '0 2px 12px rgba(29,111,66,0.1)',
        transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        position: 'relative', zIndex: 1,
      }}>
        {s.n}
      </div>

      {/* Icon */}
      <div style={{
        fontSize: '1.4rem', marginBottom: '0.5rem',
        opacity: isActive ? 1 : 0.5,
        transition: 'opacity 0.3s, transform 0.3s',
        transform: isActive ? 'scale(1.2)' : 'scale(1)',
      }}>{icons[index]}</div>

      <h4 style={{
        fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem',
        color: isActive ? '#1D6F42' : t.text,
        transition: 'color 0.3s',
      }}>
        {s.heading}
      </h4>

      {/* Expandable body */}
      <div style={{
        overflow: 'hidden',
        maxHeight: isActive ? '120px' : '0px',
        transition: 'max-height 0.4s ease',
      }}>
        <p style={{
          fontSize: '0.875rem', color: t.textMuted, lineHeight: 1.6,
          padding: '0.5rem 0.25rem 0',
        }}>{s.body}</p>
      </div>

      {/* Active indicator dot */}
      <div style={{
        width: 6, height: 6, borderRadius: '50%',
        background: isActive ? '#1D6F42' : 'transparent',
        margin: '0.6rem auto 0',
        transition: 'background 0.3s',
        boxShadow: isActive ? '0 0 8px rgba(29,111,66,0.6)' : 'none',
      }} />
    </div>
  );
}

export default function HowItWorks({ t }) {
  const [activeStep, setActiveStep] = useState(0);
  const isDark = t.white === '#000000';
  const timerRef = useRef(null);

  // Auto-advance steps
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActiveStep(prev => (prev + 1) % STEPS.length);
    }, 3000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleStepClick = (i) => {
    clearInterval(timerRef.current);
    setActiveStep(i);
    // Restart auto-advance after manual click
    timerRef.current = setInterval(() => {
      setActiveStep(prev => (prev + 1) % STEPS.length);
    }, 3000);
  };

  return (
    <section id="how" style={{ padding: '5rem 2rem', background: t.white }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeader
          tag="How it works"
          title="Getting involved is simple"
          sub="From signing up to creating real impact — here's the process."
          t={t}
        />

        {/* Step progress bar */}
        <div className="np-steps-progress" style={{
          display: 'flex', gap: 8, marginBottom: '3rem',
          padding: '0 0.5rem',
        }}>
          {STEPS.map((_, i) => (
            <button
              key={i}
              onClick={() => handleStepClick(i)}
              style={{
                flex: 1, height: 4, borderRadius: 999, border: 'none', cursor: 'pointer',
                background: i <= activeStep ? '#1D6F42' : isDark ? 'rgba(255,255,255,0.1)' : '#e0e7e3',
                transition: 'background 0.4s ease',
                padding: 0,
              }}
            />
          ))}
        </div>

        {/* Steps grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
          position: 'relative',
        }} className="np-steps-grid">

          {/* Connecting line */}
          <div className="np-steps-line" style={{
            position: 'absolute', top: 29, left: '10%', right: '10%',
            height: 2,
            background: isDark
              ? 'linear-gradient(to right, rgba(29,111,66,0.6), rgba(29,111,66,0.15))'
              : 'linear-gradient(to right, #1D6F42, #E8F5EE)',
            pointerEvents: 'none', zIndex: 0,
          }} />

          {/* Active progress fill */}
          <div className="np-steps-line" style={{
            position: 'absolute', top: 29, left: '10%',
            width: `${(activeStep / (STEPS.length - 1)) * 80}%`,
            height: 2,
            background: '#1D6F42',
            boxShadow: '0 0 8px rgba(29,111,66,0.5)',
            pointerEvents: 'none', zIndex: 1,
            transition: 'width 0.5s ease',
          }} />

          {STEPS.map((s, i) => (
            <StepCard
              key={s.n}
              s={s}
              t={t}
              index={i}
              isActive={i === activeStep}
              onClick={handleStepClick}
            />
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a
            href="#volunteer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#1D6F42', color: '#fff',
              padding: '14px 32px', borderRadius: 999,
              fontWeight: 600, fontSize: '0.95rem',
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(29,111,66,0.35)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(29,111,66,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(29,111,66,0.35)'; }}
          >
            Start your volunteer journey →
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .np-steps-grid { grid-template-columns: 1fr 1fr !important; }
          .np-steps-line { display: none; }
        }
      `}</style>
    </section>
  );
}
