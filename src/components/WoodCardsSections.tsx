import {
  ALL_PROJECTS,
  SIDE_PROJECTS_WOOD,
  WoodPillarCard,
} from '../data/portfolioData';
import { usePortfolioStore } from '../store/usePortfolioStore';

function WoodCardItem({ card }: { card: WoodPillarCard }) {
  const setModalView = usePortfolioStore((s) => s.setModalView);

  const openLinkedProject = () => {
    const found = ALL_PROJECTS.find((p) => p.id === card.projectId);
    if (found) {
      setModalView({ type: 'project', project: found });
    }
  };

  return (
    <article className="wood-card is-side-project">
      <div className="wood-card-media">
        <img src={card.screenshot} alt={card.caption} />
      </div>
      <h3 className="wood-card-title">{card.title}</h3>
      <ul className="wood-card-list is-prose">
        {card.bullets.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      <button type="button" className="wood-card-link" onClick={openLinkedProject}>
        Read more
      </button>
    </article>
  );
}

export function SideProjectsSection() {
  const setModalView = usePortfolioStore((s) => s.setModalView);

  return (
    <section
      id="side-projects"
      className="scroll-section wood-pillars-section is-four-up"
      aria-label="Side Projects"
    >
      <div className="centered-section-head">
        <h2 className="section-brush-title">SIDE PROJECTS</h2>
        <p className="section-subtitle">
          Rock-Paper-Scissors, Currency Converter, Tic-Tac-Toe &amp; Amazon UI Clone — built cleanly from scratch.
        </p>
      </div>
      <div className="wood-cards-row is-four-cols">
        {SIDE_PROJECTS_WOOD.map((card) => (
          <WoodCardItem key={card.id} card={card} />
        ))}
      </div>
      <div className="centered-section-footer">
        <button
          type="button"
          className="crimson-underline-btn"
          onClick={() => setModalView({ type: 'all-work' })}
        >
          See all work &amp; certifications →
        </button>
      </div>
    </section>
  );
}
