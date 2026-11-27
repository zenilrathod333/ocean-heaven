import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crown, Sparkles, Compass, Shield, Award, Gem, ArrowRight, Waves } from 'lucide-react';
import { IMG } from '@/lib/images';

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: typeof Crown;
  badge: string;
  deck: string;
  stats: { label: string; val: string }[];
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'penthouse',
    tag: 'THE RESIDENCE',
    title: 'The Royal Penthouse',
    subtitle: '350 sqm of Pure Grandeur',
    description: 'Panoramic 270-degree horizon views, private infinity spa terrace, and dedicated 24-hour master butler service.',
    image: IMG.suite4,
    icon: Crown,
    badge: 'EXCLUSIVE',
    deck: 'Deck 16',
    stats: [{ label: 'Deck', val: 'Deck 16' }, { label: 'Area', val: '350 m²' }, { label: 'Butler', val: '24/7' }],
  },
  {
    id: 'casino',
    tag: 'HIGH-STAKES GAMING',
    title: 'The Grand Casino Salon',
    subtitle: 'High Roller Private Salon',
    description: 'European roulette, VIP blackjack, and private baccarat tables with dedicated sommelier and oceanfront vistas.',
    image: IMG.casinoMain,
    icon: Gem,
    badge: 'ROYAL VIP',
    deck: 'Deck 12',
    stats: [{ label: 'Tables', val: '40+' }, { label: 'Slots', val: '80+' }, { label: 'Jackpot', val: '₹2.4 Cr' }],
  },
  {
    id: 'dining',
    tag: 'GASTRONOMY',
    title: 'Michelin Starlit Dining',
    subtitle: 'The Ocean Table & Sky Deck',
    description: 'Seven-course tasting menus curated by world-renowned chefs, paired with vintage Grand Cru cellars.',
    image: IMG.dining1,
    icon: Award,
    badge: '3-STAR TASTE',
    deck: 'Deck 10',
    stats: [{ label: 'Venues', val: '4 Signature' }, { label: 'Cellar', val: '1,200+' }, { label: 'Rating', val: '5.0 ★' }],
  },
  {
    id: 'pool',
    tag: 'WELLNESS & HORIZON',
    title: 'Horizon Infinity Pool',
    subtitle: 'Suspended Over the Open Sea',
    description: 'Horizon-edge heated saltwater pool seamlessly blending into the open ocean, bordered by private luxury cabanas.',
    image: IMG.pool1,
    icon: Sparkles,
    badge: 'HEATED RESORT',
    deck: 'Deck 15',
    stats: [{ label: 'Temp', val: '28°C' }, { label: 'Cabanas', val: '12 VIP' }, { label: 'View', val: '360°' }],
  },
  {
    id: 'lounge',
    tag: 'NIGHTLIFE',
    title: 'The Celestial Sky Lounge',
    subtitle: 'Under The Midnight Stars',
    description: 'Curated artisanal mocktails, live orchestral jazz, and crystal glass architecture under celestial night skies.',
    image: IMG.lounge1,
    icon: Shield,
    badge: 'MEMBERS ONLY',
    deck: 'Deck 18',
    stats: [{ label: 'Hours', val: 'Till Dawn' }, { label: 'Music', val: 'Live Jazz' }, { label: 'Cocktails', val: 'Artisan' }],
  },
  {
    id: 'ship-aerial',
    tag: 'THE FLAGSHIP',
    title: 'The Ocean Heaven Vessel',
    subtitle: 'Masterpiece of Naval Architecture',
    description: '330 meters of handcrafted luxury, whisper-quiet hybrid propulsion, and state-of-the-art stabilizers for calm voyages.',
    image: IMG.shipSunset,
    icon: Compass,
    badge: 'FLAGSHIP',
    deck: 'All Decks',
    stats: [{ label: 'Length', val: '330 m' }, { label: 'Decks', val: '18 Decks' }, { label: 'Capacity', val: '1,200' }],
  },
];

export default function RotationalShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const cards = gsap.utils.toArray<HTMLElement>('.deck-slide-card');
    const totalCards = cards.length;

    const ctx = gsap.context(() => {
      // Calculate scroll distance
      const scrollDistance = () => track.scrollWidth - window.innerWidth + 200;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(1600, totalCards * 400)}`,
          pin: true,
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.min(
              totalCards - 1,
              Math.floor(self.progress * totalCards)
            );
            setActiveIndex(index);
          },
        },
      });

      // Smooth horizontal 3D gliding
      tl.to(track, {
        x: () => -scrollDistance(),
        ease: 'none',
      });

      // Staggered parallax & 3D tilt scaling on each card
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { scale: 0.9, rotateY: 8, opacity: 0.7 },
          {
            scale: 1.03,
            rotateY: -4,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tl,
              start: 'left right-=200',
              end: 'right left+=200',
              scrub: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const activeItem = showcaseItems[activeIndex] || showcaseItems[0];

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-ocean-950 flex flex-col justify-between py-6 select-none"
      style={{
        background: 'radial-gradient(ellipse at 50% 40%, #081d33 0%, #040e1a 60%, #02060d 100%)',
      }}
    >
      {/* Ambient Ocean Waves Caustics Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(220,178,74,0.15) 45%, transparent 70%)',
            filter: 'blur(70px)',
          }}
        />
        {/* Subtle Water Caustic Line Wave Grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:28px_28px]" />
      </div>

      {/* Header */}
      <div className="relative z-20 text-center px-4 max-w-2xl mx-auto pt-2">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1 mb-2 border border-gold-400/30">
          <Waves className="h-3.5 w-3.5 text-sky-400 animate-pulse" />
          <span className="text-[10px] sm:text-xs tracking-[0.35em] text-gold-300 font-semibold uppercase">
            SCROLL-DRIVEN 3D DECK SHOWCASE
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-display font-light text-ivory-50 text-shadow-gold">
          The Grand Deck Journey
        </h2>
        <p className="text-xs sm:text-sm text-ivory-200/50 mt-1">
          Scroll down smoothly to glide through our flagship luxury decks, suites, and private venues.
        </p>
      </div>

      {/* 3D Horizontal Scroll Stage Track */}
      <div
        className="relative z-10 w-full overflow-visible my-auto py-4"
        style={{ perspective: '1200px' }}
      >
        <div
          ref={trackRef}
          className="flex items-center gap-6 sm:gap-8 px-8 sm:px-16"
          style={{ transformStyle: 'preserve-3d', width: 'max-content' }}
        >
          {showcaseItems.map((item, index) => {
            const Icon = item.icon;
            const isCurrent = activeIndex === index;

            return (
              <div
                key={item.id}
                className={`deck-slide-card relative w-[310px] sm:w-[380px] h-[400px] sm:h-[460px] rounded-3xl overflow-hidden glass-dark border transition-all duration-500 flex flex-col flex-shrink-0 ${
                  isCurrent
                    ? 'border-gold-400/60 shadow-[0_15px_50px_rgba(220,178,74,0.3)] ring-1 ring-gold-400/40'
                    : 'border-white/10 opacity-75 shadow-xl hover:opacity-95'
                }`}
              >
                {/* Card Top Image with Parallax Depth */}
                <div className="relative h-[56%] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{ transform: isCurrent ? 'scale(1.06)' : 'scale(1.0)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/40 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-3.5 right-3.5 glass-gold rounded-full px-3 py-1 text-[9px] sm:text-[10px] font-bold text-gold-200 tracking-wider shadow-md">
                    {item.badge}
                  </div>

                  {/* Deck & Icon Badge */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <div className="glass rounded-full p-2 border border-gold-400/30">
                      <Icon className="h-4 w-4 text-gold-300" />
                    </div>
                    <span className="glass rounded-full px-2.5 py-1 text-[10px] font-semibold text-sky-300">
                      {item.deck}
                    </span>
                  </div>
                </div>

                {/* Card Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] tracking-[0.3em] text-gold-300/80 font-bold uppercase">
                        {item.tag}
                      </span>
                      <span className="text-[10px] font-display text-gold-300 font-bold">
                        0{index + 1} / 0{showcaseItems.length}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl text-ivory-50 font-light truncate mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ivory-200/60 line-clamp-2 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Stats Footer */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/5 bg-ocean-950/40 rounded-xl p-2 mt-2">
                    {item.stats.map((s, idx) => (
                      <div key={idx} className="text-center">
                        <p className="text-[9px] text-ivory-200/40 uppercase">{s.label}</p>
                        <p className="text-xs font-bold text-gold-300 mt-0.5">{s.val}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Stage HUD Footer */}
      <div className="relative z-20 w-full max-w-4xl px-4 pb-2 mx-auto">
        <div className="glass rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-gold-500/20 shadow-xl">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl glass-gold flex items-center justify-center font-display text-gold-300 text-lg font-bold shadow-md">
              0{activeIndex + 1}
            </div>
            <div>
              <p className="text-[10px] tracking-widest text-gold-300 uppercase font-semibold">{activeItem.tag} • {activeItem.deck}</p>
              <h4 className="font-display text-base sm:text-lg text-ivory-50 font-medium">{activeItem.title}</h4>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {showcaseItems.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-7 bg-gold-400 shadow-[0_0_12px_#dcb24a]' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>

          <div className="text-xs text-ivory-200/60 flex items-center gap-1.5">
            <span>Scroll down to glide</span>
            <ArrowRight className="h-3.5 w-3.5 text-gold-400 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
