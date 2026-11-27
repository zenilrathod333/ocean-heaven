let audioCtx: AudioContext | null = null;
let soundEnabled = true;

export function setSoundEnabled(enabled: boolean) {
  soundEnabled = enabled;
  if (!enabled && audioCtx && audioCtx.state === 'running') {
    audioCtx.suspend().catch(() => {});
  }
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtx = new AudioCtxClass();
      }
    } catch {
      return null;
    }
  }
  return audioCtx;
}

export function unlockAudioContext(): boolean {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
    return true;
  }
  return !!ctx;
}

export function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  attack = 0.01,
  release = 0.1
) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.linearRampToValueAtTime(0, now + duration + release);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + release + 0.05);
  } catch {
    // Safe audio catch
  }
}

export function playClick() {
  playTone(880, 0.04, 'sine', 0.06, 0.005, 0.04);
}

export function playSuccess() {
  playTone(523.25, 0.1, 'sine', 0.08, 0.01, 0.1);
  setTimeout(() => playTone(659.25, 0.1, 'sine', 0.08, 0.01, 0.1), 70);
  setTimeout(() => playTone(783.99, 0.16, 'sine', 0.09, 0.01, 0.14), 140);
}

export function playError() {
  playTone(220, 0.15, 'sine', 0.06, 0.01, 0.12);
}

export function playHover() {
  playTone(1200, 0.02, 'sine', 0.02, 0.005, 0.02);
}

export function playGameOver() {
  playTone(440, 0.1, 'sine', 0.06);
  setTimeout(() => playTone(330, 0.1, 'sine', 0.06), 90);
  setTimeout(() => playTone(220, 0.22, 'sine', 0.06), 180);
}

export function playScore() {
  playTone(1046.5, 0.06, 'sine', 0.05, 0.005, 0.06);
}

/**
 * BRAND NEW: "Royal Symphony of the Deep"
 * An exquisite, ultra-luxury symphonic intro composition:
 * - Celtic Golden Harp Cascading Arpeggios (Eb Maj9/11)
 * - Deep Royal Navy Cello & French Horn Bass Resonance
 * - Shimmering Crystal Glass Harmonics & 24K Wind Chimes
 * - Triumphant Velvet Climax
 */
export function playIntro() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;

    // Master High-Fidelity Velvet Low-Pass Filter
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.Q.setValueAtTime(1.2, now);
    filter.connect(ctx.destination);

    // 1. Deep Royal Navy Bass & Cello Swell (Eb2, Bb2, Eb3, G3, D4)
    const orchestraPads = [
      { freq: 77.78, vol: 0.32, dur: 5.5, att: 0.6 },  // Eb2 Royal Sub Bass
      { freq: 116.54, vol: 0.26, dur: 5.2, att: 0.7 }, // Bb2 Fifth Resonance
      { freq: 155.56, vol: 0.24, dur: 5.0, att: 0.8 }, // Eb3 Fundamental
      { freq: 196.0, vol: 0.22, dur: 4.8, att: 0.9 },  // G3 Major Third Warmth
      { freq: 293.66, vol: 0.18, dur: 4.6, att: 1.0 }, // D4 Major 7th Gold Luster
      { freq: 349.23, vol: 0.16, dur: 4.5, att: 1.1 }, // F4 9th Velvet Air
    ];

    orchestraPads.forEach(({ freq, vol, dur, att }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(vol, now + att);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + dur + 0.1);
    });

    // 2. Cascading Golden Celtic Harp Glissando (Eb Maj9/11 ascending flourish)
    const harpArpeggio = [
      { freq: 155.56, delay: 0.15, vol: 0.22 }, // Eb3
      { freq: 196.00, delay: 0.30, vol: 0.23 }, // G3
      { freq: 233.08, delay: 0.45, vol: 0.24 }, // Bb3
      { freq: 293.66, delay: 0.60, vol: 0.25 }, // D4
      { freq: 349.23, delay: 0.75, vol: 0.26 }, // F4
      { freq: 392.00, delay: 0.90, vol: 0.27 }, // G4
      { freq: 466.16, delay: 1.05, vol: 0.28 }, // Bb4
      { freq: 587.33, delay: 1.20, vol: 0.29 }, // D5
      { freq: 698.46, delay: 1.35, vol: 0.30 }, // F5
      { freq: 932.33, delay: 1.50, vol: 0.32 }, // Bb5 (Peak Brilliance)
      { freq: 1174.66, delay: 1.70, vol: 0.34 }, // D6 (Celestial Shimmer)
    ];

    harpArpeggio.forEach(({ freq, delay, vol }) => {
      setTimeout(() => {
        if (!ctx || ctx.state !== 'running') return;
        const harpNow = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle'; // Warm acoustic harp timbre
        osc.frequency.setValueAtTime(freq, harpNow);

        gain.gain.setValueAtTime(0, harpNow);
        gain.gain.linearRampToValueAtTime(vol, harpNow + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, harpNow + 2.8);

        osc.connect(gain);
        gain.connect(filter);
        osc.start(harpNow);
        osc.stop(harpNow + 2.9);
      }, delay * 1000);
    });

    // 3. Shimmering Crystal Bells & Wind Chimes Climax
    const crystalBells = [
      { freq: 1396.91, delay: 2.1, vol: 0.28 }, // F6 Crystal Chime
      { freq: 1864.66, delay: 2.4, vol: 0.30 }, // Bb6 Royal Bell
      { freq: 2349.32, delay: 2.7, vol: 0.32 }, // D7 Diamond Sparkle
    ];

    crystalBells.forEach(({ freq, delay, vol }) => {
      setTimeout(() => {
        if (!ctx || ctx.state !== 'running') return;
        const bellNow = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, bellNow);

        gain.gain.setValueAtTime(0, bellNow);
        gain.gain.linearRampToValueAtTime(vol, bellNow + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, bellNow + 3.2);

        osc.connect(gain);
        gain.connect(filter);
        osc.start(bellNow);
        osc.stop(bellNow + 3.3);
      }, delay * 1000);
    });
  } catch {
    // Safe audio catch
  }
}
