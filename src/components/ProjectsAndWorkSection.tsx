import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_PROJECTS, WorkItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { usePortfolioStore, WorkFilter } from '../store/usePortfolioStore';

const FILTER_LABELS: { id: WorkFilter; label: string }[] = [
  { id: 'all', label: 'ALL WORK' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'work-oss', label: 'INTERNSHIP & OSS' },
];

// Traditional ink-wash scenic backdrops varying per project/certificate (#4)
const PROJECT_BACKDROP: Record<
  string,
  {
    art: string;
    placement: 'right-house' | 'horizon-mountain' | 'left-bamboo' | 'center-geese' | 'corner-pandas';
    accent: string;
    secondaryAccent: string;
  }
> = {
  trafficmind: {
    art: '/art/know-me-mountains.jpg',
    placement: 'horizon-mountain',
    accent: 'rgba(130, 34, 34, 0.1)',
    secondaryAccent: 'rgba(187, 155, 73, 0.16)',
  },
  ailrsa: {
    art: '/art/japanese-house-wash.png',
    placement: 'right-house',
    accent: 'rgba(139, 42, 34, 0.1)',
    secondaryAccent: 'rgba(60, 60, 53, 0.12)',
  },
  'code-tantrum': {
    art: '/art/bamboo-tall.jpg',
    placement: 'left-bamboo',
    accent: 'rgba(60, 74, 90, 0.1)',
    secondaryAccent: 'rgba(130, 34, 34, 0.12)',
  },
  'aws-cloud': {
    art: '/art/geese-strip.jpg',
    placement: 'center-geese',
    accent: 'rgba(187, 140, 52, 0.13)',
    secondaryAccent: 'rgba(60, 60, 53, 0.1)',
  },
  'java-developer': {
    art: '/art/japanese-house-wash.png',
    placement: 'right-house',
    accent: 'rgba(130, 34, 34, 0.1)',
    secondaryAccent: 'rgba(187, 155, 73, 0.14)',
  },
  'java-spring': {
    art: '/art/bamboo-tall.jpg',
    placement: 'left-bamboo',
    accent: 'rgba(72, 112, 68, 0.11)',
    secondaryAccent: 'rgba(187, 155, 73, 0.14)',
  },
  'nosql-db': {
    art: '/art/know-me-mountains.jpg',
    placement: 'horizon-mountain',
    accent: 'rgba(64, 96, 128, 0.1)',
    secondaryAccent: 'rgba(130, 34, 34, 0.1)',
  },
  'potm-kiet': {
    art: '/art/geese-strip.jpg',
    placement: 'center-geese',
    accent: 'rgba(176, 134, 48, 0.13)',
    secondaryAccent: 'rgba(130, 34, 34, 0.1)',
  },
  'tic-tac-toe': {
    art: '/art/pandas-bamboo.jpg',
    placement: 'corner-pandas',
    accent: 'rgba(66, 112, 92, 0.11)',
    secondaryAccent: 'rgba(130, 34, 34, 0.1)',
  },
  'rock-paper-scissors': {
    art: '/art/japanese-house-wash.png',
    placement: 'right-house',
    accent: 'rgba(108, 72, 144, 0.1)',
    secondaryAccent: 'rgba(130, 34, 34, 0.12)',
  },
  'currency-converter': {
    art: '/art/know-me-mountains.jpg',
    placement: 'horizon-mountain',
    accent: 'rgba(54, 106, 98, 0.11)',
    secondaryAccent: 'rgba(187, 155, 73, 0.14)',
  },
  'amazon-clone': {
    art: '/art/bamboo-tall.jpg',
    placement: 'left-bamboo',
    accent: 'rgba(174, 122, 42, 0.12)',
    secondaryAccent: 'rgba(48, 56, 72, 0.1)',
  },
  'leetcode-dsa': {
    art: '/art/geese-strip.jpg',
    placement: 'center-geese',
    accent: 'rgba(130, 34, 34, 0.11)',
    secondaryAccent: 'rgba(60, 60, 53, 0.12)',
  },
  'github-opensource': {
    art: '/art/pandas-bamboo.jpg',
    placement: 'corner-pandas',
    accent: 'rgba(58, 92, 66, 0.11)',
    secondaryAccent: 'rgba(130, 34, 34, 0.1)',
  },
};

interface ProjectsAndWorkProps {
  pwProgress: number;
  onSelectProjectIndex: (idx: number) => void;
  onSelectFilter: (nextFilter: WorkFilter) => void;
}

export function ProjectsAndWorkSection({
  pwProgress,
  onSelectProjectIndex,
  onSelectFilter,
}: ProjectsAndWorkProps) {
  const reducedMotion = useReducedMotion();
  const setModalView = usePortfolioStore((s) => s.setModalView);
  const filter = usePortfolioStore((s) => s.pwFilter);
  const activeIndex = usePortfolioStore((s) => s.pwActiveIndex);

  const [tilt, setTilt] = useState({ rx: 5, ry: -12, ghostX: 0, ghostY: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const prevIdRef = useRef<string>('');
  const [transitionKey, setTransitionKey] = useState(0);

  const items: WorkItem[] = useMemo(() => {
    if (filter === 'all') return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.filterGroup === filter);
  }, [filter]);

  const safeIdx = Math.min(activeIndex, Math.max(0, items.length - 1));
  const current = items[safeIdx] ?? ALL_PROJECTS[0];
  const bgTheme = PROJECT_BACKDROP[current.id] ?? {
    art: '/art/japanese-house-wash.png',
    placement: 'right-house' as const,
    accent: 'rgba(130, 34, 34, 0.1)',
    secondaryAccent: 'rgba(187, 155, 73, 0.14)',
  };

  useEffect(() => {
    if (prevIdRef.current !== current.id) {
      prevIdRef.current = current.id;
      setTransitionKey((k) => k + 1);
    }
  }, [current.id]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setTilt({
      rx: 6 - ny * 7,
      ry: -12 + nx * 10,
      ghostX: nx * -16,
      ghostY: ny * -12,
    });
  };

  return (
    <section
      id="projects-work"
      ref={stageRef}
      className="scroll-section projects-work-section"
      aria-label="Projects and Work Showcase"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 5, ry: -12, ghostX: 0, ghostY: 0 })}
    >
      {/* Blended Traditional Sumi Scenic Background Changing Per Project (#4) */}
      <div key={`bg-${current.id}`} className="pw-bg-atmosphere" aria-hidden="true">
        <div
          className="pw-bg-wash pw-bg-wash--primary"
          style={{ background: `radial-gradient(circle, ${bgTheme.accent} 0%, transparent 68%)` }}
        />
        <div
          className="pw-bg-wash pw-bg-wash--secondary"
          style={{ background: `radial-gradient(circle, ${bgTheme.secondaryAccent} 0%, transparent 72%)` }}
        />
        <img
          src={bgTheme.art}
          alt=""
          className={`pw-bg-scenery pw-bg-scenery--${bgTheme.placement}`}
        />
      </div>

      {/* Left Vertical Rotated Studio Rail — Smooth Theme Typography (#6) */}
      <aside className="pw-left-rail" aria-label="Projects and certifications switcher">
        <div className="pw-rail-scroll-track" aria-hidden="true">
          <div
            className="pw-rail-scroll-fill"
            style={{ height: `${Math.max(8, Math.min(100, pwProgress * 100))}%` }}
          />
        </div>
        <div className="pw-rail-items">
          {items.map((item, idx) => {
            const isActive = idx === safeIdx;
            return (
              <button
                key={item.id}
                type="button"
                className={`pw-rail-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectProjectIndex(idx)}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="pw-rail-num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="pw-rail-name">{item.displayTitle}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Full-Page Stage Content (Zero scroll-helper banner clutter #4) */}
      <div className="pw-stage-main">
        <header className="pw-topbar pw-topbar--clean">
          <div className="pw-topbar-left">
            <span className="pw-code-index">001 // PROJECTS &amp; WORK</span>
            <div className="pw-filter-row" role="tablist" aria-label="Filter items">
              {FILTER_LABELS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  className={`pw-filter-pill ${filter === f.id ? 'is-active' : ''}`}
                  onClick={() => onSelectFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pw-topbar-right">
            <span className="pw-count-readout">
              {String(safeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="pw-grid-btn"
              onClick={() => setModalView({ type: 'all-work' })}
            >
              INDEX +
            </button>
          </div>
        </header>

        {/* Central Showcase Split with Larger Artifact Frame (#4) */}
        <div className="pw-showcase-split">
          <div className="pw-copy-col">
            <div className="pw-item-eyebrow">
              <span>{current.category}</span>
              <span>·</span>
              <span>{current.dateLabel}</span>
              {current.metrics && (
                <>
                  <span>·</span>
                  <strong>{current.metrics}</strong>
                </>
              )}
            </div>

            <div key={`title-${current.id}-${transitionKey}`} className="pw-kinetic-title-wrap">
              <h2 className="pw-giant-title">{current.displayTitle}</h2>
            </div>

            <div className="pw-narrative-row">
              <span className="pw-vertical-accent" aria-hidden="true" />
              <div key={`body-${current.id}-${transitionKey}`} className="pw-narrative-text">
                <p className="pw-summary-copy">{current.shortDesc}</p>
                <p className="pw-kicker-copy">{current.kicker}</p>
              </div>
            </div>

            <div className="pw-controls-bar">
              <button
                type="button"
                className="pw-inspect-cta"
                onClick={() => setModalView({ type: 'project', project: current })}
              >
                Inspect Details →
              </button>
              {current.primaryLink && (
                <a
                  href={current.primaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pw-live-link"
                >
                  {current.primaryLink.label} ↗
                </a>
              )}
            </div>
          </div>

          <div className="pw-artifacts-stage">
            <div
              key={`ghost-${current.id}-${transitionKey}`}
              className="pw-artifact-ghost"
              aria-hidden="true"
              style={{
                transform: `translate3d(${tilt.ghostX}px, ${tilt.ghostY}px, 0) perspective(1000px) rotateY(${tilt.ry * 0.65}deg) rotateX(${tilt.rx * 0.7}deg) rotate(-5deg)`,
              }}
            >
              <img src={current.screenshot} alt="" />
            </div>

            <button
              key={`hero-${current.id}-${transitionKey}`}
              type="button"
              className="pw-artifact-foreground"
              onClick={() => setModalView({ type: 'project', project: current })}
              aria-label={`Open ${current.title} full dossier`}
              style={{
                transform: `perspective(1100px) rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg)`,
              }}
            >
              <div className="pw-acrylic-glass">
                <img src={current.screenshot} alt={current.screenshotCaption} />
                <div className="pw-acrylic-sheen" aria-hidden="true" />
              </div>
              <span className="pw-artifact-caption">{current.title} · Click to inspect</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
