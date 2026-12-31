import React from 'react';

/**
 * Vintage crimson/bronze Christmas candle lantern with flickering warm flame.
 */
export default function Lantern({ style = {}, className = '' }) {
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg viewBox="0 0 120 175" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <radialGradient id="lanternAura" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stopColor="rgba(255, 225, 110, 0.88)" />
            <stop offset="45%" stopColor="rgba(255, 155, 30, 0.42)" />
            <stop offset="100%" stopColor="rgba(255, 100, 10, 0)" />
          </radialGradient>
          <linearGradient id="lanternMetal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#42070a" />
            <stop offset="45%" stopColor="#7a1519" />
            <stop offset="100%" stopColor="#2e0406" />
          </linearGradient>
          <linearGradient id="lanternGlass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 210, 110, 0.45)" />
            <stop offset="65%" stopColor="rgba(255, 238, 165, 0.85)" />
            <stop offset="100%" stopColor="rgba(255, 165, 45, 0.65)" />
          </linearGradient>
        </defs>

        {/* Warm ambient halo */}
        <circle cx="60" cy="108" r="68" fill="url(#lanternAura)" />

        {/* Hanging ring */}
        <circle cx="60" cy="16" r="10" fill="none" stroke="#c78a35" strokeWidth="4" />

        {/* Top dome cap */}
        <path d="M36,46 Q60,18 84,46 Z" fill="url(#lanternMetal)" stroke="#b37426" strokeWidth="2" />
        <rect x="26" y="45" width="68" height="10" rx="4" fill="url(#lanternMetal)" stroke="#b37426" strokeWidth="1.8" />

        {/* Glass chamber */}
        <polygon points="32,55 88,55 82,145 38,145" fill="url(#lanternGlass)" stroke="#611216" strokeWidth="3" />
        {/* Window vertical bars */}
        <line x1="48" y1="55" x2="50" y2="145" stroke="#540c10" strokeWidth="3.2" />
        <line x1="72" y1="55" x2="70" y2="145" stroke="#540c10" strokeWidth="3.2" />

        {/* Pillar candle */}
        <rect x="50" y="102" width="20" height="41" rx="3" fill="#fff5da" stroke="#e2bd7c" strokeWidth="1.2" />
        {/* Flame */}
        <g style={{ transformOrigin: '60px 100px', animation: 'candleFlicker 1.4s ease-in-out infinite' }}>
          <path d="M60,72 Q70,88 66,99 Q60,104 54,99 Q50,88 60,72 Z" fill="#ff9e1b" />
          <path d="M60,79 Q66,90 63,98 Q60,101 57,98 Q54,90 60,79 Z" fill="#fff8c6" />
        </g>

        {/* Bottom base */}
        <rect x="25" y="144" width="70" height="13" rx="4" fill="url(#lanternMetal)" stroke="#b37426" strokeWidth="1.8" />
        <rect x="33" y="157" width="54" height="8" rx="3" fill="#320507" />
      </svg>
    </div>
  );
}
