import { useState } from 'react';
import { Check, Sparkles, Crown, Compass } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { useApp } from '@/context/AppContext';
import { playClick, playSuccess, playError } from '@/lib/sound';
import { membershipTiers } from '@/lib/data';

const tierIcons: Record<string, typeof Compass> = {
  Explorer: Compass,
  Premier: Sparkles,
  Royal: Crown,
};

export default function Membership() {
  const { user, register, login, unlockAchievement, addCoins } = useApp();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<string | null>(null);

  const handleSelect = (tierId: string) => {
    setSelectedTier(tierId);
    playClick();
    if (user) {
      setAuthMode('register');
    }
  };

  const handleAuth = () => {
    setError('');
    if (authMode === 'register') {
      if (!name.trim() || !email.trim() || !password.trim()) {
        setError('Please fill in all fields.');
        playError();
        return;
      }
      const result = register(name, email, password);
      if (!result.ok) {
        setError(result.error || 'Registration failed.');
        playError();
        return;
      }
    } else {
      if (!email.trim() || !password.trim()) {
        setError('Please fill in all fields.');
        playError();
        return;
      }
      const result = login(email, password);
      if (!result.ok) {
        setError(result.error || 'Login failed.');
        playError();
        return;
      }
    }

    // Complete membership
    const tier = membershipTiers.find((t) => t.id === selectedTier);
    if (tier) {
      const coinBonus = parseInt(tier.benefits.find((b) => b.includes('Ocean Coin'))?.match(/\d+/)?.[0] || '0');
      addCoins(coinBonus);
      unlockAchievement('explorer');
      setConfirmed(tier.name);
      playSuccess();
    }
  };

  return (
    <SectionWrapper id="membership" className="py-20 px-4">
      <div className="text-center mb-16" data-reveal>
        <p className="text-xs tracking-[0.4em] text-gold-300 mb-3">JOIN THE CLUB</p>
        <h2 className="font-display text-4xl font-light text-ivory-50 sm:text-6xl">
          Membership
        </h2>
        <p className="mt-4 text-ivory-200/50 max-w-xl mx-auto">
          Choose your tier and unlock a world of exclusive privileges at sea.
        </p>
        <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      </div>

      {/* Seasonal Festival Membership Bonanza */}
      <div className="max-w-4xl mx-auto mb-10 glass-gold rounded-2xl p-4 sm:p-5 border border-gold-400/50 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg" data-reveal>
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 text-xl text-gold-300">
            👑
          </div>
          <div>
            <p className="text-xs sm:text-sm font-bold text-gold-200 uppercase tracking-wide">
              ✨ FESTIVAL MEMBERSHIP PRIVILEGE: 2X REWARD REPUTATION
            </p>
            <p className="text-[11px] sm:text-xs text-ivory-200/80">
              Enrol in Premier or Royal Membership during the festival season to unlock <strong>2X Ocean Points</strong>, 1 Free Companion Stateroom Night, and Private Heli-Transfer access.
            </p>
          </div>
        </div>
        <span className="text-[10px] glass px-3.5 py-1.5 rounded-full text-gold-300 font-bold uppercase tracking-wider whitespace-nowrap border border-gold-400/40">
          FESTIVE VIP BENEFIT
        </span>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {membershipTiers.map((tier) => {
          const Icon = tierIcons[tier.id] || Sparkles;
          const isSelected = selectedTier === tier.id;
          return (
            <div
              key={tier.id}
              className={`glass rounded-2xl p-6 relative cursor-pointer transition-all duration-500 ${
                isSelected ? 'glass-gold border-gold-400/50 scale-[1.02]' : 'hover:scale-[1.01]'
              } ${tier.featured ? 'glass-gold' : ''}`}
              data-reveal
              onClick={() => handleSelect(tier.id)}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 glass-gold rounded-full px-4 py-1">
                  <span className="text-[10px] tracking-widest text-gold-200">MOST POPULAR</span>
                </div>
              )}
              <div className="text-center mb-4">
                <div className="inline-flex glass rounded-full p-3 mb-3">
                  <Icon className="h-6 w-6 text-gold-300" />
                </div>
                <h4 className="font-display text-2xl text-ivory-50 mb-2">{tier.name}</h4>
                <div>
                  <span className="text-3xl font-display text-gold-300">₹{tier.price.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-ivory-200/40 ml-1">{tier.period}</span>
                </div>
              </div>
              <ul className="space-y-2 mb-6">
                {tier.benefits.map((b, i) => (
                  <li key={i} className="text-xs text-ivory-200/60 flex items-start gap-2">
                    <Check className="h-3 w-3 text-gold-400 mt-0.5 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <button
                onClick={(e) => { e.stopPropagation(); handleSelect(tier.id); }}
                className={isSelected ? 'btn-gold w-full py-3 rounded-xl text-sm' : tier.featured ? 'btn-gold w-full py-3 rounded-xl text-sm' : 'btn-ghost w-full py-3 rounded-xl text-sm'}
              >
                {isSelected ? 'Selected' : `Choose ${tier.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Registration/Login form */}
      {selectedTier && !confirmed && (
        <div className="max-w-md mx-auto glass-dark rounded-2xl p-6" data-reveal>
          <div className="flex gap-2 mb-6 glass rounded-xl p-1">
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2 rounded-lg text-xs tracking-widest transition ${authMode === 'register' ? 'btn-gold' : 'text-ivory-200/60'}`}
            >
              REGISTER
            </button>
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 rounded-lg text-xs tracking-widest transition ${authMode === 'login' ? 'btn-gold' : 'text-ivory-200/60'}`}
            >
              LOGIN
            </button>
          </div>

          <div className="space-y-4">
            {authMode === 'register' && (
              <div>
                <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">FULL NAME</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                  placeholder="Your name"
                />
              </div>
            )}
            <div>
              <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">EMAIL</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button onClick={handleAuth} className="btn-gold w-full py-3 rounded-xl text-sm">
              {authMode === 'register' ? 'Register & Join' : 'Login & Join'}
            </button>
            <p className="text-[10px] text-ivory-200/40 text-center">
              Demo registration — data is stored locally in your browser only.
            </p>
          </div>
        </div>
      )}

      {/* Confirmation */}
      {confirmed && (
        <div className="max-w-md mx-auto glass-dark rounded-2xl p-8 text-center" data-reveal>
          <div className="w-16 h-16 rounded-full glass-gold flex items-center justify-center mb-5 mx-auto">
            <Check className="h-8 w-8 text-gold-300" />
          </div>
          <h3 className="font-display text-2xl text-ivory-50 mb-2">Welcome to {confirmed}</h3>
          <p className="text-sm text-ivory-200/60 mb-4">
            Your membership is now active. Enjoy your exclusive privileges.
          </p>
          <p className="text-xs text-gold-300 mb-6">Ocean Coins bonus added to your account.</p>
          <button
            onClick={() => { setConfirmed(null); setSelectedTier(null); playClick(); }}
            className="btn-ghost px-8 py-3 rounded-xl text-sm"
          >
            Continue
          </button>
        </div>
      )}
    </SectionWrapper>
  );
}
