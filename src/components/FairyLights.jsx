import React from 'react';

/**
 * Golden hanging fairy lights draped in warm glowing swags across the top.
 * Supports 2-swag or 3-swag top arrangement matching the reference pages.
 */
export default function FairyLights({ variant = 'default' }) {
  const bulbs =
    variant === 'wide'
      ? [
          { x: 10, y: 2.8, delay: '0s' },
          { x: 15, y: 4.9, delay: '0.4s' },
          { x: 20, y: 6.2, delay: '0.9s' },
          { x: 26, y: 6.8, delay: '0.2s' },
          { x: 32, y: 6.1, delay: '1.1s' },
          { x: 38, y: 4.4, delay: '0.5s' },
          { x: 44, y: 2.6, delay: '0.8s' },
          { x: 50, y: 4.5, delay: '0.1s' },
          { x: 56, y: 6.2, delay: '0.7s' },
          { x: 62, y: 6.7, delay: '1.3s' },
          { x: 68, y: 5.8, delay: '0.3s' },
          { x: 74, y: 4.0, delay: '1.0s' },
          { x: 80, y: 2.7, delay: '0.6s' },
          { x: 86, y: 4.8, delay: '1.2s' },
          { x: 92, y: 6.4, delay: '0.2s' },
        ]
      : [
          { x: 12, y: 3.2, delay: '0s' },
          { x: 18, y: 5.8, delay: '0.5s' },
          { x: 25, y: 7.4, delay: '1.1s' },
          { x: 33, y: 7.7, delay: '0.3s' },
          { x: 41, y: 6.2, delay: '0.8s' },
          { x: 49, y: 3.5, delay: '0.2s' },
          { x: 57, y: 5.7, delay: '1.0s' },
          { x: 65, y: 7.2, delay: '0.4s' },
          { x: 73, y: 6.9, delay: '1.2s' },
          { x: 81, y: 4.8, delay: '0.7s' },
          { x: 89, y: 3.0, delay: '0.1s' },
        ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '16%',
        pointerEvents: 'none',
        zIndex: 18,
      }}
    >
      <svg
        viewBox="0 0 1000 160"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        <path
          d="M 80 12 Q 280 115 490 28 Q 700 108 930 16"
          fill="none"
          stroke="rgba(232, 178, 72, 0.72)"
          strokeWidth="2.5"
        />
        <path
          d="M 40 20 Q 210 92 400 22"
          fill="none"
          stroke="rgba(218, 155, 55, 0.45)"
          strokeWidth="1.6"
        />
      </svg>

      {bulbs.map((b, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: `${b.x}%`,
            top: `${b.y * 5.2}%`,
            transform: 'translate(-50%, -50%)',
            width: 14,
            height: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              position: 'absolute',
              background:
                'radial-gradient(circle, rgba(255,244,175,0.95) 0%, rgba(255,195,55,0.55) 35%, rgba(255,140,20,0) 72%)',
              animation: `fairyTwinkle ${1.9 + (idx % 4) * 0.45}s ease-in-out ${b.delay} infinite`,
            }}
          />
          <div
            style={{
              width: 8,
              height: 10,
              borderRadius: '50% 50% 45% 45%',
              background: 'radial-gradient(circle at 40% 35%, #ffffff 0%, #ffe680 55%, #f59e0b 100%)',
              boxShadow: '0 0 8px #ffd54f, 0 0 16px #ff9800',
              position: 'relative',
            }}
          />
        </div>
      ))}
    </div>
  );
}
