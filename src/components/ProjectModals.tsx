import { useEffect, useRef, useState } from 'react';
import { ALL_PROJECTS } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function ProjectDossierModal() {
  const modalView = usePortfolioStore((s) => s.modalView);
  const setModalView = usePortfolioStore((s) => s.setModalView);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const project = modalView?.type === 'project' ? modalView.project : null;

  useEffect(() => {
    setActiveImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const idx = ALL_PROJECTS.findIndex((p) => p.id === project.id);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalView(null);
      } else if (e.key === 'ArrowRight') {
        const next = ALL_PROJECTS[(idx + 1) % ALL_PROJECTS.length];
        setModalView({ type: 'project', project: next });
      } else if (e.key === 'ArrowLeft') {
        const prev = ALL_PROJECTS[(idx - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
        setModalView({ type: 'project', project: prev });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, setModalView]);

  if (!project) return null;

  const idx = ALL_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = ALL_PROJECTS[(idx - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
  const nextProject = ALL_PROJECTS[(idx + 1) % ALL_PROJECTS.length];

  const views = [
    { src: project.screenshot, caption: project.screenshotCaption },
    ...(project.gallery ?? []),
  ];
  const currentView = views[activeImgIdx] ?? views[0];

  return (
    <div
      className="paper-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) setModalView(null);
      }}
    >
      <article className="paper-dossier-sheet">
        <header className="dossier-sticky-top">
          <div className="dossier-crumb">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.dateLabel}</span>
            {project.metrics && (
              <>
                <span>·</span>
                <strong>{project.metrics}</strong>
              </>
            )}
          </div>
          <div className="dossier-actions">
            <button
              type="button"
              className="dossier-step-btn"
              onClick={() => setModalView({ type: 'project', project: prevProject })}
            >
              ← Prev
            </button>
            <button
              type="button"
              className="dossier-step-btn"
              onClick={() => setModalView({ type: 'project', project: nextProject })}
            >
              Next →
            </button>
            <button
              type="button"
              className="dossier-step-btn"
              onClick={() => setModalView({ type: 'all-work' })}
            >
              All Work
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="dossier-close-btn"
              onClick={() => setModalView(null)}
              aria-label="Close case study"
            >
              ✕
            </button>
          </div>
        </header>

        <div className="dossier-scroll-content">
          <div className="dossier-hero-media torn-frame-hero">
            <img src={currentView.src} alt={currentView.caption} />
          </div>
          <p className="dossier-media-caption">{currentView.caption}</p>

          {views.length > 1 && (
            <div className="dossier-thumb-strip">
              {views.map((v, i) => (
                <button
                  key={v.src}
                  type="button"
                  className={`dossier-view-btn ${i === activeImgIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveImgIdx(i)}
                >
                  <img src={v.src} alt={v.caption} />
                </button>
              ))}
            </div>
          )}

          <h2 className="dossier-title">{project.title}</h2>
          <p className="dossier-subtitle">{project.subtitle}</p>

          <div className="dossier-tag-row">
            {project.tags.map((tag) => (
              <span key={tag} className="dossier-tag-pill">
                {tag}
              </span>
            ))}
          </div>

          <p className="dossier-summary">{project.summary}</p>

          <h3 className="dossier-sec-label">KEY HIGHLIGHTS</h3>
          <ul className="dossier-highlights">
            {project.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {project.techNotes && project.techNotes.length > 0 && (
            <div className="dossier-tech-notes">
              {project.techNotes.map((note, i) => (
                <p key={i}>{note}</p>
              ))}
            </div>
          )}

          <div className="dossier-cta-bar">
            {project.primaryLink && (
              <a
                href={project.primaryLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="dossier-primary-btn"
              >
                {project.primaryLink.label} ↗
              </a>
            )}
            {project.secondaryLink && (
              <a
                href={project.secondaryLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="dossier-secondary-btn"
              >
                {project.secondaryLink.label} ↗
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export function AllWorkModal() {
  const modalView = usePortfolioStore((s) => s.modalView);
  const setModalView = usePortfolioStore((s) => s.setModalView);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = modalView?.type === 'all-work';

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalView(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setModalView]);

  if (!isOpen) return null;

  const projects = ALL_PROJECTS.filter((p) => p.filterGroup === 'projects');
  const certifications = ALL_PROJECTS.filter((p) => p.filterGroup === 'certifications');
  const workAndOss = ALL_PROJECTS.filter((p) => p.filterGroup === 'work-oss');

  return (
    <div
      className="allwork-fullpage"
      role="dialog"
      aria-modal="true"
      aria-label="All Projects, Certifications and Work Index"
    >
      <div className="allwork-inner">
        <button
          ref={closeBtnRef}
          type="button"
          className="back-to-scroll-link"
          onClick={() => setModalView(null)}
        >
          ← Back to handscroll
        </button>

        <h1 className="allwork-h1">Projects, Work &amp; Certifications</h1>
        <p className="allwork-lead">
          Interactive browser systems, standalone JavaScript games, internships, open source, and verified technical credentials.
        </p>

        <div className="allwork-divider">01 / PROJECTS &amp; WEB APPS ({projects.length})</div>
        <div className="allwork-grid-2">
          {projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              className="allwork-card"
              onClick={() => setModalView({ type: 'project', project: proj })}
            >
              <div className="allwork-card-img">
                <img src={proj.screenshot} alt={proj.title} />
              </div>
              <span className="eyebrow-cinnabar">{proj.category} · {proj.dateLabel}</span>
              <h3>{proj.title}</h3>
              <p>{proj.shortDesc}</p>
            </button>
          ))}
        </div>

        <div className="allwork-divider">02 / CERTIFICATIONS &amp; AWARDS ({certifications.length})</div>
        <div className="allwork-grid-2">
          {certifications.map((cert) => (
            <button
              key={cert.id}
              type="button"
              className="allwork-card"
              onClick={() => setModalView({ type: 'project', project: cert })}
            >
              <div className="allwork-card-img">
                <img src={cert.screenshot} alt={cert.title} />
              </div>
              <span className="eyebrow-cinnabar">{cert.category} · {cert.dateLabel}</span>
              <h3>{cert.title}</h3>
              <p>{cert.shortDesc}</p>
            </button>
          ))}
        </div>

        <div className="allwork-divider">03 / INTERNSHIP, DSA &amp; OPEN SOURCE ({workAndOss.length})</div>
        <div className="allwork-grid-2">
          {workAndOss.map((item) => (
            <button
              key={item.id}
              type="button"
              className="allwork-card"
              onClick={() => setModalView({ type: 'project', project: item })}
            >
              <div className="allwork-card-img">
                <img src={item.screenshot} alt={item.title} />
              </div>
              <span className="eyebrow-cinnabar">{item.category} · {item.dateLabel}</span>
              <h3>{item.title}</h3>
              <p>{item.shortDesc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
