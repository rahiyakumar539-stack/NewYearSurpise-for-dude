import React from 'react';
import GiftBox from './GiftBox';

/**
 * Rich painterly SVG cluster of red & cream roses, pine sprigs, holly berries,
 * and a cream-with-red gift box (Page 5 bottom-left).
 */
export default function RosesCluster({ style = {}, className = '' }) {
  const drawRose = (cx, cy, r, palette, key) => {
    const [outer, mid, inner, core] = palette;
    return (
      <g key={key} transform={`translate(${cx}, ${cy})`}>
        <circle cx="0" cy="0" r={r} fill={outer} stroke="rgba(45,4,6,0.35)" strokeWidth="1.5" />
        {/* Outer petals */}
        {[0, 55, 115, 175, 235, 295].map((ang, i) => (
          <ellipse
            key={i}
            cx={Math.cos((ang * Math.PI) / 180) * r * 0.44}
            cy={Math.sin((ang * Math.PI) / 180) * r * 0.44}
            rx={r * 0.56}
            ry={r * 0.42}
            transform={`rotate(${ang + 20} ${Math.cos((ang * Math.PI) / 180) * r * 0.44} ${Math.sin((ang * Math.PI) / 180) * r * 0.44})`}
            fill={mid}
            stroke={outer}
            strokeWidth="1.5"
          />
        ))}
        {/* Mid petals */}
        {[20, 92, 164, 236, 308].map((ang, i) => (
          <ellipse
            key={i}
            cx={Math.cos((ang * Math.PI) / 180) * r * 0.25}
            cy={Math.sin((ang * Math.PI) / 180) * r * 0.25}
            rx={r * 0.42}
            ry={r * 0.3}
            transform={`rotate(${ang + 35} ${Math.cos((ang * Math.PI) / 180) * r * 0.25} ${Math.sin((ang * Math.PI) / 180) * r * 0.25})`}
            fill={inner}
            stroke={outer}
            strokeWidth="1.3"
          />
        ))}
        {/* Center spiral */}
        <circle cx="0" cy="0" r={r * 0.26} fill={core} stroke={outer} strokeWidth="1.4" />
        <path
          d={`M ${-r * 0.14} 0 Q 0 ${-r * 0.16} ${r * 0.13} 0 Q 0 ${r * 0.12} ${-r * 0.08} 0`}
          fill="none"
          stroke={outer}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    );
  };

  const redRose = ['#7c060d', '#b8101a', '#de2430', '#920810'];
  const creamRose = ['#c49a6c', '#f5dec0', '#fff0d8', '#e2bc8e'];

  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.6))',
        ...style,
      }}
    >
      <svg viewBox="0 0 320 220" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        {/* Dark green pine & rose leaves backdrop */}
        <g fill="#1c4a21" stroke="#0d2910" strokeWidth="2">
          <ellipse cx="75" cy="95" rx="45" ry="20" transform="rotate(-35 75 95)" />
          <ellipse cx="140" cy="70" rx="42" ry="18" transform="rotate(15 140 70)" />
          <ellipse cx="215" cy="125" rx="44" ry="20" transform="rotate(28 215 125)" />
          <ellipse cx="45" cy="160" rx="40" ry="18" transform="rotate(-15 45 160)" />
        </g>

        {/* Red & Cream Roses */}
        {drawRose(105, 98, 44, redRose, 'r1')}
        {drawRose(65, 165, 38, redRose, 'r2')}
        {drawRose(178, 108, 38, creamRose, 'c1')}
        {drawRose(132, 168, 36, creamRose, 'c2')}

        {/* Tiny golden & red berries */}
        <circle cx="42" cy="112" r="5" fill="#d91620" />
        <circle cx="52" cy="106" r="4.5" fill="#f02a34" />
        <circle cx="152" cy="64" r="5" fill="#f7c85c" />
      </svg>

      {/* Cream gift box tucked beside roses */}
      <GiftBox
        variant="cream"
        style={{
          right: '2%',
          bottom: '4%',
          width: '34%',
          height: '46%',
        }}
      />
    </div>
  );
}
