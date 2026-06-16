import React, { useRef } from 'react';
import { CAUSES } from '../data/constants';
import { SectionHeader } from './Shared';
import useIntersection from '../hooks/useIntersection';

function CauseCard({ cause, t, onClick }) {
  const ref = useRef(null);
  const inView = useIntersection(ref, { threshold: 0.3 });

  return (
    <div
      ref={ref}
      onClick={() => onClick(cause)}
      className="np-cause-card"
      style={{
        background: t.white, border: `1px solid ${t.border}`,
        borderRadius: 16, padding: '1.75rem',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        position: 'relative', overflow: 'hidden'
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = t.shadowLg;
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.borderColor = '#1D6F42';
        const link = e.currentTarget.querySelector('.card-link');
        if (link) {
          link.style.opacity = '1'; 
          link.style.transform = 'translateY(0)';
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = t.border;
        const link = e.currentTarget.querySelector('.card-link');
        if (link) {
          link.style.opacity = '0'; 
          link.style.transform = 'translateY(5px)';
        }
      }}
    >
      <div style={{
        fontSize: '2.5rem', marginBottom: '1.25rem',
        background: t.greenLight, width: 60, height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 12,
      }}>{cause.icon}</div>

      <div style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: '0.6rem', color: t.text }}>
        {cause.title}
      </div>

      <p style={{
        fontSize: '0.9rem', color: t.textMuted, lineHeight: 1.6,
        marginBottom: '1.5rem', flex: 1
      }}>
        {cause.desc}
      </p>

      <div style={{ marginTop: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: t.textFaint, marginBottom: 8 }}>
          <span style={{ fontWeight: 600 }}>Achievement</span>
          <span style={{ fontWeight: 700, color: '#1D6F42' }}>{inView ? cause.pct : 0}%</span>
        </div>
        <div style={{ background: t.greenLight, borderRadius: 999, height: 6, overflow: 'hidden', marginBottom: '1rem' }}>
          <div style={{
            background: '#1D6F42', height: '100%', borderRadius: 999,
            width: inView ? `${cause.pct}%` : '0%',
            transition: 'width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            boxShadow: '0 0 10px rgba(29,111,66,0.2)'
          }} />
        </div>

        <div
          className="card-link"
          style={{
            fontSize: '0.85rem', fontWeight: 600, color: '#1D6F42',
            display: 'flex', alignItems: 'center', gap: 4,
            opacity: 0, transform: 'translateY(5px)', transition: 'all 0.3s'
          }}
        >
          Learn more about impact <span>→</span>
        </div>
      </div>
    </div>
  );
}

export default function Causes({ t, openDonate, onCauseClick }) {
  return (
    <section id="causes" style={{ padding: '5rem 2rem', background: t.surface }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeader
          tag="What we do"
          title="Our core initiatives"
          sub="Every program is designed to create lasting, measurable impact — not just short-term relief."
          t={t}
        />
        <div className="np-causes-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.25rem',
        }}>
          {CAUSES.map(c => (
            <CauseCard 
              key={c.title} 
              cause={c} 
              t={t} 
              onClick={(cause) => onCauseClick(cause)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
