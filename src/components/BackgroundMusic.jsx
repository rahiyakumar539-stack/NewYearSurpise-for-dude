import { useEffect, useRef } from 'react';

/**
 * Plays cozy holiday background music in a continuous loop.
 * Attempts immediate playback and automatically starts on the user's
 * first tap/click/key anywhere on the screen if blocked by autoplay policy.
 */
export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio('/holiday-music.wav');
    audio.loop = true;
    audio.volume = 0.48;
    audio.preload = 'metadata';
    audioRef.current = audio;

    const tryPlay = () => {
      if (startedRef.current) return;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          startedRef.current = true;
          cleanupListeners();
        }).catch(() => {
          // Will unlock on first screen tap
        });
      }
    };

    const onFirstInteraction = () => {
      tryPlay();
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', onFirstInteraction, true);
      window.removeEventListener('touchstart', onFirstInteraction, true);
      window.removeEventListener('click', onFirstInteraction, true);
      window.removeEventListener('keydown', onFirstInteraction, true);
    };

    window.addEventListener('pointerdown', onFirstInteraction, { capture: true, passive: true });
    window.addEventListener('touchstart', onFirstInteraction, { capture: true, passive: true });
    window.addEventListener('click', onFirstInteraction, { capture: true, passive: true });
    window.addEventListener('keydown', onFirstInteraction, { capture: true, passive: true });

    tryPlay();

    return () => {
      cleanupListeners();
      audio.pause();
      audio.src = '';
    };
  }, []);

  return null;
}
