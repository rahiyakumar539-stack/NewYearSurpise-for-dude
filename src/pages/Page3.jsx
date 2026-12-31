import React from 'react';
import FairyLights from '../components/FairyLights';
import Fireworks from '../components/Fireworks';
import PineDecor from '../components/PineDecor';
import Sparkles from '../components/Sparkles';
import SnowBottom from '../components/SnowBottom';
import Penguin from '../components/Penguin';
import PhotoFrame from '../components/PhotoFrame';
import Lantern from '../components/Lantern';
import GiftBox from '../components/GiftBox';
import NextArrow from '../components/NextArrow';
import santaHatImg from '../assets/santa-hat.webp';
import './Page3.css';

const PAGE3_BURSTS = [
  { x: 27, y: 17, radius: 13, rays: 28, period: 3.7, delay: 0.2 },
  { x: 40, y: 14, radius: 7, rays: 18, period: 4.1, delay: 1.5 },
  { x: 66, y: 19, radius: 14, rays: 30, period: 3.9, delay: 0.9 },
];

const PAGE3_SPARKLES = [
  { left: '17%', top: '26%', size: 20 },
  { left: '78%', top: '24%', size: 22 },
  { left: '46%', top: '83%', size: 22 },
  { left: '75%', top: '76%', size: 18 },
];

export default function Page3({ onNext, photos = {} }) {
  return (
    <div className="stage-frame">
      <div className="stage-bokeh" />
      <Fireworks bursts={PAGE3_BURSTS} />
      <PineDecor sideTrees />
      <FairyLights variant="wide" />
      <Sparkles items={PAGE3_SPARKLES} />

      {/* Center Cream Envelope + Handwritten Letter + Santa Hat + Wax Seal */}
      <div className="page3-envelope">
        <img src={santaHatImg} alt="Santa hat" className="page3-santa-hat" />

        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: '10px',
            background: 'radial-gradient(ellipse at 45% 32%, #fff8ea 0%, #f5dfb8 68%, #e4c18a 100%)',
            border: '2.5px solid #c99756',
            boxShadow: '0 16px 34px rgba(0,0,0,0.62), inset 0 0 28px rgba(170,110,45,0.25)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'relative',
              zIndex: 3,
              padding: '8% 12% 4%',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: '11%',
                top: '14%',
                color: '#be0f1a',
                fontSize: 'clamp(18px, 2.4vw, 32px)',
              }}
            >
              ♡
            </span>

            <div className="page3-letter-title-dark">New Year</div>
            <div className="page3-letter-title-dark">same crush...still crushing on</div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                marginTop: '2px',
              }}
            >
              <span style={{ color: '#c4101a', fontSize: 'clamp(14px, 1.8vw, 22px)' }}>♥</span>
              <span className="page3-letter-title-you">
                Your smile <span style={{ fontSize: '0.85em' }}>♡</span>
              </span>
              <span style={{ color: '#c4101a', fontSize: 'clamp(14px, 1.8vw, 22px)' }}>♥</span>
            </div>
            <div>
              <svg viewBox="0 0 180 12" style={{ width: '44%', height: '10px', marginTop: '2px' }}>
                <path d="M10,6 Q90,2 170,6" stroke="#be0e19" strokeWidth="4.2" strokeLinecap="round" fill="none" />
              </svg>
            </div>
          </div>

          <svg
            viewBox="0 0 500 220"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              height: '46%',
              zIndex: 4,
              pointerEvents: 'none',
            }}
          >
            <defs>
              <linearGradient id="envFlap" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8e3be" />
                <stop offset="100%" stopColor="#dfba81" />
              </linearGradient>
            </defs>
            <path d="M0,18 L250,140 L500,18 L500,220 L0,220 Z" fill="url(#envFlap)" stroke="#c79554" strokeWidth="3" />
            <path d="M0,218 L250,105 L500,218" fill="none" stroke="rgba(165,105,40,0.45)" strokeWidth="2.5" />
          </svg>

          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '13%',
              transform: 'translateX(-50%)',
              width: '28%',
              height: '24%',
              zIndex: 6,
              pointerEvents: 'none',
            }}
          >
            <svg viewBox="0 0 160 120" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
              <defs>
                <radialGradient id="waxSealGrad" cx="38%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#ef343d" />
                  <stop offset="60%" stopColor="#b90c15" />
                  <stop offset="100%" stopColor="#690208" />
                </radialGradient>
              </defs>
              <path d="M68,62 L38,112 L58,104 L68,116 L80,66 Z" fill="#9e0810" stroke="#5e0207" strokeWidth="2" />
              <path d="M92,62 L122,112 L102,104 L92,116 L80,66 Z" fill="#9e0810" stroke="#5e0207" strokeWidth="2" />
              <path d="M74,52 C40,14 14,24 16,52 C18,74 48,72 74,56 Z" fill="#c9101a" stroke="#680308" strokeWidth="2" />
              <path d="M86,52 C120,14 146,24 144,52 C142,74 112,72 86,56 Z" fill="#c9101a" stroke="#680308" strokeWidth="2" />
              <circle cx="80" cy="54" r="24" fill="url(#waxSealGrad)" stroke="#700309" strokeWidth="2.5" />
              <circle cx="80" cy="54" r="19" fill="none" stroke="rgba(255,220,165,0.5)" strokeWidth="1.2" />
              <path
                d="M80,39 L72,50 L76,50 L69,60 L75,60 L67,68 L93,68 L85,60 L91,60 L84,50 L88,50 Z"
                fill="none"
                stroke="#f8d8a0"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Left & Right Polaroids (black placeholder areas initially) */}
      <PhotoFrame
        variant="polaroid"
        src={photos.leftPolaroid || null}
        alt="Left Polaroid"
        className="page3-polaroid-left"
        floatDelay="0.2s"
      />
      <PhotoFrame
        variant="polaroid"
        src={photos.rightPolaroid || null}
        alt="Right Polaroid"
        className="page3-polaroid-right"
        floatDelay="1.1s"
      />

      <Penguin pose="gift" className="page3-penguin" />
      <GiftBox variant="red" className="page3-gift-red" />
      <GiftBox variant="red" className="page3-gift-small" />
      <Lantern className="page3-lantern-mid" />
      <Lantern className="page3-lantern-right" />
      <SnowBottom />
      <NextArrow variant="stitched" onClick={onNext} className="page3-next" />

      <div className="stage-golden-border" />
    </div>
  );
}
