import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Calendar,
  Compass,
  MapPin,
  Anchor,
  Sparkles,
  ShieldCheck,
  Star,
  Users,
  ChevronRight,
} from 'lucide-react';
import Logo from '@/components/Logo';
import BookingModal from '@/components/BookingModal';
import { useApp } from '@/context/AppContext';
import { playClick } from '@/lib/sound';
import type { SectionId } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (section: SectionId) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const telemetryRef = useRef<HTMLDivElement>(null);
  const bookingBarRef = useRef<HTMLDivElement>(null);
  const { logActivity } = useApp();

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState('Royal Suite');
  const [selectedGuests, setSelectedGuests] = useState('2 Guests');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setTilt({ rx: -y, ry: x });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Initial entrance timeline
      const entryTl = gsap.timeline({ delay: 0.1 });

      entryTl
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 30, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out' }
        )
        .fromTo(
          telemetryRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.5'
        )
        .fromTo(
          bookingBarRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.4'
        );

      // 2. Responsive Scroll-Driven Parallax
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.35,
        },
      });

      scrollTl.to(bgRef.current, { scale: 1.12, opacity: 0.55, ease: 'none' }, 0);

      if (!isMobile) {
        scrollTl.to(titleRef.current, { yPercent: -20, opacity: 0.25, ease: 'none' }, 0);
        scrollTl.to(telemetryRef.current, { yPercent: -15, opacity: 0.4, ease: 'none' }, 0);
        scrollTl.to(bookingBarRef.current, { yPercent: -10, opacity: 0.3, ease: 'none' }, 0);
      }
    }, heroRef.current || undefined);

    return () => ctx.revert();
  }, []);

  const handleExplore = () => {
    playClick();
    logActivity('Explored the cruise');
    onNavigate('cruise');
  };

  const handleBook = () => {
    playClick();
    setBookingOpen(true);
    logActivity('Opened booking portal');
  };

  return (
    <>
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative min-h-screen w-full overflow-hidden select-none flex flex-col justify-between pt-24 pb-12 px-4 sm:px-6"
      >
        {/* Photorealistic Direct Frontal Bow View of Flagship Mega Yacht */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            ref={bgRef}
            className="absolute inset-0 bg-cover bg-center will-change-transform scale-105"
            style={{
              backgroundImage: 'url(/luxury-ship-front.jpg)',
              filter: 'brightness(0.85) contrast(1.15)',
            }}
          />
          {/* Deep Royal Sapphire & Gold Gradient Grading */}
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/80 via-ocean-950/40 to-ocean-950/95" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(2,10,22,0.65)_70%,rgba(1,6,15,0.95)_100%)]" />
        </div>

        {/* TOP: Grand Royal Header & Title */}
        <div
          ref={titleRef}
          className="relative z-10 max-w-5xl mx-auto text-center will-change-transform flex flex-col items-center mt-4 sm:mt-6"
        >
          {/* Royal Rating Tag */}
          <div className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-1.5 mb-5 border border-gold-400/50 shadow-[0_0_20px_rgba(220,178,74,0.3)]">
            <Sparkles className="h-3.5 w-3.5 text-gold-300 animate-pulse" />
            <span className="text-[10px] sm:text-xs tracking-[0.35em] text-gold-200 font-bold uppercase">
              THE WORLD'S MOST EXCLUSIVE CRUISE &amp; CASINO
            </span>
          </div>

          {/* Logo Crest */}
          <Logo size="lg" className="mb-4 drop-shadow-[0_0_30px_rgba(220,178,74,0.6)]" />

          {/* Main Headline */}
          <h1 className="font-display font-light tracking-[0.16em] text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-ivory-50 text-shadow-gold leading-tight">
            SAIL BEYOND
            <br />
            <span className="text-gold-gradient italic font-normal tracking-[0.18em]">
              THE HORIZON
            </span>
          </h1>

          <p className="mt-4 text-xs sm:text-sm md:text-base text-ivory-200/80 max-w-2xl mx-auto font-light leading-relaxed">
            Experience bespoke oceanfront grandeur. 18 palatial decks, Michelin-standard private dining,
            high-stakes gaming salons, and world-class wellness at sea.
          </p>
        </div>

        {/* MIDDLE: 4 Royal Telemetry Glass Cards */}
        <div
          ref={telemetryRef}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative z-10 max-w-5xl mx-auto w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 my-6 sm:my-8 will-change-transform"
        >
          {/* Card 1: GPS Coordinates */}
          <div className="glass-dark rounded-2xl p-3 sm:p-4 border border-gold-400/25 shadow-xl flex items-center gap-3 card-3d">
            <div className="w-9 h-9 rounded-xl glass-gold flex items-center justify-center flex-shrink-0">
              <MapPin className="h-4 w-4 text-gold-300" />
            </div>
            <div>
              <p className="text-[9px] tracking-widest text-ivory-200/50 uppercase font-medium">LIVE POSITION</p>
              <p className="text-xs sm:text-sm font-bold text-gold-200">15.312° N, 73.901° E</p>
              <p className="text-[9px] text-ivory-200/60">Arabian Sea Offshore</p>
            </div>
          </div>

          {/* Card 2: Vessel Dimensions */}
          <div className="glass-dark rounded-2xl p-3 sm:p-4 border border-gold-400/25 shadow-xl flex items-center gap-3 card-3d">
            <div className="w-9 h-9 rounded-xl glass-gold flex items-center justify-center flex-shrink-0">
              <Anchor className="h-4 w-4 text-gold-300" />
            </div>
            <div>
              <p className="text-[9px] tracking-widest text-ivory-200/50 uppercase font-medium">FLAGSHIP SPECS</p>
              <p className="text-xs sm:text-sm font-bold text-ivory-50">330m • 18 Decks</p>
              <p className="text-[9px] text-gold-300">1,200 Luxury Suites</p>
            </div>
          </div>

          {/* Card 3: Michelin Dining & Casino */}
          <div className="glass-dark rounded-2xl p-3 sm:p-4 border border-gold-400/25 shadow-xl flex items-center gap-3 card-3d">
            <div className="w-9 h-9 rounded-xl glass-gold flex items-center justify-center flex-shrink-0">
              <Sparkles className="h-4 w-4 text-gold-300" />
            </div>
            <div>
              <p className="text-[9px] tracking-widest text-ivory-200/50 uppercase font-medium">EXPERIENCE</p>
              <p className="text-xs sm:text-sm font-bold text-ivory-50">All-Inclusive</p>
              <p className="text-[9px] text-gold-300">Michelin &amp; VIP Gaming</p>
            </div>
          </div>

          {/* Card 4: 5-Star Royal Rating */}
          <div className="glass-dark rounded-2xl p-3 sm:p-4 border border-gold-400/25 shadow-xl flex items-center gap-3 card-3d">
            <div className="w-9 h-9 rounded-xl glass-gold flex items-center justify-center flex-shrink-0">
              <Star className="h-4 w-4 text-gold-300 fill-gold-400" />
            </div>
            <div>
              <p className="text-[9px] tracking-widest text-ivory-200/50 uppercase font-medium">RATING</p>
              <p className="text-xs sm:text-sm font-bold text-gold-200">5.0 ★ Royal Tier</p>
              <p className="text-[9px] text-ivory-200/60">Forbes 5-Star Certified</p>
            </div>
          </div>
        </div>

        {/* BOTTOM: Floating Luxury Quick-Booking Capsule Bar */}
        <div
          ref={bookingBarRef}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.rx * 0.6}deg) rotateY(${tilt.ry * 0.6}deg)`,
            transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative z-20 max-w-4xl mx-auto w-full will-change-transform"
        >
          <div className="glass-dark rounded-3xl p-3 sm:p-4 border-2 border-gold-400/40 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 bg-ocean-950/85">
            {/* Voyage Date */}
            <div className="flex items-center gap-3 px-3 py-2 rounded-2xl glass w-full md:w-auto flex-1">
              <Calendar className="h-4 w-4 text-gold-300 flex-shrink-0" />
              <div className="text-left">
                <p className="text-[9px] text-gold-300 tracking-wider font-bold uppercase">VOYAGE SCHEDULE</p>
                <p className="text-xs font-semibold text-ivory-50">5-Day Grand Royal Voyage</p>
              </div>
            </div>

            {/* Suite Category Selector */}
            <div className="flex items-center gap-3 px-3 py-2 rounded-2xl glass w-full md:w-auto flex-1">
              <Compass className="h-4 w-4 text-gold-300 flex-shrink-0" />
              <div className="text-left flex-1">
                <p className="text-[9px] text-gold-300 tracking-wider font-bold uppercase">SUITE SELECTION</p>
                <select
                  value={selectedSuite}
                  onChange={(e) => setSelectedSuite(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-ivory-50 outline-none w-full cursor-pointer"
                >
                  <option value="Ocean Suite" className="bg-ocean-950 text-ivory-50">Ocean Suite • ₹70,500/nt</option>
                  <option value="Royal Suite" className="bg-ocean-950 text-ivory-50">Royal Suite • ₹1,53,500/nt</option>
                  <option value="Sky Villa" className="bg-ocean-950 text-ivory-50">Sky Villa • ₹2,65,600/nt</option>
                  <option value="Captain's Suite" className="bg-ocean-950 text-ivory-50">Captain's Suite • ₹4,56,200/nt</option>
                </select>
              </div>
            </div>

            {/* Guests Selector */}
            <div className="flex items-center gap-3 px-3 py-2 rounded-2xl glass w-full md:w-auto flex-1">
              <Users className="h-4 w-4 text-gold-300 flex-shrink-0" />
              <div className="text-left flex-1">
                <p className="text-[9px] text-gold-300 tracking-wider font-bold uppercase">ACCOMMODATION</p>
                <select
                  value={selectedGuests}
                  onChange={(e) => setSelectedGuests(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-ivory-50 outline-none w-full cursor-pointer"
                >
                  <option value="1 Guest" className="bg-ocean-950 text-ivory-50">1 Guest • Solo VIP</option>
                  <option value="2 Guests" className="bg-ocean-950 text-ivory-50">2 Guests • Presidential</option>
                  <option value="3 Guests" className="bg-ocean-950 text-ivory-50">3 Guests • Family Penthouse</option>
                  <option value="4 Guests" className="bg-ocean-950 text-ivory-50">4 Guests • Royal Entourage</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                onClick={handleBook}
                className="btn-gold px-6 sm:px-8 py-3.5 rounded-2xl text-xs font-bold tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(220,178,74,0.5)] w-full md:w-auto cursor-pointer whitespace-nowrap"
              >
                RESERVE SUITE
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={handleExplore}
                className="btn-ghost px-4 py-3.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                title="Explore Flagship Tour"
              >
                <Compass className="h-3.5 w-3.5 text-gold-300" />
                <span className="hidden lg:inline">TOUR</span>
              </button>
            </div>
          </div>

          {/* Scroll Down Hint */}
          <div className="text-center mt-4">
            <button
              onClick={handleExplore}
              className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] text-ivory-200/50 hover:text-gold-300 transition-colors uppercase font-medium"
            >
              <span>EXPLORE ALL 18 DECKS</span>
              <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
            </button>
          </div>
        </div>
      </section>

      {/* Direct Booking Modal */}
      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        type="Suite"
        label={selectedSuite}
        basePrice={
          selectedSuite === "Captain's Suite"
            ? 456200
            : selectedSuite === 'Sky Villa'
              ? 265600
              : selectedSuite === 'Royal Suite'
                ? 153500
                : 70500
        }
        fields={[
          { name: 'guests', label: 'Guests', options: ['1 Guest', '2 Guests', '3 Guests', '4 Guests'] },
          { name: 'nights', label: 'Nights', options: ['1 Night', '2 Nights', '3 Nights', '4 Nights', '5 Nights'] },
        ]}
      />
    </>
  );
}
