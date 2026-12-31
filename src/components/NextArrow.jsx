import React from 'react';

/**
 * NEXT arrow button matching the two reference variants:
 * - 'marquee' (Pages 1 & 2): glowing golden marquee bulbs around a rounded red arrow with "NEXT ♥"
 * - 'stitched' (Pages 3, 4 & 5): dark crimson arrow with crisp white dashed stitching, "NEXT" and small outlined heart below
 */
export default function NextArrow({ variant = 'stitched', onClick, className = '', style = {}, label = 'NEXT' }) {
  const isLongLabel = label.length > 4;
  const ariaLabel = label === 'NEXT' ? 'Next page' : label;

  if (variant === 'marquee') {
    // 18 marquee bulbs along the arrow perimeter
    const bulbs = [
      [20, 24], [48, 24], [76, 24], [104, 24], [128, 24],
      [138, 12], [160, 24], [184, 38], [204, 50],
      [184, 62], [160, 76], [138, 88],
      [128, 76], [104, 76], [76, 76], [48, 76], [20, 76],
      [14, 50],
    ];
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={`anim-next-btn ${className}`}
        style={{ ...style }}
      >
        <svg viewBox="0 0 220 100" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}>
          <defs>
            <linearGradient id="redArrowMarquee" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e3242b" />
              <stop offset="50%" stopColor="#b90c14" />
              <stop offset="100%" stopColor="#7a040a" />
            </linearGradient>
            <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffe590" />
              <stop offset="50%" stopColor="#d99a26" />
              <stop offset="100%" stopColor="#8a560b" />
            </linearGradient>
            <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#ffe37a" />
              <stop offset="100%" stopColor="#ff9b1a" />
            </radialGradient>
          </defs>
          {/* Outer gold beveled frame */}
          <path
            d="M 18 20 L 128 20 L 128 7 Q 128 2 135 5 L 210 46 Q 216 50 210 54 L 135 95 Q 128 98 128 93 L 128 80 L 18 80 Q 10 80 10 72 L 10 28 Q 10 20 18 20 Z"
            fill="url(#redArrowMarquee)"
            stroke="url(#goldRim)"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Inner glossy highlight */}
          <path
            d="M 22 28 L 132 28 L 132 15 L 198 50 L 132 85 L 132 72 L 22 72 Z"
            fill="none"
            stroke="rgba(255,215,140,0.35)"
            strokeWidth="1.5"
          />
          {/* Marquee bulbs */}
          {bulbs.map(([bx, by], i) => (
            <g key={i}>
              <circle cx={bx} cy={by} r="6.5" fill="rgba(255, 200, 60, 0.45)" />
              <circle cx={bx} cy={by} r="3.6" fill="url(#bulbGlow)" />
            </g>
          ))}
          <text
            x="92"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Oswald, Arial Black, sans-serif"
            fontWeight="700"
            fontSize={isLongLabel ? 24 : 30}
            letterSpacing={isLongLabel ? 1.2 : 1.5}
          >
            {label}
          </text>
          {/* White heart on right */}
          <path
            d="M 152 44 C 152 39 145 39 145 45 C 145 50 152 55 152 58 C 152 55 159 50 159 45 C 159 39 152 39 152 44 Z"
            fill="#ffffff"
          />
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`anim-next-btn ${className}`}
      style={{ ...style }}
    >
      <svg viewBox="0 0 220 100" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id="redArrowStitched" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d11922" />
            <stop offset="60%" stopColor="#a50a12" />
            <stop offset="100%" stopColor="#72040a" />
          </linearGradient>
        </defs>
        <path
          d="M 18 22 L 130 22 L 130 8 Q 130 2 137 6 L 210 46 Q 216 50 210 54 L 137 94 Q 130 98 130 92 L 130 78 L 18 78 Q 10 78 10 70 L 10 30 Q 10 22 18 22 Z"
          fill="url(#redArrowStitched)"
          stroke="#f8dfae"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M 22 28 L 136 28 L 136 14 L 200 50 L 136 86 L 136 72 L 22 72 Q 17 72 17 67 L 17 33 Q 17 28 22 28 Z"
          fill="none"
          stroke="#fff3da"
          strokeWidth="2.1"
          strokeDasharray="6 5"
          strokeLinejoin="round"
        />
        <text
          x="105"
          y="55"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="Oswald, Arial Black, sans-serif"
          fontWeight="700"
          fontSize={isLongLabel ? 23 : 28}
          letterSpacing={isLongLabel ? 1.4 : 1.8}
        >
          {label}
        </text>
        <path
          d="M 105 63 C 105 60 100 60 100 64 C 100 67 105 70 105 72 C 105 70 110 67 110 64 C 110 60 105 60 105 63 Z"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.6"
        />
      </svg>
    </button>
  );
}
