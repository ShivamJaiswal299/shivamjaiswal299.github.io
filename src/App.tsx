import { useCallback, useEffect, useRef, useState } from 'react';
import { AskAiSection } from './components/AskAiSection';
import { ExploreEnsoSection } from './components/ExploreEnsoSection';
import { FooterContactMe } from './components/FooterLetsTalk';
import { InkCursorTrail } from './components/InkCursorTrail';
import { KnowMeView } from './components/KnowMeView';
import { MobileEditorialView } from './components/MobileEditorialView';
import { AllWorkModal, ProjectDossierModal } from './components/ProjectModals';
import { ProjectsAndWorkSection } from './components/ProjectsAndWorkSection';
import { ResultsInkCanvas } from './components/ResultsInkCanvas';
import { ResumeViewerModal } from './components/ResumeViewerModal';
import { ScrollCurtainReveal } from './components/ScrollCurtainReveal';
import { ScrollProgressRing } from './components/ScrollProgressRing';
import {
  BrushOvalStrokeSvg,
  HeroBrushWorkFillSvg,
  HeroPortraitStage,
  ScrollCloudBrocadeStrip,
  ScrollRodCap,
  TornPaperFilterDefs,
} from './components/SumiArtwork';
import { TechStackSection } from './components/TechStackSection';
import { SideProjectsSection } from './components/WoodCardsSections';
import {
  ALL_PROJECTS,
  PROFILE,
  SCROLL_SECTIONS,
  STATIC_SOCIAL_LINKS,
} from './data/portfolioData';
import { useReducedMotion } from './hooks/useReducedMotion';
import { usePortfolioStore, WorkFilter } from './store/usePortfolioStore';

const PW_STEP_PX = 360;

function countFilteredProjects(filter: WorkFilter): number {
  if (filter === 'all') return ALL_PROJECTS.length;
  return ALL_PROJECTS.filter((p) => p.filterGroup === filter).length;
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const activeSectionId = usePortfolioStore((s) => s.activeSectionId);
  const setActiveSectionId = usePortfolioStore((s) => s.setActiveSectionId);
  const scrollProgress = usePortfolioStore((s) => s.scrollProgress);
  const setScrollProgress = usePortfolioStore((s) => s.setScrollProgress);
  const modalView = usePortfolioStore((s) => s.modalView);
  const setModalView = usePortfolioStore((s) => s.setModalView);
  const pwFilter = usePortfolioStore((s) => s.pwFilter);
  const setPwFilter = usePortfolioStore((s) => s.setPwFilter);
  const setPwActiveIndex = usePortfolioStore((s) => s.setPwActiveIndex);

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [curtainSettled, setCurtainSettled] = useState(false);
  const [haikuTranslated, setHaikuTranslated] = useState(false);
  const [traitIndex, setTraitIndex] = useState(0);
  const [scrollX, setScrollX] = useState(0);
  const [trackMaxScroll, setTrackMaxScroll] = useState(14800);
  const [pwProgress, setPwProgress] = useState(0);
  const [resultsProgress, setResultsProgress] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setTraitIndex((i) => (i + 1) % PROFILE.rotatingTraits.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const syncScrollMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track || !isDesktop) return;

    const pwCount = countFilteredProjects(pwFilter);
    const pwDwell = pwCount * PW_STEP_PX;

    const totalW = track.scrollWidth;
    const rawHorizontalMax = Math.max(1, totalW - window.innerWidth);
    const maxVerticalScroll = rawHorizontalMax + pwDwell;
    setTrackMaxScroll(maxVerticalScroll);

    const sy = Math.max(0, Math.min(maxVerticalScroll, window.scrollY));
    const pwEl = document.getElementById('projects-work');
    const pwLeft = pwEl ? pwEl.offsetLeft : Infinity;

    let tx = sy;
    let localPwRatio = 0;
    let nextIdx = 0;

    if (pwEl) {
      if (sy <= pwLeft) {
        tx = sy;
        localPwRatio = 0;
        nextIdx = 0;
      } else if (sy < pwLeft + pwDwell) {
        // Horizontal translation locks cleanly on #projects-work while vertical scroll steps through every item (#6)
        tx = pwLeft;
        localPwRatio = (sy - pwLeft) / Math.max(1, pwDwell);
        nextIdx = Math.min(pwCount - 1, Math.floor(localPwRatio * pwCount));
      } else {
        tx = sy - pwDwell;
        localPwRatio = 1;
        nextIdx = Math.max(0, pwCount - 1);
      }
    }

    const clampedTx = Math.max(0, Math.min(rawHorizontalMax, tx));
    setScrollX(clampedTx);
    setScrollProgress(sy / Math.max(1, maxVerticalScroll));
    setPwProgress(localPwRatio);

    if (nextIdx !== usePortfolioStore.getState().pwActiveIndex) {
      setPwActiveIndex(nextIdx);
    }

    const centerX = clampedTx + window.innerWidth * 0.42;
    let currentId = SCROLL_SECTIONS[0].id;
    for (const sec of SCROLL_SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el && el.offsetLeft <= centerX) {
        currentId = sec.id;
      }
    }
    setActiveSectionId(currentId);

    const resEl = document.getElementById('results');
    if (resEl) {
      const localRes =
        (clampedTx + window.innerWidth * 0.35 - resEl.offsetLeft) /
        Math.max(1, resEl.offsetWidth - window.innerWidth * 0.4);
      setResultsProgress(Math.max(0, Math.min(1, localRes)));
    }
  }, [isDesktop, pwFilter, setActiveSectionId, setPwActiveIndex, setScrollProgress]);

  useEffect(() => {
    if (!isDesktop) return;
    syncScrollMetrics();
    window.addEventListener('scroll', syncScrollMetrics, { passive: true });
    window.addEventListener('resize', syncScrollMetrics, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncScrollMetrics);
      window.removeEventListener('resize', syncScrollMetrics);
    };
  }, [isDesktop, syncScrollMetrics]);

  // #1 Delay releasing main-page scroll until twin scroll curtain finishes opening (920ms),
  // AND #7 lock background main-page scroll cleanly while Resume / KnowMe / Dossier modal is open.
  useEffect(() => {
    if (!curtainOpen) {
      setCurtainSettled(false);
      return;
    }
    const timer = window.setTimeout(
      () => setCurtainSettled(true),
      reducedMotion ? 80 : 940
    );
    return () => window.clearTimeout(timer);
  }, [curtainOpen, reducedMotion]);

  const savedScrollYRef = useRef(0);
  useEffect(() => {
    if (!isDesktop) return;
    const locked = !curtainSettled || modalView !== null;
    if (!locked) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.documentElement.style.overscrollBehavior = '';
      return;
    }

    savedScrollYRef.current = !curtainSettled ? 0 : window.scrollY;
    if (!curtainSettled && window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehavior = 'none';

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.documentElement.style.overscrollBehavior = '';
      if (savedScrollYRef.current > 0 && Math.abs(window.scrollY - savedScrollYRef.current) > 2) {
        window.scrollTo(0, savedScrollYRef.current);
      }
    };
  }, [isDesktop, curtainSettled, modalView]);

  // Open curtain automatically if user starts scrolling before overlay unmounts
  useEffect(() => {
    if (!isDesktop || curtainOpen) return;
    if (window.scrollY > 4) setCurtainOpen(true);
  }, [isDesktop, curtainOpen, scrollX]);

  useEffect(() => {
    if (!isDesktop || modalView || !curtainOpen) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        window.scrollBy({ top: e.deltaX, behavior: 'auto' });
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [isDesktop, modalView, curtainOpen]);

  const jumpToSection = useCallback(
    (sectionId: string) => {
      if (!curtainOpen) setCurtainOpen(true);
      const el = document.getElementById(sectionId);
      if (!el) return;

      const pwEl = document.getElementById('projects-work');
      const pwLeft = pwEl ? pwEl.offsetLeft : Infinity;
      const pwDwell = countFilteredProjects(pwFilter) * PW_STEP_PX;

      let targetY = el.offsetLeft;
      if (sectionId === 'hero') {
        targetY = 0;
      } else if (sectionId === 'projects-work') {
        targetY = pwLeft + 18;
      } else if (el.offsetLeft > pwLeft) {
        targetY = el.offsetLeft + pwDwell;
      }

      window.scrollTo({
        top: Math.max(0, Math.min(trackMaxScroll, targetY)),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [curtainOpen, pwFilter, reducedMotion, trackMaxScroll]
  );

  const selectProjectIndex = useCallback(
    (idx: number) => {
      const pwEl = document.getElementById('projects-work');
      if (!pwEl) return;
      const targetY = pwEl.offsetLeft + idx * PW_STEP_PX + Math.floor(PW_STEP_PX * 0.35);
      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  const selectProjectFilter = useCallback(
    (nextFilter: WorkFilter) => {
      setPwFilter(nextFilter);
      setPwActiveIndex(0);
      const pwEl = document.getElementById('projects-work');
      if (pwEl) {
        window.scrollTo({
          top: pwEl.offsetLeft + 18,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [reducedMotion, setPwActiveIndex, setPwFilter]
  );

  const currentMetaIdx = SCROLL_SECTIONS.findIndex((s) => s.id === activeSectionId);
  const currentMeta = SCROLL_SECTIONS[currentMetaIdx >= 0 ? currentMetaIdx : 0];
  const nextSectionId =
    SCROLL_SECTIONS[(Math.max(0, currentMetaIdx) + 1) % SCROLL_SECTIONS.length].id;

  return (
    <div className="emakimono-app">
      <TornPaperFilterDefs />

      {!isDesktop ? (
        <MobileEditorialView />
      ) : (
        <>
          <ScrollCurtainReveal isOpen={curtainOpen} onOpen={() => setCurtainOpen(true)} />
          <InkCursorTrail />

          <div
            className="scroll-driver"
            style={{ height: `calc(100vh + ${trackMaxScroll}px)` }}
          >
            <div className="scroll-sticky-viewport">
              {/* Fixed Static Top Header: Centered Brush Nav + Right Progress Seal (single-side social bar at footer #2) */}
              <header className="top-nav-shell">
                <nav className="top-nav-links" aria-label="Primary portfolio navigation">
                  <button
                    type="button"
                    className={`nav-brush-link ${activeSectionId === 'hero' ? 'is-current' : ''}`}
                    onClick={() => jumpToSection('hero')}
                  >
                    HOME
                  </button>
                  <button
                    type="button"
                    className={`nav-brush-link ${activeSectionId === 'projects-work' ? 'is-current' : ''}`}
                    onClick={() => jumpToSection('projects-work')}
                  >
                    WORK
                  </button>
                  <button
                    type="button"
                    className="nav-brush-link"
                    onClick={() => setModalView({ type: 'resume' })}
                  >
                    RESUME
                  </button>
                  <button
                    type="button"
                    className="nav-brush-link"
                    onClick={() => setModalView({ type: 'know-me', tab: 'timeline' })}
                  >
                    KNOW ME
                  </button>
                  <button
                    type="button"
                    className={`nav-brush-link ${activeSectionId === 'contact-me' ? 'is-current' : ''}`}
                    onClick={() => jumpToSection('contact-me')}
                  >
                    CONTACT
                  </button>
                </nav>

                <ScrollProgressRing
                  activeSectionId={activeSectionId}
                  scrollProgress={scrollProgress}
                  onJumpToSection={jumpToSection}
                />
              </header>

              {/* Fixed Golden Silk Brocade Top & Bottom Borders */}
              <ScrollCloudBrocadeStrip position="top" />
              <ScrollCloudBrocadeStrip position="bottom" />

              <div className="scroll-edge-vignette" aria-hidden="true" />

              {/* Moving Horizontal Handscroll Canvas */}
              <main
                ref={trackRef}
                className="handscroll-track"
                style={{ transform: `translate3d(-${scrollX}px, 0, 0)` }}
              >
                <ScrollRodCap side="left" />

                {/* SECTION 1: HERO */}
                <section id="hero" className="scroll-section hero-section" aria-label="Welcome">
                  {/* Interactive Hover-Translatable Vertical Japanese Tech & AI Quote (#1) */}
                  <div
                    className={`hero-haiku-col ${haikuTranslated ? 'is-translated' : ''}`}
                    tabIndex={0}
                    role="region"
                    aria-label="Technology and AI philosophy in Japanese — hover or focus to translate"
                    onMouseEnter={() => setHaikuTranslated(true)}
                    onMouseLeave={() => setHaikuTranslated(false)}
                    onFocus={() => setHaikuTranslated(true)}
                    onBlur={() => setHaikuTranslated(false)}
                  >
                    <div className="haiku-jp-columns">
                      {PROFILE.haikuLines.map((line, i) => (
                        <span key={i} className="haiku-vert-line">
                          {line.jp}
                        </span>
                      ))}
                    </div>
                    <div className="haiku-en-card" role="tooltip">
                      <span className="eyebrow-cinnabar">TRANSLATION</span>
                      {PROFILE.haikuLines.map((line, i) => (
                        <p key={i}>{line.en}</p>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Blended Portrait with Animated Breeze Hair/Coat & Calibrated Eyes (#3) */}
                  <div className="hero-portrait-col">
                    <HeroPortraitStage reducedMotion={reducedMotion} />
                  </div>

                  <div className="hero-intro-col">
                    <p className="hero-greeting">{PROFILE.greeting}</p>
                    <h1 className="hero-display-name">{PROFILE.displayName}</h1>
                    <p className="hero-display-role">{PROFILE.displayRole}</p>
                    <p className="hero-trait-line">
                      and{' '}
                      <span key={traitIndex} className="hero-trait-fade">
                        {PROFILE.rotatingTraits[traitIndex]}
                      </span>
                    </p>

                    <div className="hero-cta-row">
                      <button
                        type="button"
                        className="brush-pill-primary is-textured"
                        onClick={() => jumpToSection('projects-work')}
                      >
                        <HeroBrushWorkFillSvg />
                        <span className="brush-btn-label">WORK</span>
                      </button>

                      <button
                        type="button"
                        className="brush-pill-outline"
                        onClick={() => setModalView({ type: 'resume' })}
                      >
                        <BrushOvalStrokeSvg />
                        <span>RESUME</span>
                      </button>
                    </div>
                  </div>
                </section>

                {/* SECTION 2: TECH STACK — Seamless Hover Fisheye Constellation (#5) */}
                <TechStackSection />

                {/* SECTION 3: PROJECTS & WORK — Vertical Scroll Capture + Clean Stage (#6) */}
                <ProjectsAndWorkSection
                  pwProgress={pwProgress}
                  onSelectProjectIndex={selectProjectIndex}
                  onSelectFilter={selectProjectFilter}
                />

                {/* SECTION 4: SIDE PROJECTS — 4 Exact Walnut Cards */}
                <SideProjectsSection />

                {/* SECTION 5: RESULTS — Unclipped Brush Metrics (#8) */}
                <ResultsInkCanvas localProgress={resultsProgress} />

                {/* SECTION 6: ASK AI */}
                <AskAiSection />

                {/* SECTION 7: EXPLORE ENSO */}
                <ExploreEnsoSection />

                {/* SECTION 8: CONTACT ME — Icon Dock + Email (#9) */}
                <FooterContactMe />
              </main>

              {/* Static Bottom-Left Footer Social Strip (#2 single side only) */}
              <div className="static-corner-links static-corner-links--bottom" aria-label="Footer social links">
                {STATIC_SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target={s.id === 'email' ? undefined : '_blank'}
                    rel={s.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="static-social-link"
                  >
                    {s.label}
                  </a>
                ))}
              </div>

              {/* Bottom-Right Interactive Scroll Next Cue */}
              <button
                type="button"
                className="bottom-next-cue"
                onClick={() => jumpToSection(nextSectionId)}
                aria-label={`Jump to ${currentMeta.nextLabel}`}
              >
                {scrollProgress < 0.04 ? 'Scroll down →' : `Next: ${currentMeta.nextLabel} →`}
              </button>
            </div>
          </div>
        </>
      )}

      <ResumeViewerModal />
      <ProjectDossierModal />
      <AllWorkModal />
      <KnowMeView onJumpToContact={() => jumpToSection('contact-me')} />
    </div>
  );
}
