import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { playClick } from '@/lib/sound';
import { IMG } from '@/lib/images';
import type { SectionId } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface FinalCTAProps {
  onNavigate: (section: SectionId) => void;
}

export default function FinalCTA({ onNavigate }: FinalCTAProps) {
  const { logActivity } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Background parallax scrub
      gsap.to(bgRef.current, {
        scale: 1.2,
        yPercent: 12,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // Content reveal on scroll
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: isMobile ? 30 : 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef.current || undefined);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden select-none">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          ref={bgRef}
          className="absolute inset-0 bg-cover bg-center will-change-transform scale-110"
          style={{ backgroundImage: `url(${IMG.shipNight})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950 via-ocean-950/75 to-ocean-950" />
      </div>

      <div ref={contentRef} className="relative z-10 text-center px-4 max-w-3xl mx-auto will-change-transform">
        <div className="h-px w-20 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent mb-8" />
        <h2 className="font-display text-4xl font-light text-ivory-50 sm:text-6xl mb-6 text-shadow-gold">
          Your Voyage Awaits
        </h2>
        <p className="text-ivory-200/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Step aboard The Ocean Heaven and experience luxury beyond ordinary. Every moment at sea is crafted for those who expect the extraordinary.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => { onNavigate('booking'); playClick(); logActivity('Clicked final CTA booking'); }}
            className="btn-gold group px-8 py-4 rounded-xl text-sm flex items-center gap-2 mx-auto sm:mx-0"
          >
            BOOK YOUR VOYAGE
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => { onNavigate('membership'); playClick(); }}
            className="btn-ghost group px-8 py-4 rounded-xl text-sm flex items-center gap-2 mx-auto sm:mx-0"
          >
            <Calendar className="h-4 w-4" />
            JOIN THE CLUB
          </button>
        </div>
        <div className="mt-12 h-px w-20 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
        <p className="mt-6 text-xs tracking-[0.35em] text-gold-300/40 uppercase">
          THE OCEAN HEAVEN • LUXURY CRUISE &amp; CASINO
        </p>
      </div>
    </section>
  );
}

