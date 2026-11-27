import { useState } from 'react';
import { User, Mail, Crown, Calendar, ShoppingBag, Coins, Trophy, Award, LogOut, LogIn, UserPlus, History } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { useApp } from '@/context/AppContext';
import { playClick, playError, playSuccess } from '@/lib/sound';
import type { SectionId } from '@/types';

const achievementIcons: Record<string, typeof User> = {
  anchor: Crown,
  utensils: ShoppingBag,
  'gamepad-2': Trophy,
  coins: Coins,
  compass: Award,
  trophy: Trophy,
};

interface ProfileProps {
  onNavigate: (section: SectionId) => void;
}

export default function Profile({ onNavigate }: ProfileProps) {
  const { user, login, register, logout, coins, bookings, orders, gameScores, achievements, activityHistory } = useApp();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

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
      playSuccess();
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
      playSuccess();
    }
    setName(''); setEmail(''); setPassword('');
  };

  // Not logged in
  if (!user) {
    return (
      <SectionWrapper id="profile" className="py-20 px-4">
        <div className="text-center mb-12" data-reveal>
          <p className="text-xs tracking-[0.4em] text-gold-300 mb-3">ACCOUNT</p>
          <h2 className="font-display text-4xl font-light text-ivory-50 sm:text-6xl">
            Sign In
          </h2>
          <p className="mt-4 text-ivory-200/50 max-w-xl mx-auto">
            Register or log in to view your bookings, orders, game scores, and achievements.
          </p>
        </div>

        <div className="max-w-md mx-auto glass-dark rounded-2xl p-6" data-reveal>
          <div className="flex gap-2 mb-6 glass rounded-xl p-1">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 rounded-lg text-xs tracking-widest transition flex items-center justify-center gap-1.5 ${authMode === 'login' ? 'btn-gold' : 'text-ivory-200/60'}`}
            >
              <LogIn className="h-3.5 w-3.5" />
              LOGIN
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2 rounded-lg text-xs tracking-widest transition flex items-center justify-center gap-1.5 ${authMode === 'register' ? 'btn-gold' : 'text-ivory-200/60'}`}
            >
              <UserPlus className="h-3.5 w-3.5" />
              REGISTER
            </button>
          </div>

          <div className="space-y-4">
            {authMode === 'register' && (
              <div>
                <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">FULL NAME</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                  placeholder="Your name" />
              </div>
            )}
            <div>
              <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">EMAIL</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-xs tracking-widest text-ivory-200/60 mb-2">PASSWORD</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full glass rounded-xl px-4 py-3 text-sm text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                placeholder="••••••••" />
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button onClick={handleAuth} className="btn-gold w-full py-3 rounded-xl text-sm">
              {authMode === 'register' ? 'Create Account' : 'Sign In'}
            </button>
            <p className="text-[10px] text-ivory-200/40 text-center">
              Demo account — data stored locally in your browser only.
            </p>
          </div>
        </div>
      </SectionWrapper>
    );
  }

  // Logged in
  return (
    <SectionWrapper id="profile" className="py-20 px-4">
      <div className="text-center mb-12" data-reveal>
        <p className="text-xs tracking-[0.4em] text-gold-300 mb-3">YOUR ACCOUNT</p>
        <h2 className="font-display text-4xl font-light text-ivory-50 sm:text-6xl">
          Profile
        </h2>
      </div>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Profile card */}
        <div className="glass-gold rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6" data-reveal>
          <div className="w-20 h-20 rounded-full glass flex items-center justify-center">
            <User className="h-10 w-10 text-gold-300" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-display text-2xl text-ivory-50">{user.name}</h3>
            <div className="flex items-center justify-center sm:justify-start gap-3 mt-1 text-sm text-ivory-200/60">
              <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" />{user.email}</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
              <span className="glass rounded-full px-3 py-1 text-xs text-gold-300 flex items-center gap-1">
                <Crown className="h-3 w-3" />
                {user.membership === 'None' ? 'No Membership' : `${user.membership} Member`}
              </span>
            </div>
          </div>
          <button onClick={() => { logout(); playClick(); }} className="btn-ghost px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5">
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-reveal>
          <div className="glass rounded-2xl p-5 text-center">
            <Coins className="h-6 w-6 text-gold-400 mx-auto mb-2" />
            <p className="text-2xl font-display text-gold-300">{coins}</p>
            <p className="text-[10px] tracking-widest text-ivory-200/40 mt-1">OCEAN COINS</p>
          </div>
          <div className="glass rounded-2xl p-5 text-center">
            <Calendar className="h-6 w-6 text-gold-400 mx-auto mb-2" />
            <p className="text-2xl font-display text-ivory-50">{bookings.length}</p>
            <p className="text-[10px] tracking-widest text-ivory-200/40 mt-1">BOOKINGS</p>
          </div>
          <div className="glass rounded-2xl p-5 text-center">
            <ShoppingBag className="h-6 w-6 text-gold-400 mx-auto mb-2" />
            <p className="text-2xl font-display text-ivory-50">{orders.length}</p>
            <p className="text-[10px] tracking-widest text-ivory-200/40 mt-1">ORDERS</p>
          </div>
          <div className="glass rounded-2xl p-5 text-center">
            <Trophy className="h-6 w-6 text-gold-400 mx-auto mb-2" />
            <p className="text-2xl font-display text-ivory-50">{Object.keys(gameScores).length}</p>
            <p className="text-[10px] tracking-widest text-ivory-200/40 mt-1">GAMES PLAYED</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bookings */}
          <div className="glass rounded-2xl p-5" data-reveal>
            <h3 className="font-display text-lg text-ivory-50 mb-4 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gold-400" /> Bookings
            </h3>
            {bookings.length === 0 ? (
              <p className="text-sm text-ivory-200/40 py-4 text-center">No bookings yet.</p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {bookings.map((b) => (
                  <div key={b.id} className="glass rounded-xl p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-ivory-50">{b.label}</p>
                        <p className="text-[10px] text-ivory-200/40">{b.date} • {b.type}</p>
                      </div>
                      <span className="text-[10px] text-gold-300 font-mono">{b.ref}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Orders */}
          <div className="glass rounded-2xl p-5" data-reveal>
            <h3 className="font-display text-lg text-ivory-50 mb-4 flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-gold-400" /> Orders
            </h3>
            {orders.length === 0 ? (
              <p className="text-sm text-ivory-200/40 py-4 text-center">No orders yet.</p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {orders.map((o) => (
                  <div key={o.id} className="glass rounded-xl p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-ivory-50">{o.venue}</p>
                        <p className="text-[10px] text-ivory-200/40">{o.items.length} items • ${o.total}</p>
                      </div>
                      <span className="text-[10px] text-gold-300 font-mono">{o.ref}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Game Scores */}
          <div className="glass rounded-2xl p-5" data-reveal>
            <h3 className="font-display text-lg text-ivory-50 mb-4 flex items-center gap-2">
              <Trophy className="h-4 w-4 text-gold-400" /> Game Scores
            </h3>
            {Object.keys(gameScores).length === 0 ? (
              <p className="text-sm text-ivory-200/40 py-4 text-center">No games played yet.</p>
            ) : (
              <div className="space-y-2">
                {Object.entries(gameScores).map(([game, score]) => (
                  <div key={game} className="glass rounded-xl p-3 flex justify-between items-center">
                    <span className="text-sm text-ivory-50">{game}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-ivory-200/60">Last: {score.score}</span>
                      <span className="text-xs text-gold-300">Best: {score.best}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Achievements */}
          <div className="glass rounded-2xl p-5" data-reveal>
            <h3 className="font-display text-lg text-ivory-50 mb-4 flex items-center gap-2">
              <Award className="h-4 w-4 text-gold-400" /> Achievements
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {achievements.map((a) => {
                const Icon = achievementIcons[a.icon] || Award;
                return (
                  <div key={a.id} className={`glass rounded-xl p-3 ${a.unlocked ? 'glass-gold' : 'opacity-40'}`}>
                    <Icon className={`h-5 w-5 mb-1 ${a.unlocked ? 'text-gold-300' : 'text-ivory-200/30'}`} />
                    <p className="text-xs text-ivory-50">{a.title}</p>
                    <p className="text-[10px] text-ivory-200/40">{a.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Activity History */}
        <div className="glass rounded-2xl p-5" data-reveal>
          <h3 className="font-display text-lg text-ivory-50 mb-4 flex items-center gap-2">
            <History className="h-4 w-4 text-gold-400" /> Activity History
          </h3>
          {activityHistory.length === 0 ? (
            <p className="text-sm text-ivory-200/40 py-4 text-center">No activity yet.</p>
          ) : (
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {activityHistory.map((h) => (
                <div key={h.id} className="flex justify-between items-center text-sm py-1.5 border-b border-white/5 last:border-0">
                  <span className="text-ivory-200/70">{h.label}</span>
                  <span className="text-[10px] text-ivory-200/30">{new Date(h.date).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA to membership */}
        {user.membership === 'None' && (
          <div className="glass-gold rounded-2xl p-6 text-center" data-reveal>
            <p className="text-sm text-ivory-200/60 mb-4">Unlock exclusive privileges with a membership.</p>
            <button onClick={() => { onNavigate('membership'); playClick(); }} className="btn-gold px-8 py-3 rounded-xl text-sm">
              Explore Membership
            </button>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
