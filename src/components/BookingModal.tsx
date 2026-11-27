import { useState } from 'react';
import { X, Check, Calendar } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { playClick, playSuccess, playError } from '@/lib/sound';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  type: string;
  label: string;
  basePrice?: number;
  fields?: { name: string; label: string; type?: string; options?: string[] }[];
}

export default function BookingModal({ open, onClose, type, label, basePrice = 0, fields = [] }: BookingModalProps) {
  const { addBooking, user } = useApp();
  const [formData, setFormData] = useState<Record<string, string>>({
    name: user?.name || '',
    email: user?.email || '',
    date: '',
  });
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.date.trim()) {
      setError('Please fill in all required fields.');
      playError();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.');
      playError();
      return;
    }
    const details = fields
      .map((f) => `${f.label}: ${formData[f.name] || ''}`)
      .join(' • ');
    const booking = addBooking({
      type,
      label,
      date: formData.date,
      details: details || 'Standard booking',
    });
    setConfirmed(booking.ref);
    playSuccess();
  };

  const handleClose = () => {
    setConfirmed(null);
    setError('');
    setFormData({ name: user?.name || '', email: user?.email || '', date: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[160] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ocean-950/70 backdrop-blur-md" onClick={handleClose} />
      <div className="relative w-full max-w-md glass-dark rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
        {confirmed ? (
          <div className="flex flex-col items-center text-center py-6">
            <div className="w-16 h-16 rounded-full glass-gold flex items-center justify-center mb-5">
              <Check className="h-8 w-8 text-gold-300" />
            </div>
            <h3 className="font-display text-2xl text-ivory-50 mb-2">Booking Confirmed</h3>
            <p className="text-sm text-ivory-200/60 mb-4">
              Your {label} booking for {formData.date} is confirmed.
            </p>
            <div className="glass rounded-xl px-6 py-3 mb-6">
              <p className="text-xs tracking-widest text-ivory-200/60 mb-1">REFERENCE</p>
              <p className="text-xl font-display text-gold-300">{confirmed}</p>
            </div>
            {basePrice > 0 && (
              <p className="text-sm text-gold-200 mb-6">Total: ₹{basePrice.toLocaleString('en-IN')}</p>
            )}
            <button onClick={handleClose} className="btn-ghost px-8 py-3 rounded-xl text-sm">
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs tracking-widest text-gold-300 mb-1">{type.toUpperCase()}</p>
                <h3 className="font-display text-xl text-ivory-50">{label}</h3>
              </div>
              <button onClick={handleClose} className="text-ivory-200/60 hover:text-ivory-50 transition">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">FULL NAME</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">EMAIL</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">DATE</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gold-400 pointer-events-none" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full glass rounded-xl pl-10 pr-4 py-3 text-sm text-ivory-50 outline-none focus:border-gold-400/50"
                    style={{ colorScheme: 'dark' }}
                  />
                </div>
              </div>
              {fields.map((field) => (
                <div key={field.name}>
                  <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">
                    {field.label.toUpperCase()}
                  </label>
                  {field.options ? (
                    <select
                      value={formData[field.name] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 outline-none focus:border-gold-400/50"
                      style={{ colorScheme: 'dark' }}
                    >
                      <option value="">Select...</option>
                      {field.options.map((opt) => (
                        <option key={opt} value={opt} className="bg-ocean-900">{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type || 'text'}
                      value={formData[field.name] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                      className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                      placeholder={field.label}
                    />
                  )}
                </div>
              ))}
              {error && <p className="text-xs text-red-400">{error}</p>}
              {basePrice > 0 && (
                <div className="glass rounded-xl p-4 flex justify-between items-center">
                  <span className="text-sm tracking-widest text-ivory-200/60">TOTAL</span>
                  <span className="text-xl font-display text-gold-300">₹{basePrice.toLocaleString('en-IN')}</span>
                </div>
              )}
              <button onClick={handleSubmit} className="btn-gold w-full py-3 rounded-xl text-sm">
                Confirm Booking
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
