import React from 'react';

/**
 * PhotoFrame component reproducing the cream deckled/wavy parchment frames
 * with solid black placeholder area initially (#050505) and replaceable image support.
 */
export default function PhotoFrame({
  src = null,
  alt = 'Memory photo',
  caption = null,
  rotation = '0deg',
  className = '',
  style = {},
  innerStyle = {},
  floatDelay = '0s',
  variant = 'wavy', // 'wavy' | 'polaroid'
  badgeHeart = false,
  topTape = false,
}) {
  if (variant === 'polaroid') {
    return (
      <div
        className={`anim-photo-float ${className}`}
        style={{
          '--base-rot': rotation,
          animationDelay: floatDelay,
          position: 'absolute',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(155deg, #fffdf7 0%, #f5e6cc 100%)',
          padding: '10px 10px 26px 10px',
          borderRadius: '3px',
          boxShadow: '0 10px 26px rgba(0,0,0,0.62)',
          border: '1.5px solid #d9b885',
          ...style,
        }}
      >
        {/* Heart clothespin at top */}
        <div
          style={{
            position: 'absolute',
            top: '-11%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '18%',
            height: '20%',
            zIndex: 5,
          }}
        >
          <svg viewBox="0 0 40 44" style={{ width: '100%', height: '100%' }}>
            <rect x="13" y="14" width="14" height="28" rx="3" fill="#e5b87b" stroke="#9e6d32" strokeWidth="1.8" />
            <path
              d="M20 8 C20 2 10 2 10 9 C10 15 20 21 20 24 C20 21 30 15 30 9 C30 2 20 2 20 8 Z"
              fill="#d41923"
              stroke="#fff4dc"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div
          style={{
            flex: 1,
            width: '100%',
            minHeight: 0,
            background: '#12080a',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: 'inset 0 0 8px rgba(0,0,0,0.45)',
            ...innerStyle,
          }}
        >
          {src && (
            <img
              src={src}
              alt={alt}
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`anim-photo-float wavy-photo-frame ${className}`}
      style={{
        '--base-rot': rotation,
        animationDelay: floatDelay,
        position: 'absolute',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      {/* Optional gingham tape at top (Page 4 bottom frame) */}
      {topTape && (
        <div
          style={{
            position: 'absolute',
            top: '-9px',
            left: '50%',
            transform: 'translateX(-50%) rotate(-4deg)',
            width: '48px',
            height: '14px',
            backgroundImage:
              'repeating-linear-gradient(45deg, #d72630 0 5px, #fff4e4 5px 10px)',
            opacity: 0.92,
            borderRadius: '2px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.4)',
            zIndex: 6,
          }}
        />
      )}

      {/* Optional top-right heart seal (Page 5 main frame) */}
      {badgeHeart && (
        <div
          style={{
            position: 'absolute',
            top: '-14px',
            right: '-12px',
            width: '38px',
            height: '38px',
            background: 'radial-gradient(circle, #fff3da 0%, #f0d09c 100%)',
            borderRadius: '50%',
            border: '2px solid #c99958',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 3px 8px rgba(0,0,0,0.45)',
            zIndex: 8,
          }}
        >
          <svg viewBox="0 0 32 32" style={{ width: '70%', height: '70%' }}>
            <path
              d="M16 9 C16 4 7 4 7 11 C7 17 16 23 16 26 C16 23 25 17 25 11 C25 4 16 4 16 9 Z"
              fill="none"
              stroke="#b80f18"
              strokeWidth="3.2"
            />
          </svg>
        </div>
      )}

      <div className="wavy-photo-inner" style={{ flex: 1, minHeight: 0, ...innerStyle }}>
        {src && (
          <img
            src={src}
            alt={alt}
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
        )}
      </div>

      {caption && (
        <div
          style={{
            textAlign: 'center',
            paddingTop: '3px',
            paddingBottom: '1px',
            fontFamily: 'Lora, Georgia, serif',
            fontWeight: 700,
            color: '#2b0907',
            fontSize: 'inherit',
            lineHeight: 1.15,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ color: '#c0101a', marginRight: 3 }}>♡</span>
          {caption}
          <span style={{ color: '#c0101a', marginLeft: 3 }}>♡</span>
        </div>
      )}
    </div>
  );
}
