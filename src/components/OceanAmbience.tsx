import { useEffect, useRef } from 'react';

export default function OceanAmbience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Subtle floating bioluminescent ambient dust particles
    const motes = Array.from({ length: 35 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.1,
      size: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.4 + 0.1,
      pulse: Math.random() * Math.PI,
      isGold: Math.random() > 0.4,
    }));

    let t = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.015;

      // Draw subtle volumetric sunbeam caustics at top
      const beamGrad = ctx.createLinearGradient(width * 0.3, 0, width * 0.7, height * 0.6);
      beamGrad.addColorStop(0, `rgba(220, 178, 74, ${0.04 + Math.sin(t * 0.5) * 0.015})`);
      beamGrad.addColorStop(0.5, `rgba(56, 189, 248, ${0.03 + Math.cos(t * 0.4) * 0.01})`);
      beamGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, 0, width, height * 0.7);

      // Render floating bioluminescent ocean dust motes
      motes.forEach((m) => {
        m.x += m.vx;
        m.y += m.vy;
        m.pulse += 0.02;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const currentAlpha = m.alpha * (0.6 + Math.sin(m.pulse) * 0.4);

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fillStyle = m.isGold
          ? `rgba(239, 219, 159, ${currentAlpha})`
          : `rgba(56, 189, 248, ${currentAlpha})`;
        ctx.shadowBlur = m.isGold ? 8 : 6;
        ctx.shadowColor = m.isGold ? '#dcb24a' : '#38bdf8';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] opacity-75"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
