import { useState } from 'react';
import { Waves, Sun, Palmtree, Utensils, Users } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import BookingModal from '@/components/BookingModal';
import { playClick } from '@/lib/sound';
import { IMG } from '@/lib/images';

const poolFeatures = [
  { image: IMG.pool1, title: 'Infinity Pool', desc: 'A horizon-edge infinity pool that blends seamlessly with the ocean, heated to perfection.' },
  { image: IMG.cabana1, title: 'Private Cabanas', desc: 'Luxury cabanas with personal service, chilled drinks, and oceanfront views.' },
  { image: IMG.pool3, title: 'Poolside Dining', desc: 'Gourmet poolside menu — fresh salads, grilled specialties, and signature mocktails.' },
  { image: IMG.beach1, title: 'Beach Resort', desc: 'Private beach access at destination stops with cabanas, water sports, and beach butlers.' },
];

const bookingOptions = [
  { type: 'Pool Cabana', label: 'Private Pool Cabana', price: 14900, icon: Sun, image: IMG.cabana1 },
  { type: 'Resort Experience', label: 'Full Resort Experience', price: 29000, icon: Palmtree, image: IMG.beach2 },
  { type: 'Private Dining', label: 'Private Poolside Dining', price: 18200, icon: Utensils, image: IMG.pool3 },
  { type: 'Spa Session', label: 'Spa Session', price: 14900, icon: Waves, image: IMG.pool4 },
];

export default function Resort() {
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
      <SectionWrapper id="resort" className="py-16 md:py-20 px-4">
        <div className="text-center mb-12 md:mb-16" data-reveal>
          <p className="text-xs tracking-[0.4em] text-gold-300 mb-3">THE RESORT</p>
          <h2 className="fluid-title font-display font-light text-ivory-50">
            Pool &amp; Resort
          </h2>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
        </div>

        {/* Pool features */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12 md:mb-16">
          {poolFeatures.map((f) => (
            <div key={f.title} className="glass rounded-2xl overflow-hidden group" data-reveal>
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                <img src={f.image} alt={f.title} loading="eager" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-ocean-950/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl text-ivory-50 mb-2">{f.title}</h3>
                  <p className="text-sm text-ivory-200/60">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Booking options */}
        <div className="max-w-7xl mx-auto">
          <h3 className="font-display text-xl md:text-2xl text-ivory-50 mb-6 md:mb-8 text-center" data-reveal>
            Reserve Your Experience
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bookingOptions.map((opt) => {
              const Icon = opt.icon;
              return (
                <div key={opt.type} className="glass rounded-2xl overflow-hidden group" data-reveal>
                  <div className="relative h-40 overflow-hidden">
                    <img src={opt.image} alt={opt.type} loading="eager" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 to-transparent" />
                    <div className="absolute top-3 left-3 glass rounded-full p-2">
                      <Icon className="h-4 w-4 text-gold-300" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-display text-lg text-ivory-50 mb-1">{opt.type}</h4>
                    <p className="text-sm text-gold-300 mb-3">₹{opt.price.toLocaleString('en-IN')}</p>
                    <button
                      onClick={() => openBooking(opt.type, opt.label, opt.price)}
                      className="btn-ghost w-full py-2 rounded-lg text-xs"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      <BookingModal
        open={booking.open}
        onClose={() => setBooking({ ...booking, open: false })}
        type={booking.type}
        label={booking.label}
        basePrice={booking.price}
        fields={[
          { name: 'time', label: 'Preferred Time', options: ['Morning', 'Afternoon', 'Evening'] },
          { name: 'guests', label: 'Guests', options: ['1 Guest', '2 Guests', '3-4 Guests', '5+ Guests'] },
        ]}
      />
    </>
  );
}
