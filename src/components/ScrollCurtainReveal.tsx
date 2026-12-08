import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ScrollRodCap } from './SumiArtwork';

export function ScrollCurtainReveal({
  isOpen,
  onOpen,
}: {
  isOpen: boolean;
  onOpen: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const [loadProgress, setLoadProgress] = useState(0);
  const [readyToUnroll, setReadyToUnroll] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Brief smooth calligraphy preloader gauge while fonts & initial artwork hydrate
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = reducedMotion ? 120 : 650;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setLoadProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setReadyToUnroll(true);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  // Listen for initial downward wheel/touch/key gesture when curtain is closed
  useEffect(() => {
    if (!readyToUnroll || isOpen) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 4 || Math.abs(e.deltaX) > 4) {
        e.preventDefault();
        onOpen();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        onOpen();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKey);
    };
  }, [readyToUnroll, isOpen, onOpen]);

  // Remove overlay cleanly after rods slide apart
  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => setDismissed(true), reducedMotion ? 80 : 950);
    return () => window.clearTimeout(t);
  }, [isOpen, reducedMotion]);

  if (dismissed) return null;

  return (
    <div
      className={`curtain-overlay ${isOpen ? 'is-unrolled' : ''}`}
      role="dialog"
      aria-modal={!isOpen}
      aria-label="Scroll cover"
      onClick={() => {
        if (readyToUnroll && !isOpen) onOpen();
      }}
    >
      {/* Left Crimson Lacquer Roll Curtain Half */}
      <div className="curtain-half curtain-half--left">
        <div className="curtain-paper-shadow" />
        <ScrollRodCap side="left" />
      </div>

      {/* Right Crimson Lacquer Roll Curtain Half */}
      <div className="curtain-half curtain-half--right">
        <ScrollRodCap side="right" />
        <div className="curtain-paper-shadow" />
      </div>

      {/* Center Seam Loader & "Scroll down to Explore" Cue */}
      <div className={`curtain-center-ui ${isOpen ? 'is-fading' : ''}`}>
        {!readyToUnroll ? (
          <div className="curtain-loader-block">
            <span className="curtain-loader-title">UNROLLING ARCHIVE</span>
            <div className="curtain-loader-track">
              <div className="curtain-loader-fill" style={{ width: `${loadProgress}%` }} />
            </div>
            <span className="curtain-loader-pct">{loadProgress}%</span>
          </div>
        ) : (
          <button
            type="button"
            className="curtain-explore-btn"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
          >
            <span className="curtain-explore-text">Scroll down to Explore</span>
            <svg
              className="curtain-mouse-icon"
              width="20"
              height="30"
              viewBox="0 0 24 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <rect x="4" y="2" width="16" height="28" rx="8" />
              <path d="M12 8v5" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
