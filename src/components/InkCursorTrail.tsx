import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface InkNode {
  x: number;
  y: number;
  born: number;
  vx: number;
  vy: number;
  width: number;
}

export function InkCursorTrail() {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const trail: InkNode[] = [];
    let lastPos: { x: number; y: number } | null = null;
    const maxAgeMs = 460;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const now = performance.now();
      if (!lastPos) {
        lastPos = { x: e.clientX, y: e.clientY };
        trail.push({ x: e.clientX, y: e.clientY, born: now, vx: 0, vy: 0, width: 9.2 });
        return;
      }
      const dx = e.clientX - lastPos.x;
      const dy = e.clientY - lastPos.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 2.2) return;

      // Speed-responsive calligraphy width: faster strokes feather thinner
      const speedWidth = Math.max(3.2, Math.min(11.5, 11.2 - dist * 0.09));
      trail.push({
        x: e.clientX,
        y: e.clientY,
        born: now,
        vx: dx,
        vy: dy,
        width: speedWidth,
      });
      if (trail.length > 42) trail.shift();
      lastPos = { x: e.clientX, y: e.clientY };
    };

    let raf = 0;
    const render = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      while (trail.length > 0 && now - trail[0].born > maxAgeMs) {
        trail.shift();
      }

      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const life = 1 - (now - p1.born) / maxAgeMs;
          if (life <= 0) continue;

          // Split-bristle organic stroke: outer charcoal wash + crisp sumi center core
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          ctx.strokeStyle = `rgba(60, 60, 53, ${0.14 * life * life})`;
          ctx.lineWidth = p1.width * life * 1.45;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(42, 40, 34, ${0.42 * life})`;
          ctx.lineWidth = Math.max(0.8, p1.width * life * 0.58);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          // Subtle dry-brush offset hair on brisk strokes
          if (p1.width < 8 && i % 2 === 0) {
            ctx.strokeStyle = `rgba(130, 34, 34, ${0.14 * life})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(p0.x + 2.5, p0.y - 2.2);
            ctx.lineTo(p1.x + 2.5, p1.y - 2.2);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return <canvas ref={canvasRef} className="ink-cursor-canvas" aria-hidden="true" />;
}
