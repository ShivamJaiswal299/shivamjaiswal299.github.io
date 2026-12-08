import { useEffect, useRef, useState } from 'react';
import { ALL_PROJECTS, PROFILE, RESUME_ENTRIES } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function ResumeViewerModal() {
  const modalView = usePortfolioStore((s) => s.modalView);
  const setModalView = usePortfolioStore((s) => s.setModalView);
  const [zoomMode, setZoomMode] = useState<'fit-width' | 'fit-page'>('fit-width');
  const [scale, setScale] = useState(1);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = modalView?.type === 'resume';

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalView(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, setModalView]);

  if (!isOpen) return null;

  const zoomPct = Math.round((zoomMode === 'fit-page' ? 0.84 : 1) * scale * 100);

  return (
    <div
      className="pdf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shivam Jaiswal Resume Viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) setModalView(null);
      }}
    >
      <div className="pdf-modal-frame">
        <header className="pdf-reader-topbar">
          <div className="pdf-reader-left">
            <span className="pdf-reader-doc-icon" aria-hidden="true">
              SJ
            </span>
            <span className="pdf-reader-filename">SHIVAM_JAISWAL_RESUME.PDF</span>
          </div>

          <div className="pdf-reader-controls">
            <span className="pdf-page-count">1 / 1</span>
            <span className="pdf-divider" aria-hidden="true" />
            <button
              type="button"
              className="pdf-icon-btn"
              onClick={() => setScale((s) => Math.max(0.75, +(s - 0.1).toFixed(2)))}
              aria-label="Zoom out"
            >
              −
            </button>
            <span className="pdf-zoom-readout">{zoomPct}%</span>
            <button
              type="button"
              className="pdf-icon-btn"
              onClick={() => setScale((s) => Math.min(1.25, +(s + 0.1).toFixed(2)))}
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              className={`pdf-fit-pill ${zoomMode === 'fit-width' ? 'is-active' : ''}`}
              onClick={() => {
                setZoomMode('fit-width');
                setScale(1);
              }}
            >
              Fit Width
            </button>
            <button
              type="button"
              className={`pdf-fit-pill ${zoomMode === 'fit-page' ? 'is-active' : ''}`}
              onClick={() => {
                setZoomMode('fit-page');
                setScale(1);
              }}
            >
              Fit Page
            </button>
          </div>

          <div className="pdf-reader-actions">
            <button
              type="button"
              className="pdf-print-btn"
              onClick={() => window.print()}
              title="Print or Save as PDF"
            >
              Print / Save ↓
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="pdf-close-btn"
              onClick={() => setModalView(null)}
              aria-label="Close Resume viewer"
            >
              ✕
            </button>
          </div>
        </header>

        <div className="pdf-reader-workspace">
          <aside className="pdf-thumb-sidebar" aria-hidden="true">
            <div className="pdf-thumb-card is-selected">
              <div className="pdf-thumb-mini">
                <strong>SHIVAM JAISWAL</strong>
                <span>B.Tech CSE &apos;29 · AWS CLF</span>
                <div className="pdf-thumb-lines">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <span className="pdf-thumb-num">1</span>
            </div>
          </aside>

          <div className="pdf-sheet-viewport">
            <article
              className="pdf-paper-sheet"
              style={{
                transform: `scale(${(zoomMode === 'fit-page' ? 0.86 : 1) * scale})`,
              }}
            >
              <div className="resume-doc-header">
                <h1>SHIVAM JAISWAL</h1>
                <p className="resume-doc-role">
                  Aspiring Software &amp; Web Developer | B.Tech CSE &apos;29 | AWS &amp; Infosys Spring Certified
                </p>
                <p className="resume-doc-links">
                  {PROFILE.email} | GitHub: github.com/ShivamJaiswal299 | LeetCode: leetcode.com/u/ShivamJaiswal299 | LinkedIn: in/shivam-jaiswal-5a6400381
                </p>
              </div>

              <section className="resume-doc-sec">
                <h2>SUMMARY</h2>
                <p>{PROFILE.summaryBio}</p>
              </section>

              <section className="resume-doc-sec">
                <h2>EXPERIENCE &amp; CREDENTIALS</h2>
                {RESUME_ENTRIES.map((entry) => (
                  <div key={entry.id} className="resume-doc-entry">
                    <div className="resume-doc-entry-head">
                      <strong>
                        {entry.place} — {entry.role}
                      </strong>
                      <span>{entry.period}</span>
                    </div>
                    <ul>
                      {entry.points.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className="resume-doc-sec">
                <h2>FEATURED PROJECTS &amp; CERTIFICATIONS</h2>
                {ALL_PROJECTS.filter((p) => p.featured).slice(0, 5).map((proj) => (
                  <div key={proj.id} className="resume-doc-entry">
                    <div className="resume-doc-entry-head">
                      <strong>
                        {proj.title} ({proj.tags.slice(0, 3).join(' · ')})
                      </strong>
                      <span>{proj.dateLabel}</span>
                    </div>
                    <ul>
                      <li>{proj.shortDesc}</li>
                    </ul>
                  </div>
                ))}
              </section>

              <section className="resume-doc-sec">
                <h2>TECHNICAL SKILLS</h2>
                <p>
                  <strong>Languages &amp; Core:</strong> C++, C, Java, Python, JavaScript (ES6+), TypeScript, HTML5, CSS3
                  <br />
                  <strong>Frameworks, Databases &amp; Cloud:</strong> React, Spring Framework, NoSQL Databases, Pyodide WebAssembly, Chart.js, Chrome Manifest V3, AWS Cloud (CLF-C02), Git/GitHub
                </p>
              </section>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
