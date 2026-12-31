import React, { useEffect, useRef } from 'react';

/**
 * Optimized animated golden & red bursting fireworks (zero per-ray gradient allocations)
 * for smooth performance across all devices.
 */
function Fireworks({ bursts = [] }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let w = 0;
    let h = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const startTime = performance.now();

    const drawBurst = (burst, tSec) => {
      const cx = (burst.x / 100) * w;
      const cy = (burst.y / 100) * h;
      const baseR = (burst.radius / 100) * Math.min(w, h);
      const rays = burst.rays || 26;
      const cycle = burst.period || 3.8;
      const phase = ((tSec + (burst.delay || 0)) % cycle) / cycle;

      const pulse = 0.74 + 0.26 * Math.sin(phase * Math.PI);
      const expand = 0.45 + 0.55 * Math.min(1, phase * 1.4);
      const alpha = phase < 0.85 ? 0.9 : 0.9 * (1 - (phase - 0.85) / 0.15);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Center warm radial halo
      const haloR = baseR * 0.88 * expand;
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, haloR);
      halo.addColorStop(0, `rgba(255, 245, 200, ${0.5 * alpha})`);
      halo.addColorStop(0.4, `rgba(255, 185, 65, ${0.24 * alpha})`);
      halo.addColorStop(1, 'rgba(255, 90, 30, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Primary golden & red rays (batched without per-ray gradient allocations)
      for (let i = 0; i < rays; i++) {
        const angle = (i / rays) * Math.PI * 2 + (burst.rot || 0);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const lenFactor = (i % 2 === 0 ? 1.0 : 0.72) * expand * pulse;
        const rInner = baseR * 0.07;
        const rOuter = baseR * lenFactor;
        const x1 = cx + cos * rInner;
        const y1 = cy + sin * rInner;
        const x2 = cx + cos * rOuter;
        const y2 = cy + sin * rOuter;

        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(255, 130, 65, ${0.72 * alpha})`
            : `rgba(255, 215, 110, ${0.84 * alpha})`;
        ctx.lineWidth = i % 2 === 0 ? 2.0 : 1.3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 242, 185, ${0.88 * alpha})`;
        ctx.beginPath();
        ctx.arc(x2, y2, i % 2 === 0 ? 1.6 : 1.0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner ring sparks
      const halfRays = Math.floor(rays / 2);
      ctx.fillStyle = `rgba(255, 228, 145, ${0.82 * alpha})`;
      for (let i = 0; i < halfRays; i++) {
        const angle = (i / halfRays) * Math.PI * 2 + 0.15;
        const rMid = baseR * 0.46 * expand;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(angle) * rMid, cy + Math.sin(angle) * rMid, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = (now) => {
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        const tSec = (now - startTime) / 1000;
        for (let i = 0; i < bursts.length; i++) {
          drawBurst(bursts[i], tSec);
        }
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [bursts]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    />
  );
}

export default React.memo(Fireworks);
