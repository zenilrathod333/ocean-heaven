import { useState } from 'react';
import { Waves, Sun, Dumbbell, Utensils, Music, Sparkles, Film, ShoppingBag, Users, Palmtree } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import BookingModal from '@/components/BookingModal';
import { useApp } from '@/context/AppContext';
import { playClick } from '@/lib/sound';
import { suites, resortAreas, voyageSchedule } from '@/lib/data';
import type { SectionId } from '@/types';

const iconMap: Record<string, typeof Waves> = {
  waves: Waves,
  sun: Sun,
  dumbbell: Dumbbell,
  utensils: Utensils,
  music: Music,
  sparkles: Sparkles,
  film: Film,
  'shopping-bag': ShoppingBag,
  users: Users,
  palmtree: Palmtree,
};

interface CruiseProps {
  onNavigate: (section: SectionId) => void;
}

export default function Cruise({ onNavigate }: CruiseProps) {
  const { addToCart } = useApp();
  const [booking, setBooking] = useState<{ open: boolean; type: string; label: string; price: number }>({
    open: false,
    type: '',
    label: '',
    price: 0,
  });

  const openBooking = (type: string, label: string, price: number) => {
    setBooking({ open: true, type, label, price });
    playClick();
  };

  return (
    <>
      <SectionWrapper id="cruise" className="py-16 md:py-20 px-4">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16" data-reveal>
          <p className="text-xs tracking-[0.4em] text-gold-300 mb-3">THE VESSEL</p>
          <h2 className="fluid-title font-display font-light text-ivory-50">
            Cruise &amp; Resort
          </h2>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
        </div>

        {/* Luxury Suites */}
        <div className="max-w-7xl mx-auto mb-16 md:mb-20">
          {/* Seasonal Festival Cruise Package Banner */}
          <div className="glass-gold rounded-3xl p-6 sm:p-8 mb-10 border-2 border-gold-400/50 shadow-2xl relative overflow-hidden" data-reveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1 text-gold-200 text-xs font-bold uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                  GRAND FESTIVAL OCEAN GALA
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-ivory-50 font-light">
                  Seasonal Festival Voyage &amp; Casino Package
                </h3>
                <p className="text-xs sm:text-sm text-ivory-200/80 max-w-xl">
                  Book any 5-Day Voyage this festive season and receive <strong>20% Suite Discount</strong>, <strong>₹25,000 Complimentary Casino Credits</strong>, complimentary 7-course gala dining, and personal butler service.
                </p>
              </div>
              <button
                onClick={() => openBooking('Festival Package', 'Grand Festival Ocean Gala', 198000)}
                className="btn-gold px-8 py-3.5 rounded-2xl text-xs font-bold whitespace-nowrap shadow-[0_0_25px_rgba(220,178,74,0.5)] flex-shrink-0 cursor-pointer"
              >
                RESERVE FESTIVAL PASS • ₹1,98,000
              </button>
            </div>
          </div>

          <h3 className="font-display text-xl md:text-2xl text-ivory-50 mb-6 md:mb-8 text-center" data-reveal>
            Luxury Suites &amp; Festival Rates
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {suites.map((suite) => (
              <div
                key={suite.id}
                className="glass rounded-2xl overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.02]"
                data-reveal
                onClick={() => openBooking('Suite', suite.name, suite.price)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={suite.image}
                    alt={suite.name}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 glass rounded-full px-3 py-1">
                    <span className="text-xs text-gold-300">₹{suite.price.toLocaleString('en-IN')}<span className="text-ivory-200/50">/night</span></span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-display text-lg text-ivory-50 mb-1">{suite.name}</h4>
                  <p className="text-xs text-ivory-200/50 mb-3 line-clamp-2">{suite.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {suite.features.map((f) => (
                      <span key={f} className="text-[10px] glass rounded-full px-2 py-0.5 text-ivory-200/60">
                        {f}
                      </span>
                    ))}
                  </div>
                  <button className="btn-ghost w-full py-2 rounded-lg text-xs">
                    Book Suite
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resort Areas */}
        <div className="max-w-7xl mx-auto mb-16 md:mb-20">
          <h3 className="font-display text-xl md:text-2xl text-ivory-50 mb-6 md:mb-8 text-center" data-reveal>
            Resort Areas
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
            {resortAreas.map((area) => {
              const Icon = iconMap[area.icon] || Sparkles;
              return (
                <div
                  key={area.id}
                  className="glass rounded-xl overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.03]"
                  data-reveal
                  onClick={() => {
                    if (area.id === 'infinity-pool' || area.id === 'resort-area') onNavigate('resort');
                    else if (area.id === 'fine-dining') onNavigate('dining');
                    else if (area.id === 'fitness-center' || area.id === 'night-lounge' || area.id === 'entertainment' || area.id === 'theatre' || area.id === 'shopping' || area.id === 'family-area') onNavigate('resort');
                    else onNavigate('resort');
                    playClick();
                  }}
                >
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={area.image}
                      alt={area.name}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/90 to-transparent" />
                    <div className="absolute top-3 left-3 glass rounded-full p-1.5">
                      <Icon className="h-3.5 w-3.5 text-gold-300" />
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-sm font-medium text-ivory-50 mb-1">{area.name}</h4>
                    <p className="text-[10px] text-ivory-200/40 line-clamp-2">{area.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Voyage Schedule */}
        <div className="max-w-5xl mx-auto">
          <h3 className="font-display text-xl md:text-2xl text-ivory-50 mb-6 md:mb-8 text-center" data-reveal>
            Sample Voyage Schedule
          </h3>
          <div className="space-y-4">
            {voyageSchedule.map((day) => (
              <div key={day.day} className="glass rounded-2xl p-5" data-reveal>
                <div className="flex items-center gap-3 mb-4">
                  <div className="glass-gold rounded-full px-4 py-1.5">
                    <span className="text-xs tracking-widest text-gold-200">{day.day}</span>
                  </div>
                  <h4 className="font-display text-lg text-ivory-50">{day.title}</h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {day.activities.map((act, idx) => (
                    <div key={idx} className="glass rounded-xl p-3 hover:border-gold-400/30 transition cursor-pointer"
                      onClick={() => openBooking('Activity', `${day.day} - ${act.activity}`, 0)}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-gold-300 font-medium">{act.time}</span>
                      </div>
                      <p className="text-sm text-ivory-50 font-medium">{act.activity}</p>
                      <p className="text-[10px] text-ivory-200/40 mt-0.5">{act.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <BookingModal
        open={booking.open}
        onClose={() => setBooking({ ...booking, open: false })}
        type={booking.type}
        label={booking.label}
        basePrice={booking.price}
        fields={booking.type === 'Suite' ? [
          { name: 'guests', label: 'Guests', options: ['1 Guest', '2 Guests', '3 Guests', '4 Guests'] },
          { name: 'nights', label: 'Nights', options: ['1 Night', '2 Nights', '3 Nights', '4 Nights', '5 Nights'] },
        ] : booking.type === 'Activity' ? [] : []}
      />
    </>
  );
}
