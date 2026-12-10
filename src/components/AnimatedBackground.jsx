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

    const getBhRadius = (w, h) => Math.max(82, Math.min(165, Math.min(w, h) * 0.21));

    // Spawn stars strictly outside the black hole's outer halo zone
    const spawnOuterStar = (w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.48;
      const minDist = getBhRadius(w, h) * 2.45;
      let x = Math.random() * w;
      let y = Math.random() * h;

      for (let attempt = 0; attempt < 15; attempt++) {
        const dx = x - cx;
        const dy = y - cy;
        if (Math.sqrt(dx * dx + dy * dy) >= minDist) break;
        x = Math.random() * w;
        y = Math.random() * h;
      }

      const starColors = ['#ffffff', '#fef3c7', '#fde68a', '#dbeafe', '#bae6fd'];
      return {
        x,
        y,
        r: Math.random() * 1.9 + 0.5,
        baseAlpha: Math.random() * 0.65 + 0.3,
        twinkleSpeed: Math.random() * 0.04 + 0.015,
        phase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.14,
        driftY: (Math.random() - 0.5) * 0.14,
        color: starColors[Math.floor(Math.random() * starColors.length)]
      };
    };

    const STAR_COUNT = Math.min(180, Math.max(95, Math.floor((width * height) / 9500)));
    const stars = Array.from({ length: STAR_COUNT }, () => spawnOuterStar(width, height));

    // Luminous plasma streaks for the horizontal accretion disk & lensing halo
    const DISK_PARTICLES = 150;
    const diskColors = [
      'rgba(255, 247, 214, ', // bright cream white
      'rgba(253, 224, 71, ',  // luminous gold
      'rgba(251, 146, 60, ',  // warm orange
      'rgba(245, 158, 11, ',  // amber
      'rgba(254, 215, 170, '  // soft peach glow
    ];

    const diskParticles = Array.from({ length: DISK_PARTICLES }, (_, i) => ({
      angle: (i / DISK_PARTICLES) * Math.PI * 2 + Math.random() * 0.4,
      radiusRatio: 1.18 + Math.random() * 2.15,
      speed: (0.008 + Math.random() * 0.012) * (1.7 / (1 + Math.random() * 0.7)),
      arcLen: 0.08 + Math.random() * 0.18,
      width: Math.random() * 2.5 + 1.0,
      alpha: Math.random() * 0.55 + 0.35,
      color: diskColors[i % diskColors.length]
    }));

    // Vertical lensing halo particles (curving over top & bottom)
    const LENS_PARTICLES = 60;
    const lensParticles = Array.from({ length: LENS_PARTICLES }, (_, i) => ({
      angle: (i / LENS_PARTICLES) * Math.PI * 2,
      radiusRatio: 1.08 + Math.random() * 0.42,
      speed: 0.006 + Math.random() * 0.008,
      width: Math.random() * 2.2 + 0.9,
      alpha: Math.random() * 0.5 + 0.3,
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

      const bhRadius = getBhRadius(width, height);
      const cx = width * 0.5 + (prefersReduced ? 0 : Math.sin(tick * 0.0045) * 26);
      const cy = height * 0.48 + (prefersReduced ? 0 : Math.cos(tick * 0.0035) * 16);
      const exclusionDist = bhRadius * 2.45;

      // 1. Twinkling Stars (strictly outside black hole zone)
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReduced) {
          s.x += s.driftX;
          s.y += s.driftY;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;

          // Keep stars outside the black hole circle
          const dx = s.x - cx;
          const dy = s.y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < exclusionDist) {
            const angle = Math.atan2(dy, dx);
            s.x = cx + Math.cos(angle) * (exclusionDist + 10);
            s.y = cy + Math.sin(angle) * (exclusionDist + 10);
          }
        }

        const twinkle = prefersReduced
          ? 1
          : 0.5 + 0.5 * Math.sin(tick * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * twinkle * (isLight ? 0.38 : 1);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = isLight ? '#4f46e5' : s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        // Bright starlight sparkle cross
        if (s.r > 1.35 && !isLight && twinkle > 0.78) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 2.8, s.y);
          ctx.lineTo(s.x + s.r * 2.8, s.y);
          ctx.moveTo(s.x, s.y - s.r * 2.8);
          ctx.lineTo(s.x, s.y + s.r * 2.8);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Massive Outer Cosmic Glow
      const pulse = prefersReduced ? 1 : 1 + 0.04 * Math.sin(tick * 0.02);
      const outerGlow = ctx.createRadialGradient(
        cx,
        cy,
        bhRadius * 0.95,
        cx,
        cy,
        bhRadius * 3.4 * pulse
      );
      if (isLight) {
        outerGlow.addColorStop(0, 'rgba(245, 158, 11, 0.22)');
        outerGlow.addColorStop(0.4, 'rgba(99, 102, 241, 0.14)');
        outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        outerGlow.addColorStop(0, 'rgba(255, 220, 140, 0.42)');
        outerGlow.addColorStop(0.28, 'rgba(249, 115, 22, 0.25)');
        outerGlow.addColorStop(0.6, 'rgba(139, 92, 246, 0.1)');
        outerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, bhRadius * 3.4 * pulse, 0, Math.PI * 2);
      ctx.fill();

      const diskTilt = 0.22;
      const diskRot = -0.14;

      // 3. Gravitational Lensing Vertical Halo (Gargantua top & bottom arcs)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(diskRot);

      for (let r = 1.12; r <= 1.46; r += 0.07) {
        ctx.beginPath();
        ctx.arc(0, 0, bhRadius * r, 0, Math.PI * 2);
        const ringAlpha = isLight ? 0.14 : 0.28 - (r - 1.12) * 0.4;
        ctx.strokeStyle = `rgba(253, 210, 120, ${Math.max(0.05, ringAlpha).toFixed(2)})`;
        ctx.lineWidth = 4.5;
        ctx.stroke();
      }

      for (let i = 0; i < lensParticles.length; i++) {
        const lp = lensParticles[i];
        if (!prefersReduced) lp.angle += lp.speed;
        const r = bhRadius * lp.radiusRatio;
        ctx.beginPath();
        ctx.arc(0, 0, r, lp.angle, lp.angle + 0.18);
        ctx.strokeStyle = `${lp.color}${(lp.alpha * (isLight ? 0.35 : 0.85)).toFixed(2)})`;
        ctx.lineWidth = lp.width;
        ctx.stroke();
      }
      ctx.restore();

      // 4. Back half of horizontal accretion disk (behind event horizon)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(diskRot);
      for (let i = 0; i < diskParticles.length; i++) {
        const p = diskParticles[i];
        if (!prefersReduced) p.angle += p.speed;
        const sinA = Math.sin(p.angle);
        if (sinA >= 0) continue;

        const rx = bhRadius * p.radiusRatio;
        const ry = rx * diskTilt;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, p.angle, p.angle + p.arcLen);
        ctx.strokeStyle = `${p.color}${(p.alpha * (isLight ? 0.3 : 0.72)).toFixed(2)})`;
        ctx.lineWidth = p.width;
        ctx.stroke();
      }
      ctx.restore();

      // 5. Event Horizon (Pure Black Core + Bright Photon Ring)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, bhRadius * 1.03, 0, Math.PI * 2);
      ctx.strokeStyle = isLight ? 'rgba(245, 158, 11, 0.7)' : 'rgba(255, 245, 210, 0.92)';
      ctx.lineWidth = 3.2;
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 24;
      ctx.stroke();
      ctx.restore();

      const coreGrad = ctx.createRadialGradient(cx, cy, bhRadius * 0.25, cx, cy, bhRadius);
      coreGrad.addColorStop(0, '#000000');
      coreGrad.addColorStop(0.88, '#020308');
      coreGrad.addColorStop(1, 'rgba(251, 191, 36, 0.22)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, bhRadius, 0, Math.PI * 2);
      ctx.fill();

      // 6. Front half of horizontal accretion disk (bright luminous bands sweeping across the front)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(diskRot);

      const frontBands = [
        { mult: 1.45, width: 10, alpha: 0.32, color: '255, 243, 196' },
        { mult: 1.85, width: 8, alpha: 0.28, color: '251, 191, 36' },
        { mult: 2.35, width: 6, alpha: 0.2, color: '249, 115, 22' },
        { mult: 2.85, width: 4, alpha: 0.14, color: '251, 146, 60' }
      ];

      for (const band of frontBands) {
        ctx.beginPath();
        ctx.ellipse(0, 0, bhRadius * band.mult, bhRadius * band.mult * diskTilt, 0, 0, Math.PI);
        ctx.strokeStyle = `rgba(${band.color}, ${(isLight ? band.alpha * 0.45 : band.alpha).toFixed(2)})`;
        ctx.lineWidth = band.width;
        ctx.stroke();
      }

      for (let i = 0; i < diskParticles.length; i++) {
        const p = diskParticles[i];
        const sinA = Math.sin(p.angle);
        if (sinA < 0) continue;

        const rx = bhRadius * p.radiusRatio;
        const ry = rx * diskTilt;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, p.angle, p.angle + p.arcLen);
        ctx.strokeStyle = `${p.color}${(p.alpha * (isLight ? 0.45 : 0.98)).toFixed(2)})`;
        ctx.lineWidth = p.width * 1.25;
        ctx.stroke();
      }
      ctx.restore();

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
      <canvas ref={canvasRef} className="bg-canvas" />
    </div>
  );
}
