import { useEffect, useRef, useState } from 'react';

type HoverType = 'none' | 'button' | 'image' | 'card' | 'input';

interface ExpandingWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
  lineWidth: number;
}

export default function CustomCursor() {
  const cruiseRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isTouch, setIsTouch] = useState(false);
  const [hoverType, setHoverType] = useState<HoverType>('none');

  useEffect(() => {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let posX = width / 2;
    let posY = height / 2;
    let lastX = posX;
    let lastY = posY;
    let lastEmitX = posX;
    let lastEmitY = posY;
    let currentAngle = 0;
    let targetAngle = 0;
    let rafId: number | null = null;

    const waves: ExpandingWave[] = [];

    const onMove = (e: MouseEvent) => {
      posX = e.clientX;
      posY = e.clientY;

      const dx = posX - lastX;
      const dy = posY - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 1.5) {
        targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        lastX = posX;
        lastY = posY;

        // Check distance threshold for emitting balanced, medium-sized single round waves
        const emitDist = Math.hypot(posX - lastEmitX, posY - lastEmitY);
        if (emitDist >= 12) {
          lastEmitX = posX;
          lastEmitY = posY;

          // Calculate exact stern position of the cruise vessel
          const rad = (currentAngle - 90) * (Math.PI / 180);
          const sternX = posX - Math.cos(rad) * 22;
          const sternY = posY - Math.sin(rad) * 22;

          // Balanced, medium-sized single round wave (not too long, not too short)
          waves.push({
            x: sternX,
            y: sternY,
            radius: 3,
            maxRadius: 28 + Math.min(dist * 0.4, 10),
            alpha: 0.45,
            speed: 0.55 + Math.min(dist * 0.02, 0.2),
            lineWidth: 1.2,
          });
        }
      }

      // Context-aware hover detection
      const target = e.target as HTMLElement;
      if (target.closest('button, [role="button"], a, .btn-gold, .btn-ghost, select, input[type="submit"]')) {
        setHoverType('button');
      } else if (target.closest('input, textarea')) {
        setHoverType('input');
      } else if (target.closest('img, [style*="backgroundImage"], .aspect-')) {
        setHoverType('image');
      } else if (target.closest('.glass, .glass-gold, .glass-dark, .card-3d, [data-reveal]')) {
        setHoverType('card');
      } else {
        setHoverType('none');
      }
    };

    const onClick = (e: MouseEvent) => {
      // Balanced expanding click ripple
      waves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 3,
        maxRadius: 32,
        alpha: 0.65,
        speed: 0.85,
        lineWidth: 1.4,
      });
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth heading angle interpolation
      let angleDiff = (targetAngle - currentAngle) % 360;
      if (angleDiff > 180) angleDiff -= 360;
      if (angleDiff < -180) angleDiff += 360;
      currentAngle += angleDiff * 0.35;

      // Update and render single round waves
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += w.speed;

        // Smooth gradual expansion & soft fade
        const progress = Math.min(1, (w.radius - 2) / (w.maxRadius - 2));
        w.alpha = Math.max(0, (1 - progress) * 0.45);
        w.lineWidth = Math.max(0.2, (1 - progress) * 1.2);

        if (w.alpha <= 0.01 || w.radius >= w.maxRadius) {
          waves.splice(i, 1);
          continue;
        }

        // Draw single clean circular wave
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${w.alpha})`;
        ctx.lineWidth = w.lineWidth;
        ctx.stroke();
      }

      // Update Cruise Ship Position
      if (cruiseRef.current) {
        cruiseRef.current.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${currentAngle}deg)`;
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onClick);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      {/* 60fps GPU Canvas for Balanced Water Waves */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9998]"
      />

      {/* Flagship Luxury Cruise Liner Cursor */}
      <div
        ref={cruiseRef}
        className={`pointer-events-none fixed left-0 top-0 z-[10000] -ml-5 -mt-6 will-change-transform transition-[scale] duration-150 ${
          hoverType === 'button'
            ? 'scale-125 drop-shadow-[0_0_14px_rgba(220,178,74,0.9)]'
            : hoverType === 'image'
            ? 'scale-115 drop-shadow-[0_0_14px_rgba(56,189,248,0.9)]'
            : hoverType === 'card'
            ? 'scale-110 drop-shadow-[0_0_10px_rgba(239,219,159,0.8)]'
            : hoverType === 'input'
            ? 'scale-90 drop-shadow-[0_0_8px_rgba(220,178,74,0.7)]'
            : 'scale-100 drop-shadow-[0_0_8px_rgba(56,189,248,0.45)]'
        }`}
      >
        <svg
          width="40"
          height="56"
          viewBox="0 0 40 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="cruiseHull" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0a254a" />
              <stop offset="50%" stopColor="#041226" />
              <stop offset="100%" stopColor="#020a17" />
            </linearGradient>
            <linearGradient id="cruiseDeck" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f8f3e8" />
              <stop offset="100%" stopColor="#efdb9f" />
            </linearGradient>
          </defs>

          {/* 1. Grand Cruise Bow & Outer Deep Ocean Hull */}
          <path
            d="M20 2 C23 9, 32 20, 31 46 C31 49, 26 51, 20 51 C14 51, 9 49, 9 46 C8 20, 17 9, 20 2 Z"
            fill="url(#cruiseHull)"
            stroke="#dcb24a"
            strokeWidth="1.8"
          />

          {/* 2. Bow Gold Crest Tip */}
          <path
            d="M20 2 L14 12 L26 12 Z"
            fill={hoverType === 'image' ? '#38bdf8' : '#efdb9f'}
            opacity="0.9"
          />

          {/* 3. Multi-Tier Cruise Balcony Deck Superstructure */}
          <path
            d="M13 18 C13 14, 27 14, 27 18 L26 44 C26 46, 14 46, 14 44 Z"
            fill="url(#cruiseDeck)"
            stroke="#dcb24a"
            strokeWidth="0.8"
          />

          {/* 4. Cruise Stateroom Balconies / Window Rows */}
          <line x1="14.5" y1="23" x2="25.5" y2="23" stroke="#09254d" strokeWidth="1" />
          <line x1="15" y1="28" x2="25" y2="28" stroke="#09254d" strokeWidth="1" />
          <line x1="15.5" y1="33" x2="24.5" y2="33" stroke="#09254d" strokeWidth="1" />
          <line x1="16" y1="38" x2="24" y2="38" stroke="#09254d" strokeWidth="1" />

          {/* 5. Cruise Navigation Bridge (Glass Cockpit) */}
          <rect
            x="16.5"
            y="17"
            width="7"
            height="4"
            rx="1"
            fill={hoverType === 'button' ? '#22c55e' : '#38bdf8'}
            opacity="0.95"
          />

          {/* 6. Signature Royal Gold Cruise Smokestack / Funnel */}
          <polygon
            points="18,29 22,29 21.5,35 18.5,35"
            fill="#dcb24a"
            stroke="#041224"
            strokeWidth="0.8"
          />
          <rect x="18" y="28" width="4" height="1.5" fill="#ef4444" />

          {/* 7. Stern Helipad / Sun Deck */}
          <circle cx="20" cy="45" r="2.5" fill="#041224" stroke="#dcb24a" strokeWidth="0.8" />
          <text x="18.5" y="46.5" fontSize="3" fill="#efdb9f" fontWeight="bold" fontFamily="sans-serif">H</text>

          {/* 8. Top Mast Radar Beacon */}
          <line x1="20" y1="9" x2="20" y2="15" stroke="#efdb9f" strokeWidth="1.2" />
          <circle cx="20" cy="9" r="1.5" fill={hoverType === 'button' ? '#22c55e' : '#f59e0b'} className="animate-ping" />
          <circle cx="20" cy="9" r="1.2" fill="#ffffff" />
        </svg>

        {/* 1. Button Hover: Golden Target Ping */}
        {hoverType === 'button' && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-gold-400 animate-ping pointer-events-none" />
        )}

        {/* 2. Image Hover: Viewfinder Reticle */}
        {hoverType === 'image' && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-sky-400/80 border-dashed animate-spin-slow pointer-events-none" />
        )}

        {/* 3. Card Hover: Corner Accents */}
        {hoverType === 'card' && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border border-gold-400/60 rounded-xl pointer-events-none" />
        )}

        {/* 4. Input Hover: Compass Needle */}
        {hoverType === 'input' && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-7 bg-gold-400 pointer-events-none animate-pulse" />
        )}
      </div>
    </>
  );
}
