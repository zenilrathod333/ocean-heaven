import { useState, useRef, useEffect } from 'react';
import {
  Clock, Shirt, AlertCircle, Info, Play, RotateCcw, Coins, Trophy,
  ChevronDown, ChevronUp, Circle, Spade, Cherry, Dice5, Crown, Diamond,
  Grid3x3, Brain, Zap, Crosshair, Route, Hash, Timer, Lightbulb,
  MapPin, Phone, Mail, Navigation, Calendar, Users, Package, ArrowRight,
  ExternalLink, Plane, Train, Car, Bomb, Rocket, Eye, ShieldCheck, Plus, Sparkles, Gem,
} from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { useApp } from '@/context/AppContext';
import { playClick, playScore, playGameOver, playSuccess, playError } from '@/lib/sound';
import {
  casinoTables, casinoInfo, casinoGames, type CasinoGameInfo,
  gamesList, type GameInfo,
  locationInfo, bookingPackages, availableDates,
} from '@/lib/data';
import { IMG } from '@/lib/images';
import GameShell from '@/components/sections/games/GameShell';
import {
  ReflexGrid, MemoryFlip, ReactionRush, TargetLock,
  PathFinder, NumberBlast, PerfectTiming, LightSequence,
} from '@/components/sections/games/Games';

const casinoIconMap: Record<string, typeof Circle> = {
  circle: Circle, spade: Spade, diamond: Diamond, cherry: Cherry, dice: Dice5, crown: Crown,
  bomb: Bomb, rocket: Rocket, eye: Eye, gem: Gem,
};

const gameIconMap: Record<string, typeof Grid3x3> = {
  'grid-3x3': Grid3x3, brain: Brain, zap: Zap, crosshair: Crosshair,
  route: Route, hash: Hash, timer: Timer, lightbulb: Lightbulb,
};

function formatINR(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}

/* ===================== CASINO GAMES ===================== */

/* ===================== NEW CASINO GAMES ===================== */

// 1. OCEAN MINES [HARD TRAP GAME]
function CasinoMines({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const [mineCount, setMineCount] = useState<number>(3);
  const [grid, setGrid] = useState<{ isMine: boolean; revealed: boolean }[]>([]);
  const [inGame, setInGame] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [cashedOut, setCashedOut] = useState(false);
  const [revealedSafe, setRevealedSafe] = useState(0);

  const calculateMultiplier = (safeCount: number, mines: number) => {
    if (safeCount === 0) return 1.0;
    // Progressive exponential multiplier based on remaining tiles and mine danger
    let mult = 1.0;
    for (let i = 0; i < safeCount; i++) {
      const remainingTiles = 25 - i;
      const remainingSafe = (25 - mines) - i;
      mult *= (remainingTiles / Math.max(1, remainingSafe)) * 1.02;
    }
    return parseFloat(mult.toFixed(2));
  };

  const startRound = () => {
    if (coins < bet) return;
    const newGrid = Array(25).fill(null).map(() => ({ isMine: false, revealed: false }));
    let placed = 0;
    while (placed < mineCount) {
      const idx = Math.floor(Math.random() * 25);
      if (!newGrid[idx].isMine) {
        newGrid[idx].isMine = true;
        placed++;
      }
    }
    setGrid(newGrid);
    setInGame(true);
    setExploded(false);
    setCashedOut(false);
    setRevealedSafe(0);
    playClick();
  };

  const handleTileClick = (idx: number) => {
    if (!inGame || grid[idx].revealed || exploded || cashedOut) return;

    if (grid[idx].isMine) {
      // Hit a submarine mine! BOOM!
      setExploded(true);
      setInGame(false);
      // Reveal all mines
      setGrid(g => g.map(t => ({ ...t, revealed: true })));
      onLose();
      playGameOver();
    } else {
      // Safe tile revealed!
      const newGrid = [...grid];
      newGrid[idx].revealed = true;
      setGrid(newGrid);
      const newSafeCount = revealedSafe + 1;
      setRevealedSafe(newSafeCount);
      playScore();

      if (newSafeCount === 25 - mineCount) {
        // Uncovered all safe tiles! Massive Jackpot!
        const finalMult = calculateMultiplier(newSafeCount, mineCount);
        setCashedOut(true);
        setInGame(false);
        onWin(finalMult);
        playSuccess();
      }
    }
  };

  const cashOut = () => {
    if (!inGame || revealedSafe === 0) return;
    const finalMult = calculateMultiplier(revealedSafe, mineCount);
    setCashedOut(true);
    setInGame(false);
    // Reveal all
    setGrid(g => g.map(t => ({ ...t, revealed: true })));
    onWin(finalMult);
    playSuccess();
  };

  const currentMultiplier = calculateMultiplier(revealedSafe, mineCount);
  const currentWinAmount = Math.floor(bet * currentMultiplier);

  return (
    <div className="flex flex-col items-center gap-5 max-w-md mx-auto">
      {/* Mine settings (when not in game) */}
      {!inGame && (
        <div className="w-full glass rounded-xl p-3 flex items-center justify-between">
          <span className="text-xs text-ivory-200/60 tracking-wider uppercase font-semibold">MINE DANGER LEVEL:</span>
          <div className="flex gap-1.5">
            {[1, 3, 5, 10].map(m => (
              <button
                key={m}
                onClick={() => { setMineCount(m); playClick(); }}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  mineCount === m
                    ? 'btn-gold shadow-md scale-105'
                    : 'glass text-ivory-200/50 hover:text-ivory-50'
                }`}
              >
                {m} {m === 10 ? '🔥' : '💣'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Live multiplier HUD */}
      <div className="w-full glass-dark border border-gold-500/30 rounded-2xl p-3 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-ivory-200/50 tracking-wider">MULTIPLIER</p>
          <p className="text-xl font-bold text-gold-300 font-display">{currentMultiplier}×</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-ivory-200/50 tracking-wider">POTENTIAL PAYOUT</p>
          <p className="text-lg font-bold text-emerald-400 font-display">₹{currentWinAmount.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* 5x5 Minefield Grid */}
      <div className={`grid grid-cols-5 gap-2 p-3.5 rounded-2xl border transition-all ${
        exploded ? 'bg-red-950/40 border-red-500/50 animate-shake' : 'bg-[#061e14] border-gold-500/30 shadow-2xl'
      }`}>
        {grid.length === 0 ? (
          Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="w-11 h-11 sm:w-13 sm:h-13 rounded-xl bg-emerald-950/60 border border-emerald-500/20 flex items-center justify-center text-xs text-ivory-200/20">
              ?
            </div>
          ))
        ) : (
          grid.map((tile, i) => (
            <button
              key={i}
              onClick={() => handleTileClick(i)}
              disabled={!inGame || tile.revealed}
              className={`w-11 h-11 sm:w-13 sm:h-13 rounded-xl flex items-center justify-center font-bold text-base transition-all duration-200 select-none ${
                tile.revealed
                  ? tile.isMine
                    ? 'bg-gradient-to-br from-red-600 to-rose-900 border-2 border-red-400 text-white shadow-[0_0_15px_#ef4444] animate-pulse'
                    : 'bg-gradient-to-br from-emerald-600 to-teal-800 border-2 border-emerald-400 text-gold-200 shadow-[0_0_10px_#10b981]'
                  : inGame
                  ? 'bg-gradient-to-br from-emerald-900 to-slate-900 border border-emerald-500/30 hover:border-gold-400 hover:scale-105 active:scale-95 shadow-md text-gold-300/40'
                  : 'bg-emerald-950/40 border border-white/5 opacity-50'
              }`}
            >
              {tile.revealed ? (tile.isMine ? '💣' : '💎') : '?'}
            </button>
          ))
        )}
      </div>

      {/* Actions */}
      <div className="w-full flex gap-3 justify-center">
        {!inGame ? (
          <button
            onClick={startRound}
            disabled={coins < bet}
            className="btn-gold w-full py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 font-bold shadow-lg"
          >
            <Play className="h-4 w-4" /> Start Mines Voyage ({mineCount} Mines)
          </button>
        ) : (
          <button
            onClick={cashOut}
            disabled={revealedSafe === 0}
            className="w-full py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-600 text-ocean-950 shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-40"
          >
            <Coins className="h-4 w-4" /> CASH OUT ₹{currentWinAmount.toLocaleString('en-IN')} ({currentMultiplier}×)
          </button>
        )}
      </div>

      {exploded && <p className="text-xs text-red-400 font-bold tracking-wider">💥 SUBMARINE MINE DETONATED! YOU LOST THE BET.</p>}
      {cashedOut && <p className="text-xs text-emerald-400 font-bold tracking-wider">✨ CASHED OUT AT {currentMultiplier}×! WON ₹{currentWinAmount.toLocaleString('en-IN')}</p>}
    </div>
  );
}

// 2. HIGH SEAS CRASH [TRICKY MULTIPLIER GAME]
function CasinoCrash({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const [multiplier, setMultiplier] = useState(1.00);
  const [status, setStatus] = useState<'idle' | 'flying' | 'crashed' | 'cashed_out'>('idle');
  const [crashPoint, setCrashPoint] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startFlight = () => {
    if (coins < bet || status === 'flying') return;
    
    // Generate crash point: 30% chance early crash (<1.5x), 45% medium (1.5x-4x), 25% moonshot (4x-35x)
    const roll = Math.random();
    let point = 1.05;
    if (roll < 0.35) point = 1.05 + Math.random() * 0.55;
    else if (roll < 0.75) point = 1.6 + Math.random() * 2.8;
    else point = 4.5 + Math.random() * 25.0;
    
    point = parseFloat(point.toFixed(2));
    setCrashPoint(point);
    setMultiplier(1.00);
    setStatus('flying');
    playClick();

    let current = 1.00;
    timerRef.current = setInterval(() => {
      current += current < 2.5 ? 0.03 : current < 6.0 ? 0.08 : 0.2;
      current = parseFloat(current.toFixed(2));

      if (current >= point) {
        if (timerRef.current) clearInterval(timerRef.current);
        setMultiplier(point);
        setStatus('crashed');
        onLose();
        playGameOver();
      } else {
        setMultiplier(current);
      }
    }, 80);
  };

  const handleCashOut = () => {
    if (status !== 'flying') return;
    if (timerRef.current) clearInterval(timerRef.current);
    setStatus('cashed_out');
    onWin(multiplier);
    playSuccess();
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 max-w-md mx-auto">
      {/* Flight Radar Screen */}
      <div className="relative w-full h-52 rounded-2xl glass-dark border-2 border-purple-500/30 overflow-hidden flex flex-col items-center justify-center shadow-[inset_0_0_40px_rgba(147,51,234,0.15)]">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(#a855f7 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }} />
        
        {/* Animated Trajectory Rocket */}
        <div className="relative z-10 text-center">
          <div className={`text-5xl font-black font-display tracking-wider ${
            status === 'crashed' ? 'text-red-400 animate-shake' : status === 'cashed_out' ? 'text-emerald-400' : 'text-purple-300 text-shadow-gold'
          }`}>
            {multiplier.toFixed(2)}×
          </div>
          <p className="text-xs text-ivory-200/50 mt-1 uppercase tracking-widest">
            {status === 'flying' ? '🚀 CLIMBING HIGH SEAS...' : status === 'crashed' ? `💥 CRASHED AT ${crashPoint}×` : status === 'cashed_out' ? `🎉 WON ₹${Math.floor(bet * multiplier).toLocaleString('en-IN')}` : 'READY FOR TAKEOFF'}
          </p>
        </div>

        {/* Progress Radar Line */}
        {status === 'flying' && (
          <div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-amber-400 shadow-[0_0_15px_#a855f7] transition-all"
            style={{ width: `${Math.min(100, (multiplier / 10) * 100)}%` }}
          />
        )}
      </div>

      {/* Controls */}
      <div className="w-full flex gap-3">
        {status !== 'flying' ? (
          <button
            onClick={startFlight}
            disabled={coins < bet}
            className="btn-gold w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <Play className="h-4 w-4" /> Launch Rocket (Bet {bet} Coins)
          </button>
        ) : (
          <button
            onClick={handleCashOut}
            className="w-full py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-ocean-950 shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 animate-pulse"
          >
            CASH OUT @ {multiplier.toFixed(2)}× (₹{Math.floor(bet * multiplier).toLocaleString('en-IN')})
          </button>
        )}
      </div>
      <p className="text-[10px] text-ivory-200/40 text-center">Cash out before the ship explodes! Greedier players risk everything.</p>
    </div>
  );
}

// 3. THREE CARD MONTE [DECEPTIVE HARD TRAP]
function CasinoMonte({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const [queenIndex, setQueenIndex] = useState(1);
  const [shuffling, setShuffling] = useState(false);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [message, setMessage] = useState('Find the Queen of Diamonds to win 3× your bet.');

  const startShuffle = () => {
    if (coins < bet || shuffling) return;
    setShuffling(true);
    setRevealed(false);
    setSelectedCard(null);
    setMessage('Keep your eyes on the Queen of Diamonds!');
    playClick();

    // Show Queen initially for 1.2s, then shuffle rapidly
    setTimeout(() => {
      let swaps = 0;
      const interval = setInterval(() => {
        setQueenIndex(Math.floor(Math.random() * 3));
        swaps++;
        playClick();
        if (swaps > 10) {
          clearInterval(interval);
          const finalQueen = Math.floor(Math.random() * 3);
          setQueenIndex(finalQueen);
          setShuffling(false);
          setMessage('Where is the Queen? Pick a card!');
        }
      }, 120);
    }, 1200);
  };

  const pickCard = (idx: number) => {
    if (shuffling || revealed) return;
    setSelectedCard(idx);
    setRevealed(true);

    if (idx === queenIndex) {
      setMessage('👑 Brilliant Eye! You found the Queen! 3× Payout!');
      onWin(3);
      playSuccess();
    } else {
      setMessage('❌ Tricked! That was a Jack. The House wins.');
      onLose();
      playGameOver();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 max-w-md mx-auto">
      {/* 3 Playing Cards on Velvet Green Felt Table */}
      <div className="p-5 rounded-2xl bg-[#072418] border-2 border-gold-500/30 shadow-2xl w-full flex justify-center gap-3">
        {[0, 1, 2].map((idx) => {
          const isQueen = idx === queenIndex;
          const isChosen = selectedCard === idx;
          const isFaceUp = !shuffling && (revealed || selectedCard === null);

          return (
            <button
              key={idx}
              onClick={() => pickCard(idx)}
              disabled={shuffling || revealed}
              className={`w-24 h-36 rounded-xl border-2 flex flex-col items-center justify-center p-2 transition-all duration-300 select-none ${
                isChosen ? 'ring-4 ring-gold-400 scale-105' : ''
              } ${
                isFaceUp
                  ? isQueen
                    ? 'bg-gradient-to-b from-amber-50 to-amber-100 border-gold-400 text-red-600 shadow-xl'
                    : 'bg-gradient-to-b from-slate-100 to-slate-200 border-slate-400 text-slate-800 shadow-xl'
                  : 'bg-gradient-to-br from-ocean-900 via-ocean-800 to-slate-900 border-gold-500/50 shadow-md hover:scale-105'
              }`}
            >
              {isFaceUp ? (
                <div className="text-center">
                  <span className="text-2xl font-black font-display">{isQueen ? 'Q' : 'J'}</span>
                  <div className="text-3xl my-1">{isQueen ? '♦' : '♠'}</div>
                  <span className="text-[10px] font-bold tracking-wider">{isQueen ? 'QUEEN' : 'JACK'}</span>
                </div>
              ) : (
                <div className="w-full h-full rounded-lg border border-gold-400/30 flex items-center justify-center bg-ocean-950/40">
                  <Crown className={`h-6 w-6 text-gold-400 ${shuffling ? 'animate-spin' : ''}`} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      <p className="text-xs text-gold-300 font-medium text-center">{message}</p>

      {/* Start Button */}
      <button
        onClick={startShuffle}
        disabled={shuffling || coins < bet}
        className="btn-gold px-8 py-3 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg disabled:opacity-40"
      >
        {shuffling ? <span className="animate-spin"><Circle className="h-4 w-4" /></span> : <Play className="h-4 w-4" />}
        {shuffling ? 'SHUFFLING AT SPEED...' : 'DEAL & SHUFFLE'}
      </button>
    </div>
  );
}

/* ===================== UPGRADED CLASSIC CASINO GAMES ===================== */

function CasinoRoulette({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [betType, setBetType] = useState<'red' | 'black' | 'even' | 'odd' | 'low' | 'high' | null>(null);
  const [rotation, setRotation] = useState(0);
  const reds = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];

  const spin = () => {
    if (spinning || !betType) return;
    setSpinning(true);
    setResult(null);
    const num = Math.floor(Math.random() * 37);
    const newRotation = rotation + 360 * 5 + (360 / 37) * num + Math.random() * 10;
    setRotation(newRotation);
    setTimeout(() => {
      setResult(num);
      setSpinning(false);
      let won = false;
      if (betType === 'red' && reds.includes(num)) won = true;
      else if (betType === 'black' && num !== 0 && !reds.includes(num)) won = true;
      else if (betType === 'even' && num !== 0 && num % 2 === 0) won = true;
      else if (betType === 'odd' && num % 2 === 1) won = true;
      else if (betType === 'low' && num >= 1 && num <= 18) won = true;
      else if (betType === 'high' && num >= 19 && num <= 36) won = true;
      if (won) { onWin(2); playSuccess(); } else { onLose(); playGameOver(); }
    }, 3500);
  };

  const betButtons: { type: 'red' | 'black' | 'even' | 'odd' | 'low' | 'high'; label: string; color: string }[] = [
    { type: 'red', label: 'RED (2×)', color: 'bg-red-700 hover:bg-red-600' },
    { type: 'black', label: 'BLACK (2×)', color: 'bg-slate-900 hover:bg-slate-800' },
    { type: 'even', label: 'EVEN (2×)', color: 'bg-emerald-800 hover:bg-emerald-700' },
    { type: 'odd', label: 'ODD (2×)', color: 'bg-emerald-800 hover:bg-emerald-700' },
    { type: 'low', label: '1–18 (2×)', color: 'bg-amber-700 hover:bg-amber-600' },
    { type: 'high', label: '19–36 (2×)', color: 'bg-amber-700 hover:bg-amber-600' },
  ];

  return (
    <div className="flex flex-col items-center gap-6 p-4 rounded-2xl bg-[#062015] border border-gold-500/30 shadow-2xl">
      <div className="relative w-44 h-44 sm:w-52 sm:h-52">
        <div
          className="w-full h-full rounded-full border-4 border-gold-400 relative overflow-hidden shadow-2xl"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 3.5s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
            background: 'conic-gradient(from 0deg, #dc2626 0deg 9.7deg, #0f172a 9.7deg 19.4deg, #dc2626 19.4deg 29.1deg, #0f172a 29.1deg 38.8deg, #dc2626 38.8deg 48.5deg, #0f172a 48.5deg 58.2deg, #dc2626 58.2deg 67.9deg, #0f172a 67.9deg 77.6deg, #059669 77.6deg 87.3deg, #dc2626 87.3deg 97deg, #0f172a 97deg 106.7deg, #dc2626 106.7deg 116.4deg, #0f172a 116.4deg 126.1deg, #dc2626 126.1deg 135.8deg, #0f172a 135.8deg 145.5deg, #dc2626 145.5deg 155.2deg, #0f172a 155.2deg 164.9deg, #dc2626 164.9deg 174.6deg, #0f172a 174.6deg 184.3deg, #dc2626 184.3deg 194deg, #0f172a 194deg 203.7deg, #dc2626 203.7deg 213.4deg, #0f172a 213.4deg 223.1deg, #dc2626 223.1deg 232.8deg, #0f172a 232.8deg 242.5deg, #dc2626 242.5deg 252.2deg, #0f172a 252.2deg 261.9deg, #dc2626 261.9deg 271.6deg, #0f172a 271.6deg 281.3deg, #dc2626 281.3deg 291deg, #0f172a 291deg 300.7deg, #dc2626 300.7deg 310.4deg, #0f172a 310.4deg 320.1deg, #dc2626 320.1deg 329.8deg, #0f172a 329.8deg 339.5deg, #dc2626 339.5deg 349.2deg, #0f172a 349.2deg 358.9deg, #059669 358.9deg 360deg)',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-1 w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent border-t-gold-300 z-10 drop-shadow-md" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-ocean-950 border-2 border-gold-400 flex items-center justify-center z-10 shadow-lg">
          {result !== null && !spinning && (
            <span className={`text-lg font-black ${reds.includes(result) ? 'text-red-400' : result === 0 ? 'text-emerald-400' : 'text-slate-200'}`}>{result}</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full max-w-sm">
        {betButtons.map((b) => (
          <button
            key={b.type}
            onClick={() => { setBetType(b.type); playClick(); }}
            disabled={spinning}
            className={`${b.color} px-3 py-2 rounded-xl text-xs font-bold text-white transition-all border border-white/10 ${
              betType === b.type ? 'ring-2 ring-gold-400 scale-105 shadow-lg shadow-gold-500/20' : 'opacity-80'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <button onClick={spin} disabled={spinning || !betType || coins < bet} className="btn-gold px-8 py-3.5 rounded-xl text-sm flex items-center gap-2 font-bold shadow-lg disabled:opacity-40">
        {spinning ? <span className="animate-spin"><Circle className="h-4 w-4" /></span> : <Play className="h-4 w-4" />}
        {spinning ? 'SPINNING WHEEL...' : 'SPIN ROULETTE'}
      </button>
    </div>
  );
}

function CasinoBlackjack({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  type Card = { suit: string; rank: string; value: number };
  const suits = ['♠', '♥', '♦', '♣'];
  const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const [deck, setDeck] = useState<Card[]>([]);
  const [playerHand, setPlayerHand] = useState<Card[]>([]);
  const [dealerHand, setDealerHand] = useState<Card[]>([]);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'stand' | 'done'>('idle');
  const [message, setMessage] = useState('');

  const makeDeck = () => {
    const d: Card[] = [];
    for (const s of suits) for (const r of ranks) {
      let v = r === 'A' ? 11 : ['J','Q','K'].includes(r) ? 10 : parseInt(r);
      d.push({ suit: s, rank: r, value: v });
    }
    return d.sort(() => Math.random() - 0.5);
  };

  const handValue = (hand: Card[]) => {
    let total = hand.reduce((s, c) => s + c.value, 0);
    let aces = hand.filter(c => c.rank === 'A').length;
    while (total > 21 && aces > 0) { total -= 10; aces--; }
    return total;
  };

  const deal = () => {
    if (coins < bet) return;
    const d = makeDeck();
    const p = [d.pop()!, d.pop()!];
    const dl = [d.pop()!, d.pop()!];
    setDeck(d); setPlayerHand(p); setDealerHand(dl);
    setMessage(''); setPhase('playing'); playClick();
    if (handValue(p) === 21) { setMessage('Blackjack! You win 3:2'); setPhase('done'); onWin(2.5); playSuccess(); }
  };

  const hit = () => {
    if (phase !== 'playing') return;
    const d = [...deck];
    const card = d.pop()!;
    const newHand = [...playerHand, card];
    setDeck(d); setPlayerHand(newHand); playClick();
    if (handValue(newHand) > 21) { setMessage('Bust! You lose.'); setPhase('done'); onLose(); playGameOver(); }
    else if (handValue(newHand) === 21) { stand(newHand); }
  };

  const stand = (hand = playerHand) => {
    if (phase !== 'playing') return;
    setPhase('stand');
    let d = [...deck]; let dl = [...dealerHand];
    while (handValue(dl) < 17) { dl.push(d.pop()!); }
    setDeck(d); setDealerHand(dl);
    const pv = handValue(hand); const dv = handValue(dl);
    if (dv > 21 || pv > dv) { setMessage(`You win! ${pv} vs ${dv}`); onWin(2); playSuccess(); }
    else if (pv === dv) { setMessage(`Push! ${pv} vs ${dv}`); onWin(1); playClick(); }
    else { setMessage(`Dealer wins. ${pv} vs ${dv}`); onLose(); playGameOver(); }
    setPhase('done');
  };

  const CardView = ({ card, hidden }: { card: Card; hidden?: boolean }) => (
    <div className={`w-14 h-22 sm:w-16 sm:h-24 rounded-xl flex flex-col items-center justify-between p-1.5 shadow-xl border-2 transition-all ${
      hidden
        ? 'border-gold-500/60 bg-gradient-to-br from-ocean-900 to-slate-900'
        : card.suit === '♥' || card.suit === '♦'
        ? 'border-red-400/40 bg-gradient-to-b from-amber-50 to-white text-red-600'
        : 'border-slate-400/40 bg-gradient-to-b from-amber-50 to-white text-slate-900'
    }`}>
      {hidden ? (
        <div className="w-full h-full rounded border border-gold-400/30 flex items-center justify-center text-gold-400">?</div>
      ) : (
        <>
          <span className="text-sm font-black self-start">{card.rank}</span>
          <span className="text-2xl">{card.suit}</span>
          <span className="text-sm font-black self-end">{card.rank}</span>
        </>
      )}
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-5 p-5 rounded-2xl bg-[#062015] border border-gold-500/30 shadow-2xl">
      <div className="w-full">
        <p className="text-xs text-ivory-200/60 mb-2 font-medium">Dealer {phase !== 'idle' && phase !== 'playing' ? `(${handValue(dealerHand)})` : ''}</p>
        <div className="flex gap-2 flex-wrap">
          {dealerHand.map((c, i) => <CardView key={i} card={c} hidden={i === 1 && phase === 'playing'} />)}
        </div>
      </div>
      <div className="w-full">
        <p className="text-xs text-gold-300 mb-2 font-medium">You {phase !== 'idle' ? `(${handValue(playerHand)})` : ''}</p>
        <div className="flex gap-2 flex-wrap">
          {playerHand.map((c, i) => <CardView key={i} card={c} />)}
        </div>
      </div>
      {message && <p className="text-sm text-gold-300 font-semibold">{message}</p>}
      <div className="flex gap-3">
        {phase === 'idle' && <button onClick={deal} disabled={coins < bet} className="btn-gold px-8 py-3 rounded-xl text-sm flex items-center gap-2 font-bold shadow-lg disabled:opacity-40"><Play className="h-4 w-4" /> Deal</button>}
        {phase === 'playing' && <><button onClick={hit} className="btn-gold px-7 py-3 rounded-xl text-sm font-bold shadow-md">Hit (+1)</button><button onClick={() => stand()} className="btn-ghost px-7 py-3 rounded-xl text-sm font-bold">Stand</button></>}
        {phase === 'done' && <button onClick={() => { setPhase('idle'); setPlayerHand([]); setDealerHand([]); setMessage(''); }} className="btn-ghost px-7 py-3 rounded-xl text-sm flex items-center gap-2"><RotateCcw className="h-4 w-4" /> New Hand</button>}
      </div>
    </div>
  );
}

function CasinoSlots({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const symbols = ['👑', '💎', '7️⃣', '⚓', '🌊', '🍒'];
  const [reels, setReels] = useState([0, 0, 0]);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState('');

  const spin = () => {
    if (spinning || coins < bet) return;
    setSpinning(true); setResult(''); playClick();
    let count = 0;
    const interval = setInterval(() => {
      setReels([Math.floor(Math.random() * 6), Math.floor(Math.random() * 6), Math.floor(Math.random() * 6)]);
      count++;
      if (count > 15) {
        clearInterval(interval);
        const final = [Math.floor(Math.random() * 6), Math.floor(Math.random() * 6), Math.floor(Math.random() * 6)];
        setReels(final); setSpinning(false);
        if (final[0] === final[1] && final[1] === final[2]) { setResult(`JACKPOT! Triple ${symbols[final[0]]} — 15× Payout!`); onWin(15); playSuccess(); }
        else if (final[0] === final[1] || final[1] === final[2] || final[0] === final[2]) { setResult('Double Match! 2.5× Payout.'); onWin(2.5); playScore(); }
        else { setResult('No match. Spin again!'); onLose(); playGameOver(); }
      }
    }, 80);
  };

  return (
    <div className="flex flex-col items-center gap-6 p-5 rounded-2xl bg-[#062015] border border-gold-500/30 shadow-2xl">
      <div className="flex gap-3">
        {reels.map((r, i) => (
          <div key={i} className="w-20 h-28 rounded-2xl glass-dark border-2 border-gold-400 flex items-center justify-center text-4xl shadow-inner overflow-hidden">
            <div className={spinning ? 'animate-bounce' : ''}>{symbols[r]}</div>
          </div>
        ))}
      </div>
      {result && <p className="text-sm text-gold-300 font-bold text-center">{result}</p>}
      <button onClick={spin} disabled={spinning || coins < bet} className="btn-gold px-10 py-3.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg disabled:opacity-40">
        {spinning ? <span className="animate-spin"><Circle className="h-4 w-4" /></span> : <Play className="h-4 w-4" />}
        {spinning ? 'SPINNING REELS...' : 'PULL LEVER'}
      </button>
      <p className="text-xs text-ivory-200/50 text-center">Triple Match = 15× · Pair = 2.5× · 100% Free entertainment</p>
    </div>
  );
}

function CasinoDice({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const [dice, setDice] = useState([1, 1]);
  const [rolling, setRolling] = useState(false);
  const [betType, setBetType] = useState<'low' | 'high' | 'seven' | null>(null);
  const [result, setResult] = useState('');

  const roll = () => {
    if (rolling || !betType || coins < bet) return;
    setRolling(true); setResult(''); playClick();
    let count = 0;
    const interval = setInterval(() => {
      setDice([Math.floor(Math.random() * 6) + 1, Math.floor(Math.random() * 6) + 1]);
      count++;
      if (count > 10) {
        clearInterval(interval);
        const d1 = Math.floor(Math.random() * 6) + 1;
        const d2 = Math.floor(Math.random() * 6) + 1;
        setDice([d1, d2]); setRolling(false);
        const total = d1 + d2;
        let won = false; let mult = 0;
        if (betType === 'low' && total >= 2 && total <= 6) { won = true; mult = 2; }
        else if (betType === 'high' && total >= 8 && total <= 12) { won = true; mult = 2; }
        else if (betType === 'seven' && total === 7) { won = true; mult = 5; }
        if (won) { setResult(`Rolled ${total}. You win ${mult}×!`); onWin(mult); playSuccess(); }
        else { setResult(`Rolled ${total}. You lose.`); onLose(); playGameOver(); }
      }
    }, 80);
  };

  const diceFaces = ['⚀','⚁','⚂','⚃','⚄','⚅'];

  return (
    <div className="flex flex-col items-center gap-6 p-5 rounded-2xl bg-[#062015] border border-gold-500/30 shadow-2xl">
      <div className="flex gap-4">
        {dice.map((d, i) => (
          <div key={i} className={`w-20 h-20 rounded-2xl glass-dark border-2 border-gold-400 flex items-center justify-center text-5xl text-gold-300 shadow-xl ${rolling ? 'animate-spin' : ''}`}>{diceFaces[d - 1]}</div>
        ))}
      </div>
      <div className="text-2xl font-display text-ivory-50 font-bold">Total: {dice[0] + dice[1]}</div>
      <div className="grid grid-cols-3 gap-2 w-full max-w-sm">
        {[{ type: 'low' as const, label: '2–6 LOW (2×)', color: 'bg-emerald-800' }, { type: 'seven' as const, label: 'LUCKY 7 (5×)', color: 'bg-amber-600' }, { type: 'high' as const, label: '8–12 HIGH (2×)', color: 'bg-emerald-800' }].map((b) => (
          <button key={b.type} onClick={() => { setBetType(b.type); playClick(); }} disabled={rolling}
            className={`${b.color} px-3 py-2.5 rounded-xl text-xs font-bold text-white transition-all border border-white/10 ${betType === b.type ? 'ring-2 ring-gold-400 scale-105 shadow-lg' : 'opacity-80'}`}>{b.label}</button>
        ))}
      </div>
      {result && <p className="text-sm text-gold-300 font-bold">{result}</p>}
      <button onClick={roll} disabled={rolling || !betType || coins < bet} className="btn-gold px-10 py-3.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg disabled:opacity-40">
        {rolling ? <span className="animate-spin"><Circle className="h-4 w-4" /></span> : <Play className="h-4 w-4" />}
        {rolling ? 'ROLLING CRAPS...' : 'ROLL THE BONES'}
      </button>
    </div>
  );
}

/* ===================== NEW 3D CASINO GAMES ===================== */

// 8. DEEP SEA PLINKO [3D DROP]
function CasinoPlinko({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const [dropping, setDropping] = useState(false);
  const [pearlPos, setPearlPos] = useState<{ x: number; y: number } | null>(null);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [lastWin, setLastWin] = useState<number | null>(null);

  const multipliers = [15, 5, 2, 0.5, 0.2, 0.5, 2, 5, 15];

  const dropPearl = () => {
    if (dropping || coins < bet) return;
    setDropping(true);
    setActiveSlot(null);
    setLastWin(null);
    playClick();

    let currentX = 4;
    let row = 0;

    const interval = setInterval(() => {
      row++;
      const dir = Math.random() > 0.5 ? 0.5 : -0.5;
      currentX = Math.max(0, Math.min(8, currentX + dir));
      setPearlPos({ x: currentX, y: row });
      playScore();

      if (row >= 6) {
        clearInterval(interval);
        const finalSlot = Math.round(currentX);
        const mult = multipliers[finalSlot];
        setActiveSlot(finalSlot);
        setDropping(false);
        setLastWin(mult);

        if (mult >= 1) {
          onWin(mult);
          playSuccess();
        } else {
          onLose();
          playGameOver();
        }
      }
    }, 180);
  };

  return (
    <div className="flex flex-col items-center gap-5 max-w-md mx-auto py-2 select-none">
      <div className="relative w-full max-w-[340px] h-[260px] glass-dark rounded-3xl p-4 border-2 border-cyan-400/40 shadow-[0_0_35px_rgba(6,182,212,0.25)] flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/40 via-transparent to-ocean-950 pointer-events-none" />

        <div className="relative z-10 flex flex-col justify-around h-[180px] pt-3">
          {[2, 3, 4, 5, 6, 7].map((numPegs, rIdx) => (
            <div key={rIdx} className="flex justify-center gap-6 sm:gap-7">
              {Array.from({ length: numPegs }).map((_, pIdx) => (
                <div
                  key={pIdx}
                  className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-amber-300 to-white shadow-[0_0_8px_rgba(252,211,77,0.9)] transition-transform duration-150"
                />
              ))}
            </div>
          ))}

          {pearlPos && (
            <div
              className="absolute w-6 h-6 rounded-full bg-gradient-to-tr from-white via-cyan-200 to-cyan-400 shadow-[0_0_18px_rgba(34,211,238,1)] border border-white transition-all duration-150 -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${(pearlPos.x / 8) * 80 + 10}%`,
                top: `${(pearlPos.y / 6) * 75 + 10}%`,
              }}
            />
          )}
        </div>

        <div className="relative z-10 grid grid-cols-9 gap-1 pt-2 border-t border-cyan-400/20">
          {multipliers.map((m, idx) => (
            <div
              key={idx}
              className={`p-1 text-center rounded-lg font-bold text-[9px] transition-all duration-300 ${
                activeSlot === idx
                  ? 'bg-gradient-to-t from-gold-500 to-amber-300 text-ocean-950 scale-125 shadow-[0_0_15px_rgba(252,211,77,1)]'
                  : m >= 5
                  ? 'bg-red-900/60 text-red-300 border border-red-500/40'
                  : m >= 1
                  ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-800/60 text-slate-400'
              }`}
            >
              {m}×
            </div>
          ))}
        </div>
      </div>

      {lastWin !== null && (
        <p className="text-sm font-bold text-gold-300 animate-bounce">
          {lastWin >= 1 ? `🎉 WON ${lastWin}X MULTIPLIER (+₹${Math.floor(bet * lastWin).toLocaleString('en-IN')})` : `💧 DROPPED IN ${lastWin}X TANK`}
        </p>
      )}

      <button
        onClick={dropPearl}
        disabled={dropping || coins < bet}
        className="btn-gold px-10 py-3.5 rounded-2xl text-xs sm:text-sm font-bold tracking-wider flex items-center gap-2 shadow-xl hover:scale-105 transition-all disabled:opacity-40 cursor-pointer"
      >
        <Gem className="h-4 w-4 text-ocean-950" />
        {dropping ? 'PEARL CASCADING...' : `DROP PEARL (🪙 ₹${bet.toLocaleString('en-IN')})`}
      </button>
    </div>
  );
}

// 9. ROYAL HORIZON WHEEL [3D SPIN]
function CasinoWheel({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winSector, setWinSector] = useState<string | null>(null);

  const sectors = [
    { label: '100X JACKPOT', mult: 100, color: '#eab308' },
    { label: '2X', mult: 2, color: '#0284c7' },
    { label: '5X', mult: 5, color: '#16a34a' },
    { label: '0.5X', mult: 0.5, color: '#475569' },
    { label: '20X VIP', mult: 20, color: '#dc2626' },
    { label: '3X', mult: 3, color: '#0d9488' },
    { label: '10X', mult: 10, color: '#9333ea' },
    { label: '1.5X', mult: 1.5, color: '#2563eb' },
    { label: '50X MEGA', mult: 50, color: '#f59e0b' },
    { label: '2X', mult: 2, color: '#059669' },
    { label: '0.2X', mult: 0.2, color: '#334155' },
    { label: '5X GOLD', mult: 5, color: '#d97706' },
  ];

  const spinWheel = () => {
    if (spinning || coins < bet) return;
    setSpinning(true);
    setWinSector(null);
    playClick();

    const selectedIdx = Math.floor(Math.random() * sectors.length);
    const sectorAngle = 360 / sectors.length;
    const extraSpins = 5 + Math.floor(Math.random() * 3);
    const finalRotation = rotation + extraSpins * 360 + (sectors.length - selectedIdx) * sectorAngle;

    setRotation(finalRotation);

    setTimeout(() => {
      setSpinning(false);
      const chosen = sectors[selectedIdx];
      setWinSector(chosen.label);

      if (chosen.mult >= 1) {
        onWin(chosen.mult);
        playSuccess();
      } else {
        onLose();
        playGameOver();
      }
    }, 4200);
  };

  return (
    <div className="flex flex-col items-center gap-5 max-w-md mx-auto py-2 select-none">
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
        <div className="absolute -top-3 z-30 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[18px] border-t-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,1)]" />
        <div className="absolute inset-0 rounded-full border-4 border-gold-400 shadow-[0_0_35px_rgba(220,178,74,0.4)] pointer-events-none" />

        <div
          className="w-full h-full rounded-full relative overflow-hidden transition-transform duration-[4200ms] ease-out shadow-2xl border-4 border-ocean-950"
          style={{
            transform: `rotate(${rotation}deg)`,
            background: 'conic-gradient(#eab308 0deg 30deg, #0284c7 30deg 60deg, #16a34a 60deg 90deg, #475569 90deg 120deg, #dc2626 120deg 150deg, #0d9488 150deg 180deg, #9333ea 180deg 210deg, #2563eb 210deg 240deg, #f59e0b 240deg 270deg, #059669 270deg 300deg, #334155 300deg 330deg, #d97706 330deg 360deg)',
          }}
        >
          {sectors.map((s, idx) => (
            <div
              key={idx}
              className="absolute top-0 left-1/2 -ml-5 w-10 h-1/2 origin-bottom flex flex-col items-center pt-2"
              style={{ transform: `rotate(${idx * 30 + 15}deg)` }}
            >
              <span className="text-[9px] font-extrabold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] tracking-tight">
                {s.mult}×
              </span>
            </div>
          ))}
        </div>

        <div className="absolute w-12 h-12 rounded-full glass-gold border-2 border-gold-300 shadow-xl flex items-center justify-center text-xs font-bold text-gold-200 z-20">
          👑
        </div>
      </div>

      {winSector && (
        <p className="text-sm font-bold text-gold-300 animate-bounce">
          🎊 LANDED ON: {winSector}
        </p>
      )}

      <button
        onClick={spinWheel}
        disabled={spinning || coins < bet}
        className="btn-gold px-10 py-3.5 rounded-2xl text-xs sm:text-sm font-bold tracking-wider flex items-center gap-2 shadow-xl hover:scale-105 transition-all disabled:opacity-40 cursor-pointer"
      >
        <Crown className="h-4 w-4 text-ocean-950" />
        {spinning ? 'SPINNING ROYAL WHEEL...' : `SPIN WHEEL (🪙 ₹${bet.toLocaleString('en-IN')})`}
      </button>
    </div>
  );
}

// 10. OCEAN CARD TOWER [3D HI-LO]
function CasinoHiLo({ coins, bet, onWin, onLose }: { coins: number; bet: number; onWin: (m: number) => void; onLose: () => void }) {
  const [currentCard, setCurrentCard] = useState<number>(7);
  const [streak, setStreak] = useState(0);
  const [inGame, setInGame] = useState(false);

  const cardValues = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const ladder = [1.3, 1.8, 2.6, 4.0, 6.5, 12.0, 25.0];

  const startGame = () => {
    if (coins < bet) return;
    const startVal = Math.floor(Math.random() * 11) + 2;
    setCurrentCard(startVal);
    setStreak(0);
    setInGame(true);
    playClick();
  };

  const guess = (choice: 'higher' | 'lower') => {
    if (!inGame) return;
    const nextVal = Math.floor(Math.random() * 13) + 1;
    const isCorrect = choice === 'higher' ? nextVal >= currentCard : nextVal <= currentCard;

    setCurrentCard(nextVal);

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      playScore();

      if (newStreak >= ladder.length) {
        onWin(ladder[ladder.length - 1]);
        setInGame(false);
        playSuccess();
      }
    } else {
      onLose();
      setInGame(false);
      playGameOver();
    }
  };

  const cashOut = () => {
    if (!inGame || streak === 0) return;
    const mult = ladder[streak - 1];
    onWin(mult);
    setInGame(false);
    playSuccess();
  };

  const currentMultiplier = streak > 0 ? ladder[streak - 1] : 1.0;

  return (
    <div className="flex flex-col items-center gap-5 max-w-md mx-auto py-2 select-none">
      <div className="flex items-center gap-1.5 w-full justify-between px-2">
        {ladder.map((m, idx) => (
          <div
            key={idx}
            className={`flex-1 py-1.5 rounded-lg text-center font-bold text-[10px] transition-all ${
              streak > idx
                ? 'bg-emerald-500 text-ocean-950 shadow-md font-extrabold'
                : streak === idx
                ? 'glass-gold border border-gold-400 text-gold-200 animate-pulse'
                : 'glass text-ivory-200/40'
            }`}
          >
            {m}×
          </div>
        ))}
      </div>

      <div className="relative w-32 h-44 glass-dark rounded-2xl border-2 border-gold-400 shadow-[0_15px_40px_rgba(220,178,74,0.3)] flex flex-col items-center justify-between p-3 bg-gradient-to-b from-ocean-950 via-slate-900 to-ocean-950 card-3d">
        <div className="w-full flex justify-between text-xs font-bold text-gold-300">
          <span>{cardValues[currentCard - 1]}</span>
          <span>♠</span>
        </div>
        <div className="text-3xl text-gold-300 font-display font-bold">
          {cardValues[currentCard - 1]}
        </div>
        <div className="w-full flex justify-between text-xs font-bold text-gold-300 rotate-180">
          <span>{cardValues[currentCard - 1]}</span>
          <span>♠</span>
        </div>
      </div>

      {inGame ? (
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => guess('higher')}
              className="btn-gold py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
            >
              ▲ HIGHER
            </button>
            <button
              onClick={() => guess('lower')}
              className="btn-gold py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
            >
              ▼ LOWER
            </button>
          </div>
          {streak > 0 && (
            <button
              onClick={cashOut}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-xs shadow-lg transition cursor-pointer"
            >
              💰 CASHOUT {currentMultiplier}× (₹{Math.floor(bet * currentMultiplier).toLocaleString('en-IN')})
            </button>
          )}
        </div>
      ) : (
        <button
          onClick={startGame}
          disabled={coins < bet}
          className="btn-gold px-10 py-3.5 rounded-2xl text-xs sm:text-sm font-bold tracking-wider shadow-xl hover:scale-105 transition cursor-pointer disabled:opacity-40"
        >
          START TOWER (🪙 ₹{bet.toLocaleString('en-IN')})
        </button>
      )}
    </div>
  );
}

/* ===================== CASINO GAME SHELL ===================== */

function CasinoGameShell({ game, onExit }: { game: CasinoGameInfo; onExit: () => void }) {
  const { coins, spendCoins, addCoins, recordGameScore } = useApp();
  const [bet, setBet] = useState(500);
  const [active, setActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [totalWon, setTotalWon] = useState(0);
  const [rounds, setRounds] = useState(0);

  const handleWin = (multiplier: number) => {
    const winAmount = Math.floor(bet * multiplier);
    addCoins(winAmount);
    setTotalWon(w => w + winAmount - bet);
    setRounds(r => r + 1);
  };

  const handleLose = () => {
    spendCoins(bet);
    setTotalWon(w => w - bet);
    setRounds(r => r + 1);
  };

  const startGame = () => {
    if (coins < bet) { playError(); return; }
    setActive(true); setGameOver(false); setTotalWon(0); setRounds(0); playClick();
  };

  const endGame = () => {
    setActive(false); setGameOver(true);
    recordGameScore(game.name, totalWon > 0 ? totalWon : rounds * 10);
  };

  return (
    <div className="fixed inset-0 z-[180] flex items-center justify-center p-4 bg-ocean-950/95 backdrop-blur-xl">
      <div className="relative w-full max-w-2xl glass-dark rounded-3xl overflow-hidden max-h-[92vh] overflow-y-auto border border-gold-500/40 shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-white/5 sticky top-0 glass-dark z-10">
          <div className="flex items-center gap-3">
            <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center text-white shadow-lg`}>
              <Gem className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg text-ivory-50 font-bold">{game.name}</h3>
              <p className="text-[10px] text-ivory-200/50">{game.description}</p>
            </div>
          </div>
          <button onClick={onExit} className="text-ivory-200/60 hover:text-ivory-50 transition text-sm glass rounded-full px-3 py-1">Exit</button>
        </div>
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-white/5 bg-ocean-950/40">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 glass-gold rounded-full px-3 py-1">
              <Coins className="h-4 w-4 text-gold-300" />
              <span className="text-sm font-bold text-gold-200">{coins.toLocaleString('en-IN')} Coins</span>
            </div>
            {active && (<><span className="text-xs text-ivory-200/40">|</span><span className="text-xs text-ivory-200/60 font-medium">Rounds: {rounds}</span><span className="text-xs text-ivory-200/40">|</span><span className={`text-xs font-bold ${totalWon >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{totalWon >= 0 ? '+' : ''}{totalWon.toLocaleString('en-IN')} coins</span></>)}
          </div>
        </div>
        <div className="p-4 sm:p-6 min-h-[300px]">
          {!active && !gameOver && (
            <div className="flex flex-col items-center gap-5 py-6">
              <div className="w-full">
                <label className="block text-xs tracking-widest text-gold-300 mb-3 text-center font-semibold">SELECT YOUR CHIP BET (DUMMY COINS)</label>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  {[100, 500, 1000, 2500, 5000, 25000].map((b) => (
                    <button
                      key={b}
                      onClick={() => { setBet(b); playClick(); }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                        bet === b
                          ? 'btn-gold scale-105 shadow-gold-500/30'
                          : 'glass text-ivory-200/60 hover:text-ivory-50'
                      }`}
                    >
                      🪙 ₹{b.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={startGame} className="btn-gold px-10 py-4 rounded-xl text-sm font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform"><Play className="h-4 w-4" /> Start Playing Table</button>
              <p className="text-[10px] text-ivory-200/40 text-center max-w-xs">Play with Ocean Coins — 100% fictional in-game points. No real money involved.</p>
            </div>
          )}
          {active && (
            <div className="mb-4 flex items-center justify-between px-1">
              <div className="flex items-center gap-2"><span className="text-xs text-ivory-200/60">Current Bet:</span><span className="text-sm font-bold text-gold-300">{bet.toLocaleString('en-IN')} coins</span></div>
              <button onClick={endGame} className="text-xs text-ivory-200/60 hover:text-gold-300 transition">End Table Session →</button>
            </div>
          )}
          {active && game.id === 'casino-mines' && <CasinoMines coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-crash' && <CasinoCrash coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-monte' && <CasinoMonte coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-plinko' && <CasinoPlinko coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-wheel' && <CasinoWheel coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-hilo' && <CasinoHiLo coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-roulette' && <CasinoRoulette coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-blackjack' && <CasinoBlackjack coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-slots' && <CasinoSlots coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {active && game.id === 'casino-dice' && <CasinoDice coins={coins} bet={bet} onWin={handleWin} onLose={handleLose} />}
          {gameOver && (
            <div className="text-center py-8">
              <Trophy className="h-12 w-12 text-gold-400 mx-auto mb-4" />
              <h3 className="font-display text-3xl text-ivory-50 mb-2">Session Complete</h3>
              <p className="text-sm text-ivory-200/60 mb-1">Rounds played: {rounds}</p>
              <p className={`text-xl font-bold mb-4 ${totalWon >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{totalWon >= 0 ? 'Won' : 'Lost'}: {Math.abs(totalWon).toLocaleString('en-IN')} Ocean Coins</p>
              <div className="flex gap-3 justify-center">
                <button onClick={startGame} className="btn-gold px-7 py-3 rounded-xl text-sm flex items-center gap-2 font-bold"><RotateCcw className="h-4 w-4" /> Play Again</button>
                <button onClick={onExit} className="btn-ghost px-7 py-3 rounded-xl text-sm font-bold">Back to Floor</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===================== CASINO COIN VAULT COMPONENT ===================== */

function CasinoCoinVaultSection() {
  const { coins, addCoins } = useApp();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState<string>('50000');
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<number | null>(null);

  const triggerTopUp = (amount: number, label: string) => {
    addCoins(amount);
    playSuccess();
    setToastMessage(`✨ Added +${amount.toLocaleString('en-IN')} ${label}! New Balance: ₹${(coins + amount).toLocaleString('en-IN')}`);
    setTimeout(() => setToastMessage(null), 3800);
  };

  const handleCustomRefill = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(customAmount.replace(/[^0-9]/g, ''), 10);
    if (parsed && parsed > 0) {
      triggerTopUp(parsed, 'Custom Stash');
    }
  };

  const spinLuckyWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSpinResult(null);
    playClick();

    const rewards = [5000, 15000, 50000, 100000, 25000, 75000];
    const won = rewards[Math.floor(Math.random() * rewards.length)];

    setTimeout(() => {
      setIsSpinning(false);
      setSpinResult(won);
      triggerTopUp(won, 'Lucky Wheel Jackpot');
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto mb-16" data-reveal>
      <div className="glass-gold rounded-3xl p-6 sm:p-8 border-2 border-gold-400/50 shadow-[0_20px_60px_rgba(220,178,74,0.18)] relative overflow-hidden">
        {/* Ambient gold glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Live Top-Up Notification Toast */}
        {toastMessage && (
          <div className="mb-4 glass-dark border border-gold-400/60 rounded-2xl p-3.5 text-center text-xs font-bold text-gold-200 animate-slide-up shadow-xl flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4 text-gold-300 animate-spin" />
            <span>{toastMessage}</span>
          </div>
        )}

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-6 border-b border-gold-400/20">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1 mb-2 border border-gold-400/30">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-300" />
              <span className="text-[10px] tracking-widest text-gold-300 font-semibold uppercase">100% FREE DUMMY COINS DISPENSARY</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl text-ivory-50 font-bold">
              The Casino Coin Vault &amp; Cashier
            </h3>
            <p className="text-xs text-ivory-200/60 mt-1 max-w-md">
              Free dummy coins for all tables. Click any pack or spin the lucky wheel to instantly fill your balance with zero real-money risk!
            </p>
          </div>

          {/* Live Coin Balance Display */}
          <div className="glass-dark rounded-2xl px-6 py-4 border-2 border-gold-400/50 flex items-center gap-4 shadow-2xl bg-ocean-950/80">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400 via-amber-500 to-yellow-600 flex items-center justify-center text-ocean-950 shadow-[0_0_20px_rgba(220,178,74,0.6)] animate-pulse">
              <Coins className="h-7 w-7" />
            </div>
            <div>
              <span className="text-[10px] tracking-widest text-gold-300 uppercase font-semibold">YOUR VAULT BALANCE</span>
              <div className="text-2xl sm:text-3xl font-display font-black text-ivory-50">
                ₹{coins.toLocaleString('en-IN')} <span className="text-xs font-bold text-gold-300">Coins</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Instant Top-Up Tier Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6">
          {/* Daily Free Refill (+5,000) */}
          <button
            type="button"
            onClick={() => triggerTopUp(5000, 'Daily Refill')}
            className="group glass rounded-2xl p-4 border border-emerald-400/40 hover:border-emerald-300 transition-all text-left flex flex-col justify-between hover:scale-[1.03] active:scale-95 bg-emerald-950/30 shadow-lg cursor-pointer"
          >
            <div>
              <span className="text-[9px] font-black tracking-wider text-emerald-300 uppercase bg-emerald-900/60 border border-emerald-500/30 px-2 py-0.5 rounded-md">FREE DAILY BONUS</span>
              <h4 className="font-display text-xl text-ivory-50 mt-2 font-bold group-hover:text-emerald-300 transition-colors">+5,000 Coins</h4>
              <p className="text-[11px] text-ivory-200/60 mt-0.5">Instant 1-click reload</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-emerald-300 font-bold pt-2 border-t border-emerald-500/20">
              <span>REFILL NOW</span>
              <Sparkles className="h-4 w-4 group-hover:rotate-45 transition-transform" />
            </div>
          </button>

          {/* Starter Pack (+1,000) */}
          <button
            type="button"
            onClick={() => triggerTopUp(1000, 'Starter Pack')}
            className="group glass rounded-2xl p-4 border border-gold-400/30 hover:border-gold-300 transition-all text-left flex flex-col justify-between hover:scale-[1.03] active:scale-95 shadow-lg cursor-pointer"
          >
            <div>
              <span className="text-[9px] font-black tracking-wider text-gold-300 uppercase bg-gold-900/40 border border-gold-500/30 px-2 py-0.5 rounded-md">STARTER CHIPS</span>
              <h4 className="font-display text-xl text-ivory-50 mt-2 font-bold group-hover:text-gold-300 transition-colors">+1,000 Coins</h4>
              <p className="text-[11px] text-ivory-200/60 mt-0.5">Casual table testing</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-gold-300 font-bold pt-2 border-t border-white/5">
              <span>ADD TO VAULT</span>
              <Plus className="h-4 w-4 group-hover:scale-125 transition-transform" />
            </div>
          </button>

          {/* High Roller Pack (+25,000) */}
          <button
            type="button"
            onClick={() => triggerTopUp(25000, 'High Roller Pack')}
            className="group glass rounded-2xl p-4 border border-amber-400/40 hover:border-amber-300 transition-all text-left flex flex-col justify-between hover:scale-[1.03] active:scale-95 bg-amber-950/20 shadow-xl cursor-pointer"
          >
            <div>
              <span className="text-[9px] font-black tracking-wider text-amber-300 uppercase bg-amber-900/60 border border-amber-500/30 px-2 py-0.5 rounded-md">HIGH ROLLER VIP</span>
              <h4 className="font-display text-xl text-ivory-50 mt-2 font-bold group-hover:text-amber-300 transition-colors">+25,000 Coins</h4>
              <p className="text-[11px] text-ivory-200/60 mt-0.5">For Mines &amp; Crash bets</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-amber-300 font-bold pt-2 border-t border-amber-500/20">
              <span>ADD TO VAULT</span>
              <Crown className="h-4 w-4 group-hover:scale-125 transition-transform" />
            </div>
          </button>

          {/* Royal Jackpot Stash (+100,000) */}
          <button
            type="button"
            onClick={() => triggerTopUp(100000, 'Royal Whale Stash')}
            className="group glass-gold rounded-2xl p-4 border-2 border-gold-400 hover:border-ivory-100 transition-all text-left flex flex-col justify-between hover:scale-[1.03] active:scale-95 shadow-[0_0_25px_rgba(220,178,74,0.35)] cursor-pointer"
          >
            <div>
              <span className="text-[9px] font-black tracking-wider text-ocean-950 uppercase bg-gold-300 px-2 py-0.5 rounded-md">ROYAL WHALE</span>
              <h4 className="font-display text-xl text-ivory-50 mt-2 font-bold group-hover:text-gold-200 transition-colors">+100,000 Coins</h4>
              <p className="text-[11px] text-ivory-200/70 mt-0.5">Maximum VIP table limits</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-gold-200 font-bold pt-2 border-t border-gold-400/30">
              <span>UNLIMITED REFILL</span>
              <Gem className="h-4 w-4 group-hover:rotate-12 transition-transform" />
            </div>
          </button>
        </div>

        {/* Lucky Spin Wheel & Custom Amount Top-Up Row */}
        <div className="mt-6 pt-5 border-t border-gold-400/20 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Spin for Free Coins Wheel */}
          <div className="glass-dark rounded-2xl p-4 border border-gold-400/30 flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] text-gold-300 uppercase font-semibold">LUCKY CASHIER WHEEL</span>
              <h5 className="font-display text-sm text-ivory-50 font-bold">Spin for Free Bonus</h5>
              <p className="text-[10px] text-ivory-200/50">Win 5,000 to 100,000 coins</p>
            </div>
            <button
              type="button"
              onClick={spinLuckyWheel}
              disabled={isSpinning}
              className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md disabled:opacity-40"
            >
              {isSpinning ? <span className="animate-spin"><Circle className="h-3.5 w-3.5" /></span> : <Sparkles className="h-3.5 w-3.5" />}
              {isSpinning ? 'SPINNING...' : 'SPIN WHEEL'}
            </button>
          </div>

          {/* Custom Amount Refill */}
          <form onSubmit={handleCustomRefill} className="glass-dark rounded-2xl p-4 border border-gold-400/30 flex items-center gap-2">
            <div className="flex-1 min-w-0">
              <label className="block text-[9px] text-ivory-200/50 uppercase tracking-widest mb-0.5">CUSTOM DUMMY AMOUNT</label>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                min="100"
                max="10000000"
                className="w-full bg-transparent text-sm font-bold text-gold-300 outline-none placeholder-ivory-200/30"
                placeholder="e.g. 50000"
              />
            </div>
            <button
              type="submit"
              className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1 whitespace-nowrap shadow-md"
            >
              <Plus className="h-3.5 w-3.5" />
              Fill Vault
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ===================== OCEAN GAMES SHELL WRAPPER ===================== */

function OceanGameWrapper({ game, onExit }: { game: GameInfo; onExit: () => void }) {
  const props = { game, onExit, duration: 30 };
  switch (game.id) {
    case 'reflex-grid': return <GameShell {...props}>{(p) => <ReflexGrid {...p} />}</GameShell>;
    case 'memory-flip': return <GameShell {...props} duration={40}>{(p) => <MemoryFlip {...p} />}</GameShell>;
    case 'reaction-rush': return <GameShell {...props}>{(p) => <ReactionRush {...p} />}</GameShell>;
    case 'target-lock': return <GameShell {...props}>{(p) => <TargetLock {...p} />}</GameShell>;
    case 'path-finder': return <GameShell {...props}>{(p) => <PathFinder {...p} />}</GameShell>;
    case 'number-blast': return <GameShell {...props}>{(p) => <NumberBlast {...p} />}</GameShell>;
    case 'perfect-timing': return <GameShell {...props}>{(p) => <PerfectTiming {...p} />}</GameShell>;
    case 'light-sequence': return <GameShell {...props} duration={60}>{(p) => <LightSequence {...p} />}</GameShell>;
    default: return null;
  }
}

/* ===================== GOA LOCATION SECTION ===================== */

function GoaLocation() {
  const travelIcons: Record<string, typeof Plane> = { airport: Plane, railway: Train, road: Car, transport: Navigation };

  return (
    <div className="max-w-7xl mx-auto mb-20">
      <div className="text-center mb-10" data-reveal>
        <p className="text-xs tracking-[0.4em] text-gold-300 mb-3">OUR HOME</p>
        <h3 className="font-display text-3xl font-light text-ivory-50 sm:text-4xl">
          HEAVEN in Goa, India
        </h3>
        <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      </div>

      {/* Location hero with clickable map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Image */}
        <div className="glass rounded-2xl overflow-hidden group" data-reveal data-zoom>
          <div className="relative h-64 lg:h-full">
            <img src={IMG.goaBeach} alt="Mandrem Beach, Goa" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-gold-300" />
                <span className="text-xs tracking-widest text-gold-300">MANDREM BEACH, GOA</span>
              </div>
              <h4 className="font-display text-2xl text-ivory-50">The Ocean Heaven</h4>
              <p className="text-sm text-ivory-200/60 mt-1">{locationInfo.address}</p>
            </div>
          </div>
        </div>

        {/* Map embed + clickable link */}
        <div className="glass rounded-2xl overflow-hidden" data-reveal data-rotate>
          <div className="relative h-64 lg:h-full">
            <iframe
              src={locationInfo.embedUrl}
              className="w-full h-full min-h-[256px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ocean Heaven Location — Goa, India"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-ocean-950/90 to-transparent">
              <a
                href={locationInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick()}
                className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs"
              >
                <Navigation className="h-3.5 w-3.5" />
                View on Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="glass rounded-2xl p-6 mb-6" data-reveal data-blur>
        <p className="text-sm text-ivory-200/70 leading-relaxed">{locationInfo.description}</p>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6" data-reveal>
        {locationInfo.highlights.map((h, i) => (
          <div key={i} className="glass rounded-xl p-4 flex items-start gap-3">
            <span className="text-gold-400 mt-0.5">✦</span>
            <p className="text-sm text-ivory-200/70">{h}</p>
          </div>
        ))}
      </div>

      {/* Travel info */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6" data-reveal>
        {locationInfo.travelInfo.map((t, i) => {
          const Icon = i === 0 ? Plane : i === 1 ? Train : i === 2 ? Car : Navigation;
          return (
            <div key={i} className="glass rounded-xl p-4 text-center">
              <Icon className="h-6 w-6 text-gold-400 mx-auto mb-2" />
              <p className="text-[10px] tracking-widest text-ivory-200/50 mb-1">{t.label.toUpperCase()}</p>
              <p className="text-xs text-ivory-50">{t.value}</p>
            </div>
          );
        })}
      </div>

      {/* Contact */}
      <div className="glass-gold rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-around gap-4" data-reveal>
        <a href={`tel:${locationInfo.phone}`} className="flex items-center gap-2 text-sm text-ivory-50 hover:text-gold-300 transition">
          <Phone className="h-4 w-4 text-gold-300" /> {locationInfo.phone}
        </a>
        <a href={`mailto:${locationInfo.email}`} className="flex items-center gap-2 text-sm text-ivory-50 hover:text-gold-300 transition">
          <Mail className="h-4 w-4 text-gold-300" /> {locationInfo.email}
        </a>
        <a href={locationInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-ivory-50 hover:text-gold-300 transition">
          <MapPin className="h-4 w-4 text-gold-300" /> {locationInfo.coordinates.lat}, {locationInfo.coordinates.lng}
        </a>
      </div>
    </div>
  );
}

/* ===================== BOOKING PACKAGES SECTION ===================== */

function BookingPackages() {
  const { logActivity } = useApp();
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [guests, setGuests] = useState(2);

  return (
    <div className="max-w-7xl mx-auto mb-20">
      <div className="text-center mb-10" data-reveal>
        <p className="text-xs tracking-[0.4em] text-gold-300 mb-3">RESERVATIONS</p>
        <h3 className="font-display text-3xl font-light text-ivory-50 sm:text-4xl">
          Booking & Packages
        </h3>
        <p className="mt-4 text-ivory-200/50 max-w-xl mx-auto">
          Choose from our curated experiences and reserve your stay at HEAVEN, Goa.
        </p>
        <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      </div>

      {/* Package cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {bookingPackages.map((pkg) => (
          <div
            key={pkg.id}
            className={`glass rounded-2xl overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.02] ${
              selectedPackage === pkg.id ? 'ring-2 ring-gold-400' : pkg.featured ? 'border border-gold-400/30' : ''
            }`}
            data-reveal
            data-rotate
            onClick={() => { setSelectedPackage(pkg.id); playClick(); logActivity(`Selected ${pkg.name} package`); }}
          >
            {pkg.featured && (
              <div className="bg-gradient-to-r from-gold-500 to-gold-700 text-center py-1.5">
                <span className="text-[10px] tracking-widest text-ocean-950 font-bold">MOST POPULAR</span>
              </div>
            )}
            <div className="relative h-40 overflow-hidden">
              <img src={pkg.image} alt={pkg.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/90 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <h4 className="font-display text-xl text-ivory-50">{pkg.name}</h4>
                <p className="text-[10px] text-gold-300 mt-0.5">{pkg.duration} · {pkg.guests}</p>
              </div>
            </div>
            <div className="p-5">
              <p className="text-xs text-ivory-200/50 mb-4 line-clamp-2">{pkg.description}</p>
              <div className="space-y-1.5 mb-4">
                {pkg.features.map((f, i) => (
                  <div key={i} className="text-[11px] text-ivory-200/60 flex items-start gap-1.5">
                    <span className="text-gold-400 mt-0.5">•</span>{f}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <div>
                  <span className="text-2xl font-display text-gold-300">{formatINR(pkg.price)}</span>
                  <span className="text-[10px] text-ivory-200/40 ml-1">total</span>
                </div>
                <span className={`text-[10px] tracking-widest ${selectedPackage === pkg.id ? 'text-gold-300' : 'text-ivory-200/40'}`}>
                  {selectedPackage === pkg.id ? 'SELECTED ✓' : 'SELECT →'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking form */}
      <div className="glass rounded-2xl p-6" data-reveal data-blur>
        <h4 className="font-display text-xl text-ivory-50 mb-6 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-gold-300" /> Reservation Details
        </h4>

        {/* Available dates */}
        <div className="mb-6">
          <label className="block text-xs tracking-widest text-ivory-200/60 mb-3">AVAILABLE DATES</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {availableDates.map((month) =>
              month.dates.map((date) => (
                <button
                  key={date}
                  onClick={() => { setSelectedDate(date); playClick(); }}
                  className={`px-3 py-2.5 rounded-lg text-xs transition ${selectedDate === date ? 'btn-gold' : 'glass text-ivory-200/60 hover:text-ivory-50'}`}
                >
                  <div className="text-[9px] text-ivory-200/40 mb-0.5">{month.month.replace(' 2026', '')}</div>
                  {date}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Guests */}
        <div className="mb-6">
          <label className="block text-xs tracking-widest text-ivory-200/60 mb-3">GUESTS</label>
          <div className="flex items-center gap-4">
            <button onClick={() => { if (guests > 1) { setGuests(guests - 1); playClick(); } }} className="glass w-10 h-10 rounded-lg flex items-center justify-center text-ivory-50 hover:text-gold-300 transition">−</button>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-gold-300" />
              <span className="text-lg font-display text-ivory-50">{guests}</span>
              <span className="text-xs text-ivory-200/40">{guests === 1 ? 'Guest' : 'Guests'}</span>
            </div>
            <button onClick={() => { if (guests < 6) { setGuests(guests + 1); playClick(); } }} className="glass w-10 h-10 rounded-lg flex items-center justify-center text-ivory-50 hover:text-gold-300 transition">+</button>
          </div>
        </div>

        {/* Summary */}
        <div className="glass-dark rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-ivory-200/60">Package</span>
            <span className="text-ivory-50">{selectedPackage ? bookingPackages.find(p => p.id === selectedPackage)?.name : 'Not selected'}</span>
          </div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-ivory-200/60">Date</span>
            <span className="text-ivory-50">{selectedDate || 'Not selected'}</span>
          </div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-ivory-200/60">Guests</span>
            <span className="text-ivory-50">{guests}</span>
          </div>
          {selectedPackage && (
            <div className="flex items-center justify-between text-sm pt-3 mt-3 border-t border-white/5">
              <span className="text-gold-300">Estimated Total</span>
              <span className="text-xl font-display text-gold-300">{formatINR(bookingPackages.find(p => p.id === selectedPackage)!.price)}</span>
            </div>
          )}
        </div>

        <button
          onClick={() => { if (selectedPackage && selectedDate) { playSuccess(); logActivity(`Reserved ${bookingPackages.find(p => p.id === selectedPackage)!.name} for ${selectedDate}`); } else playError(); }}
          disabled={!selectedPackage || !selectedDate}
          className="btn-gold w-full py-4 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Package className="h-4 w-4" />
          Confirm Reservation
          <ArrowRight className="h-4 w-4" />
        </button>
        {!selectedPackage && <p className="text-[10px] text-ivory-200/40 text-center mt-3">Select a package and date to confirm your reservation</p>}
      </div>
    </div>
  );
}

/* ===================== MAIN CASINO & GAMES SECTION ===================== */

export default function Casino() {
  const { coins, gameScores, unlockAchievement } = useApp();
  const [activeCasinoGame, setActiveCasinoGame] = useState<CasinoGameInfo | null>(null);
  const [activeOceanGame, setActiveOceanGame] = useState<GameInfo | null>(null);
  const [expandedTable, setExpandedTable] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'casino' | 'arcade'>('casino');

  const handlePlayOceanGame = (game: GameInfo) => {
    setActiveOceanGame(game);
    playClick();
    unlockAchievement('gamer');
  };

  return (
    <>
      <SectionWrapper id="casino" className="py-16 md:py-20 px-4">
        {/* Hero */}
        <div className="text-center mb-8 md:mb-10" data-reveal>
          <p className="text-xs tracking-[0.4em] text-gold-300 mb-3 font-semibold uppercase">ROYAL GAMING &amp; HIGH-STAKES SALONS</p>
          <h2 className="fluid-title font-display font-light text-ivory-50 text-shadow-gold">
            Casino &amp; Games
          </h2>
          <p className="mt-3 text-ivory-200/60 max-w-2xl mx-auto text-xs sm:text-sm">{casinoInfo.description}</p>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
        </div>

        {/* Seasonal Festival Casino High-Roller Offer */}
        <div className="max-w-7xl mx-auto mb-8 glass-gold rounded-2xl p-4 sm:p-5 border-2 border-gold-400/50 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl" data-reveal>
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 text-xl text-gold-300">
              🎰
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-gold-200 uppercase tracking-wide">
                ✨ ROYAL FESTIVAL CASINO REWARD: 5,000 BONUS COINS
              </p>
              <p className="text-[11px] sm:text-xs text-ivory-200/80">
                Claim 5,000 Bonus Ocean Coins on all vault refills + 2X Jackpot Multipliers across Ocean Mines, Crash &amp; Monte tables this festive season!
              </p>
            </div>
          </div>
          <div className="glass px-4 py-2 rounded-xl text-gold-300 font-bold text-xs uppercase tracking-wider whitespace-nowrap border border-gold-400/40">
            FESTIVAL 2X MULTIPLIER ACTIVE
          </div>
        </div>

        {/* Casino hero image */}
        <div className="max-w-7xl mx-auto mb-10 md:mb-12" data-reveal data-zoom>
          <div className="glass rounded-2xl overflow-hidden relative h-48 sm:h-64 md:h-80">
            <img src={IMG.casinoMain} alt="Ocean Heaven Casino" loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
              <h3 className="font-display text-2xl md:text-3xl text-ivory-50 mb-1 md:mb-2">{casinoInfo.name}</h3>
              <p className="text-xs md:text-sm text-gold-300 italic">{casinoInfo.tagline}</p>
            </div>
          </div>
        </div>

        {/* Info bar */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-12 md:mb-16" data-reveal>
          <div className="glass rounded-xl p-4 flex items-start gap-3">
            <Clock className="h-5 w-5 text-gold-400 mt-0.5 flex-shrink-0" />
            <div><p className="text-xs tracking-widest text-ivory-200/60 mb-1">OPENING HOURS</p><p className="text-sm text-ivory-50">{casinoInfo.hours}</p></div>
          </div>
          <div className="glass rounded-xl p-4 flex items-start gap-3">
            <Shirt className="h-5 w-5 text-gold-400 mt-0.5 flex-shrink-0" />
            <div><p className="text-xs tracking-widest text-ivory-200/60 mb-1">DRESS CODE</p><p className="text-sm text-ivory-50">{casinoInfo.dressCode}</p></div>
          </div>
          <div className="glass rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-gold-400 mt-0.5 flex-shrink-0" />
            <div><p className="text-xs tracking-widest text-ivory-200/60 mb-1">AGE & ENTRY</p><p className="text-sm text-ivory-50">{casinoInfo.ageLimit}</p></div>
          </div>
        </div>

        {/* Table games */}
        <div className="max-w-7xl mx-auto mb-12 md:mb-16">
          <h3 className="font-display text-xl md:text-2xl text-ivory-50 mb-6 md:mb-8 text-center" data-reveal>
            Table Games & Gaming Options
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {casinoTables.map((table) => {
              const Icon = casinoIconMap[table.icon] || Circle;
              const expanded = expandedTable === table.id;
              return (
                <div key={table.id} className="glass rounded-2xl overflow-hidden group" data-reveal data-rotate>
                  <div className="relative h-40 overflow-hidden">
                    <img src={table.image} alt={table.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 to-transparent" />
                    <div className="absolute top-3 left-3 glass rounded-full p-2"><Icon className="h-4 w-4 text-gold-300" /></div>
                    <div className="absolute top-3 right-3 glass rounded-full px-3 py-1 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-gold-300" /><span className="text-[10px] text-ivory-200">{table.hours}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-display text-lg text-ivory-50 mb-1">{table.name}</h4>
                    <p className="text-xs text-ivory-200/50 mb-3 line-clamp-2">{table.description}</p>
                    <div className="flex justify-between items-center mb-3 text-xs">
                      <span className="text-ivory-200/60">Min: <span className="text-gold-300">{formatINR(table.minBet)}</span></span>
                      <span className="text-ivory-200/60">Max: <span className="text-gold-300">{formatINR(table.maxBet)}</span></span>
                    </div>
                    <button onClick={() => { setExpandedTable(expanded ? null : table.id); playClick(); }} className="btn-ghost w-full py-2 rounded-lg text-xs flex items-center justify-center gap-1.5">
                      {expanded ? <><ChevronUp className="h-3.5 w-3.5" /> Hide Rules</> : <><ChevronDown className="h-3.5 w-3.5" /> View Rules</>}
                    </button>
                    {expanded && (
                      <div className="mt-3 glass rounded-xl p-3 space-y-1.5">
                        {table.rules.map((rule, i) => (<div key={i} className="text-[11px] text-ivory-200/60 flex items-start gap-1.5"><span className="text-gold-400 mt-0.5">•</span>{rule}</div>))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===================== CASINO COIN VAULT & CASHIER ===================== */}
        <CasinoCoinVaultSection />

        {/* Tabs: Casino Games / Ocean Arcade */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex items-center justify-center gap-3 mb-8" data-reveal>
            <button onClick={() => { setActiveTab('casino'); playClick(); }} className={`px-7 py-3 rounded-2xl text-xs tracking-widest font-bold transition-all shadow-md ${activeTab === 'casino' ? 'btn-gold shadow-gold-500/20 scale-105' : 'glass text-ivory-200/60 hover:text-ivory-50'}`}>
              CASINO TABLE GAMES (7)
            </button>
            <button onClick={() => { setActiveTab('arcade'); playClick(); }} className={`px-7 py-3 rounded-2xl text-xs tracking-widest font-bold transition-all shadow-md ${activeTab === 'arcade' ? 'btn-gold shadow-gold-500/20 scale-105' : 'glass text-ivory-200/60 hover:text-ivory-50'}`}>
              OCEAN ARCADE SKILL (8)
            </button>
          </div>

          {/* Casino playable games */}
          {activeTab === 'casino' && (
            <div>
              <p className="text-center text-sm text-ivory-200/60 mb-8 max-w-xl mx-auto" data-reveal>
                Play with Ocean Coins — fictional in-game points with zero real-world cost. Test your nerve in high-risk games or classic VIP tables!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {casinoGames.map((game) => (
                  <div
                    key={game.id}
                    className="glass rounded-3xl p-5 group cursor-pointer transition-all duration-500 hover:scale-[1.03] hover:border-gold-400/50 hover:shadow-[0_10px_30px_rgba(220,178,74,0.15)] flex flex-col justify-between border border-white/10"
                    data-reveal
                    data-rotate
                    onClick={() => { setActiveCasinoGame(game); playClick(); }}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`inline-flex rounded-2xl p-3.5 bg-gradient-to-br ${game.color} group-hover:scale-110 transition-transform shadow-lg text-white`}>
                          {game.id === 'casino-mines' && <Bomb className="h-6 w-6" />}
                          {game.id === 'casino-crash' && <Rocket className="h-6 w-6" />}
                          {game.id === 'casino-monte' && <Eye className="h-6 w-6" />}
                          {game.id === 'casino-roulette' && <Circle className="h-6 w-6" />}
                          {game.id === 'casino-blackjack' && <Spade className="h-6 w-6" />}
                          {game.id === 'casino-slots' && <Cherry className="h-6 w-6" />}
                          {game.id === 'casino-dice' && <Dice5 className="h-6 w-6" />}
                        </div>
                        {game.name.includes('[HARD]') && (
                          <span className="text-[9px] font-extrabold tracking-wider text-red-400 bg-red-950/60 border border-red-500/40 px-2 py-0.5 rounded-full animate-pulse">
                            HIGH RISK
                          </span>
                        )}
                        {game.name.includes('[TRICKY]') && (
                          <span className="text-[9px] font-extrabold tracking-wider text-purple-300 bg-purple-950/60 border border-purple-500/40 px-2 py-0.5 rounded-full">
                            TRAP GAME
                          </span>
                        )}
                      </div>
                      <h4 className="font-display text-lg text-ivory-50 font-bold mb-1 group-hover:text-gold-300 transition-colors">
                        {game.name}
                      </h4>
                      <p className="text-xs text-ivory-200/50 mb-4">{game.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <span className="text-[10px] font-medium text-gold-300">Free Dummy Chips</span>
                      <span className="text-xs font-bold text-gold-300 tracking-wider group-hover:text-gold-200 flex items-center gap-1">
                        PLAY TABLE →
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ocean arcade games */}
          {activeTab === 'arcade' && (
            <div>
              <p className="text-center text-sm text-ivory-200/50 mb-8 max-w-xl mx-auto" data-reveal>
                Play for fun. Earn Ocean Coins. Challenge your personal best across our collection of skill-based arcade games.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {gamesList.map((game) => {
                  const Icon = gameIconMap[game.icon] || Grid3x3;
                  const best = gameScores[game.name]?.best || 0;
                  return (
                    <div key={game.id} className="glass rounded-2xl p-4 sm:p-5 group cursor-pointer transition-all duration-500 hover:scale-[1.03] hover:border-gold-400/30" data-reveal data-rotate onClick={() => handlePlayOceanGame(game)}>
                      <div className={`inline-flex rounded-xl p-3 mb-3 bg-gradient-to-br ${game.color} group-hover:scale-110 transition-transform`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-display text-lg text-ivory-50 mb-1">{game.name}</h3>
                      <p className="text-[10px] text-ivory-200/40 mb-3 line-clamp-2">{game.description}</p>
                      <div className="flex items-center justify-between">
                        {best > 0 ? (<div className="flex items-center gap-1"><Trophy className="h-3 w-3 text-gold-400" /><span className="text-[10px] text-gold-300">Best: {best}</span></div>) : (<span className="text-[10px] text-ivory-200/30">No score yet</span>)}
                        <span className="text-[10px] text-gold-300 tracking-widest group-hover:text-gold-200">PLAY →</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Responsible gaming */}
        <div className="max-w-3xl mx-auto mb-20" data-reveal>
          <div className="glass-gold rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Info className="h-5 w-5 text-gold-300" />
              <h4 className="font-display text-lg text-ivory-50">Responsible Gaming</h4>
            </div>
            <p className="text-sm text-ivory-200/60 mb-4">{casinoInfo.responsible}</p>
            <div className="space-y-1.5">
              {casinoInfo.rules.map((rule, i) => (<div key={i} className="text-xs text-ivory-200/50 flex items-start gap-2"><span className="text-gold-400 mt-0.5">•</span>{rule}</div>))}
            </div>
          </div>
        </div>

        {/* Goa Location */}
        <GoaLocation />

        {/* Booking Packages */}
        <BookingPackages />
      </SectionWrapper>

      {activeCasinoGame && <CasinoGameShell game={activeCasinoGame} onExit={() => setActiveCasinoGame(null)} />}
      {activeOceanGame && <OceanGameWrapper game={activeOceanGame} onExit={() => setActiveOceanGame(null)} />}
    </>
  );
}
