# PIP WAS HERE — Pip changed 7 things in every picture

**Pip the sprite slipped into the gallery at night and changed
seven things in every painting.** You are the night guard, and the
evidence is hanging on the wall: every BEFORE picture beside Pip's
AFTER version. Dawn opens the doors in four minutes — spot all
seven changes in each picture before it does.

**12 scenes · 84 hidden changes · 336 painted props** — two
near-identical poster pictures side by side, each built around one
huge sun, moon, window or dome, numbered rings on the changes you
have pinned, and a big counter of how many are still hiding.

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bjh33396fan-hash/spot-1215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bjh33396fan-hash/spot-1215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

The lantern market lost a stall sign. The harbour boats came home
one sail short. Even the fish in the reef gallery are not the same
fish. Pip is small, quick and very pleased with himself.

## How to play

- **Compare** — the left picture is BEFORE, as it hung; the right
  is AFTER, Pip changed 7 things. Click a change on either picture
  and a numbered ring pins it on both; the big counter at the top
  right counts down how many of his seven are still hiding.
- **Pip's seven tricks** — a prop vanishes, changes colour, grows,
  shrinks, slides sideways, faces the other way, or turns into a
  different prop entirely. Every scene uses each trick once.
- **Dawn** — four minutes per picture, draining along the bar at
  the bottom. A wrong click costs 5 seconds and 25 points. Find
  all seven and the time left becomes a dawn bonus.
- **Hints** — three per picture. A gold ring breathes around one
  hiding change, but a hinted sweep cannot earn three stars.
- **Stars** — three for a flawless, unhinted sweep, two for a tidy
  one, one for getting there before dawn. 36 stars across the
  gallery; finishing a picture unlocks the next.

Keyboard: arrows/WASD move the ring, TAB switches picture, ENTER
pins, H hint, C scene gallery, R restart, M mute. Mouse works
everywhere too. Progress saves in the browser.

## The gallery

1. Lantern Night Market · 2. Lighthouse Harbour · 3. Snowy Pine
Village · 4. The Grand Library · 5. Desert Oasis Caravan ·
6. Rainy Station Platform · 7. Coral Reef Gallery · 8. Harvest
Farm at Dusk · 9. Clocktower Square · 10. Bamboo Tea Garden ·
11. Volcano Hot Springs · 12. Observatory Hill

Each scene paints 28 props — sky, middle ground and foreground,
poster-big — from 31 prop kinds (lanterns, stalls, boats, snowmen,
shelves, coral, telescopes, one suspicious cat…) over its own
backdrop with one giant centrepiece, all from a seeded layout, so
both pictures match exactly except for Pip's seven changes.

## Running it

Open `game/index.html` in a desktop browser — plain static files,
no network, no build step. To hand the entry in, run
`MAKEFUN_OUTPUT_DIR=out node main.ts` (Node 22), which copies
`game/` and `screenshots/` and writes `dossier.json`.

## Layout

- `game/src/data.js` — the 12 scene tables, palettes, prop pools
- `game/src/engine.js` — layout, Pip's seven changes, clicks, dawn
- `game/src/paint.js` — 12 backdrops and 31 prop painters
- `game/src/render.js` — the frame, rings, counter, gallery map
- `game/src/main.js` — input, loop, save, screenshot stills
- `game/src/audio.js` — synthesized chimes, no audio files
- `vendor/makefun-game.ts` — the kit library, copied unchanged

MIT licensed. Original art, names and code.
