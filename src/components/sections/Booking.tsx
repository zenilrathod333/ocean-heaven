import { useState } from 'react';
import {
  Ship,
  Bed,
  Waves,
  Utensils,
  Music,
  Calendar,
  Check,
  Sparkles,
  Tag,
  Gift,
  Crown,
  Plane,
  Clock,
  Wine,
  Coins,
} from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import BookingModal from '@/components/BookingModal';
import { playClick, playSuccess } from '@/lib/sound';
import { useApp } from '@/context/AppContext';

interface OfferPackage {
  id: string;
  category: 'Festival' | 'Weekend' | 'Early Bird' | 'Dining' | 'Spa' | 'Casino' | 'VIP';
  title: string;
  badge: string;
  discount: string;
  originalPrice: number;
  offerPrice: number;
  features: string[];
  icon: typeof Sparkles;
}

const specialOffers: OfferPackage[] = [
  {
    id: 'festival-gala',
    category: 'Festival',
    title: 'Grand Royal Festival Ocean Gala',
    badge: 'LIMITED FESTIVAL EDITION',
    discount: '20% OFF',
    originalPrice: 247500,
    offerPrice: 198000,
    features: ['5-Day Flagship Suite', '₹25,000 Complimentary Casino Chips', '7-Course Gala Dinner', 'Dedicated 24/7 Butler'],
    icon: Sparkles,
  },
  {
    id: 'weekend-escape',
    category: 'Weekend',
    title: 'Weekend Sunset Ocean Cruise',
    badge: 'WEEKEND SPECIAL',
    discount: '15% OFF',
    originalPrice: 89000,
    offerPrice: 75600,
    features: ['2 Nights / 3 Days', 'Ocean Suite with Balcony', 'Sunset Champagne Toast', 'Live Jazz Club Access'],
    icon: Ship,
  },
  {
    id: 'early-bird',
    category: 'Early Bird',
    title: 'Early Bird 60-Day Privilege',
    badge: 'ADVANCE SAVINGS',
    discount: 'SAVE ₹35,000',
    originalPrice: 255000,
    offerPrice: 220000,
    features: ['Book 60+ Days in Advance', 'Free Stateroom Upgrade', 'Complimentary Heli-Transfer', 'Priority Boarding'],
    icon: Clock,
  },
  {
    id: 'dining-champagne',
    category: 'Dining',
    title: "Chef's Table & Vintage Champagne",
    badge: 'GOURMET OFFER',
    discount: 'FREE VINTAGE WINE',
    originalPrice: 26000,
    offerPrice: 18500,
    features: ['7-Course Michelin Tasting', '2012 Dom Pérignon Bottle', 'Private Ocean Table', 'Sommelier Guided Pairing'],
    icon: Wine,
  },
  {
    id: 'spa-gold-ritual',
    category: 'Spa',
    title: '24K Gold Body Polish & Thalasso',
    badge: 'WELLNESS PASS',
    discount: 'BUY 1 GET 1 SPA',
    originalPrice: 38000,
    offerPrice: 24800,
    features: ['24K Gold Pearl Scrub', 'Heated Thalassotherapy Pass', 'Marine Collagen Facial', 'Organic Herbal Tea Lounge'],
    icon: Waves,
  },
  {
    id: 'casino-bounty',
    category: 'Casino',
    title: 'High-Roller Vault Bounty Package',
    badge: '2X MULTIPLIERS',
    discount: '10,000 BONUS COINS',
    originalPrice: 25000,
    offerPrice: 15000,
    features: ['10,000 Bonus Ocean Coins', '2X Multiplier on Table Games', 'VIP Salon Access', 'Complimentary Scotch'],
    icon: Coins,
  },
];

const bookingTypes = [
  { type: 'Cruise Voyage', label: '5-Day Luxury Cruise', price: 348600, icon: Ship, desc: 'Full voyage experience with suite, dining, and activities' },
  { type: 'Luxury Suite', label: 'Suite Reservation', price: 70500, icon: Bed, desc: 'Ocean-view suite with private balcony' },
  { type: 'Spa Session', label: 'Spa & Wellness', price: 14900, icon: Waves, desc: 'Ocean massage, facial, or premium spa experience' },
  { type: 'Pool Cabana', label: 'Pool Cabana', price: 14900, icon: Waves, desc: 'Private cabana with personal service' },
  { type: 'Fine Dining', label: 'Restaurant Reservation', price: 9900, icon: Utensils, desc: 'Table at any of our four signature restaurants' },
  { type: 'Club Experience', label: 'Ocean Club Experience', price: 20700, icon: Music, desc: 'Premium lounge access with signature drinks' },
];

export default function Booking() {
  const { addBooking } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [modal, setModal] = useState<{ open: boolean; type: string; label: string; price: number }>({
    open: false,
    type: '',
    label: '',
    price: 0,
  });
  const [directBooking, setDirectBooking] = useState<{ type: string; label: string; price: number; date: string } | null>(null);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  const openModal = (type: string, label: string, price: number) => {
    setModal({ open: true, type, label, price });
    playClick();
  };

  const handleDirectBook = (type: string, label: string, price: number) => {
    setDirectBooking({ type, label, price, date: '' });
    playClick();
  };

  const confirmDirect = () => {
    if (!directBooking || !directBooking.date) return;
    const booking = addBooking({
      type: directBooking.type,
      label: directBooking.label,
      date: directBooking.date,
      details: 'Quick booking',
    });
    setConfirmed(booking.ref);
    setDirectBooking(null);
    playSuccess();
  };

  const filteredOffers = activeCategory === 'All'
    ? specialOffers
    : specialOffers.filter((o) => o.category === activeCategory);

  return (
    <>
      <SectionWrapper id="booking" className="py-16 md:py-24 px-4">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16" data-reveal>
          <p className="text-xs tracking-[0.4em] text-gold-300 mb-3 font-semibold uppercase">ROYAL RESERVATIONS &amp; EXCLUSIVE OFFERS</p>
          <h2 className="fluid-title font-display font-light text-ivory-50 text-shadow-gold">
            Book Your Experience
          </h2>
          <p className="mt-3 text-ivory-200/60 max-w-xl mx-auto text-xs sm:text-sm">
            Reserve seasonal festival packages, weekend sunset voyages, Michelin dining, spa rituals, and VIP staterooms.
          </p>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
        </div>

        {/* SECTION 1: EXCLUSIVE SEASONAL & FESTIVAL OFFERS */}
        <div className="max-w-6xl mx-auto mb-16" data-reveal>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-gold-300" />
              <h3 className="font-display text-xl sm:text-2xl text-ivory-50 font-light">
                Seasonal Privileges &amp; Special Packages
              </h3>
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none max-w-full pb-1">
              {['All', 'Festival', 'Weekend', 'Early Bird', 'Dining', 'Spa', 'Casino'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    playClick();
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'glass-gold text-gold-200 border border-gold-400/60 shadow-md scale-105'
                      : 'glass text-ivory-200/60 hover:text-ivory-50 hover:border-gold-400/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredOffers.map((offer) => {
              const Icon = offer.icon;
              return (
                <div
                  key={offer.id}
                  className="glass-dark rounded-3xl p-5 sm:p-6 border-2 border-gold-400/30 shadow-xl flex flex-col justify-between group hover:border-gold-400/70 hover:scale-[1.02] transition-all duration-300 card-3d"
                >
                  <div>
                    {/* Top Tag & Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] tracking-wider font-bold text-gold-300 glass-gold px-2.5 py-1 rounded-full uppercase border border-gold-400/40">
                        {offer.badge}
                      </span>
                      <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded-md">
                        {offer.discount}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-2xl glass-gold flex items-center justify-center flex-shrink-0 text-gold-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h4 className="font-display text-lg text-ivory-50 leading-snug group-hover:text-gold-200 transition-colors">
                        {offer.title}
                      </h4>
                    </div>

                    {/* Features List */}
                    <ul className="space-y-1.5 my-4 border-t border-b border-gold-400/15 py-3">
                      {offer.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2 text-xs text-ivory-200/80">
                          <Check className="h-3.5 w-3.5 text-gold-300 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Action Button */}
                  <div>
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <span className="text-[10px] text-ivory-200/40 line-through mr-2">
                          ₹{offer.originalPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xl font-display text-gold-200 font-bold">
                          ₹{offer.offerPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-[10px] text-ivory-200/50">All-Inclusive</span>
                    </div>

                    <button
                      onClick={() => openModal(offer.category, offer.title, offer.offerPrice)}
                      className="btn-gold w-full py-3 rounded-2xl text-xs font-bold tracking-wider shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      CLAIM OFFER &amp; BOOK
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: STANDARD SHIP RESERVATIONS */}
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6" data-reveal>
            <Tag className="h-5 w-5 text-gold-300" />
            <h3 className="font-display text-xl sm:text-2xl text-ivory-50 font-light">
              Individual Experiences &amp; Suites
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {bookingTypes.map((bt) => {
              const Icon = bt.icon;
              return (
                <div
                  key={bt.type}
                  className="glass rounded-2xl p-5 sm:p-6 group hover:border-gold-400/40 transition-all duration-300 card-3d flex flex-col justify-between"
                  data-reveal
                >
                  <div>
                    <div className="inline-flex glass-gold rounded-xl p-3 mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="h-5 w-5 text-gold-300" />
                    </div>
                    <h3 className="font-display text-lg text-ivory-50 mb-1">{bt.label}</h3>
                    <p className="text-xs text-ivory-200/60 mb-4 leading-relaxed">{bt.desc}</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xl font-display text-gold-300">
                        ₹{bt.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-ivory-200/40">Base Rate</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openModal(bt.type, bt.label, bt.price)}
                        className="btn-gold flex-1 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        Book Now
                      </button>
                      <button
                        onClick={() => handleDirectBook(bt.type, bt.label, bt.price)}
                        className="btn-ghost px-3 py-2.5 rounded-xl text-xs flex items-center gap-1 cursor-pointer"
                        title="Pick Date"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Date Picker Modal */}
        {directBooking && (
          <div className="fixed inset-0 z-[160] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-ocean-950/80 backdrop-blur-md" onClick={() => setDirectBooking(null)} />
            <div className="relative w-full max-w-sm glass-dark rounded-3xl p-6 border-2 border-gold-400/40 shadow-2xl animate-scale-up">
              <h3 className="font-display text-xl text-ivory-50 mb-2">{directBooking.label}</h3>
              <p className="text-xs text-ivory-200/60 mb-4">Select your preferred voyage or service date.</p>
              
              <label className="block text-[10px] tracking-widest text-ivory-200/70 font-semibold mb-1.5 uppercase">SELECT DATE</label>
              <input
                type="date"
                value={directBooking.date}
                onChange={(e) => setDirectBooking({ ...directBooking, date: e.target.value })}
                className="w-full glass rounded-xl px-4 py-2.5 text-xs sm:text-sm text-ivory-50 outline-none focus:border-gold-400/60 mb-4"
                style={{ colorScheme: 'dark' }}
              />

              <div className="glass-gold rounded-xl p-3 flex justify-between items-center mb-5">
                <span className="text-xs text-ivory-200/70">Estimated Total</span>
                <span className="text-lg font-display text-gold-200 font-bold">₹{directBooking.price.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setDirectBooking(null)}
                  className="btn-ghost flex-1 py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDirect}
                  disabled={!directBooking.date}
                  className="btn-gold flex-1 py-2.5 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-40"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Confirmation Modal */}
        {confirmed && (
          <div className="fixed inset-0 z-[160] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-ocean-950/80 backdrop-blur-md" onClick={() => setConfirmed(null)} />
            <div className="relative w-full max-w-sm glass-dark rounded-3xl p-6 text-center border-2 border-gold-400/40 shadow-2xl animate-scale-up">
              <div className="w-14 h-14 rounded-full glass-gold flex items-center justify-center mb-4 mx-auto shadow-md">
                <Check className="h-7 w-7 text-gold-300" />
              </div>
              <h3 className="font-display text-2xl text-ivory-50 mb-1">Booking Confirmed</h3>
              <p className="text-xs text-ivory-200/70 mb-4">Your luxury reservation has been confirmed.</p>
              
              <div className="glass rounded-2xl px-5 py-3 mb-5 border border-gold-400/30">
                <p className="text-[10px] tracking-widest text-gold-300 font-bold uppercase mb-0.5">REFERENCE NUMBER</p>
                <p className="text-xl font-display text-gold-200 font-bold">{confirmed}</p>
              </div>
              
              <button onClick={() => setConfirmed(null)} className="btn-gold w-full py-3 rounded-xl text-xs font-bold cursor-pointer">
                Done
              </button>
            </div>
          </div>
        )}

        {/* Global Multi-Method Payment Modal */}
        <BookingModal
          open={modal.open}
          onClose={() => setModal({ open: false, type: '', label: '', price: 0 })}
          type={modal.type}
          label={modal.label}
          basePrice={modal.price}
        />
      </SectionWrapper>
    </>
  );
}
