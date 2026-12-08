import { useEffect, useRef, useState } from 'react';
import { SCROLL_SECTIONS } from '../data/portfolioData';
import { SectionSealIcon } from './SumiArtwork';

export function ScrollProgressRing({
  activeSectionId,
  scrollProgress,
  onJumpToSection,
}: {
  activeSectionId: string;
  scrollProgress: number;
  onJumpToSection: (sectionId: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [pinnedByClick, setPinnedByClick] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const activeMeta =
    SCROLL_SECTIONS.find((s) => s.id === activeSectionId) ?? SCROLL_SECTIONS[0];

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.max(0.08, Math.min(1, scrollProgress)));

  // Close menu when clicking outside
  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setPinnedByClick(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setPinnedByClick(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="progress-seal-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!pinnedByClick) setOpen(false);
      }}
    >
      <button
        type="button"
        className="progress-seal-btn"
        aria-expanded={open}
        aria-label={`Section jump menu (${activeMeta.label})`}
        onClick={() => {
          setOpen((prev) => {
            const next = !prev;
            setPinnedByClick(next);
            return next;
          });
        }}
      >
        <svg className="progress-seal-ring" viewBox="0 0 50 50" aria-hidden="true">
          <circle
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            stroke="rgba(130, 34, 34, 0.2)"
            strokeWidth="3.2"
          />
          <circle
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            stroke="#822222"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 25 25)"
          />
        </svg>
        <span className="progress-seal-icon">
          <SectionSealIcon iconKey={activeMeta.iconKey} />
        </span>
      </button>

      {/* Seamless hover bridge container (0px transparent mouse gap!) */}
      {open && (
        <div className="section-jump-bridge">
          <nav className="section-jump-drawer" aria-label="Handscroll section navigation">
            {SCROLL_SECTIONS.map((sec) => {
              const isCurrent = sec.id === activeSectionId;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`section-jump-item ${isCurrent ? 'is-active' : ''}`}
                  onClick={() => {
                    onJumpToSection(sec.id);
                    setOpen(false);
                    setPinnedByClick(false);
                  }}
                >
                  {isCurrent ? `• ${sec.label}` : sec.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}
