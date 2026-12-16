// PIP WAS HERE — Pip changed 7 things in every picture; catch all
// seven in each painting before dawn. 12 scenes, 84 hidden
// changes, 336 props.
// ROLE: the rules, with no drawing and no DOM, so a robot can play
// every scene headlessly. It lays each scene's 28 props out from the
// scene seed (BEFORE and AFTER share that layout), picks seven
// spread out props and mutates them on Pip's right-hand picture
// only, then judges clicks, hints, the dawn timer, score and stars.

import { SCENES, DIFFS_PER_SCENE, DIFF_KINDS, FLIPPABLE, SCENE_TIME, HINTS_PER_SCENE } from './data.js';

export const PIC_W = 600;
export const PIC_H = 470;

// Small deterministic rng: the same seed always paints the same
// picture, on both sides and on every run.
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Lay out one scene: 6 sky props, 10 in the middle ground, 12 in the
// foreground, each in its own slot with a seeded jitter so nothing
// stacks. Props are painted poster-big — the foreground row stands
// well over half again taller than life — so a handful of huge
// shapes, not a crowd of small ones, fills each picture.
export function layoutScene(scene) {
  const r = rng(scene.seed);
  const props = [];
  const row = (pool, zone, feetY, scale) => {
    const n = pool.length;
    for (let i = 0; i < n; i++) {
      const slot = (PIC_W - 84) / n;
      props.push({
        id: props.length,
        type: pool[i],
        zone,
        x: Math.round(42 + slot * (i + 0.5) + (r() - 0.5) * slot * 0.4),
        y: Math.round(feetY + (r() - 0.5) * 16),
        s: scale * (0.88 + r() * 0.28),
        c: scene.pal[Math.floor(r() * scene.pal.length)],
        flip: r() < 0.5 ? -1 : 1,
        seed: Math.floor(r() * 1e9),
      });
    }
  };
  row(scene.skyPool, 'sky', 104, 1.14);
  row(scene.midPool, 'mid', 318, 1.36);
  row(scene.groundPool, 'ground', 458, 1.6);
  return props;
}

// Choose the seven props Pip changes: spread across the picture and
// across the rows, never two on top of each other, and the 'flip'
// change only lands on a prop that visibly faces one way.
export function planDiffs(scene, sceneIndex, props) {
  const kinds = DIFF_KINDS.map((_, i) => DIFF_KINDS[(i + sceneIndex) % DIFF_KINDS.length]);
  // Keep targets clear of the frame so a found ring (radius ~46)
  // is never clipped by the picture edge.
  const candidates = props.filter((p) => p.x >= 58 && p.x <= PIC_W - 58
    && (p.zone !== 'sky' || p.type === 'lantern' || p.type === 'fish' || p.type === 'star'));
  const sorted = [...candidates].sort((a, b) => a.x - b.x || a.y - b.y);
  const picked = [];
  const flipKindAt = kinds.indexOf('flip');
  // Pick the flip target first: it is the only change that needs a
  // prop which visibly faces one way, so it gets first refusal.
  const order = [flipKindAt, ...kinds.keys()].filter((v, i, a) => a.indexOf(v) === i);
  for (const k of order) {
    const wantX = (PIC_W / DIFFS_PER_SCENE) * (k + 0.5);
    let best = null;
    let bestScore = Infinity;
    for (const minDist of [96, 84, 72]) {
      if (best) break;
      for (const p of sorted) {
        if (picked.some((q) => q.prop.id === p.id)) continue;
        if (picked.some((q) => Math.hypot(q.prop.x - p.x, q.prop.y - p.y) < minDist)) continue;
        if (k === flipKindAt && !FLIPPABLE.includes(p.type)) continue;
        // Alternate foreground / middle ground; the middle change
        // prefers a sky prop when the scene has a changeable one, so
        // the seven rings spread over the whole painting.
        const zoneCost = k === 3
          ? (p.zone === 'sky' ? -50 : 40)
          : (k % 2 === 0 ? (p.zone === 'ground' ? 0 : 60) : (p.zone === 'mid' ? 0 : 60));
        const score = Math.abs(p.x - wantX) + zoneCost;
        if (score < bestScore) { bestScore = score; best = p; }
      }
    }
    if (!best) throw new Error(`no diff target in ${scene.id} slot ${k}`);
    picked.push({ prop: best, kind: kinds[k] });
  }
  return picked.map(({ prop, kind }, i) => ({
    index: i,
    propId: prop.id,
    kind,
    x: prop.x,
    y: prop.y - 30 * prop.s, // marker centre, mid-prop
    r: Math.max(40, 44 * prop.s),
    found: false,
  }));
}

// The right-hand picture: the same props with Pip's seven changes
// applied. The left picture is the untouched layout.
export function mutatedProps(scene, props, diffs) {
  const byId = new Map(diffs.map((d) => [d.propId, d]));
  const out = [];
  for (const p of props) {
    const d = byId.get(p.id);
    if (!d) { out.push(p); continue; }
    if (d.kind === 'gone') continue;
    const q = { ...p };
    if (d.kind === 'colour') {
      const i = scene.pal.indexOf(p.c);
      q.c = scene.pal[(i + 3) % scene.pal.length];
    } else if (d.kind === 'grow') q.s = p.s * 1.5;
    else if (d.kind === 'shrink') q.s = p.s * 0.58;
    else if (d.kind === 'slide') q.x = p.x + (p.x < PIC_W / 2 ? 38 : -38);
    else if (d.kind === 'flip') q.flip = -p.flip;
    else if (d.kind === 'swap') {
      const pool = p.zone === 'sky' ? scene.skyPool : p.zone === 'mid' ? scene.midPool : scene.groundPool;
      q.type = pool.find((t) => t !== p.type) || 'crate';
    }
    out.push(q);
  }
  return out;
}

export function createGame() {
  return {
    sceneIndex: 0,
    props: [],
    rightProps: [],
    diffs: [],
    foundCount: 0,
    timeLeft: SCENE_TIME,
    hintsLeft: HINTS_PER_SCENE,
    mistakes: 0,
    score: 0,
    phase: 'playing', // playing | won | dawn (time up) | map
    message: '',
    hintIndex: -1,
    flash: null, // {x, y, ok, t} last click feedback, picture coords
    unlocked: 1,
    stars: Array(SCENES.length).fill(0),
  };
}

export function startScene(game, sceneIndex) {
  const scene = SCENES[sceneIndex];
  game.sceneIndex = sceneIndex;
  game.props = layoutScene(scene);
  game.diffs = planDiffs(scene, sceneIndex, game.props);
  game.rightProps = mutatedProps(scene, game.props, game.diffs);
  game.foundCount = 0;
  game.timeLeft = SCENE_TIME;
  game.hintsLeft = HINTS_PER_SCENE;
  game.mistakes = 0;
  game.phase = 'playing';
  game.hintIndex = -1;
  game.flash = null;
  game.message = `${scene.name} — Pip changed ${DIFFS_PER_SCENE} things. Find them before dawn.`;
  return game;
}

export const remaining = (game) => DIFFS_PER_SCENE - game.foundCount;

// A click in picture coordinates (either picture; they share the
// layout). Returns 'found' | 'miss' | 'already' | 'over'.
export function clickPicture(game, x, y) {
  if (game.phase !== 'playing') return 'over';
  let nearest = null;
  let nearestDist = Infinity;
  for (const d of game.diffs) {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < nearestDist) { nearestDist = dist; nearest = d; }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (nearest.found) return 'already';
    nearest.found = true;
    game.foundCount += 1;
    game.score += 100;
    if (game.hintIndex === nearest.index) game.hintIndex = -1;
    game.flash = { x: nearest.x, y: nearest.y, ok: true, t: 0 };
    if (game.foundCount === DIFFS_PER_SCENE) {
      game.phase = 'won';
      const bonus = Math.round(game.timeLeft) * 2;
      game.score += bonus;
      const stars = game.mistakes === 0 && game.hintsLeft === HINTS_PER_SCENE ? 3
        : game.mistakes <= 3 ? 2 : 1;
      game.stars[game.sceneIndex] = Math.max(game.stars[game.sceneIndex], stars);
      game.unlocked = Math.max(game.unlocked, Math.min(SCENES.length, game.sceneIndex + 2));
      game.message = `All ${DIFFS_PER_SCENE} found — dawn bonus +${bonus}. The gallery opens clean.`;
    } else {
      game.message = `Found one. ${remaining(game)} still hiding.`;
    }
    return 'found';
  }
  game.mistakes += 1;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.score = Math.max(0, game.score - 25);
  game.flash = { x, y, ok: false, t: 0 };
  game.message = 'Nothing changed there. Dawn creeps 5 seconds closer.';
  if (game.timeLeft <= 0) dawnBreaks(game);
  return 'miss';
}

export function useHint(game) {
  if (game.phase !== 'playing' || game.hintsLeft <= 0) return -1;
  const open = game.diffs.filter((d) => !d.found);
  if (!open.length) return -1;
  game.hintsLeft -= 1;
  game.hintIndex = open[0].index;
  game.message = 'Pip giggles somewhere near the gold ring…';
  return game.hintIndex;
}

function dawnBreaks(game) {
  game.phase = 'dawn';
  game.message = `Dawn. ${remaining(game)} change${remaining(game) === 1 ? '' : 's'} slipped past you — try the picture again.`;
}

export function tick(game, dt) {
  if (game.flash) {
    game.flash.t += dt;
    if (game.flash.t > 0.7) game.flash = null;
  }
  if (game.phase !== 'playing') return;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    dawnBreaks(game);
  }
}

export function saveShape(game) {
  return { unlocked: game.unlocked, stars: game.stars, score: game.score };
}

export function loadSave(game, data) {
  if (!data) return game;
  if (Number.isInteger(data.unlocked)) game.unlocked = Math.min(SCENES.length, Math.max(1, data.unlocked));
  if (Array.isArray(data.stars)) {
    game.stars = SCENES.map((_, i) => Math.min(3, Math.max(0, data.stars[i] | 0)));
  }
  if (Number.isFinite(data.score)) game.score = Math.max(0, data.score | 0);
  return game;
}
