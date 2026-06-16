import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/constants';
import { SectionHeader } from './Shared';

function TestimonialCard({ tm, t, index }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 40) + 12);
  const [hovered, setHovered] = useState(false);
  const isDark = t.white === '#111111';

  const handleLike = (e) => {
    e.stopPropagation();
    if (!liked) {
      setLiked(true);
      setLikeCount(c => c + 1);
    } else {
      setLiked(false);
      setLikeCount(c => c - 1);
    }
  };

  const tagColors = [
    { bg: 'rgba(29,111,66,0.12)', color: '#1D6F42' },
    { bg: 'rgba(79,70,229,0.12)', color: '#4F46E5' },
    { bg: 'rgba(245,158,11,0.12)', color: '#D97706' },
  ];
  const tag = tagColors[index % tagColors.length];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: t.white,
        border: hovered
          ? `1.5px solid ${isDark ? 'rgba(29,111,66,0.5)' : '#1D6F42'}`
          : `1.5px solid ${t.border}`,
        borderRadius: 16, padding: '1.5rem',
        position: 'relative', overflow: 'hidden',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered
          ? isDark
            ? '0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(29,111,66,0.2)'
            : '0 16px 48px rgba(29,111,66,0.15)'
          : 'none',
        transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        cursor: 'default',
        animationDelay: `${index * 0.1}s`,
      }}
    >
      {/* Glow on hover */}
      {isDark && hovered && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at top left, rgba(29,111,66,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
      )}

      {/* Decorative quote mark */}
      <div style={{
        position: 'absolute', top: 10, left: 14,
        fontFamily: "'Instrument Serif', serif",
        fontSize: '5rem', lineHeight: 1,
        color: hovered ? 'rgba(29,111,66,0.2)' : t.greenLight,
        transition: 'color 0.3s',
        pointerEvents: 'none', zIndex: 0,
      }}>"</div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Stars */}
        <div style={{ color: '#f59e0b', fontSize: '0.85rem', marginBottom: '0.4rem', letterSpacing: 2 }}>
          {'★'.repeat(tm.stars)}
        </div>

        {/* Quote text */}
        <p style={{
          fontSize: '0.9rem', color: t.textMuted,
          lineHeight: 1.65, marginBottom: '1.25rem', marginTop: '1.25rem',
        }}>
          {tm.text}
        </p>

        {/* Author row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: t.greenLight,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem',
              border: `2px solid ${hovered ? '#1D6F42' : t.border}`,
              transition: 'border-color 0.3s',
            }}>
              {tm.avatar}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.875rem', color: t.text }}>{tm.name}</div>
              <div style={{ fontSize: '0.75rem', color: t.textFaint }}>{tm.role}</div>
            </div>
          </div>

          {/* Like button */}
          <button
            onClick={handleLike}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              background: liked ? 'rgba(239,68,68,0.1)' : t.surface,
              border: liked ? '1.5px solid rgba(239,68,68,0.4)' : `1.5px solid ${t.border}`,
              borderRadius: 999, padding: '5px 12px',
              cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
              color: liked ? '#EF4444' : t.textMuted,
              transition: 'all 0.25s ease',
              transform: liked ? 'scale(1.05)' : 'scale(1)',
            }}
            onMouseEnter={e => !liked && (e.currentTarget.style.borderColor = '#EF4444')}
            onMouseLeave={e => !liked && (e.currentTarget.style.borderColor = t.border)}
          >
            <span style={{ fontSize: '0.9rem', transition: 'transform 0.2s', transform: liked ? 'scale(1.3)' : 'scale(1)', display: 'inline-block' }}>
              {liked ? '❤️' : '🤍'}
            </span>
            {likeCount}
          </button>
        </div>

        {/* Tag */}
        <div style={{
          display: 'inline-block',
          background: tag.bg, color: tag.color,
          fontSize: '0.72rem', fontWeight: 600,
          padding: '3px 10px', borderRadius: 999,
          marginTop: '1rem',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(4px)',
          transition: 'opacity 0.3s, transform 0.3s',
        }}>
          {tm.role.split('·')[0].trim()}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials({ t }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Volunteer', 'Intern', 'Community'];

  const isDark = t.white === '#111111';

  return (
    <section id="testimonials" style={{ padding: '5rem 2rem', background: t.surface }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeader
          tag="Stories"
          title="Lives we've touched"
          sub="Hear from volunteers and beneficiaries who've been part of our journey."
          t={t}
        />

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: 8, marginBottom: '2rem', flexWrap: 'wrap' }}>
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: '7px 18px', borderRadius: 999, border: 'none', cursor: 'pointer',
                fontWeight: 600, fontSize: '0.85rem',
                background: activeFilter === f ? '#1D6F42' : t.white,
                color: activeFilter === f ? '#fff' : t.textMuted,
                border: activeFilter === f ? '1.5px solid #1D6F42' : `1.5px solid ${t.border}`,
                transition: 'all 0.25s ease',
                boxShadow: activeFilter === f ? '0 4px 14px rgba(29,111,66,0.3)' : 'none',
              }}
              onMouseEnter={e => activeFilter !== f && (e.currentTarget.style.borderColor = '#1D6F42')}
              onMouseLeave={e => activeFilter !== f && (e.currentTarget.style.borderColor = t.border)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {TESTIMONIALS.map((tm, i) => (
            <TestimonialCard key={i} tm={tm} t={t} index={i} />
          ))}
        </div>

        {/* Share your story CTA */}
        <div style={{
          marginTop: '3rem', textAlign: 'center',
          padding: '2rem',
          background: isDark
            ? 'linear-gradient(135deg, rgba(29,111,66,0.12) 0%, rgba(29,111,66,0.05) 100%)'
            : 'linear-gradient(135deg, #E8F5EE 0%, #f0faf4 100%)',
          borderRadius: 20,
          border: isDark ? '1px solid rgba(29,111,66,0.25)' : '1px solid #c8e6d3',
        }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✨</div>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.4rem', color: t.text, marginBottom: '0.5rem' }}>
            Have a story to share?
          </h3>
          <p style={{ fontSize: '0.9rem', color: t.textMuted, marginBottom: '1.25rem' }}>
            Your experience could inspire hundreds of others to make a difference.
          </p>
          <a
            href="mailto:contact@nayepankh.com?subject=My Story with NayePankh"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: '#1D6F42', color: '#fff',
              padding: '10px 24px', borderRadius: 999,
              fontWeight: 600, fontSize: '0.9rem',
              textDecoration: 'none',
              boxShadow: '0 4px 16px rgba(29,111,66,0.35)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(29,111,66,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(29,111,66,0.35)'; }}
          >
            Share your story →
          </a>
        </div>
      </div>
    </section>
  );
}
