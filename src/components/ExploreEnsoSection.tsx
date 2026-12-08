import { useCallback, useEffect, useRef, useState } from 'react';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function ExploreEnsoSection() {
  const setModalView = usePortfolioStore((s) => s.setModalView);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const coveredBinsRef = useRef<Set<number>>(new Set());
  const prevPtRef = useRef<{ x: number; y: number } | null>(null);
  const [completionPct, setCompletionPct] = useState(0);
  const [completed, setCompleted] = useState(false);

  const drawGuideRing = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, 380, 380);
    // Faint charcoal incomplete Enso ring just like reference
    ctx.save();
    ctx.beginPath();
    ctx.arc(190, 190, 146, 0.25 * Math.PI, 1.92 * Math.PI);
    ctx.strokeStyle = 'rgba(60, 60, 53, 0.20)';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawGuideRing(ctx);
  }, [drawGuideRing]);

  const recordPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 380;
    const y = ((clientY - rect.top) / rect.height) * 380;

    if (prevPtRef.current) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(prevPtRef.current.x, prevPtRef.current.y);
      ctx.lineTo(x, y);
      ctx.strokeStyle = completed ? '#822222' : '#3c3c35';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }
    prevPtRef.current = { x, y };

    const dist = Math.hypot(x - 190, y - 190);
    if (dist > 85 && dist < 210) {
      const ang = Math.atan2(y - 190, x - 190) + Math.PI;
      const bin = Math.floor((ang / (Math.PI * 2)) * 24) % 24;
      coveredBinsRef.current.add(bin);
      const ratio = coveredBinsRef.current.size / 24;
      setCompletionPct(Math.round(ratio * 100));

      if (ratio >= 0.68 && !completed) {
        setCompleted(true);
        window.setTimeout(() => {
          setModalView({ type: 'know-me', tab: 'timeline' });
        }, 320);
      }
    }
  };

  const resetEnso = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) drawGuideRing(ctx);
    coveredBinsRef.current.clear();
    prevPtRef.current = null;
    setCompletionPct(0);
    setCompleted(false);
  };

  return (
    <section id="explore" className="scroll-section explore-section" aria-label="Interactive Enso Circle">
      <div className="enso-stage">
        <canvas
          ref={canvasRef}
          width={380}
          height={380}
          className="enso-canvas"
          onPointerDown={(e) => {
            drawingRef.current = true;
            prevPtRef.current = null;
            (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
            recordPoint(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current) return;
            recordPoint(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
            prevPtRef.current = null;
          }}
        />
        <div className="enso-center-label">
          <h2 className="section-brush-title is-enso">STILL CURIOUS?</h2>
        </div>
        <div className="enso-controls">
          <p className="enso-hint">
            {completed
              ? 'Enso complete — entering Know Me!'
              : completionPct > 0
                ? `Keep circling (${completionPct}%)`
                : 'Draw a circle to Explore more !'}
          </p>
          <div className="enso-fallback-row">
            <button
              type="button"
              className="crimson-underline-btn"
              onClick={() => setModalView({ type: 'know-me', tab: 'timeline' })}
            >
              Or enter Know Me directly →
            </button>
            {completionPct > 0 && (
              <button type="button" className="enso-reset-btn" onClick={resetEnso}>
                Reset brush
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right-Flanking Tall Sumi-e Bamboo Column bridging into Footer */}
      <img
        src="/art/bamboo-tall.jpg"
        alt="Sumi-e ink bamboo stalks"
        className="sumi-blend-img explore-bamboo-img"
      />
    </section>
  );
}
