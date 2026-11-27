import type { AppData } from '@/types';

const STORAGE_KEY = 'ocean-heaven-data';

const defaultData: AppData = {
  user: null,
  coins: 500,
  bookings: [],
  orders: [],
  gameScores: {},
  achievements: [
    { id: 'first-voyage', title: 'First Voyage', description: 'Complete your first booking', icon: 'anchor', unlocked: false },
    { id: 'gourmet', title: 'Gourmet Soul', description: 'Place your first dining order', icon: 'utensils', unlocked: false },
    { id: 'gamer', title: 'Ocean Gamer', description: 'Play your first game', icon: 'gamepad-2', unlocked: false },
    { id: 'high-roller', title: 'High Roller', description: 'Earn 1000 Ocean Coins', icon: 'coins', unlocked: false },
    { id: 'explorer', title: 'Explorer', description: 'Join a membership', icon: 'compass', unlocked: false },
    { id: 'champion', title: 'Champion', description: 'Set a personal best in any game', icon: 'trophy', unlocked: false },
  ],
  activityHistory: [],
  soundOn: true,
};

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultData };
    const parsed = JSON.parse(raw);
    return {
      ...defaultData,
      ...parsed,
      achievements: parsed.achievements?.length ? parsed.achievements : defaultData.achievements,
    };
  } catch {
    return { ...defaultData };
  }
}

export function saveData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

export function generateRef(prefix: string): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = '';
  for (let i = 0; i < 8; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${ref}`;
}
