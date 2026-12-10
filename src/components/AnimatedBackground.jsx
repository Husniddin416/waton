import React, { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const STAR_COUNT = Math.min(180, Math.max(90, Math.floor((width * height) / 10000)));
    const starColors = ['#ffffff', '#dbeafe', '#e0e7ff', '#fef3c7', '#bae6fd'];

    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      baseAlpha: Math.random() * 0.65 + 0.25,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      phase: Math.random() * Math.PI * 2,
      driftX: (Math.random() - 0.5) * 0.12,
      driftY: (Math.random() - 0.5) * 0.12,
      color: starColors[Math.floor(Math.random() * starColors.length)]
    }));

    // Swirling accretion disk particles around the black hole
    const DISK_PARTICLES = 90;
    const diskColors = [
      'rgba(251, 191, 36, ',   // warm gold
      'rgba(249, 115, 22, ',   // cosmic orange
      'rgba(129, 140, 248, ',  // indigo
      'rgba(56, 189, 248, ',   // cyan
      'rgba(236, 72, 153, '    // magenta
    ];

    const diskParticles = Array.from({ length: DISK_PARTICLES }, (_, i) => ({
      angle: (i / DISK_PARTICLES) * Math.PI * 2 + Math.random() * 0.5,
      radiusRatio: 1.18 + Math.random() * 1.75,
      speed: (0.004 + Math.random() * 0.008) * (1.5 / (1 + Math.random())),
      size: Math.random() * 2.2 + 0.9,
      alpha: Math.random() * 0.55 + 0.35,
      color: diskColors[i % diskColors.length]
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let tick = 0;

    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      // Black hole center gently floats
      const baseRadius = Math.min(width, height) * 0.11;
      const bhRadius = Math.max(46, Math.min(88, baseRadius));
      const cx = width * 0.5 + (prefersReduced ? 0 : Math.sin(tick * 0.004) * 28);
      const cy = height * 0.44 + (prefersReduced ? 0 : Math.cos(tick * 0.003) * 18);

      // 1. Twinkling Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReduced) {
          s.x += s.driftX;
          s.y += s.driftY;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;
        }

        const twinkle = prefersReduced
          ? 1
          : 0.55 + 0.45 * Math.sin(tick * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * twinkle * (isLight ? 0.35 : 1);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = isLight ? '#4f46e5' : s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle sparkle cross on larger stars
        if (s.r > 1.5 && !isLight && twinkle > 0.85) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 2.4, s.y);
          ctx.lineTo(s.x + s.r * 2.4, s.y);
          ctx.moveTo(s.x, s.y - s.r * 2.4);
          ctx.lineTo(s.x, s.y + s.r * 2.4);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Outer Gravitational Lensing Glow
      const outerGlow = ctx.createRadialGradient(cx, cy, bhRadius * 0.9, cx, cy, bhRadius * 3.8);
      if (isLight) {
        outerGlow.addColorStop(0, 'rgba(99, 102, 241, 0.2)');
        outerGlow.addColorStop(0.45, 'rgba(56, 189, 248, 0.1)');
        outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        outerGlow.addColorStop(0, 'rgba(251, 146, 60, 0.35)');
        outerGlow.addColorStop(0.28, 'rgba(99, 102, 241, 0.26)');
        outerGlow.addColorStop(0.6, 'rgba(139, 92, 246, 0.1)');
        outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, bhRadius * 3.8, 0, Math.PI * 2);
      ctx.fill();

      // Tilt angle for the accretion disk
      const diskTilt = 0.34;
      const diskRot = -0.22;

      // 3. Back half of accretion disk (behind event horizon)
      for (let i = 0; i < diskParticles.length; i++) {
        const p = diskParticles[i];
        if (!prefersReduced) {
          p.angle += p.speed;
        }
        const sinA = Math.sin(p.angle);
        if (sinA >= 0) continue; // front half drawn after black hole core

        const rx = bhRadius * p.radiusRatio;
        const ry = rx * diskTilt;
        const lx = Math.cos(p.angle) * rx;
        const ly = sinA * ry;

        const px = cx + lx * Math.cos(diskRot) - ly * Math.sin(diskRot);
        const py = cy + lx * Math.sin(diskRot) + ly * Math.cos(diskRot);

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${(p.alpha * (isLight ? 0.35 : 0.75)).toFixed(2)})`;
        ctx.fill();
      }

      // 4. Photon Ring + Event Horizon (Black Hole Core)
      ctx.save();
      // Glowing photon ring
      ctx.beginPath();
      ctx.arc(cx, cy, bhRadius * 1.05, 0, Math.PI * 2);
      ctx.strokeStyle = isLight ? 'rgba(99, 102, 241, 0.45)' : 'rgba(251, 191, 36, 0.75)';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = isLight ? '#6366f1' : '#f59e0b';
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.restore();

      // Pure black center (Event Horizon)
      const coreGrad = ctx.createRadialGradient(cx, cy, bhRadius * 0.2, cx, cy, bhRadius);
      if (isLight) {
        coreGrad.addColorStop(0, 'rgba(15, 23, 42, 0.88)');
        coreGrad.addColorStop(0.85, 'rgba(30, 41, 59, 0.8)');
        coreGrad.addColorStop(1, 'rgba(99, 102, 241, 0.35)');
      } else {
        coreGrad.addColorStop(0, '#000000');
        coreGrad.addColorStop(0.82, '#02040a');
        coreGrad.addColorStop(1, 'rgba(251, 146, 60, 0.25)');
      }
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, bhRadius, 0, Math.PI * 2);
      ctx.fill();

      // 5. Front half of accretion disk (sweeping in front of the black hole)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(diskRot);
      // Soft glowing ellipse band
      ctx.beginPath();
      ctx.ellipse(0, 0, bhRadius * 2.15, bhRadius * 2.15 * diskTilt, 0, 0, Math.PI);
      ctx.strokeStyle = isLight ? 'rgba(99, 102, 241, 0.22)' : 'rgba(251, 191, 36, 0.26)';
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, bhRadius * 1.55, bhRadius * 1.55 * diskTilt, 0, 0, Math.PI);
      ctx.strokeStyle = isLight ? 'rgba(56, 189, 248, 0.22)' : 'rgba(129, 140, 248, 0.3)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < diskParticles.length; i++) {
        const p = diskParticles[i];
        const sinA = Math.sin(p.angle);
        if (sinA < 0) continue;

        const rx = bhRadius * p.radiusRatio;
        const ry = rx * diskTilt;
        const lx = Math.cos(p.angle) * rx;
        const ly = sinA * ry;

        const px = cx + lx * Math.cos(diskRot) - ly * Math.sin(diskRot);
        const py = cy + lx * Math.sin(diskRot) + ly * Math.cos(diskRot);

        ctx.beginPath();
        ctx.arc(px, py, p.size * 1.15, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${(p.alpha * (isLight ? 0.45 : 0.95)).toFixed(2)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      <canvas ref={canvasRef} className="bg-canvas" />
    </div>
  );
}
