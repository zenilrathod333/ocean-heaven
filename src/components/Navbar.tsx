import { useState, useEffect } from 'react';
import { Menu, X, Volume2, VolumeX, User, Coins, Sparkles } from 'lucide-react';
import Logo from '@/components/Logo';
import { useApp } from '@/context/AppContext';
import { setSoundEnabled } from '@/lib/sound';
import type { SectionId } from '@/types';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

const navItems: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'HOME' },
  { id: 'cruise', label: 'CRUISE' },
  { id: 'resort', label: 'RESORT' },
  { id: 'spa', label: 'SPA' },
  { id: 'dining', label: 'DINING' },
  { id: 'club', label: 'CLUB' },
  { id: 'casino', label: 'CASINO & GAMES' },
  { id: 'membership', label: 'MEMBERSHIP' },
  { id: 'booking', label: 'BOOKING' },
  { id: 'profile', label: 'PROFILE' },
];

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { soundOn, toggleSound, coins } = useApp();

  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (section: SectionId) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? 'py-2 px-2 sm:px-4' : 'py-3.5 px-3 sm:px-6'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl px-3 sm:px-5 transition-all duration-500 relative ${
            scrolled
              ? 'glass-dark rounded-2xl border border-gold-400/30 shadow-[0_12px_40px_rgba(0,0,0,0.7)]'
              : 'glass rounded-3xl border border-white/10'
          }`}
        >
          {/* Realistic Flowing Water & Liquid Glass Caustics Layer */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-2xl sm:rounded-3xl">
            <div
              className="absolute -inset-x-20 top-0 h-full opacity-40 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.15) 25%, rgba(220, 178, 74, 0.12) 50%, rgba(56, 189, 248, 0.15) 75%, transparent 100%)',
                backgroundSize: '200% 100%',
                animation: 'flowingWater 8s ease-in-out infinite alternate',
              }}
            />
            {/* Top Specular Liquid Bevel Line */}
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" />
          </div>

          <div className="relative z-10 flex items-center justify-between py-2">
            {/* Logo */}
            <button
              onClick={() => handleNav('home')}
              className="flex-shrink-0 cursor-pointer hover:scale-105 transition-transform"
              aria-label="Home"
            >
              <Logo size="sm" showText={false} />
            </button>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-2.5 xl:px-3 py-1.5 text-xs font-semibold tracking-widest transition-all duration-300 rounded-xl whitespace-nowrap cursor-pointer ${
                    activeSection === item.id
                      ? 'text-gold-200 glass-gold border border-gold-400/40 shadow-sm'
                      : 'text-ivory-100/75 hover:text-ivory-50 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <div className="mx-auto mt-0.5 h-0.5 w-4 bg-gradient-to-r from-transparent via-gold-400 to-transparent rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              {/* Coins Pill */}
              <button
                onClick={() => handleNav('casino')}
                className="hidden sm:flex items-center gap-1.5 glass-gold rounded-full px-3 py-1.5 border border-gold-400/40 shadow-md hover:scale-105 transition cursor-pointer"
                title="Casino Coin Vault"
              >
                <Coins className="h-3.5 w-3.5 text-gold-300 animate-spin-slow" />
                <span className="text-xs font-bold text-gold-200">{coins.toLocaleString('en-IN')}</span>
              </button>

              {/* Sound Toggle */}
              <button
                onClick={toggleSound}
                className="glass rounded-full p-2 text-ivory-200 hover:text-gold-300 hover:scale-110 active:scale-95 transition cursor-pointer"
                aria-label="Toggle sound"
              >
                {soundOn ? <Volume2 className="h-4 w-4 text-gold-300" /> : <VolumeX className="h-4 w-4 text-ivory-200/50" />}
              </button>

              {/* User Profile */}
              <button
                onClick={() => handleNav('profile')}
                className="glass rounded-full p-2 text-ivory-200 hover:text-gold-300 hover:scale-110 active:scale-95 transition cursor-pointer"
                aria-label="Profile"
              >
                <User className="h-4 w-4" />
              </button>

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden glass rounded-full p-2 text-ivory-200 hover:text-gold-300 transition cursor-pointer"
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[99] xl:hidden">
          <div
            className="absolute inset-0 bg-ocean-950/85 backdrop-blur-xl"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-20 left-4 right-4 glass-dark rounded-3xl p-5 max-h-[75vh] overflow-y-auto border-2 border-gold-400/40 shadow-2xl animate-scale-up">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-gold-400/20">
              <span className="text-xs tracking-widest text-gold-300 font-bold uppercase flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold-400" /> SHIP NAVIGATION
              </span>
              <div className="flex items-center gap-1.5 glass rounded-full px-3 py-1">
                <Coins className="h-3.5 w-3.5 text-gold-400" />
                <span className="text-xs font-bold text-gold-200">{coins}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3.5 py-3 text-xs font-bold tracking-widest rounded-2xl transition text-left cursor-pointer ${
                    activeSection === item.id
                      ? 'glass-gold text-gold-200 border border-gold-400/50 shadow-md'
                      : 'glass text-ivory-100 hover:text-gold-300 hover:border-gold-400/30'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
