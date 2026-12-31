import React, { useEffect, useRef } from 'react';

/**
 * Lightweight single-canvas snowfall overlay replacing 42 DOM/SVG animations
 * for smooth 60fps performance across desktop and mobile.
 */
function Snowfall() {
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

    const flakes = Array.from({ length: 38 }, (_, i) => ({
      x: ((i * 37.3 + 11) % 100) / 100,
      y: ((i * 19.7 + 5) % 100) / 100,
      r: i % 4 === 0 ? 4.5 + (i % 3) * 1.5 : 1.6 + (i % 4) * 0.7,
      speed: 0.045 + (i % 6) * 0.012,
      drift: (i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 5),
      phase: i * 0.9,
      crisp: i % 4 === 0,
      alpha: i % 4 === 0 ? 0.78 : 0.55 + (i % 3) * 0.1,
    }));

    let last = performance.now();

    const drawCrystal = (cx, cy, r, rot, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = `rgba(255, 252, 246, ${alpha})`;
      ctx.lineWidth = 1.2;
      ctx.lineCap = 'round';
      for (let k = 0; k < 3; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const tSec = now / 1000;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speed * dt;
        if (f.y > 1.06) f.y = -0.04;

        const px = f.x * w + Math.sin(tSec * 0.9 + f.phase) * f.drift;
        const py = f.y * h;

        if (f.crisp) {
          drawCrystal(px, py, f.r, tSec * 0.8 + f.phase, f.alpha);
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 48,
      }}
    />
  );
}

export default React.memo(Snowfall);
