import React from 'react';
import FairyLights from '../components/FairyLights';
import Fireworks from '../components/Fireworks';
import PineDecor from '../components/PineDecor';
import Sparkles from '../components/Sparkles';
import SnowBottom from '../components/SnowBottom';
import PhotoFrame from '../components/PhotoFrame';
import Lantern from '../components/Lantern';
import GiftBox from '../components/GiftBox';
import RibbonBow from '../components/RibbonBow';
import NextArrow from '../components/NextArrow';
import Penguin from '../components/Penguin';
import poinsettiaImg from '../assets/poinsettia.webp';
import './Page4.css';

const PAGE4_BURSTS = [
  { x: 34, y: 15, radius: 10, rays: 24, period: 3.8, delay: 0.3 },
];

const PAGE4_SNOWFLAKES = [
  { left: '49%', top: '49%', size: 28 },
  { left: '26%', top: '47%', size: 24 },
  { left: '19%', top: '61%', size: 26 },
  { left: '66%', top: '41%', size: 24 },
];

const PAGE4_SPARKLES = [
  { left: '34%', top: '4%', size: 20 },
  { left: '58%', top: '76%', size: 20 },
];

export default function Page4({ onNext, photos = {} }) {
  return (
    <div className="stage-frame">
      <div className="stage-bokeh" />
      <Fireworks bursts={PAGE4_BURSTS} />
      <PineDecor sideTrees />
      <FairyLights variant="wide" />
      <Sparkles items={PAGE4_SPARKLES} snowflakes={PAGE4_SNOWFLAKES} />

      {/* Top-right Dear Liyu baby card */}
      <div className="parchment-box page4-dear-card">
        <div className="page4-dear-title">Dude 🧿🌸🎀</div>
        <div className="page4-dear-body">
          ydd ha tumne bola tha ma har roz ghar ma bolti hu mera aaj birthday ha"HAPPY BIRTHDAY DUDE"and "Happy New Year Too" Kal&apos; maza aya ghum ka thankyu so much dude,
          bass hath pakadne mil jata too maza aa jta 😘 🤣 💋🥺🩷
        </div>
      </div>

      {/* 4 Black Photo Frames */}
      <PhotoFrame src={photos.p4_1 || null} alt="Memory 1" className="page4-frame-1" floatDelay="0s" />
      <PhotoFrame src={photos.p4_2 || null} alt="Memory 2" className="page4-frame-2" floatDelay="0.6s" />
      <PhotoFrame src={photos.p4_3 || null} alt="Memory 3" className="page4-frame-3" floatDelay="1.1s" />
      <PhotoFrame src={photos.p4_4 || null} alt="Memory 4" className="page4-frame-4" topTape floatDelay="0.3s" />

      {/* Center Heading */}
      <div className="page4-heading">
        <div className="page4-heading-word">Favorite</div>
        <div className="page4-heading-word">
          person <span style={{ color: '#d4121c' }}>♡</span>
        </div>
      </div>

      <img src={poinsettiaImg} alt="" className="page4-poinsettia" />
      <RibbonBow variant="red" className="page4-bow" rotation="-6deg" />

      {/* Left Note Card 1 */}
      <div className="parchment-box page4-card-left1">
        <div
          style={{
            position: 'absolute',
            top: '-10px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#f8e6c5',
            border: '1.5px solid #c6914c',
            borderRadius: '50%',
            width: 22,
            height: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#c4101a',
            fontSize: 12,
          }}
        >
          ♥
        </div>
        &ldquo;Thank you ............dude meri to life ma bohot prblems aati ha but I&apos;wish tumhari nayi saal achi jaye hamesh haste rho jaise abhi rahte ho
       fav person I&apos;m so in tears to tell you how much you mean to me 🥺💕💋&rdquo;
      </div>

      {/* Left Note Card 2 */}
      <div className="parchment-box page4-card-left2">
        &ldquo; Tumhare aaspass hone se tumhari harr cheeza achi lagne lgti ha , gobaar bhi🤣 walk ma dhakka deta na meko gobar ma gir jaye ..ma chidhauna . Thumari bak bak sunana psnd ha, time spend krna, walk ma milna har cheez 
        meko tumhari har cheeza achi lgti   🥺🥰🩷&rdquo;
      </div>

      {/* BESTIES badge */}
      <div className="page4-besties">
        <div>CRUSH</div>
        <div style={{ fontSize: '0.85em', marginTop: '-4px' }}>♥</div>
      </div>

      {/* Middle-bottom journey card */}
      <div className="parchment-box page4-card-mid">
        From our first day in ground till this very moment, it&apos;s been one unforgettable journey
        like how much we became close and evolved with time. how much I&apos;m blessed to have youuu
        and two strangers became close, &amp; in a most unexpected way possible...💙🩷
      </div>

      {/* Mobile tiny "I love you : 11 wish," tag */}
      <div className="parchment-box page4-ilove">Htt : chand khi ki😂,</div>

      {/* Forever thankful card */}
      <div className="parchment-box page4-card-bottom">
        &ldquo;Forever thankful for everything....... ❤️❤️&rdquo;
      </div>

      {/* Penguin (bouquet pose / gift pose) */}
      <Penguin pose="bouquet" className="page4-penguin" />

      {/* cutie PIE badge */}
      <div className="page4-cutie-pie">
        <div>cutie</div>
        <div>
          <span style={{ color: '#c4101a' }}>♥</span>PIE
        </div>
      </div>

      <Lantern className="page4-lantern" />
      <GiftBox variant="red" className="page4-gift-red" />
      <GiftBox variant="cream" className="page4-gift-cream" />
      <SnowBottom />
      <NextArrow variant="stitched" onClick={onNext} className="page4-next" />

      <div className="stage-golden-border" />
    </div>
  );
}
