// Tiny sounds, generated with WebAudio — no audio files, no network. The context is
// created lazily on the first user gesture, so browsers never block the page for autoplay.

let audioContext = null;
let enabled = true;

export function setSoundEnabled(on) {
  enabled = on;
}

function context() {
  if (audioContext) return audioContext;
  try {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  } catch {
    return null;
  }
  return audioContext;
}

function playTone(frequency, durationSeconds, type = 'sine', volume = 0.12, when = 0) {
  if (!enabled) return;
  const ctx = context();
  if (!ctx) return;
  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, ctx.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + durationSeconds);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(ctx.currentTime + when);
    oscillator.stop(ctx.currentTime + when + durationSeconds);
  } catch {
    // Sound is garnish: a failure here must never break the game.
  }
}

/** A happy pop when a difference is found. */
export function playFoundSound() {
  playTone(660, 0.12, 'sine', 0.14);
  playTone(990, 0.16, 'sine', 0.12, 0.07);
}

/** A low buzz for a wrong click. */
export function playWrongSound() {
  playTone(160, 0.18, 'sawtooth', 0.07);
}

/** A soft chime when a hint is used. */
export function playHintSound() {
  playTone(880, 0.14, 'triangle', 0.1);
  playTone(1174, 0.2, 'triangle', 0.08, 0.09);
}

/** A little fanfare for the win screen. */
export function playWinSound() {
  [523, 659, 784, 1046].forEach((freq, i) => playTone(freq, 0.22, 'triangle', 0.12, i * 0.11));
}
