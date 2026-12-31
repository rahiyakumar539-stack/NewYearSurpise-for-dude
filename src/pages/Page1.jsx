import React from 'react';
import FairyLights from '../components/FairyLights';
import Fireworks from '../components/Fireworks';
import PineDecor from '../components/PineDecor';
import Sparkles from '../components/Sparkles';
import SnowBottom from '../components/SnowBottom';
import Penguin from '../components/Penguin';
import Lantern from '../components/Lantern';
import GiftBox from '../components/GiftBox';
import RibbonBow from '../components/RibbonBow';
import NextArrow from '../components/NextArrow';
import './Page1.css';

const PAGE1_BURSTS = [
  { x: 24, y: 27, radius: 17, rays: 34, period: 3.6, delay: 0 },
  { x: 76, y: 26, radius: 18, rays: 36, period: 4.1, delay: 1.4 },
  { x: 54, y: 15, radius: 13, rays: 26, period: 3.9, delay: 0.8 },
];

const PAGE1_SPARKLES = [
  { left: '13%', top: '26%', size: 22 },
  { left: '47%', top: '16%', size: 20 },
  { left: '88%', top: '34%', size: 26 },
  { left: '83%', top: '44%', size: 22 },
  { left: '38%', top: '82%', size: 22 },
  { left: '70%', top: '80%', size: 18 },
];

const PAGE1_SNOWFLAKES = [
  { left: '31%', top: '18%', size: 34 },
  { left: '13%', top: '37%', size: 28 },
  { left: '89%', top: '49%', size: 28 },
  { left: '53%', top: '81%', size: 38 },
];

export default function Page1({ onNext }) {
  return (
    <div className="stage-frame">
      <div className="stage-bokeh" />
      <Fireworks bursts={PAGE1_BURSTS} />
      <PineDecor />
      <FairyLights variant="wide" />
      <Sparkles items={PAGE1_SPARKLES} snowflakes={PAGE1_SNOWFLAKES} />

      {/* Large Scalloped Cream Greeting Card */}
      <div className="page1-card">
        <div className="page1-bow">
          <RibbonBow variant="candy" style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Scalloped SVG card backdrop matching reference image 1 */}
        <svg
          viewBox="0 0 600 480"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            filter: 'drop-shadow(0 14px 28px rgba(0, 0, 0, 0.65))',
          }}
        >
          <defs>
            <radialGradient id="cardCream1" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#fff8e8" />
              <stop offset="65%" stopColor="#fae5bf" />
              <stop offset="100%" stopColor="#e8c791" />
            </radialGradient>
            <path
              id="scallopedCardPath"
              d="M110,48 Q155,14 210,32 Q255,4 300,26 Q345,4 390,32 Q445,14 490,48
                 Q545,45 558,95 Q595,130 572,182 Q600,235 572,288 Q595,342 558,382
                 Q545,432 490,432 Q445,466 390,448 Q345,474 300,452 Q255,474 210,448
                 Q155,466 110,432 Q55,432 42,382 Q5,342 28,288 Q0,235 28,182
                 Q5,130 42,95 Q55,45 110,48 Z"
            />
          </defs>
          <use
            href="#scallopedCardPath"
            fill="url(#cardCream1)"
            stroke="#c99352"
            strokeWidth="4"
          />
          <use
            href="#scallopedCardPath"
            fill="none"
            stroke="#b57d3b"
            strokeWidth="2"
            strokeDasharray="8 6"
            transform="translate(18, 14) scale(0.94)"
          />
        </svg>

        {/* Card Typography & Holly Banner */}
        <div
          style={{
            position: 'relative',
            zIndex: 4,
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10% 10% 9%',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: '#c4101a', fontSize: 'clamp(20px, 2.5vw, 32px)' }}>♡</span>
            <span className="page1-title-happy">Happy</span>
            <span style={{ color: '#f3ae24', fontSize: 'clamp(20px, 2.5vw, 32px)' }}>✦</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              marginTop: '-4px',
            }}
          >
            <span style={{ color: '#c4101a', fontSize: 'clamp(13px, 1.5vw, 18px)' }}>♥</span>
            <span className="page1-title-ny">New Year!</span>
            <span style={{ color: '#c4101a', fontSize: 'clamp(13px, 1.5vw, 18px)' }}>♥</span>
          </div>

          {/* Red brush underline */}
          <svg viewBox="0 0 260 16" style={{ width: '56%', height: '14px', marginTop: '2px', marginBottom: '6px' }}>
            <path d="M12,6 Q130,2 248,7" stroke="#c80e19" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M35,12 Q145,10 220,12" stroke="#c80e19" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>

          {/* Bottom stitched ribbon banner */}
          <div
            style={{
              position: 'relative',
              width: '84%',
              padding: '6px 14px 8px',
              background: 'linear-gradient(180deg, #fff4df 0%, #f1d4a4 100%)',
              border: '1.8px solid #c38f4e',
              borderRadius: '10px',
              boxShadow: '0 3px 8px rgba(0,0,0,0.16)',
            }}
          >
            <div
              style={{
                border: '1.2px dashed #bd8847',
                borderRadius: '7px',
                padding: '4px 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              {/* Left holly & heart */}
              <svg viewBox="0 0 36 30" style={{ width: 28, height: 24, flexShrink: 0 }}>
                <path d="M18,16 Q6,8 3,18 Q10,24 18,16 Z" fill="#1e5c26" />
                <path d="M18,16 Q16,3 26,6 Q26,14 18,16 Z" fill="#2c7534" />
                <circle cx="17" cy="18" r="3.5" fill="#d1131d" />
                <circle cx="22" cy="20" r="3" fill="#e6252f" />
              </svg>

              <div className="page1-wish-text">
                <div>
                  <span style={{ color: '#c4101a', marginRight: 6 }}>♥</span>
                  Wishing You a
                  <span style={{ color: '#c4101a', marginLeft: 6 }}>♥</span>
                </div>
                <div>Joyful &amp; Prosperous New Year!</div>
              </div>

              {/* Right holly */}
              <svg viewBox="0 0 36 30" style={{ width: 28, height: 24, flexShrink: 0, transform: 'scaleX(-1)' }}>
                <path d="M18,16 Q6,8 3,18 Q10,24 18,16 Z" fill="#1e5c26" />
                <path d="M18,16 Q16,3 26,6 Q26,14 18,16 Z" fill="#2c7534" />
                <circle cx="17" cy="18" r="3.5" fill="#d1131d" />
                <circle cx="22" cy="20" r="3" fill="#e6252f" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Penguin on bottom-left */}
      <Penguin pose="gift" className="page1-penguin" />

      {/* Gift boxes, Candle Lantern & Snow Border */}
      <GiftBox variant="red" className="page1-gift-red" />
      <GiftBox variant="cream" className="page1-gift-cream" />
      <Lantern className="page1-lantern" />
      <SnowBottom />

      {/* NEXT arrow button */}
      <NextArrow variant="marquee" onClick={onNext} className="page1-next" />

      <div className="stage-golden-border" />
    </div>
  );
}
