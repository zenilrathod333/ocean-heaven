import { IMG } from '@/lib/images';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  menu: MenuItem[];
}

export const menuCategories = [
  'Breakfast',
  'Starters',
  'Main Course',
  'Seafood',
  'Vegetarian',
  'Desserts',
  'Mocktails',
  'Drinks',
];

export const restaurants: Restaurant[] = [
  {
    id: 'ocean-table',
    name: 'THE OCEAN TABLE',
    tagline: 'Signature oceanfront fine dining',
    description: 'An intimate dining experience where the horizon meets your table. Panoramic ocean views paired with our chef\'s signature tasting menus.',
    image: IMG.dining1,
    menu: [
      { id: 'ot-1', name: 'Truffle Ocean Eggs', description: 'Soft-scrambled eggs with black truffle, sea salt, and brioche', price: 2300, image: IMG.breakfast1, category: 'Breakfast' },
      { id: 'ot-2', name: 'Champagne Pancakes', description: 'Buttermilk pancakes with gold leaf, maple syrup, and fresh berries', price: 2650, image: IMG.breakfast2, category: 'Breakfast' },
      { id: 'ot-3', name: 'Ocean Caviar Toast', description: 'Toasted brioche with caviar, crème fraîche, and chives', price: 3700, image: IMG.breakfast4, category: 'Breakfast' },
      { id: 'ot-4', name: 'Seared Tuna Tartare', description: 'Yellowfin tuna, avocado, citrus pearls, microgreens', price: 3150, image: IMG.starter1, category: 'Starters' },
      { id: 'ot-5', name: 'Oysters Rockefeller', description: 'Half-dozen oysters, spinach, absinthe butter, parmesan', price: 4300, image: IMG.starter3, category: 'Starters' },
      { id: 'ot-6', name: 'Wagyu Surf & Turf', description: 'A5 Wagyu, butter-poached lobster, truffle jus', price: 12000, image: IMG.main1, category: 'Main Course' },
      { id: 'ot-7', name: 'Grilled King Prawns', description: 'Jumbo prawns, garlic butter, saffron risotto', price: 5600, image: IMG.seafood1, category: 'Seafood' },
      { id: 'ot-8', name: 'Lobster Thermidor', description: 'Whole lobster, cognac cream, gruyère, herb butter', price: 7900, image: IMG.seafood2, category: 'Seafood' },
      { id: 'ot-9', name: 'Garden Symphony', description: 'Roasted seasonal vegetables, quinoa, herb oil', price: 2800, image: IMG.veg1, category: 'Vegetarian' },
      { id: 'ot-10', name: 'Gold Leaf Soufflé', description: 'Dark chocolate soufflé with edible gold leaf', price: 2300, image: IMG.dessert1, category: 'Desserts' },
      { id: 'ot-11', name: 'Ocean Mist Mocktail', description: 'Cucumber, elderflower, lime, sea salt foam', price: 1500, image: IMG.drink1, category: 'Mocktails' },
      { id: 'ot-12', name: 'Champagne Reserve', description: 'Vintage champagne, selected by our sommelier', price: 3500, image: IMG.drink6, category: 'Drinks' },
    ],
  },
  {
    id: 'sky-deck',
    name: 'THE SKY DECK',
    tagline: 'Open-air dining under the stars',
    description: 'Dine beneath the open sky on our top-deck restaurant. Fresh ocean air, sunset views, and a menu inspired by coastal Mediterranean cuisine.',
    image: IMG.dining2,
    menu: [
      { id: 'sd-1', name: 'Mediterranean Breakfast', description: 'Tomato, feta, olives, olive oil, fresh bread', price: 1900, image: IMG.breakfast3, category: 'Breakfast' },
      { id: 'sd-2', name: 'Coastal Bruschetta', description: 'Tomato, basil, buffalo mozzarella, balsamic glaze', price: 1800, image: IMG.starter2, category: 'Starters' },
      { id: 'sd-3', name: 'Grilled Sea Bass', description: 'Whole sea bass, lemon, capers, roasted potatoes', price: 4800, image: IMG.main2, category: 'Main Course' },
      { id: 'sd-4', name: 'Paella de Mar', description: 'Saffron rice, prawns, mussels, calamari, chorizo', price: 5100, image: IMG.seafood3, category: 'Seafood' },
      { id: 'sd-5', name: 'Caprese Stack', description: 'Heirloom tomatoes, fresh mozzarella, basil oil', price: 2100, image: IMG.veg2, category: 'Vegetarian' },
      { id: 'sd-6', name: 'Tiramisu del Mare', description: 'Classic tiramisu with mascarpone and cocoa', price: 1800, image: IMG.dessert2, category: 'Desserts' },
      { id: 'sd-7', name: 'Sunset Spritz', description: 'Sparkling water, blood orange, rosemary', price: 1300, image: IMG.drink2, category: 'Mocktails' },
      { id: 'sd-8', name: 'Crispy Calamari', description: 'Lightly fried calamari, aioli, lemon wedges', price: 2300, image: IMG.starter4, category: 'Starters' },
    ],
  },
  {
    id: 'grand-restaurant',
    name: 'THE GRAND RESTAURANT',
    tagline: 'The flagship dining experience',
    description: 'Our grand dining hall with crystal chandeliers and live piano. A seven-course tasting menu showcases the finest ingredients from around the world.',
    image: IMG.dining3,
    menu: [
      { id: 'gr-1', name: 'Royal Breakfast Platter', description: 'Eggs, bacon, sausage, pancakes, fruit, pastries', price: 3100, image: IMG.breakfast1, category: 'Breakfast' },
      { id: 'gr-2', name: 'Foie Gras Terrine', description: 'Duck foie gras, fig compote, toasted brioche', price: 3900, image: IMG.starter4, category: 'Starters' },
      { id: 'gr-3', name: 'Chateaubriand Steak', description: 'Prime tenderloin, béarnaise, chateau potatoes', price: 10300, image: IMG.main3, category: 'Main Course' },
      { id: 'gr-4', name: 'Seafood Tower Royale', description: 'Lobster, oysters, prawns, crab, mussels, scallops', price: 15300, image: IMG.seafood1, category: 'Seafood' },
      { id: 'gr-5', name: 'Truffle Vegetable Tartare', description: 'Finely diced vegetables, truffle, quail egg', price: 2600, image: IMG.veg3, category: 'Vegetarian' },
      { id: 'gr-6', name: 'Grand Marnier Soufflé', description: 'Airy soufflé with Grand Marnier and vanilla cream', price: 2600, image: IMG.dessert3, category: 'Desserts' },
      { id: 'gr-7', name: 'Royal Gold Mocktail', description: 'Pineapple, ginger, honey, gold dust, mint', price: 1600, image: IMG.drink3, category: 'Mocktails' },
      { id: 'gr-8', name: 'Reserve Wine Pairing', description: 'Sommelier-selected wines to complement your meal', price: 5400, image: IMG.drink6, category: 'Drinks' },
    ],
  },
  {
    id: 'coastal-kitchen',
    name: 'THE COASTAL KITCHEN',
    tagline: 'Farm-to-table ocean freshness',
    description: 'A relaxed, rustic-chic venue celebrating local ingredients and sustainable seafood. Open kitchen where you watch our chefs craft your meal.',
    image: IMG.dining4,
    menu: [
      { id: 'ck-1', name: 'Coastal Breakfast Bowl', description: 'Grain bowl, poached egg, avocado, greens', price: 1800, image: IMG.breakfast2, category: 'Breakfast' },
      { id: 'ck-2', name: 'Crispy Artichoke Hearts', description: 'Fried artichoke, lemon aioli, parmesan', price: 1500, image: IMG.starter2, category: 'Starters' },
      { id: 'ck-3', name: 'Herb-Crusted Lamb', description: 'Rack of lamb, rosemary, garlic, mint jus', price: 5900, image: IMG.main4, category: 'Main Course' },
      { id: 'ck-4', name: 'Garlic Butter Shrimp', description: 'Sizzling shrimp, garlic, butter, parsley, bread', price: 3500, image: IMG.seafood4, category: 'Seafood' },
      { id: 'ck-5', name: 'Roasted Vegetable Stack', description: 'Grilled eggplant, zucchini, peppers, tahini', price: 1900, image: IMG.veg4, category: 'Vegetarian' },
      { id: 'ck-6', name: 'Coastal Berry Tart', description: 'Fresh berries, pastry cream, vanilla crust', price: 1600, image: IMG.dessert4, category: 'Desserts' },
      { id: 'ck-7', name: 'Coconut Breeze', description: 'Coconut milk, lime, mint, soda', price: 1100, image: IMG.drink4, category: 'Mocktails' },
      { id: 'ck-8', name: 'Artisan Coffee', description: 'Single-origin pour-over, choice of beans', price: 950, image: IMG.drink5, category: 'Drinks' },
    ],
  },
];

export interface SpaService {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  image: string;
}

export const spaServices: SpaService[] = [
  { id: 'ocean-massage', name: 'Ocean Massage', description: 'A rhythmic full-body massage inspired by ocean waves, using warm shell oil and deep-tissue techniques to release tension.', duration: '60 min', price: 14900, image: IMG.spa1 },
  { id: 'luxury-facial', name: 'Luxury Facial', description: 'A multi-step facial with marine collagen, caviar extract, and gold-infused serum for radiant, youthful skin.', duration: '45 min', price: 18200, image: IMG.facial1 },
  { id: 'aromatherapy', name: 'Aromatherapy', description: 'Essential oil blend therapy with gentle pressure point massage to balance body and mind.', duration: '50 min', price: 12400, image: IMG.spa2 },
  { id: 'wellness-therapy', name: 'Wellness Therapy', description: 'A holistic session combining hot stone massage, stretching, and guided meditation for total wellness.', duration: '75 min', price: 19900, image: IMG.spa3 },
  { id: 'thalassotherapy', name: 'Royal Thalassotherapy', description: 'Mineral-rich oceanic seawater immersion, warm micronized algae detox wrap, and soothing lymphatic flow.', duration: '90 min', price: 22500, image: IMG.pool2 },
  { id: 'shirodhara', name: 'Ayurvedic Shirodhara', description: 'Continuous rhythmic stream of warm botanical oil over the forehead and scalp for profound mental stillness.', duration: '60 min', price: 16800, image: IMG.spa1 },
  { id: 'pearl-scrub', name: 'Pearl Radiance Body Polish', description: 'Crushed South Sea pearl powder and ocean crystal exfoliation, followed by deep marine hydration.', duration: '50 min', price: 15400, image: IMG.facial1 },
  { id: 'premium-spa', name: 'Premium Spa Experience', description: 'Our signature three-hour journey: ocean massage, luxury facial, aromatherapy, body wrap, and champagne service.', duration: '180 min', price: 43100, image: IMG.spa4 },
  { id: 'extra-service', name: 'Extra Service', description: 'Customized on-demand VIP wellness add-on featuring targeted acupressure, scalp rejuvenation, and pure oxygen infusion boost.', duration: '40 min', price: 9800, image: IMG.spa2 },
];

export interface Suite {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  features: string[];
}

export const suites: Suite[] = [
  { id: 'ocean-suite', name: 'Ocean Suite', description: 'Spacious suite with floor-to-ceiling ocean views, king bed, and private balcony.', price: 70500, image: IMG.suite1, features: ['Ocean View', 'King Bed', 'Private Balcony', '65 sqm'] },
  { id: 'royal-suite', name: 'Royal Suite', description: 'Two-bedroom suite with living area, butler service, and panoramic ocean panorama.', price: 153500, image: IMG.suite2, features: ['2 Bedrooms', 'Butler Service', 'Panoramic View', '140 sqm'] },
  { id: 'sky-villa', name: 'Sky Villa', description: 'Top-deck villa with private terrace, hot tub, and dedicated concierge.', price: 265600, image: IMG.suite3, features: ['Private Terrace', 'Hot Tub', 'Concierge', '220 sqm'] },
  { id: 'captain-suite', name: 'Captain\'s Suite', description: 'The ultimate residence at sea. Three bedrooms, private dining, and forward-facing bridge views.', price: 456200, image: IMG.suite4, features: ['3 Bedrooms', 'Private Dining', 'Bridge View', '350 sqm'] },
];

export interface ResortArea {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
}

export const resortAreas: ResortArea[] = [
  { id: 'infinity-pool', name: 'Infinity Pool', description: 'A stunning infinity pool that blends with the ocean horizon, surrounded by luxury cabanas and poolside service.', image: IMG.pool1, icon: 'waves' },
  { id: 'ocean-deck', name: 'Ocean Deck', description: 'Expansive open-air deck for sunbathing, yoga, and sunset cocktails with uninterrupted ocean views.', image: IMG.shipDeck, icon: 'sun' },
  { id: 'fitness-center', name: 'Fitness Center', description: 'State-of-the-art fitness center with ocean views, personal trainers, and group classes.', image: IMG.fitness1, icon: 'dumbbell' },
  { id: 'fine-dining', name: 'Fine Dining', description: 'Four signature restaurants offering world-class cuisine from our award-winning chefs.', image: IMG.dining5, icon: 'utensils' },
  { id: 'night-lounge', name: 'Night Lounge', description: 'An elegant evening lounge with live music, curated mocktails, and sophisticated ambiance.', image: IMG.lounge1, icon: 'music' },
  { id: 'entertainment', name: 'Entertainment', description: 'Live shows, performances, and interactive games in our grand theatre and entertainment complex.', image: IMG.theatre1, icon: 'sparkles' },
  { id: 'theatre', name: 'Theatre', description: 'A 500-seat theatre hosting Broadway-style productions, concerts, and cinematic experiences.', image: IMG.theatre2, icon: 'film' },
  { id: 'shopping', name: 'Shopping', description: 'Boutique luxury shopping with designer brands, jewelry, and exclusive Ocean Heaven collections.', image: IMG.shop1, icon: 'shopping-bag' },
  { id: 'family-area', name: 'Family Area', description: 'Dedicated family zone with kids\' club, games, activities, and supervised entertainment.', image: IMG.family1, icon: 'users' },
  { id: 'resort-area', name: 'Resort Area', description: 'Private beach access, tropical gardens, and resort-style amenities at our destination stops.', image: IMG.beach1, icon: 'palmtree' },
];

export interface VoyageDay {
  day: string;
  title: string;
  activities: { time: string; activity: string; description: string }[];
}

export const voyageSchedule: VoyageDay[] = [
  {
    day: 'DAY 1',
    title: 'BOARDING & WELCOME',
    activities: [
      { time: '14:00', activity: 'Check-in', description: 'Priority boarding with welcome champagne and suite escort' },
      { time: '16:00', activity: 'Ship Tour', description: 'Guided tour of all decks, restaurants, and amenities' },
      { time: '19:30', activity: 'Welcome Dinner', description: 'Captain\'s welcome dinner at The Grand Restaurant' },
      { time: '21:30', activity: 'Entertainment', description: 'Opening night show at the Ocean Theatre' },
    ],
  },
  {
    day: 'DAY 2',
    title: 'OCEAN EXPERIENCE',
    activities: [
      { time: '08:00', activity: 'Breakfast', description: 'Breakfast at The Sky Deck with ocean views' },
      { time: '10:00', activity: 'Pool', description: 'Infinity pool session with cabana service' },
      { time: '12:00', activity: 'Spa', description: 'Ocean Massage at the wellness spa' },
      { time: '13:30', activity: 'Lunch', description: 'Light lunch at The Coastal Kitchen' },
      { time: '15:00', activity: 'Ocean Activities', description: 'Snorkeling, kayaking, and water sports' },
      { time: '19:00', activity: 'Fine Dining', description: 'Tasting menu at The Ocean Table' },
      { time: '21:30', activity: 'Night Show', description: 'Live jazz at the Night Lounge' },
    ],
  },
  {
    day: 'DAY 3',
    title: 'DESTINATION DAY',
    activities: [
      { time: '08:00', activity: 'Breakfast', description: 'Breakfast buffet with fresh local fruits' },
      { time: '09:30', activity: 'Excursion', description: 'Guided island excursion and cultural tour' },
      { time: '13:00', activity: 'Resort/Beach', description: 'Private beach cabana and resort experience' },
      { time: '19:30', activity: 'Dinner', description: 'Beachside dinner under the stars' },
      { time: '21:30', activity: 'Night Lounge', description: 'Cocktails and live music at the Night Lounge' },
    ],
  },
  {
    day: 'DAY 4',
    title: 'GRAND CRUISE DAY',
    activities: [
      { time: '08:00', activity: 'Breakfast', description: 'Breakfast in bed or at The Grand Restaurant' },
      { time: '10:00', activity: 'Spa/Fitness', description: 'Wellness therapy or fitness center session' },
      { time: '12:00', activity: 'Pool', description: 'Poolside relaxation with poolside dining' },
      { time: '13:30', activity: 'Lunch', description: 'Mediterranean lunch at The Sky Deck' },
      { time: '15:00', activity: 'Casino', description: 'Ocean Heaven Casino — table games, slots, and tournaments' },
      { time: '19:00', activity: 'Fine Dining', description: 'Seven-course tasting at The Grand Restaurant' },
      { time: '21:30', activity: 'Live Show', description: 'Broadway-style production at the Theatre' },
    ],
  },
  {
    day: 'DAY 5',
    title: 'FAREWELL',
    activities: [
      { time: '08:00', activity: 'Breakfast', description: 'Farewell breakfast with the Captain' },
      { time: '10:00', activity: 'Final Activities', description: 'Last spa session, shopping, and pool time' },
      { time: '12:00', activity: 'Checkout', description: 'Express checkout and departure assistance' },
    ],
  },
];

export interface ClubDrink {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const clubDrinks: ClubDrink[] = [
  { id: 'cd-1', name: 'Ocean Pearl', description: 'Coconut, lychee, lime, pearl dust', price: 1800, image: IMG.drink1 },
  { id: 'cd-2', name: 'Golden Horizon', description: 'Mango, passion fruit, honey, gold leaf', price: 2000, image: IMG.drink2 },
  { id: 'cd-3', name: 'Midnight Wave', description: 'Blackberry, lavender, lemon, soda', price: 1650, image: IMG.drink3 },
  { id: 'cd-4', name: 'Coral Sunset', description: 'Blood orange, rosemary, ginger, tonic', price: 1750, image: IMG.drink4 },
  { id: 'cd-5', name: 'Azure Mist', description: 'Blue curaçao mock, coconut, lime', price: 1550, image: IMG.drink5 },
  { id: 'cd-6', name: 'Champagne Royale', description: 'Vintage champagne, selected by our sommelier', price: 3150, image: IMG.drink6 },
];

export interface MembershipTier {
  id: 'Explorer' | 'Premier' | 'Royal';
  name: string;
  price: number;
  period: string;
  color: string;
  benefits: string[];
  featured?: boolean;
}

export const membershipTiers: MembershipTier[] = [
  {
    id: 'Explorer',
    name: 'EXPLORER',
    price: 24800,
    period: 'per voyage',
    color: 'from-ocean-600 to-ocean-800',
    benefits: [
      'Priority boarding',
      '10% off all dining',
      'Access to fitness center',
      'Daily breakfast included',
      'Ocean Coin bonus: 500',
    ],
  },
  {
    id: 'Premier',
    name: 'PREMIER',
    price: 74600,
    period: 'per voyage',
    color: 'from-gold-500 to-gold-700',
    benefits: [
      'Everything in Explorer',
      'Spa credit: ₹16,500',
      'Free cabana reservation',
      'Priority restaurant booking',
      'Access to Night Lounge',
      'Ocean Coin bonus: 1500',
    ],
    featured: true,
  },
  {
    id: 'Royal',
    name: 'ROYAL',
    price: 207400,
    period: 'per voyage',
    color: 'from-navy-700 to-navy-900',
    benefits: [
      'Everything in Premier',
      'Private butler service',
      'Sky Villa suite upgrade',
      'Unlimited spa access',
      'Private dining experiences',
      'Theatre VIP seating',
      'Ocean Coin bonus: 5000',
    ],
  },
];

// Casino data
export interface CasinoTable {
  id: string;
  name: string;
  description: string;
  image: string;
  minBet: number;
  maxBet: number;
  hours: string;
  rules: string[];
  icon: string;
}

export const casinoTables: CasinoTable[] = [
  {
    id: 'ocean-roulette',
    name: 'Ocean Roulette',
    description: 'European single-zero roulette with an elegant ocean-view setting. Place your bets on numbers, colours, or sections and watch the wheel spin.',
    image: IMG.casinoRoulette,
    minBet: 500,
    maxBet: 50000,
    hours: '18:00 – 02:00',
    icon: 'circle',
    rules: [
      'Single zero (European) wheel — 37 pockets (0–36)',
      'Inside bets: straight, split, street, corner, six-line',
      'Outside bets: red/black, odd/even, dozens, columns',
      'Straight up payout: 35:1',
      'Split payout: 17:1',
      'Street payout: 11:1',
      'Corner payout: 8:1',
      'Red/Black & Odd/Even payout: 1:1',
      'Minimum bet ₹500 · Maximum bet ₹50,000',
    ],
  },
  {
    id: 'heaven-blackjack',
    name: 'Heaven Blackjack',
    description: 'Classic six-deck blackjack with side bets. Beat the dealer to 21 in our most popular table game with a dedicated dealer.',
    image: IMG.casinoBlackjack,
    minBet: 1000,
    maxBet: 100000,
    hours: '17:00 – 03:00',
    icon: 'spade',
    rules: [
      'Six-deck shoe · Dealer stands on all 17s',
      'Blackjack pays 3:2',
      'Insurance pays 2:1',
      'Double down on any two cards',
      'Split up to three times (four hands)',
      'No re-split aces',
      'Late surrender available',
      'Perfect Pairs side bet available',
      'Minimum bet ₹1,000 · Maximum bet ₹1,00,000',
    ],
  },
  {
    id: 'royal-poker',
    name: 'Royal Poker Room',
    description: 'Texas Hold\'em and Omaha cash games in a private, elevated room with dedicated cocktail service and ocean vistas.',
    image: IMG.casinoPoker,
    minBet: 2000,
    maxBet: 200000,
    hours: '20:00 – 04:00',
    icon: 'diamond',
    rules: [
      'No-Limit Texas Hold\'em & Pot-Limit Omaha',
      'Stakes: ₹2,000 / ₹5,000 blinds and up',
      'Buy-in: minimum ₹20,000 · maximum ₹2,00,000',
      'Rake: 5% capped at ₹500 per pot',
      'Bad Beat Jackpot available',
      'Private high-stakes room available on request',
      'Tournament nights every Tuesday and Friday',
    ],
  },
  {
    id: 'ocean-slots',
    name: 'Ocean Slots Lounge',
    description: 'A dazzling array of premium slot machines with progressive jackpots, themed around ocean adventures and luxury lifestyle.',
    image: IMG.casinoSlots,
    minBet: 100,
    maxBet: 10000,
    hours: '24 hours',
    icon: 'cherry',
    rules: [
      'Over 80 premium slot machines',
      'Denominations: ₹100 to ₹10,000 per spin',
      'Progressive jackpots starting at ₹10,00,000',
      'Max bet required for jackpot eligibility',
      'Ocean Heaven Mega Jackpot currently at ₹2.4 Crore',
      'VIP slot lounge with personal attendants',
      'Slot tournaments every Saturday at 22:00',
    ],
  },
  {
    id: 'dice-ocean',
    name: 'Ocean Craps',
    description: 'The most exciting dice game at sea. Roll the bones on our premium craps table with up to 12 players.',
    image: IMG.casinoDice,
    minBet: 500,
    maxBet: 50000,
    hours: '19:00 – 01:00',
    icon: 'dice',
    rules: [
      'Two six-sided dice · Shooter rolls',
      'Pass Line: pays 1:1',
      'Come bet: pays 1:1',
      'Field bet: pays 1:1 (2 or 12 pays 2:1)',
      'Hardways: pays 7:1 or 9:1',
      'Any 7: pays 4:1',
      'Place bets: varies by number',
      'Odds bet (behind pass line): true odds',
      'Minimum bet ₹500 · Maximum bet ₹50,000',
    ],
  },
  {
    id: 'baccarat-heaven',
    name: 'Heaven Baccarat',
    description: 'Elegant Punto Banco baccarat in a private salon. The favoured game of high rollers, with side bets and squeeze rituals.',
    image: IMG.casinoElegant,
    minBet: 5000,
    maxBet: 500000,
    hours: '18:00 – 02:00',
    icon: 'crown',
    rules: [
      'Punto Banco (player vs banker)',
      'Player bet: pays 1:1',
      'Banker bet: pays 0.95:1 (5% commission)',
      'Tie bet: pays 8:1',
      'Player pair / Banker pair side bet: pays 11:1',
      'Eight-deck shoe',
      'Third card rules posted at table',
      'Minimum bet ₹5,000 · Maximum bet ₹5,00,000',
    ],
  },
];

export const casinoInfo = {
  name: 'THE OCEAN HEAVEN CASINO',
  tagline: 'Where the sea meets fortune',
  description: 'A world-class gaming floor suspended above the ocean. Crystal chandeliers, gold-leaf accents, and panoramic sea views create the most extraordinary casino experience at sea. Our 12,000 sq ft gaming floor features over 80 slot machines and 40 gaming tables.',
  hours: 'Gaming tables: 17:00 – 04:00 daily · Slots: 24 hours',
  dressCode: 'Smart elegant. No sportswear, beachwear, or flip-flops after 18:00. Jackets preferred at high-stakes tables.',
  ageLimit: 'Guests must be 21 or older to enter the casino floor. Valid ID required.',
  membership: 'Casino access is included for all Premier and Royal members. Explorer members may purchase a day pass for ₹2,500.',
  responsible: 'The Ocean Heaven Casino promotes responsible gaming. Play with Ocean Coins — fictional in-game points with zero monetary value. No real-money gambling, wagering, cash-out, or alcohol ordering is available.',
  rules: [
    'All games use Ocean Coins (fictional points with zero monetary value)',
    'No real-money gambling, wagering, or cash-out',
    'No alcohol ordering — premium mocktails and non-alcoholic beverages only',
    'Photography is not permitted on the gaming floor',
    'Mobile phones must be on silent at gaming tables',
    'All guests must be 21+ with valid ID',
    'Management reserves the right to refuse entry',
  ],
};

export interface CasinoGameInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const casinoGames: CasinoGameInfo[] = [
  { id: 'casino-mines', name: 'Ocean Mines [3D TRAP]', description: 'High risk 5x5 minefield — avoid the submarine bombs', icon: 'bomb', color: 'from-amber-600 to-red-900' },
  { id: 'casino-crash', name: 'High Seas Crash [3D ROCKET]', description: 'Rocket multiplier climbs — cash out before it detonates!', icon: 'rocket', color: 'from-purple-600 to-indigo-950' },
  { id: 'casino-monte', name: 'Three Card Monte [3D SHUFFLE]', description: 'Track the Golden Queen at lightning shuffle speeds', icon: 'eye', color: 'from-emerald-600 to-teal-900' },
  { id: 'casino-plinko', name: 'Deep Sea Plinko [3D DROP]', description: 'Drop glowing pearls through 3D pegs into treasure multipliers', icon: 'gem', color: 'from-cyan-600 to-blue-900' },
  { id: 'casino-wheel', name: 'Royal Horizon Wheel [3D SPIN]', description: 'Spin the grand 3D golden wheel for up to 100X megawins', icon: 'crown', color: 'from-amber-500 to-rose-900' },
  { id: 'casino-hilo', name: 'Ocean Card Tower [3D HI-LO]', description: 'Predict High/Low on the 3D ascending card staircase', icon: 'diamond', color: 'from-indigo-600 to-purple-950' },
  { id: 'casino-roulette', name: 'Ocean 3D Roulette', description: 'Spin the European wheel, place inside & outside bets', icon: 'circle', color: 'from-red-600 to-rose-900' },
  { id: 'casino-blackjack', name: 'Royal 3D Blackjack', description: 'Beat the VIP dealer to 21 with authentic card decks', icon: 'spade', color: 'from-slate-700 to-slate-950' },
  { id: 'casino-slots', name: 'Ocean 777 3D Slots', description: 'Progressive reels with triple match mega multipliers', icon: 'cherry', color: 'from-amber-500 to-yellow-800' },
  { id: 'casino-dice', name: 'Golden 3D Craps', description: 'Roll the golden dice and test your high-roller luck', icon: 'dice', color: 'from-emerald-700 to-green-950' },
];

export interface GameInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const gamesList: GameInfo[] = [
  { id: 'reflex-grid', name: 'Reflex Grid', description: 'Tap glowing tiles before they fade', icon: 'grid-3x3', color: 'from-cyan-500 to-blue-600' },
  { id: 'memory-flip', name: 'Memory Flip', description: 'Match pairs from memory', icon: 'brain', color: 'from-amber-500 to-orange-600' },
  { id: 'reaction-rush', name: 'Reaction Rush', description: 'React the instant the screen changes', icon: 'zap', color: 'from-emerald-500 to-teal-600' },
  { id: 'target-lock', name: 'Target Lock', description: 'Click moving targets with precision', icon: 'crosshair', color: 'from-rose-500 to-pink-600' },
  { id: 'path-finder', name: 'Path Finder', description: 'Trace the glowing path without error', icon: 'route', color: 'from-violet-500 to-purple-600' },
  { id: 'number-blast', name: 'Number Blast', description: 'Tap numbers in sequence, fast', icon: 'hash', color: 'from-yellow-500 to-amber-600' },
  { id: 'perfect-timing', name: 'Perfect Timing', description: 'Stop the marker at the exact moment', icon: 'timer', color: 'from-green-500 to-emerald-600' },
  { id: 'light-sequence', name: 'Light Sequence', description: 'Repeat the growing light pattern', icon: 'lightbulb', color: 'from-sky-500 to-indigo-600' },
];

// Goa location data (Exact Ocean Waterfront Beachfront Coordinates)
export const locationInfo = {
  name: 'THE OCEAN HEAVEN',
  city: 'Goa',
  state: 'Goa',
  country: 'India',
  address: 'Waterfront Ocean Pier, Beach Shoreline (15.3120° N, 73.9011° E), Goa, India',
  coordinates: { lat: 15.312031111041643, lng: 73.90109405312468 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=15.312031111041643,73.90109405312468',
  embedUrl: 'https://www.google.com/maps?q=15.312031111041643,73.90109405312468&z=16&output=embed',
  phone: '+91 832 245 6789',
  email: 'reservations@oceanheaven.in',
  description: 'Situated directly on the ocean water\'s edge (15.3120° N, 73.9011° E) where the golden sands meet the crystal azure waves of the Arabian Sea. THE OCEAN HEAVEN offers a private ocean pier, overwater pavilions, and luxury deep-sea cruise boarding directly from the shoreline.',
  highlights: [
    'Private beachfront on Mandrem Beach — one of Goa\'s most serene stretches of sand',
    '22 km from Dabolim Airport (GOI) — 45-minute drive',
    '15 km from Panjim city centre — 30-minute drive',
    'Close to Anjuna flea market, Fort Aguada, and Chapora Fort',
    'On-site cruise terminal for deep-sea voyages along the Konkan coast',
    'Dedicated concierge for local excursions, temple tours, and water sports',
  ],
  travelInfo: [
    { label: 'Nearest Airport', value: 'Dabolim Airport (GOI) — 22 km' },
    { label: 'Nearest Railway', value: 'Thivim Railway Station — 12 km' },
    { label: 'By Road', value: 'NH66 from Panjim — 30 min drive' },
    { label: 'Local Transport', value: 'Pre-arranged luxury transfers available' },
  ],
};

export interface BookingPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  guests: string;
  features: string[];
  image: string;
  featured?: boolean;
}

export const bookingPackages: BookingPackage[] = [
  {
    id: 'weekend-escape',
    name: 'Weekend Escape',
    description: 'A perfect 2-night oceanfront getaway for couples or solo travellers seeking relaxation.',
    price: 89000,
    duration: '2 Nights / 3 Days',
    guests: '1–2 Guests',
    features: [
      'Ocean Suite with private balcony',
      'Daily breakfast at The Sky Deck',
      'One spa session per guest',
      'Infinity pool & beach cabana access',
      'Complimentary sunset mocktails',
    ],
    image: IMG.goaResort,
  },
  {
    id: 'voyage-experience',
    name: 'Voyage Experience',
    description: 'Our signature 5-day cruise along the Konkan coast with full resort amenities.',
    price: 348600,
    duration: '5 Days / 4 Nights',
    guests: '1–4 Guests',
    features: [
      'Ocean or Royal Suite for 4 nights',
      'All meals at signature restaurants',
      'Daily spa & fitness access',
      'Casino entry with 5,000 Ocean Coins',
      'Two shore excursions included',
      'Captain\'s welcome dinner & farewell gala',
    ],
    image: IMG.goaAerial,
    featured: true,
  },
  {
    id: 'royal-retreat',
    name: 'Royal Retreat',
    description: 'The ultimate 7-day luxury experience with Sky Villa, private butler, and exclusive access.',
    price: 749000,
    duration: '7 Days / 6 Nights',
    guests: '1–6 Guests',
    features: [
      'Sky Villa with private terrace & hot tub',
      'Dedicated butler & concierge',
      'Unlimited spa & wellness access',
      'Private dining experiences',
      'Casino VIP lounge access with 20,000 Ocean Coins',
      'Three shore excursions & temple tour',
      'Helicopter transfer from airport',
      'Personal photographer for the voyage',
    ],
    image: IMG.goaVillas,
  },
];

export const availableDates = [
  { month: 'September 2026', dates: ['Sep 5 – Sep 9', 'Sep 12 – Sep 16', 'Sep 19 – Sep 23', 'Sep 26 – Sep 30'] },
  { month: 'October 2026', dates: ['Oct 3 – Oct 7', 'Oct 10 – Oct 14', 'Oct 17 – Oct 21', 'Oct 24 – Oct 28', 'Oct 31 – Nov 4'] },
  { month: 'November 2026', dates: ['Nov 7 – Nov 11', 'Nov 14 – Nov 18', 'Nov 21 – Nov 25', 'Nov 28 – Dec 2'] },
  { month: 'December 2026', dates: ['Dec 5 – Dec 9', 'Dec 12 – Dec 16', 'Dec 19 – Dec 23', 'Dec 26 – Dec 30'] },
];
