import React, { useEffect, useState } from 'react';
import IntroSequence from './components/IntroSequence';
import BackgroundMusic from './components/BackgroundMusic';
import Snowfall from './components/Snowfall';
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Page3 from './pages/Page3';
import Page4 from './pages/Page4';
import Page5 from './pages/Page5';

// Page 2 (12 months) dummy WebP images — replace files in src/assets/images/ anytime
import januaryImg from './assets/images/january.webp';
import februaryImg from './assets/images/february.webp';
import marchImg from './assets/images/march.webp';
import aprilImg from './assets/images/april.webp';
import mayImg from './assets/images/may.webp';
import juneImg from './assets/images/june.webp';
import julyImg from './assets/images/july.webp';
import augustImg from './assets/images/august.webp';
import septemberImg from './assets/images/september.webp';
import octoberImg from './assets/images/october.webp';
import novemberImg from './assets/images/november.webp';
import decemberImg from './assets/images/december.webp';

// Page 3 (2 Polaroids)
import page3LeftImg from './assets/images/page3-left.webp';
import page3RightImg from './assets/images/page3-right.webp';

// Page 4 (4 Frames)
import page4_1Img from './assets/images/page4-1.webp';
import page4_2Img from './assets/images/page4-2.webp';
import page4_3Img from './assets/images/page4-3.webp';
import page4_4Img from './assets/images/page4-4.webp';

// Page 5 (1 Main Frame)
import page5MainImg from './assets/images/page5-main.webp';

const INITIAL_PHOTOS = {
  // Page 2 (12 months)
  January: januaryImg,
  February: februaryImg,
  March: marchImg,
  April: aprilImg,
  May: mayImg,
  June: juneImg,
  July: julyImg,
  August: augustImg,
  September: septemberImg,
  October: octoberImg,
  November: novemberImg,
  December: decemberImg,
  // Page 3 (2 Polaroids)
  leftPolaroid: page3LeftImg,
  rightPolaroid: page3RightImg,
  // Page 4 (4 Frames)
  p4_1: page4_1Img,
  p4_2: page4_2Img,
  p4_3: page4_3Img,
  p4_4: page4_4Img,
  // Page 5 (1 Main Frame)
  mainGirl: page5MainImg,
};

function getInitialRoute() {
  if (typeof window === 'undefined') return { intro: true, page: 1 };
  const params = new URLSearchParams(window.location.search);
  const p = Number(params.get('page'));
  if (p >= 1 && p <= 5) {
    return { intro: false, page: p };
  }
  return { intro: true, page: 1 };
}

export default function App() {
  const initial = getInitialRoute();
  const [showIntro, setShowIntro] = useState(initial.intro);
  const [currentPage, setCurrentPage] = useState(initial.page);

  useEffect(() => {
    // Preload all WebP photos in the background for instant page transitions
    Object.values(INITIAL_PHOTOS).forEach((src) => {
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, []);

  const handleNext = () => {
    if (currentPage >= 5) {
      // Pressing NEXT on Page 5 restarts from the very beginning (Intro rocket & popup)
      setCurrentPage(1);
      setShowIntro(true);
    } else {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div className="app-viewport">
      <BackgroundMusic />
      {showIntro ? (
        <IntroSequence onComplete={() => setShowIntro(false)} />
      ) : (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {currentPage === 1 && <Page1 onNext={handleNext} />}
          {currentPage === 2 && <Page2 onNext={handleNext} photos={INITIAL_PHOTOS} />}
          {currentPage === 3 && <Page3 onNext={handleNext} photos={INITIAL_PHOTOS} />}
          {currentPage === 4 && <Page4 onNext={handleNext} photos={INITIAL_PHOTOS} />}
          {currentPage === 5 && <Page5 onNext={handleNext} photos={INITIAL_PHOTOS} />}
          <Snowfall />
        </div>
      )}
    </div>
  );
}
