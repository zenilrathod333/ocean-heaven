import { useState } from 'react';
import { Clock } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import BookingModal from '@/components/BookingModal';
import { playClick } from '@/lib/sound';
import { spaServices } from '@/lib/data';

export default function Spa() {
  const [booking, setBooking] = useState<{ open: boolean; label: string; price: number }>({
    open: false,
    label: '',
    price: 0,
  });

  const openBooking = (label: string, price: number) => {
    setBooking({ open: true, label, price });
    playClick();
  };

  return (
    <>
      <SectionWrapper id="spa" className="py-16 md:py-20 px-4">
        <div className="text-center mb-8 md:mb-10" data-reveal>
          <p className="text-xs tracking-[0.4em] text-gold-300 mb-3 font-semibold uppercase">OCEANIC WELLNESS &amp; HEALING</p>
          <h2 className="fluid-title font-display font-light text-ivory-50 text-shadow-gold">
            Spa &amp; Wellness
          </h2>
          <p className="mt-3 text-ivory-200/60 max-w-xl mx-auto text-xs sm:text-sm">
            Restore body and mind with therapies inspired by marine minerals and ocean currents.
          </p>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
        </div>

        {/* Seasonal Festival Wellness Ritual Offer */}
        <div className="max-w-4xl mx-auto mb-10 glass-gold rounded-2xl p-4 border border-gold-400/50 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg" data-reveal>
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-9 h-9 rounded-xl glass flex items-center justify-center flex-shrink-0 text-gold-300 text-lg">
              🌸
            </div>
            <div>
              <p className="text-xs font-bold text-gold-200 uppercase tracking-wide">
                ✨ FESTIVAL GOLD REJUVENATION RITUAL
              </p>
              <p className="text-[11px] text-ivory-200/80">
                Book any 2 Spa Treatments &amp; receive a complimentary 30-min 24K Gold Body Polish + Heated Thalasso Hydrotherapy Pass.
              </p>
            </div>
          </div>
          <button
            onClick={() => openBooking('Festival Gold Spa Ritual', 24800)}
            className="btn-gold px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap shadow-md cursor-pointer"
          >
            BOOK RITUAL • ₹24,800
          </button>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {spaServices.map((service) => (
            <div key={service.id} className="glass rounded-2xl overflow-hidden group" data-reveal>
              <div className="relative h-44 sm:h-48 md:h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 to-transparent" />
                <div className="absolute bottom-3 left-3 glass rounded-full px-3 py-1 flex items-center gap-1.5">
                  <Clock className="h-3 w-3 text-gold-300" />
                  <span className="text-xs text-ivory-200">{service.duration}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-ivory-50 mb-2">{service.name}</h3>
                <p className="text-sm text-ivory-200/50 mb-4 line-clamp-3">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-display text-gold-300">₹{service.price.toLocaleString('en-IN')}</span>
                  <button
                    onClick={() => openBooking(service.name, service.price)}
                    className="btn-gold px-6 py-2 rounded-lg text-xs"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <BookingModal
        open={booking.open}
        onClose={() => setBooking({ ...booking, open: false })}
        type="Spa"
        label={booking.label}
        basePrice={booking.price}
        fields={[
          { name: 'time', label: 'Preferred Time', options: ['Morning', 'Afternoon', 'Evening'] },
          { name: 'therapist', label: 'Therapist Preference', options: ['Any Available', 'Male', 'Female'] },
        ]}
      />
    </>
  );
}
