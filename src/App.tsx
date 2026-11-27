import { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppProvider, useApp } from '@/context/AppContext';
import { setSoundEnabled } from '@/lib/sound';
import OceanAmbience from '@/components/OceanAmbience';
import CustomCursor from '@/components/CustomCursor';
import OceanWaterEffects from '@/components/OceanWaterEffects';
import CruiseConciergeChat from '@/components/CruiseConciergeChat';
import CinematicIntro from '@/components/CinematicIntro';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import Hero from '@/components/sections/Hero';
import ScrollCruise from '@/components/sections/ScrollCruise';
import RotationalShowcase from '@/components/RotationalShowcase';
import Cruise from '@/components/sections/Cruise';
import Resort from '@/components/sections/Resort';
import Spa from '@/components/sections/Spa';
import Dining from '@/components/sections/Dining';
import Club from '@/components/sections/Club';
import Casino from '@/components/sections/Casino';
import Membership from '@/components/sections/Membership';
import Booking from '@/components/sections/Booking';
import Profile from '@/components/sections/Profile';
import FinalCTA from '@/components/sections/FinalCTA';
import type { SectionId } from '@/types';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const { soundOn } = useApp();
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Sync sound setting
  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  // Smooth scrolling with Lenis + GSAP ScrollTrigger synchronization
  useEffect(() => {
    if (!introDone) return;

    const lenis = new Lenis({
      duration: 0.75,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Scroll progress bar animation
    const progressTrigger = ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${self.progress})`;
        }
      },
    });

    return () => {
      progressTrigger.kill();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [introDone]);

  const handleNavigate = useCallback((section: SectionId) => {
    setActiveSection(section);
    // Smooth scroll to section via Lenis
    if (section === 'home') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.4 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(section);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -60, duration: 1.4 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  if (!introDone) {
    return (
      <>
        <CustomCursor />
        <CinematicIntro onComplete={() => setIntroDone(true)} />
      </>
    );
  }

  return (
    <>
      <CustomCursor />
      <OceanAmbience />
      <OceanWaterEffects />
      {/* Luxury Golden Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[150] pointer-events-none bg-transparent">
        <div
          ref={progressBarRef}
          className="h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-ivory-100 origin-left"
          style={{
            transform: 'scaleX(0)',
            boxShadow: '0 0 10px rgba(220,178,74,0.7), 0 0 20px rgba(239,219,159,0.4)',
          }}
        />
      </div>
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <CartDrawer />
      <CruiseConciergeChat />
      <main>
        <Hero onNavigate={handleNavigate} />
        <ScrollCruise />
        <RotationalShowcase />
        <Cruise onNavigate={handleNavigate} />
        <Resort />
        <Spa />
        <Dining />
        <Club onNavigate={handleNavigate} />
        <Casino />
        <Membership />
        <Booking />
        <Profile onNavigate={handleNavigate} />
        <FinalCTA onNavigate={handleNavigate} />
      </main>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
