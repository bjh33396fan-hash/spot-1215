// PIP WAS HERE — Pip changed 7 things in every picture. The sprite
// slipped into the gallery at night and rearranged every painting;
// you are the night guard, and dawn opens the doors in four
// minutes. A complete spot the difference game: 12 scenes, 84
// hidden changes, 336 painted props of 31 kinds, from a lantern
// grand library to a coral reef to the observatory hill where Pip
// saved his best trick for last.
// Core loop: the BEFORE painting and Pip's AFTER painting hang
// side by side as two posters, each around one huge centrepiece;
// click a change on either one and a numbered ring
// pins it on both, while the big counter counts down how many of
// his seven are still hiding in each picture. Pip's
// changes are seven kinds — a prop vanishes, changes colour, grows,
// shrinks, slides sideways, faces the other way, or turns into a
// different prop — and every scene uses each kind once. Wrong
// clicks cost dawn time, three hints ring a hiding change in gold,
// stars reward a clean sweep, progress saves, keyboard and mouse,
// fully offline with synthesized sound. A robot self-test plays
// all 12 scenes and asserts every counter reaches zero.
// This program hands the game in: it copies game/ and screenshots/
// to the output directory and writes dossier.json with the kit's
// buildDossier, byte for byte the same on every run.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log('dossier.json written:', dossier.length, 'bytes');
