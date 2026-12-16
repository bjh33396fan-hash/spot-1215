// PIP WAS HERE — Pip changed 7 things in every picture; click a
// change on either painting and a numbered ring pins it on both,
// while the big counter counts down how many are still hiding.
// 12 scenes, 84 hidden changes, 336 props, dawn in four minutes.
// ROLE: wiring. Canvas sizing, mouse and keyboard input, the game
// loop, localStorage progress, and the ?shot=1..4 still frames the
// screenshots are rendered from (four scenes at four stages of the
// hunt, each with rings on the found changes and several unfound).

import { SCENES } from './data.js';
import { createGame, startScene, clickPicture, useHint, tick, loadSave, saveShape, PIC_W, PIC_H } from './engine.js';
import { drawFrame, hitButton, PIC_LEFT, PIC_RIGHT, W, H } from './render.js';
import { sfx, setMuted, isMuted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W;
canvas.height = H;

const game = createGame();
const SAVE_KEY = 'second-sight-save-v1';
try {
  loadSave(game, JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'));
} catch { /* a fresh gallery is fine */ }

const ui = { cursor: null, t: 0, muted: false };
let lastPhase = game.phase;

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveShape(game)));
  } catch { /* private mode: play on without saving */ }
}

function goScene(i) {
  startScene(game, Math.max(0, Math.min(SCENES.length - 1, i)));
  ui.cursor = null;
  save();
}

// Screenshot stills: real game states, frozen. Each shot is a
// different scene with a different number of rings already pinned
// and several changes still unfound, exactly as a player mid-hunt
// would see it. ?shot=1 reef 2 found · 2 observatory 5 (hint ring
// breathing) · 3 harbour 3 · 4 library 4 — the cleanest poster
// scenes first, the crowded night market not on the cover.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  const plans = {
    1: { scene: 6, found: 2, time: 203, score: 2600 },
    2: { scene: 11, found: 5, time: 96, score: 5400 },
    3: { scene: 1, found: 3, time: 187, score: 300 },
    4: { scene: 3, found: 4, time: 142, score: 1450 },
  };
  const plan = plans[shot] || plans[1];
  game.unlocked = SCENES.length;
  game.stars = SCENES.map((_, i) => (i < plan.scene ? 2 : 0));
  goScene(plan.scene);
  game.score = plan.score;
  game.timeLeft = plan.time;
  for (let i = 0; i < plan.found; i++) {
    const d = game.diffs[i];
    clickPicture(game, d.x, d.y);
    game.flash = null;
  }
  game.score = plan.score;
  game.timeLeft = plan.time;
  if (shot === '2') useHint(game);
  game.message = `${game.foundCount} pinned, ${7 - game.foundCount} still hiding. Pip is giggling somewhere.`;
  ui.t = 1.2;
  drawFrame(ctx, game, ui);
  document.title = 'PIP WAS HERE — shot ready';
} else {
  goScene(Math.min(game.unlocked - 1, SCENES.length - 1));
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ui.t += dt;
    tick(game, dt);
    if (game.phase !== lastPhase) {
      if (game.phase === 'won') { sfx('win'); save(); }
      if (game.phase === 'dawn') sfx('dawn');
      lastPhase = game.phase;
    }
    drawFrame(ctx, game, ui);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function pictureAt(x, y) {
  for (const [side, origin] of [[0, PIC_LEFT], [1, PIC_RIGHT]]) {
    if (x >= origin.x && x <= origin.x + PIC_W && y >= origin.y && y <= origin.y + PIC_H) {
      return { side, x: x - origin.x, y: y - origin.y };
    }
  }
  return null;
}

canvas.addEventListener('pointermove', (event) => {
  const { x, y } = toGameCoords(event);
  const pic = pictureAt(x, y);
  ui.cursor = pic && game.phase === 'playing' ? pic : null;
});

canvas.addEventListener('pointerdown', (event) => {
  if (shot) return;
  const { x, y } = toGameCoords(event);
  const button = hitButton(game, x, y);
  if (button) {
    sfx('click');
    if (button === 'hint') {
      if (useHint(game) >= 0) sfx('hint');
    } else if (button === 'scenes') {
      game.phase = 'map';
    } else if (button === 'restart' || button === 'retry') {
      goScene(game.sceneIndex);
    } else if (button === 'next') {
      if (game.sceneIndex >= SCENES.length - 1) game.phase = 'map';
      else goScene(game.sceneIndex + 1);
    } else if (button.startsWith('scene:')) {
      const i = Number(button.slice(6));
      if (i < game.unlocked) goScene(i);
      else game.message = 'That picture is still locked — finish the one before it.';
    }
    return;
  }
  const pic = pictureAt(x, y);
  if (pic && game.phase === 'playing') {
    const result = clickPicture(game, pic.x, pic.y);
    if (result === 'found') sfx('found');
    else if (result === 'miss') sfx('miss');
    if (game.phase === 'won') save();
  }
});

window.addEventListener('keydown', (event) => {
  if (shot) return;
  const key = event.key.toLowerCase();
  if (key === 'm') {
    ui.muted = !isMuted();
    setMuted(ui.muted);
    return;
  }
  if (game.phase === 'map') {
    if (key === 'c' || key === 'escape') goScene(game.sceneIndex);
    return;
  }
  if (game.phase === 'won' && (key === 'enter' || key === 'n')) {
    if (game.sceneIndex >= SCENES.length - 1) game.phase = 'map';
    else goScene(game.sceneIndex + 1);
    return;
  }
  if (game.phase === 'dawn' && key === 'enter') {
    goScene(game.sceneIndex);
    return;
  }
  if (game.phase !== 'playing') return;
  if (!ui.cursor) ui.cursor = { side: 1, x: PIC_W / 2, y: PIC_H / 2 };
  const step = event.shiftKey ? 42 : 16;
  if (key === 'arrowleft' || key === 'a') ui.cursor.x = Math.max(8, ui.cursor.x - step);
  else if (key === 'arrowright' || key === 'd') ui.cursor.x = Math.min(PIC_W - 8, ui.cursor.x + step);
  else if (key === 'arrowup' || key === 'w') ui.cursor.y = Math.max(8, ui.cursor.y - step);
  else if (key === 'arrowdown' || key === 's') ui.cursor.y = Math.min(PIC_H - 8, ui.cursor.y + step);
  else if (key === 'tab') {
    ui.cursor.side = 1 - ui.cursor.side;
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    const result = clickPicture(game, ui.cursor.x, ui.cursor.y);
    if (result === 'found') sfx('found');
    else if (result === 'miss') sfx('miss');
    if (game.phase === 'won') save();
    event.preventDefault();
  } else if (key === 'h') {
    if (useHint(game) >= 0) sfx('hint');
  } else if (key === 'c') {
    game.phase = 'map';
  } else if (key === 'r') {
    goScene(game.sceneIndex);
  }
});
