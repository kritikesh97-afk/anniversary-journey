import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = ['\u2764\ufe0f', '\ud83c\udf38', '\u2728'];
let particleUid = 0;

export default function ParticleCanvas() {
  const [particles, setParticles] = useState([]);
  const containerRef = useRef(null);

  const spawnBurst = useCallback((clientX, clientY) => {
    const count = 12;
    const created = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 60 + Math.random() * 90;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 40;
      particleUid += 1;
      return {
        id: `p-${particleUid}-${Date.now()}`,
        x: clientX,
        y: clientY,
        tx,
        ty,
        glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        size: 14 + Math.random() * 14,
      };
    });

    setParticles((prev) => [...prev, ...created]);

    const ids = created.map((p) => p.id);
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !ids.includes(p.id)));
    }, 1050);
  }, []);

  useEffect(() => {
    const handleWindowPointerDown = (event) => {
      spawnBurst(event.clientX, event.clientY);
    };
    window.addEventListener('pointerdown', handleWindowPointerDown);
    return () => window.removeEventListener('pointerdown', handleWindowPointerDown);
  }, [spawnBurst]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-40 pointer-events-none"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute select-none animate-petalBurst"
          style={{
            left: p.x,
            top: p.y,
            fontSize: p.size,
            '--tx': `${p.tx}px`,
            '--ty': `${p.ty}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          {p.glyph}
        </span>
      ))}
    </div>
  );
}
