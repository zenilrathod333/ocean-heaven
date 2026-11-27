import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Volume2, VolumeX, Sparkles, Compass, Crown, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { setSoundEnabled, playIntro, unlockAudioContext } from '@/lib/sound';

interface IntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: IntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const astrolabeRef = useRef<HTMLDivElement>(null);
  const ring1Ref = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);
  const ring3Ref = useRef<HTMLDivElement>(null);
  const coreCrownRef = useRef<HTMLDivElement>(null);
  const titleBoxRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const lightBeamRef = useRef<HTMLDivElement>(null);
  const shipSilhRef = useRef<HTMLDivElement>(null);
  const horizonLaserRef = useRef<HTMLDivElement>(null);
  const progressRingRef = useRef<SVGCircleElement>(null);

  const { soundOn, setSoundOn } = useApp();
  const [isMuted, setIsMuted] = useState(false);
  const [stageProgress, setStageProgress] = useState(0);
  const completedRef = useRef(false);

  // 1. Ultra-Luxury Dynamic Ocean Nebula & Stardust Physics Canvas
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

    // Stardust particles spiraling into golden core
    const particles = Array.from({ length: 65 }).map(() => ({
      angle: Math.random() * Math.PI * 2,
      radius: Math.random() * (Math.max(width, height) * 0.45) + 60,
      speed: Math.random() * 0.008 + 0.004,
      size: Math.random() * 2.2 + 0.8,
      color: Math.random() > 0.4 ? '#efdb9f' : Math.random() > 0.5 ? '#dcb24a' : '#38bdf8',
      alpha: Math.random() * 0.7 + 0.3,
    }));

    let t = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.02;

      const centerX = width / 2;
      const centerY = height * 0.42;

      // Draw royal deep ocean water current ribbons at the base
      for (let layer = 0; layer < 4; layer++) {
        ctx.beginPath();
        const yBase = height * (0.7 + layer * 0.08);
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 20) {
          const y =
            yBase +
            Math.sin(x * 0.004 + t * (1.2 + layer * 0.5)) * (14 + layer * 7) +
            Math.cos(x * 0.008 - t * 0.8) * (8 + layer * 4);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = `rgba(${layer === 0 ? '18, 61, 117' : layer === 1 ? '10, 37, 74' : '5, 21, 43'}, ${0.35 - layer * 0.07
          })`;
        ctx.fill();
      }

      // Draw spiraling celestial stardust particles
      particles.forEach((p) => {
        p.angle += p.speed;
        p.radius -= 0.15;
        if (p.radius < 30) {
          p.radius = Math.random() * (Math.max(width, height) * 0.45) + 60;
          p.angle = Math.random() * Math.PI * 2;
        }

        const px = centerX + Math.cos(p.angle) * p.radius;
        const py = centerY + Math.sin(p.angle) * (p.radius * 0.65);

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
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

  // 2. Main Luxury Horological Animation Sequence & Audio Engine
  useEffect(() => {
    setSoundEnabled(soundOn);

    const finishIntro = () => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    };

    // Auto-unlock audio and start the Royal Symphony immediately
    unlockAudioContext();
    if (!isMuted) {
      playIntro();
    }

    // Auto-resume audio on early user interaction if browser delayed context
    const handleEarlyGesture = () => {
      unlockAudioContext();
      if (!isMuted) {
        playIntro();
      }
      window.removeEventListener('pointerdown', handleEarlyGesture);
      window.removeEventListener('keydown', handleEarlyGesture);
    };
    window.addEventListener('pointerdown', handleEarlyGesture, { once: true });
    window.addEventListener('keydown', handleEarlyGesture, { once: true });

    const mainTl = gsap.timeline({
      onComplete: finishIntro,
      onUpdate: () => {
        setStageProgress(Math.round(mainTl.progress() * 100));
        if (progressRingRef.current) {
          const circumference = 2 * Math.PI * 18;
          progressRingRef.current.style.strokeDashoffset = `${circumference * (1 - mainTl.progress())
            }`;
        }
      },
    });

    // Initial Setup
    mainTl
      .set(astrolabeRef.current, { scale: 0.3, opacity: 0, rotationY: -45 })
      .set(ring1Ref.current, { rotation: 0, scale: 0.8 })
      .set(ring2Ref.current, { rotation: 0, scale: 0.85 })
      .set(ring3Ref.current, { rotation: 0, scale: 0.9 })
      .set(coreCrownRef.current, { scale: 0.2, opacity: 0 })
      .set(horizonLaserRef.current, { scaleX: 0, opacity: 0 })
      .set(shipSilhRef.current, { opacity: 0, y: 40, scale: 0.9 })
      .set(titleBoxRef.current, { opacity: 0, y: 30, filter: 'blur(10px)' })
      .set(subtitleRef.current, { opacity: 0, y: 15 })
      .set(lightBeamRef.current, { x: '-150%', opacity: 0 });

    // Act 1: The Horological Astrolabe Awakes (0.0s - 1.4s)
    mainTl
      .to(astrolabeRef.current, {
        scale: 1,
        opacity: 1,
        rotationY: 0,
        duration: 1.4,
        ease: 'power3.out',
      }, 0)
      .to(coreCrownRef.current, {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: 'elastic.out(1, 0.6)',
      }, 0.3)
      .to(ring1Ref.current, { rotation: 180, scale: 1, duration: 2.0, ease: 'power2.out' }, 0.2)
      .to(ring2Ref.current, { rotation: -140, scale: 1, duration: 2.2, ease: 'power2.out' }, 0.3)
      .to(ring3Ref.current, { rotation: 220, scale: 1, duration: 2.4, ease: 'power2.out' }, 0.4)

      // Act 2: Golden Horizon Laser Slicing (1.2s - 2.4s)
      .to(horizonLaserRef.current, {
        scaleX: 1,
        opacity: 1,
        duration: 1.0,
        ease: 'power3.inOut',
      }, 1.2)
      .to(horizonLaserRef.current, {
        opacity: 0.4,
        duration: 0.8,
        ease: 'power2.out',
      }, 2.2)

      // Act 3: Flagship Mega-Yacht Emerges (2.0s - 3.2s)
      .to(shipSilhRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
      }, 1.8)

      // Act 4: 24K Gold Leaf Title & Specular Diamond Light Sweep (2.8s - 4.2s)
      .to(titleBoxRef.current, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.0,
        ease: 'power3.out',
      }, 2.6)
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, 3.0)
      .to(lightBeamRef.current, { opacity: 1, duration: 0.1 }, 3.1)
      .to(lightBeamRef.current, {
        x: '160%',
        duration: 1.2,
        ease: 'power2.inOut',
      }, 3.2)

      // Act 5: Triumphant Horizon Hold (4.2s - 5.0s)
      .to({}, { duration: 0.8 })

      // Act 6: Camera Push-Through Portal Dissolve (5.0s - 5.8s)
      .to(containerRef.current, {
        opacity: 0,
        scale: 1.08,
        filter: 'blur(6px)',
        duration: 0.8,
        ease: 'power2.inOut',
      });

    // Continuous 3D Ambient Ring Rotations
    const loopRing1 = gsap.to(ring1Ref.current, {
      rotation: '+=360', duration: 25, ease: 'none', repeat: -1,
    });
    const loopRing2 = gsap.to(ring2Ref.current, {
      rotation: '-=360', duration: 32, ease: 'none', repeat: -1,
    });
    const loopRing3 = gsap.to(ring3Ref.current, {
      rotation: '+=360', duration: 40, ease: 'none', repeat: -1,
    });

    return () => {
      window.removeEventListener('pointerdown', handleEarlyGesture);
      window.removeEventListener('keydown', handleEarlyGesture);
      mainTl.kill();
      loopRing1.kill();
      loopRing2.kill();
      loopRing3.kill();
    };
  }, [onComplete, soundOn, isMuted]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    setSoundOn(!newMuted);
    setSoundEnabled(!newMuted);
    if (!newMuted) {
      unlockAudioContext();
      playIntro();
    }
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden select-none bg-[#020a14]"
      style={{
        background: 'radial-gradient(ellipse at 50% 30%, #082142 0%, #041429 45%, #01070f 100%)',
      }}
    >
      {/* Background High-Def Luxury Frontal Cruise Shot */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-40 scale-105"
        style={{
          backgroundImage: 'url(/luxury-ship-front.jpg)',
          filter: 'brightness(0.7) contrast(1.2)',
        }}
      />

      {/* Dynamic Stardust Nebula & Ocean Fluid Waves Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-[2]"
      />

      {/* Top Left Crest Branding Badge */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-50 flex items-center gap-2 glass rounded-full px-3.5 py-1.5 border border-gold-400/30">
        <Sparkles className="h-3.5 w-3.5 text-gold-300 animate-pulse" />
        <span className="text-[10px] tracking-[0.3em] text-gold-300 font-bold uppercase">THE ROYAL VOYAGE</span>
      </div>

      {/* Golden Horizon Laser Dividing Beam */}
      <div
        ref={horizonLaserRef}
        className="absolute top-[42%] left-0 right-0 h-[2px] z-[4] pointer-events-none origin-center"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(220,178,74,0.4) 20%, rgba(255,255,255,1) 50%, rgba(220,178,74,0.4) 80%, transparent 100%)',
          boxShadow: '0 0 25px 4px rgba(220,178,74,0.8), 0 0 60px 10px rgba(56,189,248,0.4)',
        }}
      />

      {/* Central 3D Horological Astrolabe & Royal Crown Monogram */}
      <div
        ref={astrolabeRef}
        className="relative z-10 flex flex-col items-center justify-center my-auto px-4 max-w-5xl mx-auto text-center"
        style={{ perspective: '1200px' }}
      >
        {/* Astrolabe Rings Mechanism */}
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center mb-6">
          {/* Outer Ring 3: 24K Gold Zodiac Ticks */}
          <div
            ref={ring3Ref}
            className="absolute inset-0 rounded-full border-2 border-dashed border-gold-400/30 shadow-[0_0_35px_rgba(220,178,74,0.15)] flex items-center justify-center pointer-events-none"
          />

          {/* Middle Ring 2: Navigational Compass Astrolabe */}
          <div
            ref={ring2Ref}
            className="absolute inset-3 sm:inset-4 rounded-full border border-gold-300/45 shadow-[inset_0_0_20px_rgba(220,178,74,0.2)] flex items-center justify-center pointer-events-none"
          >
            <div className="w-full h-full relative">
              <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[8px] text-gold-300 font-bold">N</span>
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] text-gold-300 font-bold">S</span>
              <span className="absolute left-1 top-1/2 -translate-y-1/2 text-[8px] text-gold-300 font-bold">W</span>
              <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[8px] text-gold-300 font-bold">E</span>
            </div>
          </div>

          {/* Inner Ring 1: High Horology Gear */}
          <div
            ref={ring1Ref}
            className="absolute inset-8 sm:inset-10 rounded-full border-2 border-gold-400/60 shadow-[0_0_30px_rgba(220,178,74,0.4)] flex items-center justify-center pointer-events-none"
          />

          {/* Core Royal Crown & Illuminating Emblem */}
          <div
            ref={coreCrownRef}
            className="relative z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-ocean-950 via-slate-900 to-ocean-900 border-2 border-gold-300 flex items-center justify-center shadow-[0_0_40px_rgba(220,178,74,0.8)]"
          >
            <Crown className="h-9 w-9 sm:h-11 sm:w-11 text-gold-300 drop-shadow-[0_0_12px_rgba(239,219,159,0.9)] animate-pulse" />
          </div>
        </div>

        {/* Emerged Flagship Silhouette Layer */}
        <div ref={shipSilhRef} className="mb-3">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1 border border-gold-400/40 shadow-lg">
            <Compass className="h-3.5 w-3.5 text-gold-300 animate-spin-slow" />
            <span className="text-[10px] sm:text-xs tracking-[0.4em] text-gold-300 font-bold uppercase">
              THE CELESTIAL FLAGSHIP
            </span>
          </div>
        </div>

        {/* 24K Gold Leaf Crystallized Title */}
        <div ref={titleBoxRef} className="relative overflow-hidden inline-block px-4 py-2">
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-light tracking-[0.24em] text-ivory-50 text-shadow-gold leading-tight">
            THE OCEAN HEAVEN
          </h1>
          {/* Specular Diamond Light Sweep */}
          <div
            ref={lightBeamRef}
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.8) 45%, rgba(239,219,159,1) 50%, rgba(255,255,255,0.8) 55%, transparent 100%)',
              mixBlendMode: 'overlay',
            }}
          />
        </div>

        {/* Subtitle with Filigree Divider */}
        <div ref={subtitleRef} className="mt-4 flex flex-col items-center">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent via-gold-400/90 to-gold-300" />
            <p className="font-sans text-[11px] sm:text-xs md:text-sm tracking-[0.6em] text-gold-300 font-semibold uppercase">
              THE PINNACLE OF LUXURY CRUISE &amp; CASINO
            </p>
            <div className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent via-gold-400/90 to-gold-300" />
          </div>
        </div>
      </div>

      {/* Bottom Center Stage Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 hidden sm:flex items-center gap-3 glass rounded-full px-4 py-1.5 border border-gold-400/20">
        <span className="text-[9px] tracking-widest text-gold-300 uppercase font-bold">
          ROYAL INITIATION • {stageProgress}%
        </span>
      </div>

      {/* Skip Button with Circular Progress Indicator (Bottom-Right) */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <button
          onClick={handleSkip}
          className="group relative glass-dark rounded-full pl-4 pr-3.5 py-2 border border-gold-400/50 flex items-center gap-3 text-xs text-gold-200 hover:text-ivory-50 transition-all hover:scale-105 active:scale-95 shadow-xl cursor-pointer"
        >
          <span className="text-[10px] tracking-[0.25em] font-bold uppercase">ENTER VOYAGE</span>
          {/* Circular Progress Ring */}
          <div className="relative w-6 h-6 flex items-center justify-center">
            <svg className="w-6 h-6 -rotate-90" viewBox="0 0 40 40">
              <circle
                cx="20"
                cy="20"
                r="18"
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="3"
              />
              <circle
                ref={progressRingRef}
                cx="20"
                cy="20"
                r="18"
                fill="none"
                stroke="#dcb24a"
                strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 18}`}
                strokeDashoffset={`${2 * Math.PI * 18}`}
                strokeLinecap="round"
                className="transition-all duration-100"
              />
            </svg>
            <ArrowRight className="absolute h-3 w-3 text-gold-300 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>
      </div>
    </div>
  );
}
