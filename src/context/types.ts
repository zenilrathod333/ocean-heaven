export type SectionId =
  | 'home'
  | 'cruise'
  | 'resort'
  | 'spa'
  | 'dining'
  | 'club'
  | 'casino'
  | 'membership'
  | 'booking'
  | 'profile';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  category?: string;
}

export interface Booking {
  id: string;
  ref: string;
  type: string;
  label: string;
  date: string;
  details: string;
  createdAt: number;
}

export interface Order {
  id: string;
  ref: string;
  venue: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerEmail: string;
  createdAt: number;
}

export interface GameScore {
  game: string;
  score: number;
  best: number;
  date: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  membership: 'Explorer' | 'Premier' | 'Royal' | 'None';
  password: string;
  createdAt: number;
}

export interface AppData {
  user: UserProfile | null;
  coins: number;
  bookings: Booking[];
  orders: Order[];
  gameScores: Record<string, GameScore>;
  achievements: Achievement[];
  activityHistory: { id: string; label: string; date: number }[];
  soundOn: boolean;
}
