import { useState } from 'react';
import { Plus, Music, Sparkles } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { useApp } from '@/context/AppContext';
import { playClick } from '@/lib/sound';
import { clubDrinks, membershipTiers } from '@/lib/data';
import { IMG } from '@/lib/images';
import type { SectionId } from '@/types';

interface ClubProps {
  onNavigate: (section: SectionId) => void;
}

export default function Club({ onNavigate }: ClubProps) {
  const { addToCart, user, unlockAchievement } = useApp();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const handleJoin = (tierName: string) => {
    setSelectedTier(tierName);
    playClick();
    unlockAchievement('explorer');
    onNavigate('membership');
  };

  return (
    <SectionWrapper id="club" className="py-16 md:py-20 px-4">
      <div className="text-center mb-12 md:mb-16" data-reveal>
        <p className="text-xs tracking-[0.4em] text-gold-300 mb-3">EXCLUSIVE</p>
        <h2 className="fluid-title font-display font-light text-ivory-50">
          The Ocean Club
        </h2>
        <p className="mt-4 text-ivory-200/50 max-w-xl mx-auto text-sm md:text-base">
          A private world of premium entertainment, signature mocktails, and curated experiences.
        </p>
        <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      </div>

      {/* Lounge hero */}
      <div className="max-w-7xl mx-auto mb-12 md:mb-16">
        <div className="glass rounded-2xl overflow-hidden" data-reveal>
          <div className="relative h-48 sm:h-64 md:h-80">
            <img src={IMG.lounge1} alt="Ocean Club Lounge" loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Music className="h-4 w-4 md:h-5 md:w-5 text-gold-300" />
                <h3 className="font-display text-2xl md:text-3xl text-ivory-50">The Luxury Lounge</h3>
              </div>
              <p className="text-xs md:text-sm text-ivory-200/60 max-w-2xl mx-auto">
                Live music, curated mocktails, and an atmosphere of refined elegance. Open to all members.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Membership tiers preview */}
      <div className="max-w-7xl mx-auto mb-12 md:mb-16">
        <h3 className="font-display text-xl md:text-2xl text-ivory-50 mb-6 md:mb-8 text-center" data-reveal>
          Membership Tiers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {membershipTiers.map((tier) => (
            <div
              key={tier.id}
              className={`glass rounded-2xl p-6 relative ${tier.featured ? 'glass-gold border-gold-400/40' : ''}`}
              data-reveal
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 glass-gold rounded-full px-4 py-1">
                  <span className="text-[10px] tracking-widest text-gold-200">MOST POPULAR</span>
                </div>
              )}
              <h4 className="font-display text-2xl text-ivory-50 mb-2 text-center">{tier.name}</h4>
              <div className="text-center mb-4">
                <span className="text-3xl font-display text-gold-300">₹{tier.price.toLocaleString('en-IN')}</span>
                <span className="text-xs text-ivory-200/40 ml-1">{tier.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {tier.benefits.map((b, i) => (
                  <li key={i} className="text-xs text-ivory-200/60 flex items-start gap-2">
                    <Sparkles className="h-3 w-3 text-gold-400 mt-0.5 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleJoin(tier.id)}
                className={tier.featured ? 'btn-gold w-full py-3 rounded-xl text-sm' : 'btn-ghost w-full py-3 rounded-xl text-sm'}
              >
                Join {tier.name}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Club drinks menu */}
      <div className="max-w-7xl mx-auto">
        <h3 className="font-display text-xl md:text-2xl text-ivory-50 mb-6 md:mb-8 text-center" data-reveal>
          Signature Drinks &amp; Mocktails
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {clubDrinks.map((drink) => (
            <div key={drink.id} className="glass rounded-2xl overflow-hidden group" data-reveal>
              <div className="relative h-40 overflow-hidden">
                <img
                  src={drink.image}
                  alt={drink.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/60 to-transparent" />
                <div className="absolute top-3 right-3 glass rounded-full px-3 py-1">
                  <span className="text-xs text-gold-300">₹{drink.price.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-display text-lg text-ivory-50 mb-1">{drink.name}</h4>
                <p className="text-xs text-ivory-200/50 mb-3">{drink.description}</p>
                <button
                  onClick={() => { addToCart({ id: drink.id, name: drink.name, price: drink.price, image: drink.image }, 'Ocean Club Lounge'); playClick(); }}
                  className="btn-ghost w-full py-2 rounded-lg text-xs flex items-center justify-center gap-1.5"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
