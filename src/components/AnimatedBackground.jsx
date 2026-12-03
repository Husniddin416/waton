import React from 'react';

const PARTICLES = [
  { left: '8%', top: '18%', size: 4, delay: '0s', duration: '14s' },
  { left: '16%', top: '72%', size: 3, delay: '2s', duration: '18s' },
  { left: '24%', top: '38%', size: 5, delay: '4s', duration: '16s' },
  { left: '34%', top: '82%', size: 3, delay: '1s', duration: '20s' },
  { left: '45%', top: '22%', size: 4, delay: '3s', duration: '15s' },
  { left: '54%', top: '65%', size: 5, delay: '5s', duration: '19s' },
  { left: '63%', top: '15%', size: 3, delay: '2.5s', duration: '17s' },
  { left: '72%', top: '78%', size: 4, delay: '0.5s', duration: '21s' },
  { left: '82%', top: '32%', size: 5, delay: '3.5s', duration: '15s' },
  { left: '90%', top: '60%', size: 3, delay: '1.5s', duration: '18s' },
  { left: '12%', top: '50%', size: 3, delay: '6s', duration: '22s' },
  { left: '78%', top: '12%', size: 4, delay: '4.5s', duration: '16s' }
];

export default function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      <div className="bg-particles">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="bg-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration
            }}
          />
        ))}
      </div>
    </div>
  );
}
