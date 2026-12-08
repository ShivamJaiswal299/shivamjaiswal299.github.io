import { useEffect, useRef } from 'react';
import { RESULTS_METRICS } from '../data/portfolioData';

export function ResultsInkCanvas({ localProgress }: { localProgress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = 3640;
    const height = 660;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const sweep = Math.max(0.22, Math.min(1, 0.22 + localProgress * 0.92));
    const totalSamples = 320;
    const maxSample = Math.floor(totalSamples * sweep);

    const curvePoint = (t: number): [number, number] => {
      const x = 90 + t * 3400;
      const y = 340 + Math.sin(t * Math.PI * 2.8 + 0.35) * 140;
      return [x, y];
    };

    ctx.save();
    for (let i = 1; i <= maxSample; i++) {
      const t0 = (i - 1) / totalSamples;
      const t1 = i / totalSamples;
      const [x0, y0] = curvePoint(t0);
      const [x1, y1] = curvePoint(t1);
      const wobble = 0.74 + Math.sin(i * 0.34) * 0.26 + Math.cos(i * 0.18) * 0.16;
      const pressure = (0.36 + Math.sin(t1 * Math.PI) * 0.64) * wobble;

      ctx.strokeStyle = `rgba(60, 60, 53, ${0.05 + pressure * 0.045})`;
      ctx.lineWidth = Math.max(8, 38 * pressure);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    for (let strand = -4; strand <= 4; strand++) {
      ctx.beginPath();
      for (let i = 0; i <= maxSample; i++) {
        const t = i / totalSamples;
        const [bx, by] = curvePoint(t);
        const spread = strand * (3.6 + Math.sin(t * 32 + strand * 1.4) * 2.6);
        if (i === 0) ctx.moveTo(bx, by + spread);
        else ctx.lineTo(bx, by + spread);
      }
      ctx.strokeStyle =
        strand === 0
          ? 'rgba(38, 38, 34, 0.58)'
          : `rgba(54, 54, 48, ${0.24 - Math.abs(strand) * 0.036})`;
      ctx.lineWidth = strand === 0 ? 4.4 : 1.75;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    for (let d = 1; d < maxSample; d += 12) {
      const t = d / totalSamples;
      const [bx, by] = curvePoint(t);
      const pseudo = Math.sin(d * 78.233) * 43758.5453;
      const r1 = pseudo - Math.floor(pseudo);
      const pseudo2 = Math.sin(d * 19.91) * 19341.23;
      const r2 = pseudo2 - Math.floor(pseudo2);
      const sx = bx + (r1 - 0.5) * 76;
      const sy = by + (r2 - 0.5) * 95;
      const rad = 1.8 + r1 * 5.6;

      ctx.fillStyle = `rgba(50, 50, 45, ${0.28 + r2 * 0.36})`;
      ctx.beginPath();
      ctx.arc(sx, sy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    const [tipX, tipY] = curvePoint(maxSample / totalSamples);
    ctx.translate(tipX, tipY);
    ctx.rotate(-0.18);

    const bristleGrad = ctx.createLinearGradient(0, 0, 26, -68);
    bristleGrad.addColorStop(0, '#1f1f1c');
    bristleGrad.addColorStop(0.55, '#595850');
    bristleGrad.addColorStop(1, '#c5beaf');
    ctx.fillStyle = bristleGrad;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.quadraticCurveTo(18, -26, 22, -62);
    ctx.lineTo(36, -60);
    ctx.quadraticCurveTo(30, -12, 0, 4);
    ctx.fill();

    ctx.fillStyle = '#33312b';
    ctx.fillRect(20, -76, 18, 16);

    const handleGrad = ctx.createLinearGradient(20, 0, 38, 0);
    handleGrad.addColorStop(0, '#5a574d');
    handleGrad.addColorStop(0.45, '#b6b0a2');
    handleGrad.addColorStop(1, '#413e37');
    ctx.fillStyle = handleGrad;
    ctx.fillRect(22, -260, 14, 184);

    ctx.fillStyle = '#2d2b25';
    [-124, -182, -236].forEach((ny) => ctx.fillRect(20, ny, 18, 3.2));
    ctx.strokeStyle = '#3c3c35';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(29, -271, 8.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }, [localProgress]);

  return (
    <section id="results" className="scroll-section results-section" aria-label="Measured Impact and Stats">
      <canvas ref={canvasRef} className="results-brush-canvas" aria-hidden="true" />
      <div className="results-metrics-layer">
        {RESULTS_METRICS.map((item) => (
          <div
            key={item.stat}
            className="results-stat-item"
            style={{ left: `${item.x}px`, top: `${item.y}px` }}
          >
            <span>{item.stat}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
