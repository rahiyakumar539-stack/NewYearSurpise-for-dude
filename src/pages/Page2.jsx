import React from 'react';
import FairyLights from '../components/FairyLights';
import Fireworks from '../components/Fireworks';
import PineDecor from '../components/PineDecor';
import Sparkles from '../components/Sparkles';
import SnowBottom from '../components/SnowBottom';
import PhotoFrame from '../components/PhotoFrame';
import WoodenSign from '../components/WoodenSign';
import Lantern from '../components/Lantern';
import GiftBox from '../components/GiftBox';
import RibbonBow from '../components/RibbonBow';
import NextArrow from '../components/NextArrow';
import Penguin from '../components/Penguin';
import poinsettiaImg from '../assets/poinsettia.webp';
import './Page2.css';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const PAGE2_BURSTS = [
  { x: 18, y: 18, radius: 9, rays: 22, period: 4.2, delay: 0.4 },
  { x: 86, y: 20, radius: 9, rays: 22, period: 3.9, delay: 1.8 },
];

const PAGE2_SPARKLES = [
  { left: '28%', top: '36%', size: 18 },
  { left: '78%', top: '38%', size: 24 },
  { left: '77%', top: '64%', size: 20 },
  { left: '16%', top: '76%', size: 20 },
];

const PAGE2_SNOWFLAKES = [
  { left: '13%', top: '13%', size: 36 },
  { left: '77%', top: '42%', size: 36 },
  { left: '15%', top: '66%', size: 28 },
];

function CandyCane({ className }) {
  return (
    <svg viewBox="0 0 60 110" className={className} style={{ position: 'absolute', pointerEvents: 'none', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }}>
      <defs>
        <pattern id="caneStripes" width="14" height="14" patternTransform="rotate(35)" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#fff7ee" />
          <rect width="6" height="14" fill="#cc121b" />
        </pattern>
      </defs>
      <path
        d="M18,45 C18,16 48,16 48,40 L48,100"
        fill="none"
        stroke="url(#caneStripes)"
        strokeWidth="13"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Page2({ onNext, photos = {} }) {
  return (
    <div className="stage-frame">
      <div className="stage-bokeh" />
      <Fireworks bursts={PAGE2_BURSTS} />
      <PineDecor sideTrees />
      <FairyLights variant="wide" />
      <Sparkles items={PAGE2_SPARKLES} snowflakes={PAGE2_SNOWFLAKES} />

      {/* Top Months Parchment Banner */}
      <div className="parchment-box page2-top-banner">
        <div>
          JANUARY <span style={{ color: '#c00c17' }}>♥</span> FEBRUARY{' '}
          <span style={{ color: '#c00c17' }}>♥</span> MARCH{' '}
          <span style={{ color: '#c00c17' }}>♥</span> APRIL{' '}
          <span style={{ color: '#c00c17' }}>♥</span> MAY{' '}
          <span style={{ color: '#c00c17' }}>♥</span> JUNE
        </div>
        <div>
          AUGUST <span style={{ color: '#c00c17' }}>♥</span> SEPTEMBER{' '}
          <span style={{ color: '#c00c17' }}>♥</span> OCTOBER{' '}
          <span style={{ color: '#c00c17' }}>♥</span> NOVEMBER{' '}
          <span style={{ color: '#c00c17' }}>♥</span> DECEMBER
        </div>
      </div>

      {/* 2026 RECAP Heading with Golden Crown */}
      <div className="page2-recap-header">
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <svg
            viewBox="0 0 60 44"
            style={{
              position: 'absolute',
              left: '-15%',
              top: '-28%',
              width: 'clamp(22px, 4.2vh, 42px)',
              transform: 'rotate(-16deg)',
              filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.55))',
              zIndex: 1,
            }}
          >
            <path
              d="M6,34 L4,12 L18,22 L30,6 L42,22 L56,12 L54,34 Z"
              fill="#ffd24c"
              stroke="#9a640b"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="30" cy="6" r="3" fill="#fff6c4" />
            <circle cx="4" cy="11" r="2.5" fill="#fff6c4" />
            <circle cx="56" cy="11" r="2.5" fill="#fff6c4" />
          </svg>
          <div className="page2-2026-num" style={{ position: 'relative', zIndex: 2 }}>2026</div>
        </div>
        <div>
          <div className="page2-recap-banner">
            <span style={{ color: '#c00c17', fontSize: '0.55em' }}>♥</span>
            <span>RECAP</span>
            <span style={{ color: '#c00c17', fontSize: '0.55em' }}>♥</span>
          </div>
        </div>
      </div>

      {/* Peeking Penguin on top-right */}
      <Penguin
        pose="peek"
        className="page2-penguin-peek"
        style={{
          transformOrigin: 'bottom center',
        }}
      />

      {/* Wooden 2026 A year full of memories sign */}
      <WoodenSign className="page2-wooden-sign" />

      {/* Poinsettia flowers & candy canes */}
      <img
        src={poinsettiaImg}
        alt=""
        className="page2-poinsettia-left"
        style={{ position: 'absolute', pointerEvents: 'none', filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.55))' }}
      />
      <img
        src={poinsettiaImg}
        alt=""
        className="page2-poinsettia-right"
        style={{ position: 'absolute', pointerEvents: 'none', filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.55))' }}
      />
      <img
        src={poinsettiaImg}
        alt=""
        className="page2-poinsettia-mini1"
        style={{ position: 'absolute', pointerEvents: 'none', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }}
      />
      <img
        src={poinsettiaImg}
        alt=""
        className="page2-poinsettia-mini2"
        style={{ position: 'absolute', pointerEvents: 'none', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }}
      />
      <CandyCane className="page2-candycane-left" />
      <CandyCane className="page2-candycane-right" />

      {/* 12 Month Photo Placeholders */}
      {MONTHS.map((month, idx) => (
        <div key={month} style={{ position: 'static' }}>
          <PhotoFrame
            src={photos[month] || null}
            alt={month}
            caption={month}
            className={`page2-frame p2-m-${idx}`}
            floatDelay={`${(idx % 5) * 0.45}s`}
          />
        </div>
      ))}

      {/* Small gingham accent bows & heart stickers matching Page 2 */}
      <RibbonBow
        variant="candy"
        className="page2-bow-1"
        rotation="-16deg"
      />
      <RibbonBow
        variant="candy"
        className="page2-bow-2"
        rotation="16deg"
      />
      <RibbonBow
        variant="candy"
        className="page2-bow-3"
        rotation="-12deg"
      />
      <RibbonBow
        variant="candy"
        className="page2-bow-4"
        rotation="12deg"
      />
      <span className="page2-heart-accent page2-heart-1">♥</span>
      <span className="page2-heart-accent page2-heart-2">♥</span>
      <span className="page2-heart-accent page2-heart-3">♥</span>

      {/* Bottom Lantern, Gift Boxes, Snow Border & NEXT */}
      <Lantern className="page2-lantern" />
      <GiftBox variant="red" className="page2-gift-red" />
      <GiftBox variant="cream" className="page2-gift-cream" />
      <SnowBottom />
      <NextArrow variant="marquee" onClick={onNext} className="page2-next" />

      <div className="stage-golden-border" />
    </div>
  );
}
