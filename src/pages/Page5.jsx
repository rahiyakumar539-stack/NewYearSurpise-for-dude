import React from 'react';
import FairyLights from '../components/FairyLights';
import Fireworks from '../components/Fireworks';
import PineDecor from '../components/PineDecor';
import Sparkles from '../components/Sparkles';
import SnowBottom from '../components/SnowBottom';
import PhotoFrame from '../components/PhotoFrame';
import RibbonBow from '../components/RibbonBow';
import NextArrow from '../components/NextArrow';
import poinsettiaImg from '../assets/poinsettia.webp';
import butterflyImg from '../assets/red-butterfly.webp';
import rosesClusterImg from '../assets/roses-cluster.webp';
import './Page5.css';

const PAGE5_BURSTS = [
  { x: 25, y: 12, radius: 11, rays: 24, period: 3.7, delay: 0.2 },
  { x: 42, y: 9, radius: 10, rays: 24, period: 4.1, delay: 1.1 },
  { x: 59, y: 29, radius: 9, rays: 22, period: 3.9, delay: 1.7 },
];

const PAGE5_SNOWFLAKES = [
  { left: '34%', top: '12%', size: 22 },
  { left: '49%', top: '12%', size: 22 },
  { left: '22%', top: '42%', size: 28 },
  { left: '19%', top: '63%', size: 30 },
  { left: '42%', top: '83%', size: 30 },
];

const PAGE5_SPARKLES = [
  { left: '13%', top: '31%', size: 18 },
  { left: '62%', top: '28%', size: 20 },
  { left: '38%', top: '84%', size: 18 },
];

export default function Page5({ onNext, photos = {} }) {
  return (
    <div className="stage-frame">
      <div className="stage-bokeh" />
      <Fireworks bursts={PAGE5_BURSTS} />
      <PineDecor sideTrees />
      <FairyLights variant="wide" />
      <Sparkles items={PAGE5_SPARKLES} snowflakes={PAGE5_SNOWFLAKES} />

      {/* Top-right stacked parchment strips */}
      <div className="page5-just-us">
        <div className="parchment-box page5-just-us-strip" style={{ transform: 'rotate(-2deg)' }}>
          in this world
        </div>
        <div className="parchment-box page5-just-us-strip" style={{ transform: 'rotate(1deg)' }}>
          it&apos;s just us
        </div>
      </div>

      {/* That's my girl. parchment banner */}
      <div className="parchment-box page5-title-banner">
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
          <span className="page5-title-text">That&apos;s my girl.</span>
          <span style={{ color: '#b60d18', fontSize: 'clamp(24px, 3.2vw, 44px)', fontWeight: 700 }}>♡</span>
          <svg
            viewBox="0 0 120 14"
            style={{
              position: 'absolute',
              right: '8%',
              bottom: '-4px',
              width: '36%',
              height: '12px',
            }}
          >
            <path d="M4,8 Q60,2 116,7" stroke="#c00e19" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      </div>

      {/* Left holly flower accent */}
      <img src={poinsettiaImg} alt="" className="page5-left-flower" />

      {/* Left poem parchment card */}
      <div className="parchment-box page5-poem-card">
        <div>&ldquo;You are my sun,</div>
        <div>my moon,</div>
        <div>and all of my</div>
        <div>
          stars.&rdquo; <span style={{ color: '#c4101a' }}>♥</span>
        </div>
      </div>

      {/* Large black photo frame with heart seal */}
      <PhotoFrame
        src={photos.mainGirl || null}
        alt="That's my girl"
        className="page5-main-frame"
        badgeHeart
        floatDelay="0.3s"
      />

      {/* Red satin ribbon bow pinned at top-left of frame */}
      <RibbonBow variant="red" className="page5-red-bow" rotation="-4deg" />

      {/* Red butterfly perched on left side of frame */}
      <img src={butterflyImg} alt="" className="page5-butterfly" />

      {/* Sweetheart parchment tag underneath frame */}
      <div className="parchment-box page5-sweetheart">&ldquo;Sweetheart.&rdquo;</div>

      {/* Roses & cream gift cluster at bottom-left */}
      <img src={rosesClusterImg} alt="" className="page5-roses" />

      <SnowBottom />
<NextArrow variant="stitched" onClick={onNext} className="page5-next" label="REPLAY" />

      <div className="stage-golden-border" />
    </div>
  );
}
