import { useState, useEffect, useCallback } from 'react';

interface GameProps {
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
}

// 1. Reflex Grid - tap glowing tiles before they fade
export function ReflexGrid(props: GameProps) {
  const { addScore, addCombo, resetCombo, difficulty } = props;
  const [tiles, setTiles] = useState<boolean[]>(Array(16).fill(false));
  const [activeTile, setActiveTile] = useState(-1);

  useEffect(() => {
    if (!props.active) return;
    const speed = Math.max(400, 1200 - difficulty * 150);
    const interval = setInterval(() => {
      setActiveTile(Math.floor(Math.random() * 16));
    }, speed);
    return () => clearInterval(interval);
  }, [props.active, difficulty]);

  const handleClick = (i: number) => {
    if (i === activeTile) {
      addScore(10 + difficulty * 2);
      addCombo();
      setActiveTile(-1);
    } else {
      resetCombo();
    }
  };

  return (
    <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
      {Array.from({ length: 16 }).map((_, i) => (
        <button
          key={i}
          onClick={() => handleClick(i)}
          className={`aspect-square rounded-lg transition-all duration-150 ${
            i === activeTile
              ? 'bg-gradient-to-br from-gold-300 to-gold-500 scale-105 shadow-lg shadow-gold-500/30'
              : 'glass hover:bg-white/5'
          }`}
        />
      ))}
    </div>
  );
}

// 2. Memory Flip - match pairs
export function MemoryFlip(props: GameProps) {
  const { addScore, addCombo, resetCombo, difficulty } = props;
  const [cards, setCards] = useState<{ id: number; value: number; flipped: boolean; matched: boolean }[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);

  const initCards = useCallback(() => {
    const pairs = Math.min(8, 4 + difficulty);
    const values = Array.from({ length: pairs }, (_, i) => i);
    const deck = [...values, ...values].sort(() => Math.random() - 0.5);
    setCards(deck.map((v, i) => ({ id: i, value: v, flipped: false, matched: false })));
  }, [difficulty]);

  useEffect(() => {
    if (props.active) initCards();
  }, [props.active, initCards]);

  useEffect(() => {
    if (flipped.length === 2) {
      const [a, b] = flipped;
      if (cards[a]?.value === cards[b]?.value) {
        setCards((c) => c.map((card, i) => (i === a || i === b ? { ...card, matched: true } : card)));
        addScore(20);
        addCombo();
      } else {
        resetCombo();
      }
      setTimeout(() => {
        setCards((c) => c.map((card) => ({ ...card, flipped: false })));
        setFlipped([]);
      }, 600);
    }
  }, [flipped, cards, addScore, addCombo, resetCombo]);

  const handleFlip = (i: number) => {
    if (flipped.length >= 2 || cards[i].flipped || cards[i].matched) return;
    setCards((c) => c.map((card, j) => (j === i ? { ...card, flipped: true } : card)));
    setFlipped([...flipped, i]);
  };

  return (
    <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
      {cards.map((card, i) => (
        <button
          key={card.id}
          onClick={() => handleFlip(i)}
          className={`aspect-square rounded-lg transition-all duration-300 ${
            card.matched
              ? 'bg-gradient-to-br from-gold-400/40 to-gold-600/40 border border-gold-400/40'
              : card.flipped
              ? 'glass-gold'
              : 'glass hover:bg-white/5'
          }`}
        >
          <span className={`text-2xl ${card.flipped || card.matched ? 'text-gold-200' : 'text-transparent'}`}>
            {card.flipped || card.matched ? ['◆', '●', '▲', '■', '★', '♦', '♠', '♣'][card.value] : '?'}
          </span>
        </button>
      ))}
    </div>
  );
}

// 3. Reaction Rush - react when color changes
export function ReactionRush(props: GameProps) {
  const { addScore, addCombo, resetCombo, difficulty } = props;
  const [state, setState] = useState<'waiting' | 'go' | 'tooSoon'>('waiting');
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(0);

  useEffect(() => {
    if (!props.active) return;
    setState('waiting');
    const delay = 800 + Math.random() * (2000 - difficulty * 200);
    const timer = setTimeout(() => {
      setState('go');
      setStartTime(Date.now());
    }, delay);
    return () => clearTimeout(timer);
  }, [props.active, difficulty, reactionTime]);

  const handleClick = () => {
    if (state === 'waiting') {
      setState('tooSoon');
      resetCombo();
      setTimeout(() => { setState('waiting'); setReactionTime(r => r + 1); }, 800);
    } else if (state === 'go') {
      const time = Date.now() - startTime;
      setReactionTime(time);
      const points = Math.max(5, 50 - Math.floor(time / 10));
      addScore(points);
      addCombo();
      setState('waiting');
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`w-full h-48 rounded-xl flex items-center justify-center cursor-pointer transition-colors duration-100 ${
        state === 'go'
          ? 'bg-gradient-to-br from-emerald-500 to-teal-600'
          : state === 'tooSoon'
          ? 'bg-gradient-to-br from-red-500 to-rose-600'
          : 'glass'
      }`}
    >
      <div className="text-center">
        {state === 'waiting' && <p className="text-ivory-200/60 text-lg">Wait for green...</p>}
        {state === 'go' && <p className="text-white text-2xl font-bold">TAP NOW!</p>}
        {state === 'tooSoon' && <p className="text-white text-lg">Too soon!</p>}
        {reactionTime > 0 && state === 'waiting' && (
          <p className="text-xs text-gold-300 mt-2">Last: {reactionTime}ms</p>
        )}
      </div>
    </div>
  );
}

// 4. Target Lock - click moving targets
export function TargetLock(props: GameProps) {
  const { addScore, addCombo, resetCombo, difficulty } = props;
  const [target, setTarget] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (!props.active) return;
    const speed = Math.max(600, 1500 - difficulty * 200);
    const interval = setInterval(() => {
      setTarget({ x: 10 + Math.random() * 80, y: 10 + Math.random() * 70 });
    }, speed);
    return () => clearInterval(interval);
  }, [props.active, difficulty]);

  const handleHit = () => {
    addScore(15 + difficulty * 3);
    addCombo();
    setTarget({ x: 10 + Math.random() * 80, y: 10 + Math.random() * 70 });
  };

  const handleMiss = () => {
    resetCombo();
  };

  return (
    <div onClick={handleMiss} className="relative w-full h-56 glass rounded-xl overflow-hidden cursor-crosshair">
      <button
        onClick={(e) => { e.stopPropagation(); handleHit(); }}
        className="absolute w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg shadow-rose-500/40 transition-all duration-200"
        style={{ left: `${target.x}%`, top: `${target.y}%`, transform: 'translate(-50%, -50%)' }}
      />
    </div>
  );
}

// 5. Path Finder - trace path without error
export function PathFinder(props: GameProps) {
  const { addScore, addCombo, resetCombo, difficulty } = props;
  const [path, setPath] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);
  const [started, setStarted] = useState(false);

  const generatePath = useCallback(() => {
    const length = 5 + difficulty * 2;
    const newPath: number[] = [];
    let pos = Math.floor(Math.random() * 16);
    newPath.push(pos);
    for (let i = 1; i < length; i++) {
      const neighbors = [pos - 4, pos + 4, pos - 1, pos + 1].filter(
        (n) => n >= 0 && n < 16 && !newPath.includes(n) &&
        Math.abs((n % 4) - (pos % 4)) <= 1
      );
      if (neighbors.length === 0) break;
      pos = neighbors[Math.floor(Math.random() * neighbors.length)];
      newPath.push(pos);
    }
    setPath(newPath);
    setCurrent(0);
    setStarted(false);
  }, [difficulty]);

  useEffect(() => {
    if (props.active) generatePath();
  }, [props.active, generatePath]);

  const handleClick = (i: number) => {
    if (!started) setStarted(true);
    if (i === path[current]) {
      if (current === path.length - 1) {
        addScore(30 + difficulty * 5);
        addCombo();
        generatePath();
      } else {
        setCurrent(current + 1);
      }
    } else {
      resetCombo();
    }
  };

  return (
    <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
      {Array.from({ length: 16 }).map((_, i) => {
        const inPath = path.includes(i);
        const isCurrent = path[current] === i;
        const isDone = path.indexOf(i) < current;
        return (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`aspect-square rounded-lg transition-all duration-200 ${
              isCurrent
                ? 'bg-gradient-to-br from-violet-400 to-purple-600 scale-105 shadow-lg shadow-violet-500/30'
                : isDone
                ? 'bg-violet-500/30 border border-violet-400/30'
                : inPath
                ? 'glass-gold'
                : 'glass hover:bg-white/5'
            }`}
          />
        );
      })}
    </div>
  );
}

// 6. Number Blast - tap numbers in sequence
export function NumberBlast(props: GameProps) {
  const { addScore, addCombo, resetCombo, difficulty } = props;
  const [numbers, setNumbers] = useState<{ value: number; x: number; y: number }[]>([]);
  const [next, setNext] = useState(1);

  const generate = useCallback(() => {
    const count = 5 + difficulty;
    const nums = Array.from({ length: count }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
    setNumbers(nums.map((v) => ({
      value: v,
      x: 5 + Math.random() * 85,
      y: 5 + Math.random() * 75,
    })));
    setNext(1);
  }, [difficulty]);

  useEffect(() => {
    if (props.active) generate();
  }, [props.active, generate]);

  const handleClick = (value: number) => {
    if (value === next) {
      addScore(10);
      addCombo();
      setNumbers((n) => n.filter((num) => num.value !== value));
      setNext(next + 1);
      if (next >= numbers.length) {
        generate();
      }
    } else {
      resetCombo();
    }
  };

  return (
    <div className="relative w-full h-56 glass rounded-xl overflow-hidden">
      {numbers.map((num) => (
        <button
          key={num.value}
          onClick={() => handleClick(num.value)}
          className="absolute w-10 h-10 rounded-full glass-gold flex items-center justify-center text-sm font-medium text-gold-200 hover:scale-110 transition-transform"
          style={{ left: `${num.x}%`, top: `${num.y}%`, transform: 'translate(-50%, -50%)' }}
        >
          {num.value}
        </button>
      ))}
      <div className="absolute top-2 left-2 glass rounded-full px-3 py-1">
        <span className="text-xs text-gold-300">Next: {next}</span>
      </div>
    </div>
  );
}

// 7. Perfect Timing - stop marker at target
export function PerfectTiming(props: GameProps) {
  const { addScore, addCombo, resetCombo, difficulty } = props;
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1);
  const [target, setTarget] = useState(50);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (!props.active || stopped) return;
    const speed = 5 + difficulty * 2;
    const interval = setInterval(() => {
      setPosition((p) => {
        let np = p + direction * speed;
        if (np >= 100) { np = 100; setDirection(-1); }
        if (np <= 0) { np = 0; setDirection(1); }
        return np;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [props.active, stopped, direction, difficulty]);

  useEffect(() => {
    if (props.active && !stopped) {
      setTarget(20 + Math.random() * 60);
    }
  }, [props.active, stopped]);

  const handleStop = () => {
    setStopped(true);
    const diff = Math.abs(position - target);
    if (diff < 5) {
      addScore(50);
      addCombo();
    } else if (diff < 15) {
      addScore(20);
      addCombo();
    } else {
      resetCombo();
    }
    setTimeout(() => {
      setStopped(false);
      setPosition(0);
      setDirection(1);
    }, 800);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="relative h-12 glass rounded-full overflow-hidden mb-4">
        <div
          className="absolute top-0 bottom-0 w-1 bg-gold-400/40"
          style={{ left: `${target}%` }}
        />
        <div
          className="absolute top-0 bottom-0 w-2 bg-gradient-to-b from-gold-300 to-gold-500 rounded-full"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        />
      </div>
      <button onClick={handleStop} className="btn-gold w-full py-3 rounded-xl text-sm">
        Stop!
      </button>
      <p className="text-xs text-ivory-200/40 text-center mt-2">Stop the marker on the target line</p>
    </div>
  );
}

// 8. Light Sequence - repeat the pattern
export function LightSequence(props: GameProps) {
  const { addScore, addCombo, resetCombo, difficulty } = props;
  const [sequence, setSequence] = useState<number[]>([]);
  const [showing, setShowing] = useState(false);
  const [showIndex, setShowIndex] = useState(-1);
  const [userIndex, setUserIndex] = useState(0);
  const [activeBtn, setActiveBtn] = useState(-1);

  const colors = [
    'from-sky-400 to-sky-600',
    'from-emerald-400 to-emerald-600',
    'from-amber-400 to-amber-600',
    'from-rose-400 to-rose-600',
  ];

  const nextRound = useCallback(() => {
    const newSeq = [...sequence, Math.floor(Math.random() * 4)];
    setSequence(newSeq);
    setShowing(true);
    setUserIndex(0);
    let i = 0;
    const showInterval = setInterval(() => {
      if (i >= newSeq.length) {
        clearInterval(showInterval);
        setShowing(false);
        setShowIndex(-1);
        return;
      }
      setShowIndex(newSeq[i]);
      setTimeout(() => setShowIndex(-1), 400);
      i++;
    }, 600);
  }, [sequence]);

  useEffect(() => {
    if (props.active && sequence.length === 0) {
      nextRound();
    }
  }, [props.active, sequence.length, nextRound]);

  const handleClick = (i: number) => {
    if (showing) return;
    setActiveBtn(i);
    setTimeout(() => setActiveBtn(-1), 200);

    if (sequence[userIndex] === i) {
      if (userIndex === sequence.length - 1) {
        addScore(10 * sequence.length);
        addCombo();
        setTimeout(nextRound, 500);
      } else {
        setUserIndex(userIndex + 1);
      }
    } else {
      resetCombo();
      setSequence([]);
      setTimeout(() => nextRound(), 500);
    }
  };

  return (
    <div className="max-w-xs mx-auto">
      <div className="grid grid-cols-2 gap-3">
        {colors.map((color, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`aspect-square rounded-2xl bg-gradient-to-br ${color} transition-all duration-200 ${
              showIndex === i || activeBtn === i ? 'scale-95 brightness-150' : 'brightness-50'
            } ${showing ? 'cursor-default' : 'cursor-pointer'}`}
          />
        ))}
      </div>
      <p className="text-xs text-ivory-200/40 text-center mt-4">
        {showing ? 'Watch the pattern...' : `Repeat the sequence (${userIndex}/${sequence.length})`}
      </p>
    </div>
  );
}
