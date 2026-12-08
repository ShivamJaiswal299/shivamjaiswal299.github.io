import { useEffect, useMemo, useRef, useState } from 'react';
import { FISHEYE_TECH_ITEMS, FisheyeTechItem } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { FisheyeTechIcon } from './SumiArtwork';

const STAGE_W = 540;
const STAGE_H = 540;
const CENTER_X = STAGE_W / 2;
const CENTER_Y = STAGE_H / 2;
const COL_STEP = 112;
const ROW_STEP = 104;

// Base balanced positions floating in the parchment constellation
const BASE_POINTS = FISHEYE_TECH_ITEMS.map((item) => ({
  item,
  baseX: CENTER_X + (item.col - 1.5) * COL_STEP,
  baseY: CENTER_Y + (item.row - 1.95) * ROW_STEP,
}));

export function TechStackSection() {
  const reducedMotion = useReducedMotion();

  const [pinnedId, setPinnedId] = useState<string>('java');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId = hoveredId ?? pinnedId;

  const activePoint = useMemo(
    () => BASE_POINTS.find((p) => p.item.id === activeId) ?? BASE_POINTS[0],
    [activeId]
  );

  const [focalPt, setFocalPt] = useState({ x: activePoint.baseX, y: activePoint.baseY });
  const targetFocalRef = useRef({ x: activePoint.baseX, y: activePoint.baseY });
  const currentFocalRef = useRef({ x: activePoint.baseX, y: activePoint.baseY });

  useEffect(() => {
    targetFocalRef.current = { x: activePoint.baseX, y: activePoint.baseY };
  }, [activePoint]);

  // Smooth spring interpolation to whichever circle is hovered or pinned (#3)
  useEffect(() => {
    let raf = 0;
    const animate = () => {
      const cur = currentFocalRef.current;
      const tgt = targetFocalRef.current;
      const dx = tgt.x - cur.x;
      const dy = tgt.y - cur.y;
      const speed = reducedMotion ? 1 : 0.22;

      if (Math.hypot(dx, dy) > 0.35) {
        const nx = cur.x + dx * speed;
        const ny = cur.y + dy * speed;
        currentFocalRef.current = { x: nx, y: ny };
        setFocalPt({ x: nx, y: ny });
      } else if (cur.x !== tgt.x || cur.y !== tgt.y) {
        currentFocalRef.current = { ...tgt };
        setFocalPt({ ...tgt });
      }
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  const focusedItem: FisheyeTechItem = activePoint.item;

  const renderedBubbles = useMemo(() => {
    return BASE_POINTS.map((pt) => {
      const dx = pt.baseX - focalPt.x;
      const dy = pt.baseY - focalPt.y;
      const dist = Math.hypot(dx, dy);

      // Pure hover/select fisheye bell curve centered cleanly on active bubble
      const minScale = 0.56;
      const maxScale = 1.44;
      const sigma = 154;
      const gaussian = Math.exp(-(dist * dist) / (sigma * sigma));
      const scale = minScale + (maxScale - minScale) * gaussian;

      const repelStrength = dist > 4 && dist < 215 ? (1 - dist / 215) * 22 : 0;
      const px = pt.baseX + (dist > 0 ? (dx / dist) * repelStrength : 0);
      const py = pt.baseY + (dist > 0 ? (dy / dist) * repelStrength : 0);

      const isActive = pt.item.id === activeId;
      const isEdgeTiny = scale < 0.72;

      return {
        pt,
        px,
        py,
        scale,
        opacity: Math.max(0.56, Math.min(1, 0.54 + gaussian * 0.52)),
        zIndex: isActive ? 220 : Math.round(scale * 100),
        isActive,
        isEdgeTiny,
      };
    });
  }, [focalPt, activeId]);

  return (
    <section id="tech-stack" className="scroll-section techstack-section" aria-label="Technical Stack">
      <h2 className="techstack-vertical-heading">TECHSTACK</h2>

      <div className="techstack-art-column" aria-hidden="true">
        <img
          src="/art/geese-strip.jpg"
          alt=""
          className="sumi-blend-img techstack-geese-img"
        />
      </div>

      {/* Blended Traditional Japanese House Backdrop + Hover/Click Fisheye Constellation (#3) */}
      <div className="fisheye-column">
        <div
          className="fisheye-stage"
          role="region"
          aria-label="Interactive fisheye tech stack — hover or click any tile"
          onPointerLeave={() => setHoveredId(null)}
        >
          <img
            src="/art/japanese-house-wash.png"
            alt=""
            aria-hidden="true"
            className="fisheye-house-backdrop"
          />

          {renderedBubbles.map(({ pt, px, py, scale, opacity, zIndex, isActive, isEdgeTiny }) => (
            <button
              key={pt.item.id}
              type="button"
              className={`fisheye-bubble ${isActive ? 'is-center' : ''}`}
              aria-label={`${pt.item.label} — ${pt.item.category}`}
              aria-pressed={pt.item.id === pinnedId}
              onPointerEnter={() => setHoveredId(pt.item.id)}
              onMouseEnter={() => setHoveredId(pt.item.id)}
              onFocus={() => setHoveredId(pt.item.id)}
              onClick={() => {
                setPinnedId(pt.item.id);
                setHoveredId(pt.item.id);
              }}
              style={{
                left: `${px}px`,
                top: `${py}px`,
                transform: `translate(-50%, -50%) scale(${scale.toFixed(3)})`,
                opacity,
                zIndex,
              }}
            >
              <FisheyeTechIcon id={pt.item.id} size={40} />
              {!isEdgeTiny && <span className="fisheye-bubble-label">{pt.item.label}</span>}
            </button>
          ))}
        </div>

        <div className="fisheye-footer-meta">
          <div className="fisheye-selected-readout" aria-live="polite">
            <span className="eyebrow-cinnabar">{focusedItem.category}</span>
            <strong>{focusedItem.label}</strong>
          </div>
          <span className="fisheye-drag-hint">Hover or click any skill</span>
        </div>
      </div>
    </section>
  );
}
