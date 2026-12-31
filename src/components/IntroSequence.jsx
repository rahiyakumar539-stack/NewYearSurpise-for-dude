import React, { useEffect, useRef, useState } from 'react';

/**
 * Section 6 Intro Animation:
 * - Black screen
 * - Rocket launches from bottom-center & travels upward
 * - Rocket explodes into golden and red fireworks
 * - Full-screen sparkles appear
 * - Welcome popup appears
 * - Clicking "Let's Begin" opens Page 1
 */
export default function IntroSequence({ onComplete }) {
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState('rocket'); // 'rocket' | 'burst' | 'popup'
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const launchDur = 0.92; // rocket climbs for 0.92s
    const particles = [];
    const secondaryBursts = [];
    const sparkles = Array.from({ length: 75 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 2 + Math.random() * 4.5,
      speed: 1.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.25,
    }));

    let exploded = false;
    let popupShown = false;

    const spawnBurst = (bx, by, count = 130, speedScale = 1) => {
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const spd = (1.6 + Math.random() * 6.2) * speedScale;
        const isRed = i % 3 === 0;
        particles.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          life: 1.0,
          decay: 0.008 + Math.random() * 0.011,
          color: isRed
            ? ['#ff2a38', '#e51220', '#ff6347'][i % 3]
            : ['#fff7cc', '#ffd54f', '#ffb300'][i % 3],
          size: 1.8 + Math.random() * 2.6,
          trail: [],
        });
      }
    };

    const render = (now) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = (now - start) / 1000;

      // Pure black background with subtle trail fade
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fillRect(0, 0, w, h);

      if (t < launchDur) {
        const p = t / launchDur;
        const ease = 1 - Math.pow(1 - p, 2.2);
        const rx = w * 0.5 + Math.sin(p * 12) * 3;
        const ry = h * (0.96 - ease * 0.62);

        // Rocket exhaust trail
        for (let k = 0; k < 5; k++) {
          particles.push({
            x: rx + (Math.random() - 0.5) * 5,
            y: ry + 14 + Math.random() * 6,
            vx: (Math.random() - 0.5) * 1.4,
            vy: 1.8 + Math.random() * 2.2,
            life: 0.85,
            decay: 0.035,
            color: k % 2 === 0 ? '#ffd54f' : '#ff4d4d',
            size: 2.2,
            trail: [],
          });
        }

        // Rocket nose & body
        ctx.save();
        ctx.translate(rx, ry);
        // Glow halo
        const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, 26);
        rg.addColorStop(0, 'rgba(255, 240, 175, 0.95)');
        rg.addColorStop(0.5, 'rgba(255, 140, 40, 0.45)');
        rg.addColorStop(1, 'rgba(255, 40, 20, 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();

        // Rocket silhouette
        ctx.fillStyle = '#fff5da';
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(5, 4);
        ctx.lineTo(-5, 4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#e01b24';
        ctx.fillRect(-3.5, 4, 7, 10);
        ctx.restore();
      } else if (!exploded) {
        exploded = true;
        setPhase('burst');
        spawnBurst(w * 0.5, h * 0.34, 150, 1.15);
        secondaryBursts.push(
          { time: t + 0.35, x: w * 0.28, y: h * 0.28, done: false },
          { time: t + 0.62, x: w * 0.72, y: h * 0.30, done: false }
        );
      }

      secondaryBursts.forEach((sb) => {
        if (!sb.done && t >= sb.time) {
          sb.done = true;
          spawnBurst(sb.x, sb.y, 90, 0.85);
        }
      });

      if (exploded && !popupShown && t > launchDur + 1.05) {
        popupShown = true;
        setPhase('popup');
      }

      // Update & draw firework particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.trail.push({ x: pt.x, y: pt.y });
        if (pt.trail.length > 7) pt.trail.shift();

        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.985;
        pt.vy = pt.vy * 0.985 + 0.045; // gravity
        pt.life -= pt.decay;

        if (pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (pt.trail.length > 1) {
          ctx.strokeStyle = pt.color;
          ctx.globalAlpha = pt.life * 0.65;
          ctx.lineWidth = pt.size * 0.8;
          ctx.beginPath();
          ctx.moveTo(pt.trail[0].x, pt.trail[0].y);
          for (let j = 1; j < pt.trail.length; j++) {
            ctx.lineTo(pt.trail[j].x, pt.trail[j].y);
          }
          ctx.stroke();
        }

        ctx.globalAlpha = pt.life;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Full-screen sparkles after explosion
      if (exploded) {
        const spFade = Math.min(1, (t - launchDur) / 0.8);
        sparkles.forEach((s) => {
          const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
          const sx = s.x * w;
          const sy = s.y * h;
          const r = s.size * tw;
          ctx.save();
          ctx.globalAlpha = spFade * tw * 0.9;
          ctx.fillStyle = s.gold ? '#ffe484' : '#ff6b6b';
          ctx.beginPath();
          ctx.moveTo(sx, sy - r * 2);
          ctx.lineTo(sx + r * 0.45, sy - r * 0.45);
          ctx.lineTo(sx + r * 2, sy);
          ctx.lineTo(sx + r * 0.45, sy + r * 0.45);
          ctx.lineTo(sx, sy + r * 2);
          ctx.lineTo(sx - r * 0.45, sy + r * 0.45);
          ctx.lineTo(sx - r * 2, sy);
          ctx.lineTo(sx - r * 0.45, sy - r * 0.45);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleBegin = () => {
    setExiting(true);
    setTimeout(() => {
      onComplete();
    }, 420);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: exiting ? 0 : 1,
        transition: 'opacity 0.42s ease',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {phase === 'popup' && (
        <div
          style={{
            position: 'relative',
            zIndex: 25,
            width: 'min(88vw, 440px)',
            padding: '32px 28px 28px',
            borderRadius: '20px',
            background: 'radial-gradient(ellipse at 40% 25%, #fff9eb 0%, #f8e4be 70%, #edd19f 100%)',
            border: '3px solid #d4a14d',
            boxShadow:
              '0 0 40px rgba(255, 200, 75, 0.48), 0 18px 45px rgba(0,0,0,0.85), inset 0 0 22px rgba(175, 115, 40, 0.25)',
            textAlign: 'center',
            animation: 'popupReveal 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
        >
          <style>{`
            @keyframes popupReveal {
              from { opacity: 0; transform: scale(0.84) translateY(14px); }
              to { opacity: 1; transform: scale(1) translateY(0); }
            }
          `}</style>
          <div
            style={{
              fontFamily: 'Pacifico, cursive',
              fontSize: 'clamp(28px, 5vw, 38px)',
              color: '#b60d18',
              textShadow: '0 1px 0 rgba(255,255,255,0.7)',
              marginBottom: '10px',
            }}
          >
            Welcome ♥
          </div>
          <p
            style={{
              fontFamily: 'Lora, Georgia, serif',
              fontSize: 'clamp(14px, 2.4vw, 17px)',
              lineHeight: 1.5,
              color: '#320b07',
              fontWeight: 600,
              marginBottom: '22px',
            }}
          >
            A special holiday &amp; 2026 memory surprise is waiting for you inside.
          </p>
          <button
            type="button"
            onClick={handleBegin}
            style={{
              fontFamily: 'Oswald, sans-serif',
              fontSize: '19px',
              letterSpacing: '1.2px',
              padding: '11px 32px',
              borderRadius: '999px',
              border: '2px solid #ffe49c',
              background: 'linear-gradient(180deg, #df2029 0%, #9f0911 100%)',
              color: '#ffffff',
              cursor: 'pointer',
              boxShadow: '0 6px 18px rgba(180, 14, 22, 0.55), 0 0 14px rgba(255, 200, 70, 0.45)',
              transition: 'transform 0.18s ease, box-shadow 0.18s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Let&apos;s Begin ♥
          </button>
        </div>
      )}
    </div>
  );
}
