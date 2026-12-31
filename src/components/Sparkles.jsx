import React from 'react';

/**
 * Decorative 4-pointed golden cross-sparkles & fixed crisp white snowflakes
 * matching the reference sky decorations.
 */
export default function Sparkles({ items = [], snowflakes = [] }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 14,
      }}
    >
      {items.map((s, idx) => (
        <svg
          key={`sp-${idx}`}
          viewBox="0 0 40 40"
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            width: s.size || 24,
            height: s.size || 24,
            animation: `sparklePulse ${2 + (idx % 3) * 0.6}s ease-in-out ${idx * 0.35}s infinite`,
            filter: 'drop-shadow(0 0 6px rgba(255, 224, 115, 0.9))',
          }}
        >
          <path
            d="M20 2 L23.5 16.5 L38 20 L23.5 23.5 L20 38 L16.5 23.5 L2 20 L16.5 16.5 Z"
            fill="url(#sparkleGrad)"
          />
          <defs>
            <radialGradient id="sparkleGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#ffe57f" />
              <stop offset="100%" stopColor="#ffb300" />
            </radialGradient>
          </defs>
        </svg>
      ))}

      {snowflakes.map((sf, idx) => (
        <svg
          key={`sf-${idx}`}
          viewBox="0 0 48 48"
          style={{
            position: 'absolute',
            left: sf.left,
            top: sf.top,
            width: sf.size || 32,
            height: sf.size || 32,
            opacity: sf.opacity ?? 0.92,
            filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.45))',
          }}
        >
          <g stroke="#fff8ee" strokeWidth="2.4" strokeLinecap="round" fill="none">
            <line x1="24" y1="3" x2="24" y2="45" />
            <line x1="5.8" y1="13.5" x2="42.2" y2="34.5" />
            <line x1="42.2" y1="13.5" x2="5.8" y2="34.5" />
            <path d="M18 9 L24 14 L30 9" />
            <path d="M18 39 L24 34 L30 39" />
            <path d="M8 20 L14 18 L12 12" />
            <path d="M40 28 L34 30 L36 36" />
            <path d="M36 12 L34 18 L40 20" />
            <path d="M12 36 L14 30 L8 28" />
          </g>
        </svg>
      ))}
    </div>
  );
}
