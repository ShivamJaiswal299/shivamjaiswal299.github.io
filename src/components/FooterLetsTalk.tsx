import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { ContactSocialIcon, ScrollRodCap, SumiFawnIllustration } from './SumiArtwork';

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

export function FooterContactMe() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback via mailto link
    }
  };

  return (
    <footer id="contact-me" className="scroll-section footer-section" aria-label="Contact Me">
      <div className="footer-fawn-wrap" aria-hidden="true">
        <SumiFawnIllustration />
      </div>

      {/* Streamlined Contact Me (#9: Email visible + icon-only social handle logo buttons) */}
      <div className="footer-center-col">
        <h2 className="section-brush-title footer-heading">CONTACT ME</h2>
        <p className="contact-subcopy">
          Reach out anytime for software engineering roles, web collaborations, or open-source ideas.
        </p>

        <div className="contact-email-card">
          <div className="contact-channel-meta">
            <span className="contact-channel-label">EMAIL</span>
            <span className="contact-channel-value">{PROFILE.email}</span>
          </div>
          <div className="contact-channel-actions">
            <button type="button" className="contact-copy-btn" onClick={copyEmail}>
              {copiedEmail ? 'Copied ✓' : 'Copy'}
            </button>
            <a
              href={`mailto:${PROFILE.email}?subject=Hello%20Shivam%20Jaiswal`}
              className="contact-visit-btn"
            >
              Send Mail
            </a>
          </div>
        </div>

        <nav className="contact-icon-dock" aria-label="Social profiles">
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
              <ContactSocialIcon id={s.id} size={24} />
            </a>
          ))}
        </nav>
      </div>

      <div className="footer-craft-mark">
        Crafted with <span aria-hidden="true">🖤</span> by {PROFILE.name}
      </div>

      <ScrollRodCap side="right" />
    </footer>
  );
}
