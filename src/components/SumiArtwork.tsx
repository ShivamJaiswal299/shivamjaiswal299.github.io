import { useEffect, useRef, useState } from 'react';
import { ScrollSectionMeta } from '../data/portfolioData';

/** Global inline SVG clip paths & organic dry-brush displacement filters */
export function TornPaperFilterDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
      <defs>
        <clipPath id="torn-card-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.014,0.025 L0.08,0.015 L0.15,0.028 L0.22,0.012 L0.31,0.026 L0.39,0.013 L0.48,0.024 L0.57,0.011 L0.66,0.025 L0.74,0.014 L0.83,0.026 L0.91,0.013 L0.985,0.024 L0.996,0.11 L0.982,0.19 L0.995,0.29 L0.984,0.38 L0.996,0.48 L0.983,0.58 L0.995,0.68 L0.981,0.77 L0.994,0.88 L0.984,0.975 L0.91,0.988 L0.82,0.972 L0.73,0.987 L0.64,0.974 L0.55,0.989 L0.46,0.973 L0.37,0.988 L0.28,0.975 L0.19,0.986 L0.10,0.973 L0.018,0.984 L0.006,0.89 L0.018,0.79 L0.005,0.69 L0.019,0.59 L0.007,0.49 L0.02,0.39 L0.006,0.29 L0.019,0.19 L0.007,0.09 Z" />
        </clipPath>

        <clipPath id="torn-thumb-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.025,0.04 L0.18,0.015 L0.35,0.045 L0.54,0.012 L0.72,0.042 L0.88,0.018 L0.978,0.045 L0.992,0.22 L0.968,0.42 L0.994,0.62 L0.972,0.81 L0.986,0.965 L0.82,0.985 L0.65,0.958 L0.48,0.988 L0.31,0.962 L0.14,0.984 L0.022,0.955 L0.008,0.78 L0.028,0.58 L0.006,0.39 L0.026,0.20 Z" />
        </clipPath>

        <filter id="sumi-brush-filter" x="-6%" y="-18%" width="112%" height="136%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

/** Seamless golden-silk Japanese Emakimono cloud & crane border pattern for top & bottom rails */
export function ScrollCloudBrocadeStrip({ position }: { position: 'top' | 'bottom' }) {
  return (
    <div className={`brocade-rail brocade-rail--${position}`} aria-hidden="true">
      <div className="brocade-pattern-inner" />
      <div className="brocade-gold-seam" />
    </div>
  );
}

/** Realistic 3D-shaded crimson lacquer scroll roller rod */
export function ScrollRodCap({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`scroll-rod scroll-rod--${side}`} aria-hidden="true">
      <div className="scroll-rod-finial scroll-rod-finial--top" />
      <div className="scroll-rod-body">
        <svg className="scroll-rod-filigree" viewBox="0 0 96 760" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="rgba(225, 190, 112, 0.56)" strokeWidth="1.25">
            <path d="M16 42 H80 M16 54 H80 M34 42 V74 M62 42 V74 M24 68 H72" strokeWidth="1.8" />
            <path d="M22 390 C34 374, 54 374, 68 388 C58 395, 42 400, 22 390 Z" fill="rgba(225,190,112,0.2)" />
            <path d="M44 382 C48 358, 66 346, 82 356 C66 364, 54 374, 46 385" strokeWidth="1.5" />
            <path d="M68 388 C76 384, 84 388, 88 394" />
            <path d="M10 560 Q32 544 48 560 T86 558" />
            <path d="M18 574 Q42 560 56 575 T84 574" />
            <path d="M12 630 Q36 618 52 632 T82 628" />
          </g>
        </svg>
        <div className="scroll-rod-sheen" />
      </div>
      <div className="scroll-rod-finial scroll-rod-finial--bottom" />
    </div>
  );
}

/**
 * Interactive Hero Portrait Stage using Shivam's exact #3 reference artwork (public/art/hero-character.jpg)
 * enhanced with real cursor-tracking iris/pupils inside his eyeglasses, natural blinks, & subtle head tilt.
 */
export function HeroPortraitStage({ reducedMotion }: { reducedMotion: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [gaze, setGaze] = useState({ dx: 0, dy: 0, parallaxX: 0, parallaxY: 0 });
  const [blinking, setBlinking] = useState(false);

  // Cursor-tracking eye gaze math relative to glasses position
  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width * 0.46;
      const eyeCenterY = rect.top + rect.height * 0.49;

      const rawX = (e.clientX - eyeCenterX) / 280;
      const rawY = (e.clientY - eyeCenterY) / 260;
      const mag = Math.hypot(rawX, rawY);
      const clampedMag = mag > 1 ? 1 / mag : 1;

      const dx = rawX * clampedMag * 2.1;
      const dy = rawY * clampedMag * 1.45;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;

      setGaze({ dx, dy, parallaxX: nx * 5, parallaxY: ny * 3.5 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  // Subtle organic natural blink every ~4.2s
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 160);
    }, 4300);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <div ref={stageRef} className="hero-artwork-stage">
      <div
        className="hero-character-rig"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${gaze.parallaxX * 0.5}px, ${gaze.parallaxY * 0.4}px, 0)`,
        }}
      >
        {/* Base transparent sumi watercolor portrait (#3) */}
        <img
          src="/art/hero-character.png"
          alt="Hand-painted sumi-e illustration of Shivam Jaiswal with glasses, brushed crimson sun, and sparrow"
          className="hero-character-img"
        />

        {/* Animated breeze layers masked to outer hair curls & lower haori kimono robes (#3) */}
        {!reducedMotion && (
          <>
            <img
              src="/art/hero-character.png"
              alt=""
              aria-hidden="true"
              className="hero-character-img hero-wind-hair-layer"
            />
            <img
              src="/art/hero-character.png"
              alt=""
              aria-hidden="true"
              className="hero-character-img hero-wind-coat-layer"
            />
            <svg className="hero-wind-wisps-svg" viewBox="0 0 100 100" aria-hidden="true">
              <g fill="none" stroke="#2d261e" strokeLinecap="round" opacity="0.52">
                <path
                  className="hero-hair-strand hero-hair-strand--1"
                  d="M28,39 Q22,36 20,40"
                  strokeWidth="0.45"
                />
                <path
                  className="hero-hair-strand hero-hair-strand--2"
                  d="M72,33 Q80,31 83,35"
                  strokeWidth="0.45"
                />
                <path
                  className="hero-hair-strand hero-hair-strand--3"
                  d="M74,41 Q82,42 84,38"
                  strokeWidth="0.42"
                />
                <path
                  className="hero-coat-fold"
                  d="M36,78 Q31,86 28,94 M62,74 Q69,83 74,92"
                  stroke="#364252"
                  strokeWidth="0.55"
                  opacity="0.38"
                />
              </g>
            </svg>
          </>
        )}

        {/* Animated Cursor-Tracking Irises mathematically calibrated to lens pixels */}
        <svg className="hero-eyes-overlay" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <clipPath id="hero-eye-left-clip">
              <ellipse cx="0" cy="0" rx="1.95" ry={blinking ? 0.22 : 1.18} />
            </clipPath>
            <clipPath id="hero-eye-right-clip">
              <ellipse cx="0" cy="0" rx="1.9" ry={blinking ? 0.22 : 1.15} />
            </clipPath>
          </defs>

          {/* Left eye aperture (viewer left) */}
          <g transform={`translate(${39.75}, ${47.7})`}>
            <ellipse cx="0" cy="0" rx="1.95" ry={blinking ? 0.22 : 1.18} fill="#faf6ea" opacity="0.96" />
            {!blinking && (
              <g clipPath="url(#hero-eye-left-clip)">
                <g transform={`translate(${gaze.dx * 0.42}, ${gaze.dy * 0.26})`}>
                  <circle cx="0" cy="0" r="1.05" fill="#271d18" />
                  <circle cx="0.32" cy="-0.32" r="0.32" fill="#ffffff" />
                </g>
              </g>
            )}
          </g>

          {/* Right eye aperture (viewer right) */}
          <g transform={`translate(${52.75}, ${46.25})`}>
            <ellipse cx="0" cy="0" rx="1.9" ry={blinking ? 0.22 : 1.15} fill="#faf6ea" opacity="0.96" />
            {!blinking && (
              <g clipPath="url(#hero-eye-right-clip)">
                <g transform={`translate(${gaze.dx * 0.42}, ${gaze.dy * 0.26})`}>
                  <circle cx="0" cy="0" r="1.02" fill="#271d18" />
                  <circle cx="0.31" cy="-0.31" r="0.31" fill="#ffffff" />
                </g>
              </g>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
}

/** Organic dry-brushed crimson paint stroke bar matching reference Hero primary CTA (#6) */
export function HeroBrushWorkFillSvg() {
  return (
    <svg className="hero-brush-fill-svg" viewBox="0 0 240 68" preserveAspectRatio="none" aria-hidden="true">
      <g filter="url(#sumi-brush-filter)">
        <path
          d="M14,22 C44,12 115,10 185,12 C214,13 230,19 228,34 C226,48 212,56 178,56 C115,57 52,58 18,52 C6,49 4,34 14,22 Z"
          fill="#8b2a22"
        />
        <path
          d="M2,30 L28,26 M212,24 L238,21 M6,44 L36,46 M206,46 L235,44"
          stroke="#8b2a22"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy hand-brushed double oval outline for RESUME CTA (#6) */
export function BrushOvalStrokeSvg() {
  return (
    <svg className="brush-oval-svg" viewBox="0 0 180 70" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M14,37 C12,15 58,7 104,9 C150,11 172,24 168,42 C164,60 120,65 72,62 C24,59 10,48 16,28"
        fill="none"
        stroke="#822222"
        strokeWidth="2.4"
        strokeLinecap="round"
        filter="url(#sumi-brush-filter)"
      />
      <path
        d="M22,34 C24,18 68,12 110,14 C146,16 164,28 161,40"
        fill="none"
        stroke="#8b2a22"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/** Jagged dry-brush crimson strikethrough rendered when Testimonials scroll into view */
export function CrimsonBrushStrike({ progress }: { progress: number }) {
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <svg className="crimson-strike-svg" viewBox="0 0 320 42" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M6,26 C72,18 148,14 218,17 C264,19 294,15 314,13"
        fill="none"
        stroke="#822222"
        strokeWidth="4.2"
        strokeLinecap="round"
        filter="url(#sumi-brush-filter)"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - clamped}
      />
      <path
        d="M14,31 C88,24 176,21 298,18"
        fill="none"
        stroke="#8b2a22"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity={0.75 * clamped}
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - clamped}
      />
    </svg>
  );
}

/** Crisp SVG logo glyphs inside the interactive Fisheye Bubble Grid (#9) */
export function FisheyeTechIcon({ id, size = 34 }: { id: string; size?: number }) {
  const p = { width: size, height: size, viewBox: '0 0 40 40', fill: 'none', stroke: '#4a3520', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  switch (id) {
    case 'react':
      return (
        <svg {...p}>
          <circle cx="20" cy="20" r="2.8" fill="#4a3520" stroke="none" />
          <ellipse cx="20" cy="20" rx="14" ry="5.5" />
          <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(120 20 20)" />
        </svg>
      );
    case 'html':
      return (
        <svg {...p}>
          <path d="M8 6h24l-2.2 23L20 33l-9.8-4L8 6Z" fill="rgba(74,53,32,0.12)" />
          <path d="M25 13H15l.6 6.2H24l-.7 6.8L20 27l-3.3-1-.2-2.2" />
        </svg>
      );
    case 'css':
      return (
        <svg {...p}>
          <path d="M8 6h24l-2.2 23L20 33l-9.8-4L8 6Z" fill="rgba(74,53,32,0.12)" />
          <path d="M15 13h10l-1 6h-7.5M24 19l-.7 6.8L20 27l-3.4-1-.2-2" />
        </svg>
      );
    case 'js':
      return (
        <svg {...p}>
          <rect x="7" y="7" width="26" height="26" rx="3" fill="rgba(74,53,32,0.14)" />
          <text x="20" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="#4a3520" stroke="none">JS</text>
        </svg>
      );
    case 'ts':
      return (
        <svg {...p}>
          <rect x="7" y="7" width="26" height="26" rx="3" fill="rgba(74,53,32,0.14)" />
          <text x="20" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="#4a3520" stroke="none">TS</text>
        </svg>
      );
    case 'python':
      return (
        <svg {...p}>
          <path d="M13 15v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v5H16a4 4 0 0 0-4 4v4H10a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h3Z" fill="rgba(74,53,32,0.16)" />
          <path d="M27 25v3a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4v-5h11a4 4 0 0 0 4-4v-4h2a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-3Z" />
          <circle cx="17" cy="11.5" r="1.2" fill="#4a3520" stroke="none" />
          <circle cx="23" cy="28.5" r="1.2" fill="#4a3520" stroke="none" />
        </svg>
      );
    case 'cpp':
    case 'c':
      return (
        <svg {...p}>
          <polygon points="20,5 33,12.5 33,27.5 20,35 7,27.5 7,12.5" fill="rgba(74,53,32,0.14)" />
          <text x="20" y="24.5" textAnchor="middle" fontSize={id === 'cpp' ? '12' : '15'} fontWeight="700" fill="#4a3520" stroke="none">
            {id === 'cpp' ? 'C++' : 'C'}
          </text>
        </svg>
      );
    case 'java':
      return (
        <svg {...p}>
          <path d="M11 21h14v5a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6v-5Z" fill="rgba(74,53,32,0.12)" />
          <path d="M25 22h2.5a2.5 2.5 0 0 1 0 5H25M10 34h16" />
          <path d="M15 17c-1.5-2.5 2-4 0-7M21 16c-1.5-2.5 2-4 0-6.5" />
        </svg>
      );
    case 'nosql':
      return (
        <svg {...p}>
          <ellipse cx="20" cy="11" rx="11" ry="4" fill="rgba(74,53,32,0.12)" />
          <path d="M9 11v18c0 2.2 4.9 4 11 4s11-1.8 11-4V11" />
          <path d="M9 18c0 2.2 4.9 4 11 4s11-1.8 11-4M9 24.5c0 2.2 4.9 4 11 4s11-1.8 11-4" />
        </svg>
      );
    case 'aws':
      return (
        <svg {...p}>
          <path
            d="M12 22h17a4.5 4.5 0 0 0 .4-9 6 6 0 0 0-11.5-1.5A4.5 4.5 0 0 0 12 22Z"
            fill="rgba(74,53,32,0.14)"
          />
          <path d="M10 27c6 4.5 14 4.5 20 0" strokeWidth="2.3" />
          <path d="M28 25l3 1.5-1.5 3" strokeWidth="1.8" />
        </svg>
      );
    case 'github':
      return (
        <svg {...p}>
          <circle cx="20" cy="20" r="13" fill="rgba(74,53,32,0.12)" />
          <path d="M16 32v-3.8c-3.5.8-4.5-1.5-4.5-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.9 1 .1-.8.4-1.3.8-1.6-2.8-.3-5.8-1.4-5.8-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1.1-.3 3.5 1.3a12 12 0 0 1 6.4 0c2.4-1.6 3.5-1.3 3.5-1.3.7 1.7.2 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-3 5.9-5.8 6.2.5.4.9 1.2.9 2.3V32" />
        </svg>
      );
    case 'spring':
      return (
        <svg {...p}>
          <circle cx="20" cy="20" r="13" fill="rgba(74,53,32,0.12)" />
          <path d="M13 26c4-8 10-12 17-12-2 8-7 13-15 12" />
          <path d="M14 27c3-4 7-6 11-7" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" fill="rgba(74,53,32,0.14)" />
          <text x="20" y="23" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#4a3520" stroke="none">WASM</text>
        </svg>
      );
  }
}

/** Minimalist calligraphy signature mark ("Shivam" + fox ear crest) */
export function CalligraphicSignature() {
  return (
    <svg className="shivam-signature-svg" viewBox="0 0 260 92" aria-label="Shivam signature crest">
      <g fill="none" stroke="#3c3c35" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M62,38 C56,31 54,19 59,13 L68,24 C73,22 79,22 84,24 L93,13 C98,19 95,31 89,37"
          strokeWidth="2.3"
        />
        <circle cx="68" cy="31" r="1.4" fill="#3c3c35" />
        <circle cx="81" cy="31" r="1.4" fill="#3c3c35" />
        <path d="M72,37 L75,39 L78,37" strokeWidth="1.8" />
        <path
          d="M91,37 C98,52 74,73 48,76 C36,77 32,70 43,62 C62,49 88,43 102,44 C101,51 98,56 97,59 M110,41 V59 M111,49 C117,43 123,44 123,59 M131,47 V59 M131,39 V40 M140,47 L147,59 L154,47 M162,53 C162,47 171,46 172,53 C172,58 165,60 162,55 M172,53 V59 M181,47 V59 M181,50 C186,45 191,47 191,59 M191,50 C196,45 202,47 202,59 C214,61 224,55 227,45 C228,39 221,36 218,40"
          strokeWidth="2.4"
        />
        <rect x="234" y="42" width="16" height="16" rx="2" fill="#822222" stroke="none" />
        <path d="M238,47 H246 M242,47 V54" stroke="#fcfbe3" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/** Graceful sumi-e ink-wash fawn for Footer right margin */
export function SumiFawnIllustration() {
  return (
    <svg className="fawn-ink-svg" viewBox="0 0 280 420" aria-hidden="true">
      <defs>
        <radialGradient id="fawn-wash-body" cx="52%" cy="46%" r="54%">
          <stop offset="0%" stopColor="rgba(68, 67, 60, 0.34)" />
          <stop offset="68%" stopColor="rgba(68, 67, 60, 0.14)" />
          <stop offset="100%" stopColor="rgba(68, 67, 60, 0)" />
        </radialGradient>
        <radialGradient id="fawn-wash-head" cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="rgba(60, 60, 53, 0.38)" />
          <stop offset="72%" stopColor="rgba(60, 60, 53, 0.12)" />
          <stop offset="100%" stopColor="rgba(60, 60, 53, 0)" />
        </radialGradient>
      </defs>
      <g filter="url(#sumi-brush-filter)">
        <ellipse cx="182" cy="212" rx="52" ry="44" fill="url(#fawn-wash-body)" />
        <ellipse cx="144" cy="142" rx="22" ry="48" fill="url(#fawn-wash-head)" transform="rotate(-14 144 142)" />
        <ellipse cx="108" cy="76" rx="26" ry="18" fill="url(#fawn-wash-head)" />
        <g fill="none" stroke="#45443d" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M150,152 C188,144 224,162 230,204 C234,234 218,262 190,274 L182,364 M210,256 L224,370 M142,258 L134,372 M126,248 L108,354"
            strokeWidth="2.8"
            opacity="0.72"
          />
          <path
            d="M148,158 C132,126 125,94 118,68 C108,58 92,56 79,63 C71,68 74,78 86,82 C100,86 112,86 122,94 C132,102 138,132 144,162"
            strokeWidth="2.8"
            opacity="0.76"
          />
          <path d="M118,65 C130,44 146,36 150,46 C148,58 134,66 122,70" strokeWidth="2.2" fill="rgba(68,67,60,0.22)" />
          <path d="M108,62 C110,40 120,32 125,41 C124,52 117,60 110,64" strokeWidth="1.9" />
          <path d="M226,184 Q242,172 246,186" strokeWidth="2.4" opacity="0.58" />
          <circle cx="96" cy="69" r="2.6" fill="#32322c" stroke="none" />
          <circle cx="76" cy="67" r="2.8" fill="#32322c" stroke="none" />
          <circle cx="166" cy="186" r="4.2" fill="#fcfbe3" stroke="none" opacity="0.78" />
          <circle cx="185" cy="195" r="3.6" fill="#fcfbe3" stroke="none" opacity="0.78" />
          <circle cx="198" cy="212" r="4.2" fill="#fcfbe3" stroke="none" opacity="0.72" />
          <circle cx="172" cy="214" r="3.2" fill="#fcfbe3" stroke="none" opacity="0.72" />
          <path d="M88,376 Q132,358 176,374 Q206,364 242,378" strokeWidth="2.1" opacity="0.34" />
        </g>
      </g>
    </svg>
  );
}

/** Dynamic icon inside the top-right crimson section progress seal */
export function SectionSealIcon({ iconKey }: { iconKey: ScrollSectionMeta['iconKey'] }) {
  const props = { width: 17, height: 17, viewBox: '0 0 24 24', fill: 'none', stroke: '#822222', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (iconKey) {
    case 'torii':
      return (
        <svg {...props} aria-hidden="true">
          <path d="M3 7c4-1 14-1 18 0M5 10.5h14M8 7v13M16 7v13" />
        </svg>
      );
    case 'stack':
      return (
        <svg {...props} aria-hidden="true">
          <path d="m12 3 8 4.5-8 4.5-8-4.5Z" />
          <path d="m4 12 8 4.5 8-4.5M4 16.5l8 4.5 8-4.5" />
        </svg>
      );
    case 'case':
      return (
        <svg {...props} aria-hidden="true">
          <path d="m3 18 5-9 4 5 3-4 6 8Z" />
        </svg>
      );
    case 'wood':
      return (
        <svg {...props} aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <path d="M8 10h8M8 14h5" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...props} aria-hidden="true">
          <path d="M6 19v-5M12 19V8M18 19v-8" strokeWidth="2.4" />
        </svg>
      );
    case 'ai':
      return (
        <svg {...props} aria-hidden="true">
          <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
        </svg>
      );
    case 'enso':
      return (
        <svg {...props} aria-hidden="true">
          <path d="M18 6a8 8 0 1 0 2 5.5M12 12l5-5M17 7h-4M17 7v4" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...props} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    default:
      return null;
  }
}

/** Crisp Social Handle Brand Logos for Contact Me Dock (#9) */
export function ContactSocialIcon({
  id,
  size = 24,
}: {
  id: 'linkedin' | 'github' | 'leetcode' | 'instagram' | 'email';
  size?: number;
}) {
  switch (id) {
    case 'linkedin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.94c.85 0 1.71.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'email':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
  }
}
