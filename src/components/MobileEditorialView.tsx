import {
  ALL_PROJECTS,
  PROFILE,
  RESULTS_METRICS,
  SIDE_PROJECTS_WOOD,
  STATIC_SOCIAL_LINKS,
} from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { ContactSocialIcon } from './SumiArtwork';

const SOCIAL_ICON_DOCK: {
  id: 'linkedin' | 'github' | 'leetcode' | 'instagram';
  label: string;
  href: string;
}[] = [
  { id: 'linkedin', label: 'LinkedIn', href: PROFILE.linkedinUrl },
  { id: 'github', label: 'GitHub', href: PROFILE.githubUrl },
  { id: 'leetcode', label: 'LeetCode', href: PROFILE.leetcodeUrl },
  { id: 'instagram', label: 'Instagram', href: PROFILE.instagramUrl },
];

export function MobileEditorialView() {
  const setModalView = usePortfolioStore((s) => s.setModalView);
  const featured = ALL_PROJECTS[0];

  return (
    <div className="mobile-editorial-root">
      <header className="mobile-hero">
        <p className="mobile-eyebrow">{PROFILE.mobileEyebrow}</p>
        <h1 className="mobile-h1">{PROFILE.name}</h1>
        <p className="mobile-role-line">{PROFILE.displayRole}</p>
        <p className="mobile-bio">{PROFILE.summaryBio}</p>

        <nav className="mobile-quick-links" aria-label="Quick links">
          <button
            type="button"
            className="mobile-underline-link"
            onClick={() => setModalView({ type: 'resume' })}
          >
            Resume →
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-underline-link"
          >
            GitHub →
          </a>
          <a
            href={PROFILE.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-underline-link"
          >
            LeetCode →
          </a>
          <button
            type="button"
            className="mobile-underline-link"
            onClick={() => setModalView({ type: 'know-me', tab: 'timeline' })}
          >
            Know Me →
          </button>
        </nav>
      </header>

      <section className="mobile-section">
        <div className="mobile-sec-divider">01 / PROJECTS &amp; WORK ({ALL_PROJECTS.length})</div>
        <button
          type="button"
          className="mobile-featured-card"
          onClick={() => setModalView({ type: 'project', project: featured })}
        >
          <div className="torn-frame-hero">
            <img src={featured.screenshot} alt={featured.screenshotCaption} />
          </div>
          <span className="eyebrow-cinnabar">{featured.category}</span>
          <h2>{featured.title}</h2>
          <p>{featured.shortDesc}</p>
          <span className="mobile-read-cta">Inspect case study →</span>
        </button>

        <div className="mobile-cases-stack">
          {ALL_PROJECTS.slice(1).map((item) => (
            <button
              key={item.id}
              type="button"
              className="mobile-case-row"
              onClick={() => setModalView({ type: 'project', project: item })}
            >
              <span className="mobile-case-thumb torn-frame-thumb">
                <img src={item.screenshot} alt={item.title} />
              </span>
              <span className="mobile-case-text">
                <span className="eyebrow-cinnabar">{item.category}</span>
                <strong>{item.title}</strong>
                <span>{item.shortDesc}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="mobile-section">
        <div className="mobile-sec-divider">02 / SIDE PROJECTS (4)</div>
        <div className="mobile-wood-stack">
          {SIDE_PROJECTS_WOOD.map((card) => {
            const linked = ALL_PROJECTS.find((p) => p.id === card.projectId);
            return (
              <article key={card.id} className="wood-card is-mobile">
                <div className="wood-card-media">
                  <img src={card.screenshot} alt={card.caption} />
                </div>
                <h3 className="wood-card-title">{card.title}</h3>
                <ul className="wood-card-list is-prose">
                  {card.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                {linked && (
                  <button
                    type="button"
                    className="wood-card-link"
                    onClick={() => setModalView({ type: 'project', project: linked })}
                  >
                    Read more
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="mobile-section">
        <div className="mobile-sec-divider">03 / RESULTS</div>
        <div className="mobile-stats-grid">
          {RESULTS_METRICS.map((m) => (
            <div key={m.stat} className="mobile-stat-pill">
              {m.stat}
            </div>
          ))}
        </div>
      </section>

      <footer className="mobile-footer">
        <div className="mobile-sec-divider">04 / CONTACT ME</div>
        <h2 className="mobile-footer-title">Get in touch</h2>
        <div className="contact-email-card is-mobile">
          <div className="contact-channel-meta">
            <span className="contact-channel-label">EMAIL</span>
            <span className="contact-channel-value">{PROFILE.email}</span>
          </div>
          <a
            href={`mailto:${PROFILE.email}?subject=Hello%20Shivam%20Jaiswal`}
            className="contact-visit-btn"
          >
            Send Mail
          </a>
        </div>

        <nav className="contact-icon-dock is-mobile" aria-label="Social profiles">
          {SOCIAL_ICON_DOCK.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-logo-btn"
              aria-label={`Open ${s.label}`}
              title={s.label}
            >
              <ContactSocialIcon id={s.id} size={22} />
            </a>
          ))}
        </nav>

        <div className="mobile-static-socials is-bottom" aria-label="Footer social links">
          {STATIC_SOCIAL_LINKS.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target={s.id === 'email' ? undefined : '_blank'}
              rel={s.id === 'email' ? undefined : 'noopener noreferrer'}
            >
              {s.label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
