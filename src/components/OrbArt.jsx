import { useEffect, useRef } from 'react';
import { orbBars } from '../data/interviewData';

export default function OrbArt({ wide = false, busy = false, light = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let frame = null;
    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const draw = () => {
      cancelAnimationFrame(frame);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const isWide = wide && window.innerWidth > 620;
      const cx = isWide ? 0.76 : 0.5;
      const reduce = reduceMotionQuery.matches;
      let last = -100;

      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, 'transparent');
      if (isWide) grad.addColorStop(0.34, 'transparent');
      grad.addColorStop(isWide ? 0.57 : 0.22, '#358aff');
      grad.addColorStop(cx - 0.06, '#69e5ff');
      grad.addColorStop(cx + 0.07, '#9673ff');
      grad.addColorStop(1, '#ff87eb');

      const paint = (ms) => {
        if (!reduce) {
          frame = requestAnimationFrame(paint);
        }
        if (ms - last < 32) return;
        last = ms;

        const t = ms * (busy ? 0.003 : 0.00065);
        const pi = Math.PI;
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
        ctx.strokeStyle = grad;
        ctx.fillStyle = grad;

        for (let i = 0; i < 180; i++) {
          const x = (i * 137.39) % w;
          const y = h * (0.5 + 0.44 * Math.sin(i * i * 45.2)) + 6 * Math.cos(i + t);
          const r = 0.55 + (i % 11) / 10;
          ctx.globalAlpha = 0.35 + 0.28 * Math.sin(i + t * 2);
          ctx.beginPath();
          ctx.arc(x, y, r, 0, 2 * pi);
          ctx.fill();
          if (i % 13 === 0) {
            ctx.fillRect(x - 4, y - 0.5, 8, 1);
            ctx.fillRect(x - 0.5, y - 4, 1, 8);
          }
        }

        for (let j = 0; j < 3; j++) {
          for (let l = 0; l < 32; l++) {
            const u = l / 31;
            const phase = t * (j === 1 ? -1 : 1) + j * 2.3;
            ctx.beginPath();
            ctx.globalAlpha = (0.065 + 0.13 * Math.pow(u, 4)) * (light ? 1.5 : 1);
            ctx.lineWidth = l === 31 ? 1.5 : 0.75;
            for (let x = isWide ? w * 0.32 : 0; x <= w + 5; x += 5) {
              const a = (x / w - cx) * (isWide ? 15 : 10);
              const y =
                h *
                (0.5 +
                  (0.09 + 0.035 * j + 0.065 * u) *
                    Math.sin(a + phase * 0.58 + u * 1.55) +
                  0.065 * Math.sin(a * 1.76 - phase + u * 0.8) +
                  0.08 * Math.cos(a * 0.53 + phase + 2 * u));
              ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        }
      };

      paint(0);
    };

    draw();
    window.addEventListener('resize', draw);
    reduceMotionQuery.addEventListener?.('change', draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', draw);
      reduceMotionQuery.removeEventListener?.('change', draw);
    };
  }, [wide, busy, light]);

  return (
    <div className="art" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="orb">
        {orbBars.map((h, i) => (
          <i
            key={i}
            style={{
              '--h': `${h}%`,
              '--d': `-${i * 0.42}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
