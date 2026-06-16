import { useMemo, useRef, useEffect } from 'react';

const COUNT = 20;
const AVOID_RADIUS = 140;
const REPEL_FORCE = 12;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export default function Fireflies({ dark }) {
  const elRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef(null);

  const particles = useMemo(() =>
    Array.from({ length: COUNT }, () => ({
      x: randomBetween(5, 95),
      y: randomBetween(5, 95),
      vx: 0, vy: 0,
      phase: randomBetween(0, 6),
      size: randomBetween(3, 7),
      glowDur: randomBetween(8, 16),
      glowDelay: randomBetween(0, 10),
      driftAmpX: randomBetween(-60, 60),
      driftAmpY: randomBetween(-60, 60),
    })),
  []);

  useEffect(() => {
    const onMove = (e) => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    const onLeave = () => { mouseRef.current = { x: -9999, y: -9999 }; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const nodes = elRef.current?.children;
    if (!nodes) return;

    const tick = () => {
      const m = mouseRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const node = nodes[i];
        if (!node) continue;

        const px = (p.x / 100) * vw;
        const py = (p.y / 100) * vh;
        const dx = px - m.x;
        const dy = py - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < AVOID_RADIUS && dist > 0) {
          const force = (AVOID_RADIUS - dist) / AVOID_RADIUS * REPEL_FORCE;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * force * 0.15;
          p.vy += Math.sin(angle) * force * 0.15;
        }

        p.vx *= 0.92;
        p.vy *= 0.92;

        const t = Date.now() / 1000 + p.phase;
        p.vx += Math.sin(t * 0.5) * p.driftAmpX * 0.0001;
        p.vy += Math.cos(t * 0.7) * p.driftAmpY * 0.0001;

        const edgePull = 0.03;
        if (p.x < 5) p.vx += edgePull;
        if (p.x > 95) p.vx -= edgePull;
        if (p.y < 5) p.vy += edgePull;
        if (p.y > 95) p.vy -= edgePull;

        p.x = Math.max(1, Math.min(99, p.x + p.vx));
        p.y = Math.max(1, Math.min(99, p.y + p.vy));

        node.style.left = `${p.x}%`;
        node.style.top = `${p.y}%`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [particles]);

  const colors = useMemo(() =>
    particles.map(() => {
      if (dark) {
        const b = Math.floor(randomBetween(180, 230));
        const g = Math.floor(randomBetween(200, 245));
        return `${b},${g},200`;
      }
      const r = Math.floor(randomBetween(240, 255));
      const g = Math.floor(randomBetween(180, 220));
      return `${r},${g},60`;
    }),
  [dark, particles]);

  const glowColors = useMemo(() =>
    particles.map((p, i) => {
      const c = colors[i];
      if (dark) return c;
      const [r, g] = c.split(',');
      return `${Math.floor(Number(r) * 0.5)},${Math.floor(Number(g) * 0.4)},30`;
    }),
  [colors, particles, dark]);

  return (
    <div ref={elRef} style={{
      position: 'fixed', inset: 0, zIndex: 1,
      pointerEvents: 'none', overflow: 'hidden',
    }}>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(${colors[i]},0.85) 0%, rgba(${colors[i]},0) 70%)`,
            boxShadow: `0 0 ${p.size * 6}px ${p.size * 2}px rgba(${glowColors[i]},0.3)`,
            animation: `firefly-glow-${i} ${p.glowDur}s ${p.glowDelay}s ease-in-out infinite alternate`,
            willChange: 'left, top',
          }}
        />
      ))}
      <style>{`
        ${particles.map((p, i) => `
          @keyframes firefly-glow-${i} {
            0%   { opacity: 0; box-shadow: 0 0 ${p.size * 2}px ${p.size}px rgba(${glowColors[i]},0.05); }
            20%  { opacity: 0.7; }
            50%  { opacity: 1; box-shadow: 0 0 ${p.size * 8}px ${p.size * 3}px rgba(${glowColors[i]},0.45); }
            80%  { opacity: 0.4; }
            100% { opacity: 0; box-shadow: 0 0 ${p.size * 2}px ${p.size}px rgba(${glowColors[i]},0.03); }
          }
        `).join('')}
      `}</style>
    </div>
  );
}
