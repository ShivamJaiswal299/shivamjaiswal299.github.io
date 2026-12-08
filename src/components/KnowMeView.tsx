import { useEffect, useRef, useState } from 'react';
import { PROFILE, RESUME_ENTRIES } from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';

type KnowMeTab = 'timeline' | 'aws' | 'achievements' | 'opensource';

const TABS: { id: KnowMeTab; label: string }[] = [
  { id: 'timeline', label: 'TIMELINE' },
  { id: 'aws', label: 'CERTS & CLOUD' },
  { id: 'achievements', label: 'ACHIEVEMENTS' },
  { id: 'opensource', label: 'OPEN SOURCE' },
];

export function KnowMeView({ onJumpToContact }: { onJumpToContact: () => void }) {
  const modalView = usePortfolioStore((s) => s.modalView);
  const setModalView = usePortfolioStore((s) => s.setModalView);
  const initialTab: KnowMeTab =
    modalView?.type === 'know-me' && modalView.tab ? modalView.tab : 'timeline';

  const [tab, setTab] = useState<KnowMeTab>(initialTab);
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (modalView?.type === 'know-me') {
      setTab(modalView.tab ?? 'timeline');
      backRef.current?.focus();
    }
  }, [modalView]);

  useEffect(() => {
    if (modalView?.type !== 'know-me') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalView(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalView, setModalView]);

  if (modalView?.type !== 'know-me') return null;

  const filteredEntries = RESUME_ENTRIES.filter((entry) => {
    if (tab === 'timeline') return true;
    if (tab === 'aws') return entry.id === 'aws-cert' || entry.id === 'infosys-java-certs';
    if (tab === 'achievements') return entry.id === 'achievement' || entry.id === 'internship';
    return entry.id === 'opensource' || entry.id === 'education';
  });

  return (
    <div
      className="knowme-fullpage"
      role="dialog"
      aria-modal="true"
      aria-label="Know Me — Timeline, Certifications, Achievements and Open Source"
    >
      <img
        src="/art/know-me-mountains.jpg"
        alt=""
        className="knowme-mountains-bg"
        aria-hidden="true"
      />

      <div className="knowme-inner">
        <div className="knowme-topbar">
          <button
            ref={backRef}
            type="button"
            className="back-to-scroll-link"
            onClick={() => setModalView(null)}
          >
            ← Back home
          </button>

          <nav className="knowme-tabs" aria-label="About tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`knowme-tab-btn ${tab === t.id ? 'is-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="knowme-hero-center">
          <img
            src="/art/hero-character.png"
            alt="Portrait illustration of Shivam Jaiswal"
            className="sumi-blend-img knowme-portrait"
          />
          <button
            type="button"
            className="hanko-talk-btn"
            onClick={() => {
              setModalView(null);
              onJumpToContact();
            }}
          >
            CONTACT ME
          </button>
        </div>

        <div className="knowme-cards-grid">
          {filteredEntries.map((item) => (
            <article key={item.id} className="knowme-card">
              <div className="knowme-card-meta">
                <span className="eyebrow-cinnabar">{item.badgeCode}</span>
                <span>{item.period}</span>
              </div>
              <h3>{item.place}</h3>
              <p className="knowme-card-role">{item.role}</p>
              {item.screenshot && (
                <div className="knowme-card-img">
                  <img src={item.screenshot} alt={item.place} />
                </div>
              )}
              <ul>
                {item.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
              {item.id === 'aws-cert' && (
                <a
                  href={PROFILE.awsVerifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-action-link"
                >
                  Verify AWS Credential ({PROFILE.awsValidationId.slice(0, 12)}…) ↗
                </a>
              )}
              {item.id === 'infosys-java-certs' && (
                <a
                  href={PROFILE.wingspanVerifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-action-link"
                >
                  Verify on Infosys Wingspan ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
