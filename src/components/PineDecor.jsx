import React from 'react';

/**
 * Top-left & top-right lush Christmas pine branches with hanging glossy
 * red/gold ornaments and glowing 5-point golden stars + snow-dusted background evergreen trees.
 */
export default function PineDecor({ sideTrees = true }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 16,
        overflow: 'hidden',
      }}
    >
      {sideTrees && (
        <>
          {/* Left lush snow-dusted Christmas tree */}
          <svg viewBox="0 0 220 460" className="pine-side-tree-left">
            <defs>
              <linearGradient id="pineRich" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#265928" />
                <stop offset="55%" stopColor="#123415" />
                <stop offset="100%" stopColor="#071909" />
              </linearGradient>
            </defs>
            <path
              d="M72,22 Q54,68 28,108 Q50,112 62,106 Q36,162 12,208 Q44,214 58,205 Q28,272 2,330 L175,330 Q142,272 118,205 Q138,214 162,208 Q132,162 112,106 Q130,112 146,108 Q112,68 72,22 Z"
              fill="url(#pineRich)"
            />
            <path
              d="M72,95 Q42,155 12,212 Q42,222 65,212 Q38,274 8,342 L182,342 Q148,274 124,212 Q146,222 168,212 Q130,155 72,95 Z"
              fill="url(#pineRich)"
              opacity="0.88"
            />
            {/* Soft feathery snow tufts */}
            <path d="M72,22 Q58,52 44,74 Q72,82 100,74 Q86,52 72,22 Z" fill="rgba(255,255,255,0.82)" />
            <path d="M26,112 Q55,126 88,118 Q62,130 34,122 Z" fill="rgba(255,255,255,0.68)" />
            <path d="M100,116 Q128,128 148,114 Q124,132 96,124 Z" fill="rgba(255,255,255,0.65)" />
            <path d="M14,208 Q60,226 112,212 Q64,234 18,218 Z" fill="rgba(255,255,255,0.7)" />
            <path d="M106,214 Q138,228 164,212 Q138,236 102,222 Z" fill="rgba(255,255,255,0.62)" />
            {/* Warm tree lights & baubles */}
            <circle cx="64" cy="140" r="5" fill="#ffe27a" />
            <circle cx="92" cy="162" r="6" fill="#d91620" />
            <circle cx="48" cy="186" r="4.5" fill="#ffca4b" />
            <circle cx="104" cy="236" r="5" fill="#ffe27a" />
            <circle cx="58" cy="260" r="6.5" fill="#d91620" />
            <circle cx="88" cy="288" r="5" fill="#ffca4b" />
            <circle cx="128" cy="276" r="6" fill="#f5be3d" />
          </svg>

          {/* Right lush snow-dusted Christmas tree */}
          <svg viewBox="0 0 220 460" className="pine-side-tree-right">
            <path
              d="M142,26 Q116,74 90,114 Q112,118 124,112 Q94,168 68,214 Q102,222 118,212 Q84,280 54,342 L220,342 Q196,280 176,212 Q194,222 214,214 Q188,168 168,112 Q184,118 202,114 Q172,74 142,26 Z"
              fill="#0d2a11"
            />
            <path d="M142,26 Q128,56 114,78 Q142,86 170,78 Q156,56 142,26 Z" fill="rgba(255,255,255,0.78)" />
            <path d="M90,118 Q128,132 164,122 Q130,138 96,128 Z" fill="rgba(255,255,255,0.62)" />
            <path d="M72,218 Q124,236 176,220 Q128,244 78,228 Z" fill="rgba(255,255,255,0.64)" />
            <circle cx="136" cy="144" r="5" fill="#ffe27a" />
            <circle cx="162" cy="176" r="6" fill="#d91620" />
            <circle cx="118" cy="198" r="4.5" fill="#ffca4b" />
            <circle cx="148" cy="248" r="6" fill="#d91620" />
            <circle cx="112" cy="272" r="5" fill="#ffe27a" />
            <circle cx="168" cy="292" r="5.5" fill="#f5be3d" />
          </svg>
        </>
      )}

      {/* Top-Left pine swag + hanging red ornaments + golden star */}
      <svg
        viewBox="0 0 280 280"
        style={{
          position: 'absolute',
          top: '-1%',
          left: '-1%',
          width: 'clamp(130px, 21vw, 255px)',
          height: 'auto',
          overflow: 'visible',
        }}
      >
        <defs>
          <radialGradient id="redBall" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#ff7b7b" />
            <stop offset="32%" stopColor="#d9121c" />
            <stop offset="85%" stopColor="#690208" />
            <stop offset="100%" stopColor="#3b0003" />
          </radialGradient>
          <radialGradient id="goldStar" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#ffe57f" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>
        </defs>

        <g stroke="#1b4d1f" strokeWidth="4" strokeLinecap="round">
          <path d="M0,0 Q95,28 210,12" stroke="#0d2b10" strokeWidth="14" fill="none" />
          <path d="M0,0 Q42,85 28,185" stroke="#0d2b10" strokeWidth="13" fill="none" />
          <path d="M12,18 L48,54 M38,14 L76,48 M68,16 L108,42 M98,18 L138,38 M132,16 L170,32" />
          <path d="M14,42 L48,78 M12,72 L42,108 M10,104 L36,138 M10,136 L34,166" />
          <path d="M22,22 L58,42 M52,20 L88,36 M84,22 L118,32" stroke="#2f6e34" strokeWidth="2.6" />
        </g>

        <g style={{ transformOrigin: '58px 28px', animation: 'ornamentSway 4s ease-in-out infinite' }}>
          <line x1="58" y1="22" x2="58" y2="78" stroke="#e6c169" strokeWidth="1.8" />
          <rect x="53" y="75" width="10" height="6" rx="1.5" fill="#d4a03c" />
          <circle cx="58" cy="96" r="17" fill="url(#redBall)" />
          <ellipse cx="52" cy="89" rx="5" ry="3" transform="rotate(-25 52 89)" fill="rgba(255,255,255,0.5)" />
        </g>

        <g style={{ transformOrigin: '98px 24px', animation: 'ornamentSway 4.6s ease-in-out 0.7s infinite' }}>
          <line x1="98" y1="18" x2="98" y2="115" stroke="#e6c169" strokeWidth="1.8" />
          <rect x="92" y="112" width="12" height="7" rx="1.5" fill="#d4a03c" />
          <circle cx="98" cy="138" r="22" fill="url(#redBall)" />
          <ellipse cx="90" cy="129" rx="6.5" ry="3.8" transform="rotate(-25 90 129)" fill="rgba(255,255,255,0.52)" />
        </g>

        <g style={{ transformOrigin: '146px 20px', animation: 'ornamentSway 3.8s ease-in-out 0.3s infinite' }}>
          <line x1="146" y1="14" x2="146" y2="138" stroke="#e6c169" strokeWidth="1.8" />
          <circle cx="146" cy="162" r="28" fill="rgba(255, 206, 70, 0.28)" />
          <polygon
            points="146,136 153,152 170,154 157,165 161,182 146,173 131,182 135,165 122,154 139,152"
            fill="url(#goldStar)"
            stroke="#fff7d6"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Top-Right hanging ornament & golden star */}
      <svg
        viewBox="0 0 220 260"
        style={{
          position: 'absolute',
          top: '-1%',
          right: '-1%',
          width: 'clamp(105px, 16vw, 200px)',
          height: 'auto',
          overflow: 'visible',
        }}
      >
        <g stroke="#1b4d1f" strokeWidth="4" strokeLinecap="round">
          <path d="M220,0 Q150,24 85,12" stroke="#0d2b10" strokeWidth="12" fill="none" />
          <path d="M200,14 L165,44 M172,16 L138,42 M142,16 L112,38" />
        </g>
        <g style={{ transformOrigin: '158px 20px', animation: 'ornamentSway 4.3s ease-in-out 0.5s infinite' }}>
          <line x1="158" y1="14" x2="158" y2="96" stroke="#e6c169" strokeWidth="1.8" />
          <rect x="152" y="94" width="12" height="6" rx="1.5" fill="#d4a03c" />
          <circle cx="158" cy="120" r="21" fill="url(#redBall)" />
          <ellipse cx="150" cy="111" rx="6" ry="3.5" transform="rotate(-25 150 111)" fill="rgba(255,255,255,0.5)" />
        </g>
        <g style={{ transformOrigin: '112px 22px', animation: 'ornamentSway 3.7s ease-in-out 1.1s infinite' }}>
          <line x1="112" y1="16" x2="112" y2="148" stroke="#e6c169" strokeWidth="1.6" />
          <circle cx="112" cy="170" r="26" fill="rgba(255, 206, 70, 0.25)" />
          <polygon
            points="112,146 118,161 134,163 122,173 125,188 112,180 99,188 102,173 90,163 106,161"
            fill="url(#goldStar)"
            stroke="#fff7d6"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
