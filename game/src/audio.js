// Tiny WebAudio chimes for Mirror Harbor: no audio files, no network.
// Sounds are created lazily on the first user gesture, as browsers require.

let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type, gain) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + dur + 0.02);
}

export function playFound(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.09, 0.22, 'sine', 0.14);
}

export function playMiss() {
  tone(180, 0, 0.2, 'triangle', 0.12);
  tone(140, 0.1, 0.24, 'triangle', 0.1);
}

export function playHint() {
  tone(990, 0, 0.14, 'sine', 0.1);
  tone(1320, 0.12, 0.18, 'sine', 0.09);
}

export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, 'sine', 0.15));
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.17, 0.34, 'triangle', 0.12));
}
