import React from 'react';

/**
 * Fluffy snow-covered bottom border with winter shadow, pine cones,
 * red holly berries, and golden baubles matching the reference bottom edges.
 */
export default function SnowBottom({ showExtraBaubles = true }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '11%',
        pointerEvents: 'none',
        zIndex: 25,
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="snowDriftTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="58%" stopColor="#f3f6fb" />
            <stop offset="100%" stopColor="#d2dceb" />
          </linearGradient>
          <linearGradient id="snowDriftBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#eef3fa" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#c9d6e8" stopOpacity="0.96" />
          </linearGradient>
        </defs>
        {/* Back snow drift */}
        <path
          d="M0,78 Q110,50 240,68 T500,64 T770,70 T1020,56 T1200,72 L1200,120 L0,120 Z"
          fill="url(#snowDriftBack)"
        />
        {/* Front fluffy snow drift */}
        <path
          d="M0,82 Q85,60 185,78 T395,74 T615,82 T845,70 T1055,80 T1200,72 L1200,120 L0,120 Z"
          fill="url(#snowDriftTop)"
        />
      </svg>

      {showExtraBaubles && (
        <>
          {/* Left golden bauble & holly berries */}
          <svg
            viewBox="0 0 90 50"
            style={{ position: 'absolute', left: '12%', bottom: '8%', width: 64, height: 36 }}
          >
            <circle cx="24" cy="30" r="14" fill="url(#goldOrna)" />
            <circle cx="19" cy="25" r="4" fill="rgba(255,255,255,0.6)" />
            <circle cx="48" cy="34" r="5" fill="#c7111a" />
            <circle cx="56" cy="30" r="4.5" fill="#e11b24" />
            <circle cx="54" cy="38" r="4.5" fill="#a80a12" />
            <defs>
              <radialGradient id="goldOrna" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fff3b0" />
                <stop offset="45%" stopColor="#f5b832" />
                <stop offset="100%" stopColor="#9c6109" />
              </radialGradient>
            </defs>
          </svg>

          {/* Center-left pine cone */}
          <svg
            viewBox="0 0 60 50"
            style={{ position: 'absolute', left: '21%', bottom: '6%', width: 44, height: 36 }}
          >
            <g fill="#5c2d14" stroke="#8a4d24" strokeWidth="1.2">
              <ellipse cx="30" cy="30" rx="14" ry="16" />
              <path d="M18 24 Q30 30 42 24 M16 31 Q30 38 44 31 M20 18 Q30 23 40 18" fill="none" stroke="#d9a166" strokeWidth="1.5" />
            </g>
          </svg>

          {/* Center-right pine cone & berries */}
          <svg
            viewBox="0 0 70 50"
            style={{ position: 'absolute', left: '47%', bottom: '4%', width: 50, height: 34 }}
          >
            <ellipse cx="26" cy="30" rx="12" ry="14" fill="#542810" stroke="#c88d55" strokeWidth="1.3" />
            <circle cx="46" cy="34" r="4.5" fill="#d0141e" />
            <circle cx="53" cy="30" r="4" fill="#ef2832" />
            <circle cx="52" cy="38" r="4" fill="#9c0b12" />
          </svg>
        </>
      )}
    </div>
  );
}
