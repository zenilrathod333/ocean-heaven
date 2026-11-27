import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { AppData, CartItem, Booking, Order, GameScore, UserProfile, Achievement } from '@/types';
import { loadData, saveData, generateRef } from '@/lib/storage';

interface AppContextValue extends AppData {
  // Auth
  register: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  // Cart
  cart: CartItem[];
  cartOpen: boolean;
  cartVenue: string;
  addToCart: (item: Omit<CartItem, 'quantity'>, venue: string) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  cartTotal: number;
  placeOrder: (name: string, email: string) => Order | null;
  // Bookings
  addBooking: (b: Omit<Booking, 'id' | 'ref' | 'createdAt'>) => Booking;
  // Coins
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  // Games
  recordGameScore: (game: string, score: number) => { isNewBest: boolean; coinsEarned: number };
  // Sound
  toggleSound: () => void;
  // Activity
  logActivity: (label: string) => void;
  // Achievements
  unlockAchievement: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => loadData());
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartVenue, setCartVenue] = useState('');

  useEffect(() => {
    saveData(data);
  }, [data]);

  const register = useCallback((name: string, email: string, password: string) => {
    const existing = localStorage.getItem(`oh_user_${email}`);
    if (existing) return { ok: false, error: 'An account with this email already exists.' };
    const user: UserProfile = {
      name,
      email,
      password,
      membership: 'None',
      createdAt: Date.now(),
    };
    localStorage.setItem(`oh_user_${email}`, JSON.stringify(user));
    setData((d) => ({ ...d, user }));
    return { ok: true };
  }, []);

  const login = useCallback((email: string, password: string) => {
    const raw = localStorage.getItem(`oh_user_${email}`);
    if (!raw) return { ok: false, error: 'No account found with this email.' };
    const user = JSON.parse(raw) as UserProfile;
    if (user.password !== password) return { ok: false, error: 'Incorrect password.' };
    setData((d) => ({ ...d, user }));
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setData((d) => ({ ...d, user: null }));
  }, []);

  const addToCart = useCallback((item: Omit<CartItem, 'quantity'>, venue: string) => {
    setCartVenue(venue);
    setCart((c) => {
      const existing = c.find((i) => i.id === item.id);
      if (existing) {
        return c.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...c, { ...item, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((c) => c.filter((i) => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart((c) =>
      c
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const logActivity = useCallback((label: string) => {
    setData((d) => ({
      ...d,
      activityHistory: [
        { id: `${Date.now()}`, label, date: Date.now() },
        ...d.activityHistory,
      ].slice(0, 50),
    }));
  }, []);

  const unlockAchievement = useCallback((id: string) => {
    setData((d) => {
      const ach = d.achievements.find((a) => a.id === id);
      if (!ach || ach.unlocked) return d;
      return {
        ...d,
        achievements: d.achievements.map((a) => (a.id === id ? { ...a, unlocked: true } : a)),
      };
    });
  }, []);

  const placeOrder = useCallback((name: string, email: string): Order | null => {
    if (cart.length === 0) return null;
    const order: Order = {
      id: `${Date.now()}`,
      ref: generateRef('ORD'),
      venue: cartVenue,
      items: [...cart],
      total: cartTotal,
      customerName: name,
      customerEmail: email,
      createdAt: Date.now(),
    };
    setData((d) => ({
      ...d,
      orders: [order, ...d.orders],
      activityHistory: [
        { id: `${Date.now()}`, label: `Order placed at ${cartVenue}`, date: Date.now() },
        ...d.activityHistory,
      ].slice(0, 50),
      achievements: d.achievements.map((a) =>
        a.id === 'gourmet' ? { ...a, unlocked: true } : a
      ),
    }));
    setCart([]);
    setCartOpen(false);
    return order;
  }, [cart, cartTotal, cartVenue]);

  const addBooking = useCallback((b: Omit<Booking, 'id' | 'ref' | 'createdAt'>): Booking => {
    const booking: Booking = {
      ...b,
      id: `${Date.now()}`,
      ref: generateRef('BKG'),
      createdAt: Date.now(),
    };
    setData((d) => ({
      ...d,
      bookings: [booking, ...d.bookings],
      activityHistory: [
        { id: `${Date.now()}`, label: `Booking: ${b.label}`, date: Date.now() },
        ...d.activityHistory,
      ].slice(0, 50),
      achievements: d.achievements.map((a) =>
        a.id === 'first-voyage' ? { ...a, unlocked: true } : a
      ),
    }));
    return booking;
  }, []);

  const addCoins = useCallback((amount: number) => {
    setData((d) => {
      const coins = d.coins + amount;
      return {
        ...d,
        coins,
        achievements: d.achievements.map((a) =>
          a.id === 'high-roller' && coins >= 1000 ? { ...a, unlocked: true } : a
        ),
      };
    });
  }, []);

  const spendCoins = useCallback((amount: number) => {
    let success = false;
    setData((d) => {
      if (d.coins < amount) return d;
      success = true;
      return { ...d, coins: d.coins - amount };
    });
    return success;
  }, []);

  const recordGameScore = useCallback((game: string, score: number) => {
    let isNewBest = false;
    let coinsEarned = 0;
    setData((d) => {
      const existing = d.gameScores[game];
      const best = existing ? Math.max(existing.best, score) : score;
      isNewBest = existing ? score > existing.best : true;
      coinsEarned = Math.floor(score / 10) + (isNewBest ? 50 : 10);
      const gameScore: GameScore = {
        game,
        score,
        best,
        date: Date.now(),
      };
      const newCoins = d.coins + coinsEarned;
      return {
        ...d,
        coins: newCoins,
        gameScores: { ...d.gameScores, [game]: gameScore },
        activityHistory: [
          { id: `${Date.now()}`, label: `Played ${game}: ${score} pts`, date: Date.now() },
          ...d.activityHistory,
        ].slice(0, 50),
        achievements: d.achievements.map((a) => {
          if (a.id === 'gamer') return { ...a, unlocked: true };
          if (a.id === 'champion' && isNewBest) return { ...a, unlocked: true };
          if (a.id === 'high-roller' && newCoins >= 1000) return { ...a, unlocked: true };
          return a;
        }),
      };
    });
    return { isNewBest, coinsEarned };
  }, []);

  const toggleSound = useCallback(() => {
    setData((d) => ({ ...d, soundOn: !d.soundOn }));
  }, []);

  const value: AppContextValue = {
    ...data,
    register,
    login,
    logout,
    cart,
    cartOpen,
    cartVenue,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    setCartOpen,
    cartTotal,
    placeOrder,
    addBooking,
    addCoins,
    spendCoins,
    recordGameScore,
    toggleSound,
    logActivity,
    unlockAchievement,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
