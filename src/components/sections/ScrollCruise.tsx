import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionWrapper from '@/components/SectionWrapper';
import { IMG } from '@/lib/images';

gsap.registerPlugin(ScrollTrigger);

const stages = [
  { label: 'THE OPEN OCEAN', title: 'Endless Horizons', text: 'Endless horizons. Pure serenity. Your journey begins where the sky meets the sea in crystal azure waters.', image: IMG.oceanDark },
  { label: 'DISTANT SILHOUETTE', title: 'The Vessel Approaches', text: 'A golden silhouette on the horizon — our flagship mega-yacht emerges in evening twilight.', image: IMG.shipSunset2 },
  { label: 'MAJESTIC EMBARKATION', title: 'Grand Illuminated Decks', text: 'Tier upon tier of glowing staterooms and private sky terraces illuminate the ocean night.', image: IMG.shipNight },
  { label: 'THE PANORAMIC DECK', title: 'Oceanfront Sky Decks', text: 'Step aboard. Open-air promenade decks, heated infinity spas, and uninterrupted 360-degree ocean views.', image: IMG.shipDeck },
  { label: 'ROYAL RESIDENCES', title: 'Bespoke Luxury Suites', text: 'Crystal chandeliers, Italian marble, and handcrafted furnishings tailored for discerning travelers.', image: IMG.suite1 },
  { label: 'MICHELIN DINING & CASINO', title: 'World-Class Gastronomy', text: 'Four signature fine dining restaurants, VIP gaming salons, and bespoke champagne lounges at sea.', image: IMG.dining5 },
];

export default function ScrollCruise() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.cruise-stage-card');

      cards.forEach((card) => {
        // Fast, immediate, silky smooth reveal as soon as top reaches 95% of viewport
        gsap.fromTo(
          card,
          { opacity: 0.6, y: isMobile ? 12 : 20, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, containerRef.current || undefined);

    return () => ctx.revert();
  }, []);

  return (
    <SectionWrapper id="scroll-cruise" className="py-16 md:py-24 px-4">
      <div ref={containerRef}>
        {/* Intro */}
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto" data-reveal>
          <p className="text-xs tracking-[0.4em] text-gold-300 mb-3 font-semibold uppercase">THE VOYAGE JOURNEY</p>
          <h2 className="fluid-title font-display font-light text-ivory-50 text-shadow-gold">
            A Cinematic Voyage
          </h2>
          <p className="mt-3 text-ivory-200/60 text-xs sm:text-sm max-w-xl mx-auto">
            Experience the voyage unfold — from the serene open sea to our breathtaking royal suites and dining halls.
          </p>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
        </div>

        {/* Stages List — Immediate Image Display with Zero Delay */}
        <div className="max-w-6xl mx-auto space-y-12 md:space-y-20">
          {stages.map((stage, i) => (
            <div
              key={i}
              className={`cruise-stage-card flex flex-col ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } items-center gap-6 md:gap-10 glass-dark rounded-3xl p-4 sm:p-6 border border-gold-500/20 shadow-2xl bg-ocean-950/70`}
            >
              {/* Stage Image (Eager load, immediate rendering) */}
              <div className="w-full md:w-1/2 overflow-hidden rounded-2xl relative group aspect-[16/10]">
                <img
                  src={stage.image}
                  alt={stage.title}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-ocean-950/20 to-transparent pointer-events-none" />
                
                {/* Stage Badge */}
                <div className="absolute bottom-3 left-3 glass-gold rounded-full px-3.5 py-1 shadow-md border border-gold-400/40">
                  <span className="text-xs tracking-widest text-gold-200 font-bold">STAGE 0{i + 1}</span>
                </div>
              </div>

              {/* Stage Text */}
              <div className="w-full md:w-1/2 p-2 sm:p-4">
                <p className="text-[10px] tracking-[0.35em] text-gold-300 font-bold uppercase mb-1">
                  {stage.label}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-ivory-50 mb-3">
                  {stage.title}
                </h3>
                <p className="text-ivory-200/70 text-xs sm:text-sm leading-relaxed mb-4">
                  {stage.text}
                </p>
                <div className="h-px w-20 bg-gradient-to-r from-gold-400 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
