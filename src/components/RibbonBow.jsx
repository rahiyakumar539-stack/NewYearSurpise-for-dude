import React from 'react';

/**
 * Festive Ribbon Bow component:
 * - 'candy': red-and-white diagonal striped satin bow (Page 1 top of card)
 * - 'red': lush crimson satin ribbon bow with flowing tails (Pages 2, 4, 5)
 */
export default function RibbonBow({ variant = 'red', style = {}, className = '', rotation = '0deg' }) {
  return (
    <div
      className={`anim-bow ${className}`}
      style={{
        '--base-rot': rotation,
        position: 'absolute',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.55))',
        ...style,
      }}
    >
      <svg viewBox="0 0 180 120" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <pattern id="candyStripe" width="16" height="16" patternTransform="rotate(35)" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#c71019" />
            <rect width="7" height="16" fill="#fff7ec" />
          </pattern>
          <linearGradient id="satinRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0303a" />
            <stop offset="45%" stopColor="#c40c16" />
            <stop offset="100%" stopColor="#720208" />
          </linearGradient>
          <linearGradient id="satinRedDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9e070f" />
            <stop offset="100%" stopColor="#4f0105" />
          </linearGradient>
        </defs>

        {/* Ribbon tails */}
        <path
          d="M82,58 L46,112 L64,104 L76,115 L90,62 Z"
          fill={variant === 'candy' ? 'url(#candyStripe)' : 'url(#satinRedDark)'}
          stroke="#590206"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M98,58 L134,112 L116,104 L104,115 L90,62 Z"
          fill={variant === 'candy' ? 'url(#candyStripe)' : 'url(#satinRedDark)'}
          stroke="#590206"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Left loop */}
        <path
          d="M86,48 C48,8 12,18 14,50 C16,74 52,72 86,54 Z"
          fill={variant === 'candy' ? 'url(#candyStripe)' : 'url(#satinRed)'}
          stroke="#6b0308"
          strokeWidth="2.4"
        />
        <path
          d="M78,49 C52,26 28,32 30,48 C32,60 56,58 78,51 Z"
          fill="rgba(75, 0, 5, 0.35)"
        />

        {/* Right loop */}
        <path
          d="M94,48 C132,8 168,18 166,50 C164,74 128,72 94,54 Z"
          fill={variant === 'candy' ? 'url(#candyStripe)' : 'url(#satinRed)'}
          stroke="#6b0308"
          strokeWidth="2.4"
        />
        <path
          d="M102,49 C128,26 152,32 150,48 C148,60 124,58 102,51 Z"
          fill="rgba(75, 0, 5, 0.35)"
        />

        {/* Center knot */}
        <rect
          x="77"
          y="37"
          width="26"
          height="26"
          rx="8"
          fill={variant === 'candy' ? 'url(#candyStripe)' : 'url(#satinRed)'}
          stroke="#5e0207"
          strokeWidth="2.4"
        />
        {/* Satin sheen */}
        <ellipse cx="48" cy="36" rx="14" ry="5" transform="rotate(-14 48 36)" fill="rgba(255,255,255,0.28)" />
        <ellipse cx="132" cy="36" rx="14" ry="5" transform="rotate(14 132 36)" fill="rgba(255,255,255,0.28)" />
      </svg>
    </div>
  );
}
