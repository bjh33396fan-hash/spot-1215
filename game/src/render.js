// PIP WAS HERE — Pip changed 7 things in every picture, and the
// frame around the paintings shouts it before anything else: Pip
// himself, big, wearing a badge with his number, the hook in heavy
// type beside him, then the evidence — two near-identical pictures
// side by side, numbered rings on the changes found, and a big
// counter of how many are still hiding. 12 scenes, 84 hidden
// changes, 336 props, dawn in four minutes.
// ROLE: drawing the whole 1280x720 frame — deep-ink gallery wall,
// gold count line, the two framed pictures with their markers, the
// dawn timer bar, progress dots, buttons, the scene map and the
// win / dawn overlays. Input lives in main.js; rules in engine.js.

import { SCENES, COUNTS, DIFFS_PER_SCENE, SCENE_TIME } from './data.js';
import { PIC_W, PIC_H, remaining, layoutScene } from './engine.js';

const mapPropsCache = SCENES.map((s) => layoutScene(s));
import { drawPicture } from './paint.js';

export const W = 1280;
export const H = 720;
export const PIC_LEFT = { x: 24, y: 118 };
export const PIC_RIGHT = { x: 656, y: 118 };

const INK = '#1b2033';
const PANEL = '#272c3a';
const CREAM = '#f2ead2';
const GOLD = '#e0c458';
const CORAL = '#e4572e';
const MUTED = '#a8b0c4';

export const BUTTONS = {
  hint: { x: 852, y: 612, w: 128, h: 52 },
  scenes: { x: 992, y: 612, w: 128, h: 52 },
  restart: { x: 1132, y: 612, w: 124, h: 52 },
  next: { x: 520, y: 452, w: 240, h: 60 },
  retry: { x: 520, y: 452, w: 240, h: 60 },
};

export function mapCardRect(i) {
  const col = i % 4;
  const row = Math.floor(i / 4);
  return { x: 44 + col * 304, y: 128 + row * 182, w: 288, h: 166 };
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function text(ctx, str, x, y, size, colour, align = 'left', weight = 700) {
  ctx.font = `${weight} ${size}px system-ui, 'Segoe UI', sans-serif`;
  ctx.fillStyle = colour;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
function fit(ctx, str, maxW, size, weight = 700) {
  let s = size;
  ctx.font = `${weight} ${s}px system-ui, 'Segoe UI', sans-serif`;
  while (ctx.measureText(str).width > maxW && s > 11) {
    s -= 1;
    ctx.font = `${weight} ${s}px system-ui, 'Segoe UI', sans-serif`;
  }
  return s;
}
const inRect = (x, y, r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;

export function hitButton(game, x, y) {
  if (game.phase === 'map') {
    for (let i = 0; i < SCENES.length; i++) {
      if (inRect(x, y, mapCardRect(i))) return `scene:${i}`;
    }
    return null;
  }
  if (game.phase === 'won' && inRect(x, y, BUTTONS.next)) return 'next';
  if (game.phase === 'dawn' && inRect(x, y, BUTTONS.retry)) return 'retry';
  if (game.phase === 'playing') {
    if (inRect(x, y, BUTTONS.hint)) return 'hint';
    if (inRect(x, y, BUTTONS.scenes)) return 'scenes';
    if (inRect(x, y, BUTTONS.restart)) return 'restart';
  }
  return null;
}

// Pip himself: a round-eared sprite with a coral scarf, grinning
// from the frame. He is the cause; the rings are the effect.
export function drawPip(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#7fb069';
  ctx.beginPath();
  ctx.ellipse(0, 6, 21, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#22301e';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  for (const d of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(d * 13, -12);
    ctx.lineTo(d * 30, -30);
    ctx.lineTo(d * 24, -4);
    ctx.closePath();
    ctx.fillStyle = '#7fb069';
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#f4ecd8';
  ctx.beginPath();
  ctx.ellipse(0, -4, 14.4, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22301e';
  ctx.beginPath();
  ctx.arc(-5.4, -7, 2.4, 0, Math.PI * 2);
  ctx.arc(5.4, -7, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#22301e';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -2, 6.4, 0.12 * Math.PI, 0.88 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = CORAL;
  rr(ctx, -16, 9, 32, 8, 4);
  ctx.fill();
  rr(ctx, 7, 15, 9, 17, 4);
  ctx.fill();
  ctx.restore();
}

function drawMarker(ctx, d, ox, oy) {
  const x = ox + d.x;
  const y = oy + d.y;
  const r = Math.min(46, d.r);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,252,244,0.95)';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = CORAL;
  ctx.lineWidth = 4.4;
  ctx.stroke();
  const bx = x + r * 0.72;
  const by = y - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 14, 0, Math.PI * 2);
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  text(ctx, String(d.index + 1), bx, by + 1, 17, GOLD, 'center', 900);
}

function drawButton(ctx, rect, label, sub, enabled = true) {
  rr(ctx, rect.x, rect.y, rect.w, rect.h, 12);
  ctx.fillStyle = enabled ? PANEL : '#1e2438';
  ctx.fill();
  ctx.strokeStyle = enabled ? GOLD : '#3a4260';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  text(ctx, label, rect.x + rect.w / 2, rect.y + (sub ? 19 : rect.h / 2 + 1), 19, enabled ? CREAM : MUTED, 'center', 900);
  if (sub) text(ctx, sub, rect.x + rect.w / 2, rect.y + 39, 13.5, MUTED, 'center', 700);
}

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function drawFrame(ctx, game, ui = {}) {
  const scene = SCENES[game.sceneIndex];
  const t = ui.t || 0;

  // Gallery wall.
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, '#262b38');
  wall.addColorStop(1, '#1a1e28');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Pip himself, big enough to read as the cause at a glance,
  // wearing a coral badge with the number of changes he made.
  drawPip(ctx, 56, 50, 1.34);
  ctx.beginPath();
  ctx.arc(99, 74, 16, 0, Math.PI * 2);
  ctx.fillStyle = CORAL;
  ctx.fill();
  ctx.strokeStyle = '#fff6ea';
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, '7', 99, 75, 20, '#fff6ea', 'center', 900);

  // The name, then the hook as the heavy line under it: what Pip
  // did, in type that survives thumbnail size, his number in coral.
  text(ctx, 'PIP WAS HERE', 124, 29, 41, CREAM, 'left', 900);
  let hx = 125;
  for (const [part, colour] of [['Pip changed ', CREAM], ['7 things', '#ff8a5c'], [' in every picture!', CREAM]]) {
    text(ctx, part, hx, 72, 24.5, colour, 'left', 900);
    hx += ctx.measureText(part).width;
  }

  // Count line: gold numbers, small labels, recounted from the tables.
  const counts = [
    [COUNTS.scenes, 'SCENES'],
    [COUNTS.diffs, 'CHANGES'],
    [COUNTS.props, 'PROPS'],
  ];
  let cx = 656;
  for (const [n, label] of counts) {
    text(ctx, String(n), cx, 34, 28, GOLD, 'left', 900);
    const nw = ctx.measureText(String(n)).width;
    text(ctx, label, cx + nw + 6, 38, 13, MUTED, 'left', 800);
    cx += nw + ctx.measureText(label).width + 24;
  }
  text(ctx, `SCORE ${game.score}`, 656, 70, 17, CREAM, 'left', 800);
  text(ctx, `★ ${game.stars.reduce((a, b) => a + b, 0)}/${SCENES.length * 3}`, 812, 70, 17, GOLD, 'left', 800);
  text(ctx, ui.muted ? 'SOUND OFF (M)' : 'SOUND ON (M)', 902, 70, 13, MUTED, 'left', 700);

  // The big remaining counter, top right in its own dark panel.
  rr(ctx, 1012, 8, 244, 82, 14);
  ctx.fillStyle = '#12172a';
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  const left = remaining(game);
  text(ctx, `${left} LEFT`, 1134, 40, 47, left === 0 ? '#8fd07a' : GOLD, 'center', 900);
  text(ctx, `${game.foundCount} of ${DIFFS_PER_SCENE} changes found`, 1134, 74, 15, MUTED, 'center', 700);

  // Scene label row above the pictures.
  text(ctx, `SCENE ${game.sceneIndex + 1}/${SCENES.length} · ${scene.name}`, 24, 104, 19, CREAM, 'left', 900);
  text(ctx, 'BEFORE — as it hung', PIC_LEFT.x + PIC_W - 4, 104, 16.5, MUTED, 'right', 800);
  text(ctx, 'AFTER — Pip changed 7 things', PIC_RIGHT.x + PIC_W - 4, 104, 16.5, '#ff8a5c', 'right', 900);

  // The two framed pictures.
  for (const [origin, props] of [[PIC_LEFT, game.props], [PIC_RIGHT, game.rightProps]]) {
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    rr(ctx, origin.x - 5, origin.y - 3, PIC_W + 10, PIC_H + 12, 8);
    ctx.fill();
    ctx.fillStyle = '#8a6a3c';
    rr(ctx, origin.x - 5, origin.y - 5, PIC_W + 10, PIC_H + 10, 8);
    ctx.fill();
    drawPicture(ctx, scene, props, origin.x, origin.y);
  }

  // Hint ring (gold, breathing) under the found markers.
  if (game.hintIndex >= 0 && game.phase === 'playing') {
    const d = game.diffs[game.hintIndex];
    const r = 54 + Math.sin(t * 4.4) * 5;
    for (const origin of [PIC_LEFT, PIC_RIGHT]) {
      ctx.beginPath();
      ctx.arc(origin.x + d.x, origin.y + d.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(224,196,88,0.95)';
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 9]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Numbered rings on every change found, on both pictures.
  for (const d of game.diffs) {
    if (!d.found) continue;
    drawMarker(ctx, d, PIC_LEFT.x, PIC_LEFT.y);
    drawMarker(ctx, d, PIC_RIGHT.x, PIC_RIGHT.y);
  }

  // Last-click feedback.
  if (game.flash) {
    const f = game.flash;
    for (const origin of [PIC_LEFT, PIC_RIGHT]) {
      const x = origin.x + f.x;
      const y = origin.y + f.y;
      if (f.ok) {
        ctx.beginPath();
        ctx.arc(x, y, 20 + f.t * 64, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(143,208,122,${Math.max(0, 0.9 - f.t)})`;
        ctx.lineWidth = 4;
        ctx.stroke();
      } else {
        ctx.strokeStyle = CORAL;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 13, y - 13);
        ctx.lineTo(x + 13, y + 13);
        ctx.moveTo(x + 13, y - 13);
        ctx.lineTo(x - 13, y + 13);
        ctx.stroke();
        ctx.lineCap = 'butt';
      }
    }
  }

  // Keyboard cursor, mirrored faintly on the other picture.
  if (ui.cursor && game.phase === 'playing') {
    const c = ui.cursor;
    for (const [origin, alpha] of [[c.side === 0 ? PIC_LEFT : PIC_RIGHT, 0.95],
      [c.side === 0 ? PIC_RIGHT : PIC_LEFT, 0.35]]) {
      const x = origin.x + c.x;
      const y = origin.y + c.y;
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,252,244,${alpha})`;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,252,244,${alpha})`;
      ctx.fill();
    }
  }

  // Bottom strip: progress dots, message, buttons.
  for (let i = 0; i < DIFFS_PER_SCENE; i++) {
    const x = 44 + i * 46;
    const y = 632;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.fillStyle = i < game.foundCount ? CORAL : PANEL;
    ctx.fill();
    ctx.strokeStyle = i < game.foundCount ? '#f4c9b8' : '#3a4260';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    text(ctx, i < game.foundCount ? '✓' : String(i + 1), x, y + 1, 16, i < game.foundCount ? '#fff6ea' : MUTED, 'center', 900);
  }
  const msgSize = fit(ctx, game.message, 470, 18.5, 600);
  text(ctx, game.message, 386, 632, msgSize, CREAM, 'left', 600);
  text(ctx, scene.sub, 24, 672, 15.5, MUTED, 'left', 600);
  text(ctx, 'Click either picture · arrows + Enter · H hint · C scenes', 386, 672, 14.5, MUTED, 'left', 600);

  drawButton(ctx, BUTTONS.hint, 'HINT', `${game.hintsLeft} left`, game.hintsLeft > 0 && game.phase === 'playing');
  drawButton(ctx, BUTTONS.scenes, 'SCENES', `${game.unlocked}/${SCENES.length} open`);
  drawButton(ctx, BUTTONS.restart, 'RESTART', 'this picture');

  // Dawn bar along the very bottom: night draining into sunrise.
  const frac = Math.max(0, Math.min(1, game.timeLeft / SCENE_TIME));
  rr(ctx, 24, 694, W - 48, 14, 7);
  ctx.fillStyle = '#2a3352';
  ctx.fill();
  const dawn = ctx.createLinearGradient(24, 0, W - 24, 0);
  dawn.addColorStop(0, '#e4572e');
  dawn.addColorStop(0.5, '#e0a458');
  dawn.addColorStop(1, '#5c6ea8');
  rr(ctx, 24, 694, (W - 48) * frac, 14, 7);
  ctx.fillStyle = dawn;
  ctx.fill();
  text(ctx, `DAWN IN ${fmtTime(game.timeLeft)}`, 38, 701, 13.5, INK, 'left', 900);

  if (game.phase === 'map') drawMap(ctx, game);
  if (game.phase === 'won') drawOverlay(ctx, game, true);
  if (game.phase === 'dawn') drawOverlay(ctx, game, false);
}

function drawMap(ctx, game) {
  ctx.fillStyle = 'rgba(14,17,30,0.94)';
  ctx.fillRect(0, 0, W, H);
  drawPip(ctx, 66, 56, 1.3);
  text(ctx, 'PIP WAS HERE — THE GALLERY', 118, 44, 34, CREAM, 'left', 900);
  text(ctx, `Pip changed 7 things in every picture. ${game.stars.reduce((a, b) => a + b, 0)} of ${SCENES.length * 3} stars so far — pick a picture and catch him.`,
    119, 82, 17.5, '#e8c9a8', 'left', 700);
  SCENES.forEach((scene, i) => {
    const r = mapCardRect(i);
    const open = i < game.unlocked;
    rr(ctx, r.x, r.y, r.w, r.h, 12);
    ctx.fillStyle = PANEL;
    ctx.fill();
    ctx.strokeStyle = i === game.sceneIndex ? GOLD : '#3a4260';
    ctx.lineWidth = i === game.sceneIndex ? 3 : 2;
    ctx.stroke();
    if (open) {
      ctx.save();
      ctx.beginPath();
      rr(ctx, r.x + 8, r.y + 8, r.w - 16, 104, 8);
      ctx.clip();
      ctx.translate(r.x + 8, r.y + 8);
      ctx.scale((r.w - 16) / PIC_W, 104 / PIC_H);
      drawPicture(ctx, scene, mapPropsCache[i], 0, 0);
      ctx.restore();
    } else {
      text(ctx, '🔒', r.x + r.w / 2, r.y + 58, 38, MUTED, 'center', 700);
    }
    const nameSize = fit(ctx, `${i + 1}. ${scene.name}`, r.w - 90, 17.5, 900);
    text(ctx, `${i + 1}. ${scene.name}`, r.x + 12, r.y + 132, nameSize, open ? CREAM : MUTED, 'left', 900);
    const stars = '★'.repeat(game.stars[i]) + '☆'.repeat(3 - game.stars[i]);
    text(ctx, stars, r.x + r.w - 12, r.y + 132, 17, GOLD, 'right', 900);
    text(ctx, open ? '7 changes hiding' : 'finish the picture before', r.x + 12, r.y + 154, 13.5, MUTED, 'left', 600);
  });
}

function drawOverlay(ctx, game, won) {
  const scene = SCENES[game.sceneIndex];
  ctx.fillStyle = 'rgba(12,15,26,0.62)';
  ctx.fillRect(0, 0, W, H);
  rr(ctx, 360, 196, 560, 330, 20);
  ctx.fillStyle = '#20263e';
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  drawPip(ctx, 640, 282, 1.5);
  if (won) {
    text(ctx, 'ALL 7 FOUND!', 640, 356, 44, GOLD, 'center', 900);
    const stars = '★'.repeat(game.stars[game.sceneIndex]) + '☆'.repeat(3 - game.stars[game.sceneIndex]);
    text(ctx, stars, 640, 398, 34, GOLD, 'center', 900);
    text(ctx, `${scene.name} is clean before dawn. Score ${game.score}.`, 640, 430, 18, CREAM, 'center', 600);
    const last = game.sceneIndex === SCENES.length - 1;
    drawButton(ctx, BUTTONS.next, last ? 'BACK TO GALLERY' : 'NEXT PICTURE →', null, true);
  } else {
    text(ctx, 'DAWN BROKE', 640, 356, 44, '#e8a58a', 'center', 900);
    text(ctx, `${remaining(game)} of Pip's changes slipped past you in ${scene.name}.`, 640, 398, 18, CREAM, 'center', 600);
    text(ctx, 'The rings show what you caught. Look again, slower.', 640, 426, 16.5, MUTED, 'center', 600);
    drawButton(ctx, BUTTONS.retry, 'TRY AGAIN', null, true);
  }
}
