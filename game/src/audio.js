// PIP WAS HERE — Pip changed 7 things in every picture; a soft
// chime says you caught one of them, a low thud says dawn crept
// closer while the rest are still hiding.
// ROLE: tiny synthesized WebAudio sounds for the hunt, no files,
// no network, nothing to download before the first picture.
// Everything is created on the first user gesture and every call is
// safe before that, so the game is silent until the player clicks.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}
export const isMuted = () => muted;

function ensure() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function sfx(name) {
  if (name === 'found') {
    tone(880, 0, 0.16, 'sine', 0.13);
    tone(1318, 0.07, 0.22, 'sine', 0.11);
  } else if (name === 'miss') {
    tone(164, 0, 0.2, 'triangle', 0.14);
  } else if (name === 'hint') {
    tone(1174, 0, 0.14, 'sine', 0.09);
    tone(1174, 0.16, 0.14, 'sine', 0.07);
  } else if (name === 'win') {
    [659, 880, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.3, 'sine', 0.12));
  } else if (name === 'dawn') {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.34, 'triangle', 0.12));
  } else if (name === 'click') {
    tone(587, 0, 0.07, 'sine', 0.07);
  }
}
