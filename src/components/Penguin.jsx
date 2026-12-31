import React from 'react';
import penguinGiftImg from '../assets/penguin-gift.webp';
import penguinPeekImg from '../assets/penguin-peek.webp';
import penguinBouquetImg from '../assets/penguin-bouquet.webp';

/**
 * Animated Christmas Penguin component:
 * - Gently bobs up and down (.anim-penguin)
 * - Occasionally blinks using subtle animated eyelid pulses
 * - Supports poses: 'gift' (Pages 1 & 3), 'peek' (Page 2), 'bouquet' (Page 4)
 */
function Penguin({
  pose = 'gift',
  imageSrc = null,
  style = {},
  className = '',
  flipX = false,
}) {
  const poseMap = {
    gift: penguinGiftImg,
    peek: penguinPeekImg,
    bouquet: penguinBouquetImg,
  };
  const src = imageSrc || poseMap[pose] || penguinGiftImg;

  const eyePositions =
    pose === 'bouquet'
      ? { leftX: '37%', rightX: '56%', topY: '38%' }
      : pose === 'peek'
        ? { leftX: '36%', rightX: '57%', topY: '54%' }
        : { leftX: '39%', rightX: '59%', topY: '39%' };

  return (
    <div
      className={`anim-penguin ${className}`}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.6))',
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transform: flipX ? 'scaleX(-1)' : undefined,
        }}
      >
        <img
          src={src}
          alt="Christmas Penguin"
          decoding="async"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
        <span
          style={{
            position: 'absolute',
            left: eyePositions.leftX,
            top: eyePositions.topY,
            width: '11%',
            height: '5.5%',
            borderRadius: '50%',
            background: '#fffaf3',
            opacity: 0,
            animation: 'penguinBlink 4.6s ease-in-out infinite',
          }}
        />
        <span
          style={{
            position: 'absolute',
            left: eyePositions.rightX,
            top: eyePositions.topY,
            width: '11%',
            height: '5.5%',
            borderRadius: '50%',
            background: '#fffaf3',
            opacity: 0,
            animation: 'penguinBlink 4.6s ease-in-out infinite',
          }}
        />
      </div>
      <style>{`
        @keyframes penguinBlink {
          0%, 91%, 100% { opacity: 0; transform: scaleY(0.2); }
          95% { opacity: 0.92; transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}

export default React.memo(Penguin);
