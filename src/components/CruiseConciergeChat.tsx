import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Sparkles, Compass, Utensils, Coins, Calendar, MapPin, Shield, HeartHandshake } from 'lucide-react';
import { playClick, playScore, playSuccess } from '@/lib/sound';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  suggestions?: string[];
}

const quickSuggestions = [
  '🎮 How to play Ocean Mines & Crash?',
  '🕒 Cruise Schedule & Itinerary timings',
  '🍽️ What are the Restaurant menus & prices?',
  '🪙 How to get Free Casino Coins?',
  '💆 Spa services and treatments',
  '📍 Goa Location & Airport transfers',
  '👑 Suites & Booking packages',
  '📜 Casino rules & dress code',
];

export default function CruiseConciergeChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: '✨ Welcome aboard **THE OCEAN HEAVEN**! I am **Aura**, your Royal Ship Concierge. How may I assist you with our sailing itinerary, fine dining menus, spa packages, suite bookings, or casino table rules?',
      timestamp: 'Just now',
      suggestions: [
        '🎮 How to play Ocean Mines & Crash?',
        '🍽️ Restaurant menus & prices',
        '🕒 Cruise itinerary & timings',
        '🪙 Refill free Casino coins',
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  // Smooth notification animation loop:
  // Shows for 5s -> hides -> waits for an exact 5-minute interval gap (300,000ms) -> repeats
  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    let gapTimer: ReturnType<typeof setTimeout>;
    let isCancelled = false;

    const scheduleNextPopup = () => {
      gapTimer = setTimeout(() => {
        if (isCancelled) return;
        setShowNotification(true);

        hideTimer = setTimeout(() => {
          if (isCancelled) return;
          setShowNotification(false);
          // Start next 5-minute countdown after the notification hides
          scheduleNextPopup();
        }, 5000); // Stays visible for 5 seconds
      }, 5 * 60 * 1000); // 5-minute gap
    };

    scheduleNextPopup();

    return () => {
      isCancelled = true;
      clearTimeout(gapTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    playClick();
    const userMsg: Message = {
      id: `${Date.now()}-user`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateConciergeResponse(text);
      const botMsg: Message = {
        id: `${Date.now()}-bot`,
        sender: 'bot',
        text: reply.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: reply.suggestions,
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
      playScore();
    }, 550);
  };

  return (
    <>
      {/* Floating Chatbot Area (Bottom-Left) */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[140] flex flex-col items-start select-none">
        {/* Periodic Help Message Notification Popup */}
        {!isOpen && (
          <div
            onClick={() => {
              setIsOpen(true);
              setShowNotification(false);
              playClick();
            }}
            className={`mb-3 max-w-[280px] sm:max-w-[320px] glass-dark rounded-2xl p-3.5 border-2 border-gold-400/70 shadow-[0_15px_45px_rgba(0,0,0,0.85)] backdrop-blur-2xl cursor-pointer transition-all duration-500 ease-out origin-bottom-left ${
              showNotification
                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl glass-gold flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md">
                <Sparkles className="h-4 w-4 text-gold-300 animate-pulse" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] tracking-wider text-gold-300 font-bold uppercase">
                    AURA • SHIP CONCIERGE
                  </span>
                  <span className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Online
                  </span>
                </div>
                <p className="text-xs text-ivory-50 font-medium leading-relaxed">
                  “If you have any problem, please tell me — I’ll help you! ✨”
                </p>
                <div className="mt-2 flex items-center justify-between text-[9px] text-gold-200/80 font-bold uppercase tracking-wider">
                  <span>Ask anything about ship</span>
                  <span className="text-gold-300">TAP TO CHAT →</span>
                </div>
              </div>
            </div>
            {/* Speech Bubble Arrow Tail */}
            <div className="absolute -bottom-1.5 left-6 w-3 h-3 bg-ocean-950 border-r-2 border-b-2 border-gold-400/70 rotate-45" />
          </div>
        )}

        {/* Floating Chatbot Card Avatar Button (Icon Only) */}
        {!isOpen && (
          <button
            onClick={() => {
              setIsOpen(true);
              setShowNotification(false);
              playClick();
            }}
            className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 glass-dark rounded-full border-2 border-gold-400 shadow-[0_10px_35px_rgba(220,178,74,0.45)] hover:scale-110 active:scale-95 transition-all duration-300 bg-ocean-950/95 cursor-pointer"
            aria-label="Open Aura Concierge Chat"
          >
            {/* Playing Card Avatar Icons (King of Hearts & Ace of Spades) */}
            <div className="relative w-9 h-9 flex items-center justify-center pointer-events-none">
              {/* Back Card (King of Hearts) */}
              <div className="absolute w-5 sm:w-6 h-7 sm:h-8 rounded-md bg-gradient-to-br from-slate-100 to-amber-100 border border-slate-300 -rotate-12 translate-x-[-3px] flex items-center justify-center text-[10px] text-red-600 font-bold shadow-md">
                ♥
              </div>
              {/* Front Card (Gold Ace of Spades) */}
              <div className="absolute w-5 sm:w-6 h-7 sm:h-8 rounded-md bg-gradient-to-br from-ocean-950 via-slate-900 to-ocean-900 border border-gold-400 rotate-6 translate-x-[3px] flex items-center justify-center text-[11px] text-gold-300 font-bold shadow-lg">
                ♠
              </div>
              {/* Online Green Pulsing Beacon */}
              <span className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-ocean-950 animate-pulse shadow-md" />
            </div>

            {/* Ripple Ring on Hover */}
            <div className="absolute inset-0 rounded-full border border-gold-400/40 animate-ping pointer-events-none opacity-40" />
          </button>
        )}

        {/* Chatbot Window */}
        {isOpen && (
          <div className="w-[340px] sm:w-[410px] h-[540px] max-h-[85vh] glass-dark rounded-3xl border-2 border-gold-400/50 shadow-[0_25px_70px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden animate-scale-up">
            {/* Header with Playing Cards Avatar & Royal Name */}
            <div className="p-4 border-b border-gold-400/20 bg-ocean-950/90 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Playing Cards Icon */}
                <div className="relative w-8 h-8 flex items-center justify-center flex-shrink-0">
                  <div className="absolute w-5 h-7 rounded-md bg-slate-100 border border-slate-300 -rotate-12 -translate-x-1 flex items-center justify-center text-[9px] text-red-600 font-bold shadow">
                    ♥
                  </div>
                  <div className="absolute w-5 h-7 rounded-md bg-ocean-900 border border-gold-400 rotate-12 translate-x-1 flex items-center justify-center text-[10px] text-gold-300 font-bold shadow">
                    ♠
                  </div>
                </div>
                <div>
                  <h4 className="font-display text-sm text-ivory-50 font-bold flex items-center gap-1.5">
                    Aura • Royal Ship Concierge
                    <span className="text-[8px] bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.2 rounded-full font-sans font-semibold">
                      LIVE
                    </span>
                  </h4>
                  <p className="text-[10px] text-ivory-200/60">Full Ship Itinerary, Menus, Spa &amp; Casino Guide</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  playClick();
                }}
                className="w-7 h-7 rounded-full glass flex items-center justify-center text-ivory-200/70 hover:text-ivory-50 transition cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-3 scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-ocean-950 font-medium rounded-br-none shadow-md'
                        : 'glass-dark border border-gold-400/20 text-ivory-50 rounded-bl-none shadow-lg'
                    }`}
                  >
                    <div
                      className="prose prose-invert max-w-none text-xs space-y-1"
                      dangerouslySetInnerHTML={{ __html: formatMessageText(msg.text) }}
                    />
                  </div>
                  <span className="text-[9px] text-ivory-200/40 mt-1 px-1">{msg.timestamp}</span>

                  {/* Suggestion Chips */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-full">
                      {msg.suggestions.map((sug, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(sug)}
                          className="text-[10px] glass-gold rounded-full px-2.5 py-1 text-gold-200 hover:text-ivory-50 hover:border-gold-300 transition text-left cursor-pointer"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 p-2.5 glass rounded-xl w-20 text-gold-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Topic Chips */}
            <div className="px-3 py-1.5 bg-ocean-950/60 border-t border-white/5 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
              {quickSuggestions.slice(0, 4).map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="text-[9px] glass rounded-full px-2.5 py-0.5 text-ivory-200/70 hover:text-gold-200 hover:border-gold-400/40 transition flex-shrink-0 cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-gold-400/20 bg-ocean-950/90 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Aura anything about the ship..."
                className="flex-1 glass rounded-xl px-3.5 py-2 text-xs text-ivory-50 placeholder-ivory-200/40 outline-none focus:border-gold-400/50"
              />
              <button
                type="submit"
                className="btn-gold p-2 rounded-xl text-ocean-950 hover:scale-105 transition cursor-pointer"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}

function formatMessageText(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
}

function generateConciergeResponse(query: string): { text: string; suggestions?: string[] } {
  const q = query.toLowerCase();

  // 1. Casino Games & Rules
  if (q.includes('mine') || q.includes('ocean mines')) {
    return {
      text: '💣 **Ocean Mines Rules & Strategy:**\n• **Objective:** Uncover safe ocean tiles on a 5x5 grid without hitting hidden sea mines.\n• **Payout:** Each revealed safe tile increases your exponential cashout multiplier (up to **24.5X**).\n• **Cashout:** You can cash out anytime by pressing the green **CASHOUT** button before hitting a mine!\n• **Difficulty:** You can configure 3, 5, or 10 hidden mines for higher multipliers.',
      suggestions: ['🪙 Refill free Casino coins', '🚀 How to play Ocean Crash?'],
    };
  }

  if (q.includes('crash') || q.includes('multiplier')) {
    return {
      text: '🚀 **Ocean Crash Speedboat Rules:**\n• **Objective:** Place your bet and watch the luxury speedboat multiplier climb from 1.00X upwards.\n• **Action:** Press **EJECT CASHOUT** before the speedboat engine crashes!\n• **Jackpot:** Multiplier can reach **50X+**, but crashes randomly. Timing is everything.',
      suggestions: ['🃏 How to play Monte 3-Card?', '💣 How to play Ocean Mines?'],
    };
  }

  if (q.includes('monte') || q.includes('3-card') || q.includes('card game')) {
    return {
      text: '🃏 **Monte 3-Card Trick:**\n• **Objective:** Follow the golden Queen of Hearts as three cards are shuffled at high velocity.\n• **Payout:** Spotting the Queen awards **3.0X** your bet instantly!',
      suggestions: ['🎰 Play Casino Slots', '🪙 Refill free Casino coins'],
    };
  }

  if (q.includes('casino') || q.includes('game') || q.includes('rule') || q.includes('coin') || q.includes('dress code')) {
    return {
      text: '🎰 **Ocean Heaven Casino & Gaming Guide:**\n• **Operating Hours:** Open 24/7 in International Waters.\n• **Games Available:** Ocean Mines, Ocean Crash, Monte 3-Card, European Roulette, Royal Blackjack, Jackpot Slots, and Golden Dice.\n• **Coins Policy:** All games use **100% fictional Ocean Coins** for entertainment. You can refill coins in the Casino Coin Vault anytime.\n• **Dress Code:** Elegant Smart Casual / Black Tie Evening.',
      suggestions: ['💣 How to play Ocean Mines?', '🪙 Refill free Casino coins', '🕒 Cruise itinerary & timings'],
    };
  }

  // 2. Cruise Timings & Schedule
  if (q.includes('schedule') || q.includes('time') || q.includes('timing') || q.includes('itinerary') || q.includes('day')) {
    return {
      text: '🕒 **5-Day Luxury Voyage Schedule:**\n• **Day 1 (Embarkation):** 12:00 Check-in, 17:00 Sunset Sailaway, 20:00 Captain\'s Gala Dinner.\n• **Day 2 (At Sea):** 08:00 Sunrise Yoga, 10:00 Spa, 15:00 Casino Tournament, 21:30 Broadway Theatre Show.\n• **Day 3 (Island Excursion):** 09:30 Guided Coral Island Tour, 13:00 Private Beach Cabana Feast.\n• **Day 4 (Grand Cruise Gala):** 12:00 Sky Deck Pool Party, 19:00 7-Course Degustation, 22:00 High-Stakes Salons.\n• **Day 5 (Farewell):** 08:00 Farewell Breakfast, 12:00 Express Checkout.',
      suggestions: ['🍽️ Restaurant menus & prices', '💆 Spa services and treatments', '👑 Suites & Booking packages'],
    };
  }

  // 3. Restaurant Menus & Dining
  if (q.includes('restaurant') || q.includes('menu') || q.includes('dine') || q.includes('dining') || q.includes('food') || q.includes('eat') || q.includes('dish') || q.includes('price')) {
    return {
      text: '🍽️ **Michelin Dining Venues & Table Menus:**\n• **The Grand Restaurant:** Fine dining 7-course French & Italian gastronomy (Truffle Risotto, Wagyu Ribeye, Caviar Blinis).\n• **Azure Ocean Grill:** Fresh lobster thermidor, saffron sea bass, ocean prawns.\n• **Sky Lounge & Bar:** Vintage wines, craft botanical mocktails & artisanal cheeses.\n• **Pearl Café:** Parisian pastries, organic coffees & artisanal breakfast plates.\n\n*Tip: Sit at the 3D dining table on the Dining page to flip through our gold charger plate menu!*',
      suggestions: ['💆 Spa services and treatments', '🕒 Cruise itinerary & timings'],
    };
  }

  // 4. Spa & Wellness
  if (q.includes('spa') || q.includes('massage') || q.includes('facial') || q.includes('wellness') || q.includes('extra service')) {
    return {
      text: '💆 **Ocean Spa & Wellness Collection:**\n• **Ocean Wave Massage (60 min):** ₹14,900 — Deep shell oil tension release.\n• **Luxury Marine Facial (45 min):** ₹18,200 — Collagen & 24K gold serum.\n• **Royal Thalassotherapy (90 min):** ₹22,500 — Mineral seawater algae wrap.\n• **Ayurvedic Shirodhara (60 min):** ₹16,800 — Warm botanical oil flow.\n• **Extra Service (40 min):** ₹9,800 — Custom acupressure & oxygen boost.\n• **Premium 3-Hour Journey:** ₹43,100 — Full body ritual with champagne.',
      suggestions: ['👑 Suites & Booking packages', '🍽️ Restaurant menus & prices'],
    };
  }

  // 5. Location, Airport & Transfer
  if (q.includes('location') || q.includes('where') || q.includes('map') || q.includes('airport') || q.includes('goa') || q.includes('transfer')) {
    return {
      text: '📍 **Port & Embarkation Location:**\n• **Exact Coordinates:** `15.312031, 73.901094` (Mormugao Royal Berth, Goa Coastline).\n• **Airport Distance:** 12 km from Dabolim International Airport (GOI) — 20 min VIP private chauffeur.\n• **Mopa Airport (GOX):** 52 km — 55 min private transfer or 12 min Helicopter transfer.\n• **Helipad:** Private top-deck helipad available on request.',
      suggestions: ['👑 Suites & Booking packages', '🕒 Cruise itinerary & timings'],
    };
  }

  // 6. Suites & Booking
  if (q.includes('suite') || q.includes('book') || q.includes('room') || q.includes('villa') || q.includes('captain')) {
    return {
      text: '👑 **Luxury Stateroom & Suite Residencies:**\n• **Ocean Suite:** 65 sqm, King Bed, Private Balcony — ₹70,500/nt\n• **Royal Suite:** 140 sqm, 2 Bedrooms, Butler Service — ₹1,53,500/nt\n• **Sky Villa:** 220 sqm, Private Terrace & Jacuzzi — ₹2,65,600/nt\n• **Captain\'s Suite:** 350 sqm, 3 Bedrooms, Bridge Panoramic View — ₹4,56,200/nt\n\n*All suites include all-inclusive dining, casino access, and VIP lounge passes.*',
      suggestions: ['🕒 Cruise itinerary & timings', '🍽️ Restaurant menus & prices'],
    };
  }

  // Fallback / General
  return {
    text: `✨ I would be delighted to assist you! As your Royal Concierge on **THE OCEAN HEAVEN**, I have complete real-time information regarding our:\n• **🚢 5-Day Sailing Itinerary & Port Schedules**\n• **🍽️ 4 Michelin-Inspired Restaurant Menus & Cart**\n• **💆 9 Luxury Spa & Extra Wellness Services**\n• **🎰 7 Casino Table Games, Rules & Coin Refills**\n• **👑 Stateroom Residencies & VIP Booking**\n\nWhat would you like to explore?`,
    suggestions: [
      '🎮 How to play Ocean Mines & Crash?',
      '🍽️ Restaurant menus & prices',
      '🕒 Cruise itinerary & timings',
      '💆 Spa services and treatments',
    ],
  };
}
