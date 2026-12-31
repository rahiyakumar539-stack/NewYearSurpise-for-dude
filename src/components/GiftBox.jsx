import React from 'react';

/**
 * Festive wrapped Christmas gift box in red-with-gold or cream-with-red.
 */
export default function GiftBox({ variant = 'red', style = {}, className = '' }) {
  const isRed = variant === 'red';
  const boxMain = isRed ? '#c8121b' : '#f7e5c5';
  const boxShade = isRed ? '#80070d' : '#d6b482';
  const ribbonMain = isRed ? '#f6c344' : '#d41620';
  const ribbonDark = isRed ? '#b67812' : '#8c0910';

  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.55))',
        ...style,
      }}
    >
      <svg viewBox="0 0 120 120" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        {/* Box body */}
        <rect x="14" y="42" width="92" height="70" rx="5" fill={boxMain} stroke={boxShade} strokeWidth="2.5" />
        {/* Side shading */}
        <rect x="76" y="42" width="30" height="70" rx="4" fill={boxShade} opacity="0.35" />
        {/* Lid */}
        <rect x="8" y="28" width="104" height="19" rx="4" fill={boxMain} stroke={boxShade} strokeWidth="2.5" />
        <rect x="8" y="44" width="104" height="4" fill="rgba(0,0,0,0.2)" />

        {/* Vertical ribbon */}
        <rect x="51" y="28" width="18" height="84" fill={ribbonMain} stroke={ribbonDark} strokeWidth="1.5" />
        {/* Horizontal ribbon */}
        <rect x="14" y="68" width="92" height="14" fill={ribbonMain} stroke={ribbonDark} strokeWidth="1.4" />

        {/* Bow on top */}
        <path
          d="M60,29 C42,6 22,12 28,28 C33,34 50,31 60,29 Z"
          fill={ribbonMain}
          stroke={ribbonDark}
          strokeWidth="1.8"
        />
        <path
          d="M60,29 C78,6 98,12 92,28 C87,34 70,31 60,29 Z"
          fill={ribbonMain}
          stroke={ribbonDark}
          strokeWidth="1.8"
        />
        <circle cx="60" cy="28" r="7" fill={ribbonMain} stroke={ribbonDark} strokeWidth="1.8" />
      </svg>
    </div>
  );
}
