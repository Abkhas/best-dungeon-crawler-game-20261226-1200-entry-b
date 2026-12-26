// sound-synth.js — own WebAudio synth only: gear clunks, ratchet clicks
// per crank pip, flip lurch. Mute-safe, never needed for screenshots.
let ac = null, muted = false;
export function toggleMute() { muted = !muted; return muted; }
function tone(freq, dur, type = 'square', gain = 0.05) {
  if (muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
  } catch { /* audio optional */ }
}
export const ratchetClick = () => { tone(180, 0.07); setTimeout(() => tone(240, 0.07), 60); };
export const gearClunk = () => tone(72, 0.28, 'triangle', 0.12);
export const flipLurch = () => { tone(55, 0.5, 'sawtooth', 0.1); setTimeout(gearClunk, 180); };
export const hitThunk = () => tone(140, 0.09, 'triangle', 0.08);
export const lootChime = () => { tone(880, 0.12, 'sine', 0.06); setTimeout(() => tone(1320, 0.14, 'sine', 0.05), 70); };
