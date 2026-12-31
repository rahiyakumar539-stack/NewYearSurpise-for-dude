import React from 'react';

/**
 * Wooden "2026 / A year full of memories ❤️" rustic plank sign on a tilted wooden post (Page 2).
 */
export default function WoodenSign({ style = {}, className = '' }) {
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        transform: 'rotate(-10deg)',
        filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.6))',
        ...style,
      }}
    >
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        {/* Wooden post behind */}
        <div
          style={{
            position: 'absolute',
            left: '44%',
            top: '5%',
            width: '12%',
            height: '95%',
            background: 'linear-gradient(90deg, #633818 0%, #8b5429 50%, #4e2a10 100%)',
            border: '2px solid #3c1e09',
            borderRadius: '3px',
            zIndex: 1,
          }}
        />
        {/* Top plank: 2026 */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '82%',
            margin: '0 auto 6%',
            padding: '5% 8%',
            background: 'linear-gradient(180deg, #f3d2a2 0%, #dfb074 55%, #c58d4d 100%)',
            border: '2.5px solid #6b3c17',
            borderRadius: '6px',
            boxShadow: 'inset 0 2px 6px rgba(255,245,220,0.5), 0 4px 8px rgba(0,0,0,0.45)',
            textAlign: 'center',
            fontFamily: 'Playfair Display, serif',
            fontWeight: 900,
            color: '#3c1509',
            fontSize: '1.3em',
            lineHeight: 1.05,
            letterSpacing: '1px',
          }}
        >
          2026
        </div>
        {/* Middle & bottom planks */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '96%',
            margin: '0 auto',
            padding: '6% 7%',
            background: 'linear-gradient(180deg, #f5d8ad 0%, #e1b276 60%, #c88e4e 100%)',
            border: '2.5px solid #6b3c17',
            borderRadius: '6px',
            boxShadow: 'inset 0 2px 6px rgba(255,245,220,0.45), 0 4px 8px rgba(0,0,0,0.45)',
            textAlign: 'center',
            fontFamily: 'Lora, Georgia, serif',
            fontWeight: 700,
            color: '#320f06',
            fontSize: '0.82em',
            lineHeight: 1.25,
          }}
        >
          <div>A year full of</div>
          <div>
            memories <span style={{ color: '#c4111a' }}>♥</span>
          </div>
        </div>
      </div>
    </div>
  );
}
