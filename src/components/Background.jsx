import { useState } from 'react';

const PARTICLE_COUNT = 15;

function makeParticle() {
  const r = Math.random;
  return {
    left: `${r() * 100}%`,
    animationDuration: `${9 + r() * 11}s`,
    animationDelay: `${-r() * 20}s`,
    width: `${1 + r() * 2}px`,
    height: `${1 + r() * 2}px`,
    background: r() > 0.5 ? 'var(--accent-blue)' : r() > 0.5 ? 'var(--accent-purple)' : 'var(--accent-cyan)',
  };
}

// Fixed backdrop: grid, three floating orbs and 15 drifting particles.
export default function Background() {
  const [particles] = useState(() => Array.from({ length: PARTICLE_COUNT }, makeParticle));

  return (
    <div className="bg-canvas">
      <div className="bg-grid" />
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      {particles.map((style, i) => (
        <div key={i} className="particle" style={style} />
      ))}
    </div>
  );
}
