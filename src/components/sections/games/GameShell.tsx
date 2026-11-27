import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, RotateCcw, Trophy, Coins, Clock, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { playClick, playScore, playGameOver, playSuccess } from '@/lib/sound';
import type { GameInfo } from '@/lib/data';

interface GameShellProps {
  game: GameInfo;
  onExit: () => void;
  children: (props: {
    active: boolean;
    score: number;
    setScore: (n: number) => void;
    addScore: (n: number) => void;
    timeLeft: number;
    setTimeLeft: (n: number) => void;
    combo: number;
    setCombo: (n: number) => void;
    addCombo: () => void;
    resetCombo: () => void;
    difficulty: number;
    gameOver: boolean;
    start: () => void;
    endGame: () => void;
  }) => React.ReactNode;
  duration?: number;
}

export default function GameShell({ game, onExit, children, duration = 30 }: GameShellProps) {
  const { recordGameScore, gameScores, soundOn } = useApp();
  const [active, setActive] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [combo, setCombo] = useState(0);
  const [difficulty, setDifficulty] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [coinsEarned, setCoinsEarned] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const best = gameScores[game.id]?.best || 0;

  const start = useCallback(() => {
    playClick();
    setScore(0);
    setCombo(0);
    setTimeLeft(duration);
    setGameOver(false);
    setDifficulty(1);
    setCoinsEarned(0);
    setIsNewBest(false);
    // Countdown
    setCountdown(3);
    let cd = 3;
    const cdInterval = setInterval(() => {
      cd--;
      setCountdown(cd);
      if (cd <= 0) {
        clearInterval(cdInterval);
        setCountdown(0);
        setActive(true);
      }
    }, 700);
  }, [duration]);

  const endGame = useCallback(() => {
    setActive(false);
    setGameOver(true);
    playGameOver();
    const result = recordGameScore(game.name, score);
    setCoinsEarned(result.coinsEarned);
    setIsNewBest(result.isNewBest);
  }, [game.name, recordGameScore, score]);

  const addScore = useCallback((n: number) => {
    setScore((s) => s + n);
    playScore();
  }, []);

  const addCombo = useCallback(() => {
    setCombo((c) => c + 1);
  }, []);

  const resetCombo = useCallback(() => {
    setCombo(0);
  }, []);

  // Timer
  useEffect(() => {
    if (!active) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [active]);

  // End game when time runs out
  useEffect(() => {
    if (active && timeLeft === 0) {
      endGame();
    }
  }, [active, timeLeft, endGame]);

  // Increase difficulty over time
  useEffect(() => {
    if (active) {
      const elapsed = duration - timeLeft;
      setDifficulty(Math.min(5, 1 + Math.floor(elapsed / 6)));
    }
  }, [timeLeft, active, duration]);

  return (
    <div className="fixed inset-0 z-[180] flex items-center justify-center p-3 sm:p-4 bg-ocean-950/90 backdrop-blur-lg">
      <div className="relative w-full max-w-3xl glass-dark rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${game.color} flex items-center justify-center`}>
              <Zap className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-display text-lg text-ivory-50">{game.name}</h3>
              <p className="text-[10px] text-ivory-200/40">{game.description}</p>
            </div>
          </div>
          <button onClick={onExit} className="text-ivory-200/60 hover:text-ivory-50 transition text-sm">
            Exit
          </button>
        </div>

        {/* Stats bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Trophy className="h-3.5 w-3.5 text-gold-400" />
              <span className="text-xs text-ivory-200/60">Score:</span>
              <span className="text-sm font-medium text-gold-300">{score}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-ivory-200/40" />
              <span className="text-sm font-medium text-ivory-100">{timeLeft}s</span>
            </div>
            {combo > 1 && (
              <div className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-sm font-medium text-amber-300">×{combo}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-ivory-200/40">Best:</span>
              <span className="text-xs text-gold-200">{best}</span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((d) => (
                <div
                  key={d}
                  className={`h-1.5 w-3 rounded-full ${d <= difficulty ? 'bg-gold-400' : 'bg-white/10'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Game area */}
        <div className="relative min-h-[280px] sm:min-h-[300px] flex items-center justify-center p-4 sm:p-6">
          {countdown > 0 && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-ocean-950/80">
              <span className="font-display text-8xl text-gold-300 animate-pulse">{countdown}</span>
            </div>
          )}

          {!active && !gameOver && countdown === 0 && (
            <div className="text-center">
              <button onClick={start} className="btn-gold px-10 py-4 rounded-xl text-sm flex items-center gap-2 mx-auto">
                <Play className="h-4 w-4" />
                Start Game
              </button>
              <p className="mt-4 text-xs text-ivory-200/40">Duration: {duration}s</p>
            </div>
          )}

          {gameOver && (
            <div className="text-center py-8">
              <Trophy className="h-12 w-12 text-gold-400 mx-auto mb-4" />
              <h3 className="font-display text-3xl text-ivory-50 mb-2">Game Over</h3>
              <p className="text-sm text-ivory-200/60 mb-1">Final Score: <span className="text-gold-300 font-medium">{score}</span></p>
              {isNewBest && (
                <p className="text-xs text-amber-300 mb-2">New Personal Best!</p>
              )}
              <div className="glass rounded-xl px-4 py-2 inline-block mb-4">
                <div className="flex items-center gap-1.5">
                  <Coins className="h-4 w-4 text-gold-400" />
                  <span className="text-sm text-gold-300">+{coinsEarned} Ocean Coins</span>
                </div>
              </div>
              <div className="flex gap-3 justify-center">
                <button onClick={start} className="btn-gold px-6 py-3 rounded-xl text-sm flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Play Again
                </button>
                <button onClick={onExit} className="btn-ghost px-6 py-3 rounded-xl text-sm">
                  Back to Games
                </button>
              </div>
            </div>
          )}

          {active && !gameOver && (
            <div className="w-full">
              {children({
                active,
                score,
                setScore,
                addScore,
                timeLeft,
                setTimeLeft,
                combo,
                setCombo,
                addCombo,
                resetCombo,
                difficulty,
                gameOver,
                start,
                endGame,
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
