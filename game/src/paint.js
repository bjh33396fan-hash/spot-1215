// PIP WAS HERE — Pip changed 7 things in every picture; BEFORE and
// AFTER must look like one painting twice, or the game is unfair.
// 12 scenes, 84 hidden changes, 336 props, 31 prop kinds.
// ROLE: all scene painting. One backdrop painter per scene kind
// (rooftops, lighthouse, library, reef, observatory…) and one bold
// flat painter per prop kind, drawn from a shared jewel palette —
// deep saturated skies, one poster-sized sun, moon, window or dome
// per picture, enamel props with ink outlines, and almost no
// small noise competing with them. Everything is seeded, so AFTER
// picture renders pixel-identical to BEFORE except for the seven
// things he changed.

import { rng, PIC_W, PIC_H } from './engine.js';

const TAU = Math.PI * 2;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function circ(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
}
function tri(ctx, x1, y1, x2, y2, x3, y3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
}
function fill(ctx, colour) {
  ctx.fillStyle = colour;
  ctx.fill();
}
function stroke(ctx, colour, w) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = w;
  ctx.stroke();
}
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
}

// ------------------------------------------------------------------
// Backdrops. Drawn inside the picture clip, origin at its top-left.
// The horizon sits at y=300: middle props stand on it, foreground
// props stand lower and bigger, sky props float above it.
// ------------------------------------------------------------------

function skyAndGround(ctx, scene) {
  const g = ctx.createLinearGradient(0, 0, 0, PIC_H);
  g.addColorStop(0, scene.sky[0]);
  g.addColorStop(0.64, scene.sky[1]);
  g.addColorStop(0.65, scene.ground);
  g.addColorStop(1, scene.ground2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PIC_W, PIC_H);
  // A pale path / shore band the foreground props stand along.
  ctx.fillStyle = 'rgba(255,248,230,0.16)';
  ctx.beginPath();
  ctx.ellipse(PIC_W / 2, 452, PIC_W * 0.62, 34, 0, 0, TAU);
  ctx.fill();
  const r = rng(scene.seed * 7 + 13);
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let i = 0; i < 8; i++) {
    ctx.fillRect(r() * PIC_W, 318 + r() * 146, 3, 2);
  }
}

function silhouetteRow(ctx, scene, baseY, minH, maxH, colour) {
  const r = rng(scene.seed * 3 + 5);
  ctx.fillStyle = colour;
  let x = -10;
  while (x < PIC_W + 10) {
    const w = 46 + r() * 58;
    const h = minH + r() * (maxH - minH);
    ctx.fillRect(x, baseY - h, w, h);
    tri(ctx, x - 4, baseY - h, x + w / 2, baseY - h - 20 - r() * 16, x + w + 4, baseY - h);
    ctx.fill();
    // Lit windows, same on both sides because the seed is the same.
    ctx.fillStyle = 'rgba(255,214,140,0.85)';
    for (let wy = baseY - h + 16; wy < baseY - 18; wy += 38) {
      for (let wx = x + 10; wx < x + w - 14; wx += 32) {
        if (r() < 0.5) ctx.fillRect(wx, wy, 11, 15);
      }
    }
    ctx.fillStyle = colour;
    x += w + 3 + r() * 10;
  }
}

const BACKDROPS = {
  rooftops(ctx, scene) {
    skyAndGround(ctx, scene);
    circ(ctx, 500, 84, 64); fill(ctx, '#ffe66d');
    circ(ctx, 476, 68, 56); fill(ctx, scene.sky[0]);
    silhouetteRow(ctx, scene, 306, 92, 168, scene.far);
    // One string of big lights sagging over the market.
    const r = rng(scene.seed + 41);
    ctx.strokeStyle = 'rgba(30,22,36,0.7)';
    ctx.lineWidth = 2.4;
    for (let row = 0; row < 1; row++) {
      const y0 = 140 + row * 44;
      ctx.beginPath();
      ctx.moveTo(-6, y0);
      ctx.quadraticCurveTo(PIC_W / 2, y0 + 52, PIC_W + 6, y0 - 8);
      ctx.stroke();
      for (let i = 0; i <= 9; i++) {
        const t = i / 9;
        const x = -6 + (PIC_W + 12) * t;
        const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + 52) + t * t * (y0 - 8);
        circ(ctx, x, y + 9, 9.5 + r() * 2);
        fill(ctx, ['#ffb02e', '#ff2e88', '#2ec4b6'][i % 3]);
      }
    }
  },
  lighthouse(ctx, scene) {
    skyAndGround(ctx, scene);
    circ(ctx, 104, 92, 70); fill(ctx, '#ffd60a');
    // Sea sparkle on the middle band.
    const r = rng(scene.seed + 7);
    ctx.strokeStyle = 'rgba(255,250,235,0.5)';
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 26; i++) {
      const x = r() * PIC_W;
      const y = 318 + r() * 60;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 16 + r() * 22, y);
      ctx.stroke();
    }
    // The lighthouse itself, big on the right headland.
    ctx.fillStyle = scene.far;
    ctx.beginPath();
    ctx.moveTo(452, 318);
    ctx.lineTo(600, 318);
    ctx.lineTo(600, 262);
    ctx.quadraticCurveTo(520, 238, 452, 318);
    ctx.fill();
    const lx = 528;
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? '#e8e0cc' : scene.accent;
      const w = 46 - i * 4;
      ctx.fillRect(lx - w / 2, 262 - (i + 1) * 34, w, 34);
    }
    rr(ctx, lx - 17, 262 - 5 * 34 - 26, 34, 28, 4); fill(ctx, '#f4d98a');
    tri(ctx, lx - 24, 262 - 5 * 34 - 26, lx, 262 - 5 * 34 - 52, lx + 24, 262 - 5 * 34 - 26);
    fill(ctx, scene.ink);
    ctx.fillStyle = 'rgba(244,217,138,0.20)';
    tri(ctx, lx - 14, 262 - 5 * 34 - 12, 180, 150, 210, 226);
    ctx.fill();
    silhouetteRow(ctx, scene, 310, 40, 74, shade(scene.far, 0.82));
  },
  mountains(ctx, scene) {
    skyAndGround(ctx, scene);
    const r = rng(scene.seed + 3);
    for (let i = 0; i < 5; i++) {
      const x = i * 138 - 30;
      const h = 150 + r() * 80;
      tri(ctx, x, 306, x + 96, 306 - h, x + 192, 306);
      fill(ctx, i % 2 ? scene.far : shade(scene.far, 1.14));
      tri(ctx, x + 96, 306 - h, x + 74, 306 - h + 42, x + 96, 306 - h + 30);
      ctx.lineTo(x + 118, 306 - h + 42);
      ctx.closePath();
      fill(ctx, '#f2efe4');
    }
    silhouetteRow(ctx, scene, 310, 44, 78, shade(scene.far, 0.78));
  },
  library(ctx, scene) {
    // Interior: panelled wall, tall arched windows, plank floor.
    const g = ctx.createLinearGradient(0, 0, 0, PIC_H);
    g.addColorStop(0, scene.sky[0]);
    g.addColorStop(0.66, scene.sky[1]);
    g.addColorStop(0.67, scene.ground);
    g.addColorStop(1, scene.ground2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, PIC_W, PIC_H);
    // One poster-sized arched window, centre stage.
    rr(ctx, 196, 26, 208, 286, 104); fill(ctx, '#ffb02e');
    rr(ctx, 210, 40, 180, 258, 90); fill(ctx, '#ffcf5c');
    circ(ctx, 300, 128, 52); fill(ctx, '#ffe66d');
    ctx.strokeStyle = scene.far;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(300, 40);
    ctx.lineTo(300, 298);
    ctx.moveTo(210, 184);
    ctx.lineTo(390, 184);
    ctx.stroke();
    // Dark shelf masses flanking it, no small detail.
    ctx.fillStyle = scene.far;
    ctx.fillRect(0, 60, 128, 252);
    ctx.fillRect(472, 60, 128, 252);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (let y = 340; y < PIC_H; y += 44) ctx.fillRect(0, y, PIC_W, 3);
    ctx.fillStyle = 'rgba(201,160,60,0.30)';
    ctx.beginPath();
    ctx.ellipse(PIC_W / 2, 446, 300, 30, 0, 0, TAU);
    ctx.fill();
  },
  dunes(ctx, scene) {
    skyAndGround(ctx, scene);
    circ(ctx, 500, 80, 54); fill(ctx, '#ffd60a');
    circ(ctx, 500, 80, 72); stroke(ctx, 'rgba(255,214,10,0.5)', 9);
    const r = rng(scene.seed + 9);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i % 2 ? scene.far : shade(scene.far, 1.16);
      ctx.beginPath();
      ctx.moveTo(-10, 306);
      ctx.quadraticCurveTo(120 + i * 190, 196 + r() * 40, 330 + i * 170, 306);
      ctx.closePath();
      ctx.fill();
    }
    // Oasis pool.
    ctx.fillStyle = '#5c9aa3';
    ctx.beginPath();
    ctx.ellipse(150, 404, 118, 26, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,250,235,0.55)';
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(84 + r() * 120, 396 + r() * 16);
      ctx.lineTo(112 + r() * 120, 396 + r() * 16);
      ctx.stroke();
    }
  },
  train(ctx, scene) {
    skyAndGround(ctx, scene);
    silhouetteRow(ctx, scene, 196, 60, 110, shade(scene.far, 1.1));
    // The train: three carriages across the middle band.
    for (let i = 0; i < 3; i++) {
      const x = 18 + i * 196;
      rr(ctx, x, 196, 186, 92, 12); fill(ctx, i === 1 ? '#7d4a4a' : '#4a6474');
      rr(ctx, x, 196, 186, 18, 9); fill(ctx, shade(i === 1 ? '#7d4a4a' : '#4a6474', 0.72));
      for (let w = 0; w < 5; w++) {
        rr(ctx, x + 16 + w * 34, 226, 24, 30, 4);
        fill(ctx, w === 2 && i === 0 ? '#8a97a0' : '#f0d9a0');
      }
      ctx.fillStyle = scene.ink;
      circ(ctx, x + 34, 296, 13); ctx.fill();
      circ(ctx, x + 152, 296, 13); ctx.fill();
    }
    ctx.fillStyle = 'rgba(38,48,58,0.55)';
    ctx.fillRect(0, 306, PIC_W, 6);
    // Rain, identical on both sides.
    const r = rng(scene.seed + 21);
    ctx.strokeStyle = 'rgba(230,238,240,0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < 110; i++) {
      const x = r() * PIC_W;
      const y = r() * 330;
      ctx.moveTo(x, y);
      ctx.lineTo(x - 5, y + 16);
    }
    ctx.stroke();
  },
  reef(ctx, scene) {
    const g = ctx.createLinearGradient(0, 0, 0, PIC_H);
    g.addColorStop(0, scene.sky[0]);
    g.addColorStop(0.78, scene.sky[1]);
    g.addColorStop(0.8, scene.ground);
    g.addColorStop(1, scene.ground2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, PIC_W, PIC_H);
    // One huge sun disc through the water, three broad rays.
    circ(ctx, 300, 104, 88); fill(ctx, 'rgba(255,230,109,0.92)');
    circ(ctx, 300, 104, 64); fill(ctx, '#ffe66d');
    ctx.fillStyle = 'rgba(255,250,220,0.10)';
    for (let i = 0; i < 3; i++) {
      tri(ctx, 60 + i * 200, 0, 140 + i * 200, 0, 210 + i * 200, 380);
      ctx.fill();
    }
    const r = rng(scene.seed + 17);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      circ(ctx, r() * PIC_W, 30 + r() * 330, 2 + r() * 4);
      ctx.stroke();
    }
    ctx.fillStyle = scene.far;
    for (let i = 0; i < 6; i++) {
      const x = i * 108 - 20;
      ctx.beginPath();
      ctx.ellipse(x + 60, 392, 74, 30 + r() * 18, 0, Math.PI, TAU);
      ctx.fill();
    }
  },
  barn(ctx, scene) {
    skyAndGround(ctx, scene);
    circ(ctx, 100, 84, 52); fill(ctx, '#ff9e3c');
    // Windmill on the left, barn on the right.
    ctx.strokeStyle = scene.far;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(84, 306);
    ctx.lineTo(108, 150);
    ctx.moveTo(132, 306);
    ctx.lineTo(108, 150);
    ctx.stroke();
    ctx.save();
    ctx.translate(108, 140);
    ctx.rotate(0.5);
    ctx.fillStyle = shade(scene.far, 1.2);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      tri(ctx, 0, 0, 14, -58, -6, -58);
      ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = '#8a4a3c';
    ctx.fillRect(418, 196, 150, 112);
    tri(ctx, 406, 198, 493, 138, 580, 198);
    fill(ctx, '#6e3a30');
    ctx.fillStyle = '#e8ddba';
    ctx.fillRect(472, 240, 42, 68);
    ctx.strokeStyle = '#6e3a30';
    ctx.lineWidth = 4;
    ctx.strokeRect(472, 240, 42, 68);
    ctx.beginPath();
    ctx.moveTo(472, 240);
    ctx.lineTo(514, 308);
    ctx.moveTo(514, 240);
    ctx.lineTo(472, 308);
    ctx.stroke();
    silhouetteRow(ctx, scene, 310, 34, 58, shade(scene.far, 0.9));
  },
  clocktower(ctx, scene) {
    skyAndGround(ctx, scene);
    silhouetteRow(ctx, scene, 308, 70, 118, scene.far);
    // The tower, centre stage.
    const x = 262;
    ctx.fillStyle = '#a88a6e';
    ctx.fillRect(x, 118, 76, 190);
    tri(ctx, x - 10, 120, x + 38, 52, x + 86, 120);
    fill(ctx, '#5c6e7d');
    circ(ctx, x + 38, 162, 27); fill(ctx, '#f2ead2');
    stroke(ctx, scene.ink, 4);
    ctx.strokeStyle = scene.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + 38, 162);
    ctx.lineTo(x + 38, 143);
    ctx.moveTo(x + 38, 162);
    ctx.lineTo(x + 53, 170);
    ctx.stroke();
    rr(ctx, x + 24, 252, 28, 56, 13); fill(ctx, '#5c4a3a');
    for (let i = 0; i < 3; i++) {
      rr(ctx, x + 14 + i * 22, 206, 12, 20, 6);
      fill(ctx, '#f0d9a0');
    }
  },
  bridge(ctx, scene) {
    skyAndGround(ctx, scene);
    const r = rng(scene.seed + 23);
    ctx.fillStyle = shade(scene.far, 1.12);
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 96 + 20, 268 - r() * 30, 74, 52 + r() * 26, 0, 0, TAU);
      ctx.fill();
    }
    // Pond and the arched bridge over it.
    ctx.fillStyle = '#6e9aa3';
    ctx.beginPath();
    ctx.ellipse(PIC_W / 2, 398, 330, 52, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#b5524c';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.arc(PIC_W / 2, 430, 196, Math.PI * 1.14, Math.PI * 1.86);
    ctx.stroke();
    ctx.strokeStyle = '#8a3f38';
    ctx.lineWidth = 4;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (1.16 + i * 0.085);
      const x = PIC_W / 2 + Math.cos(a) * 196;
      const y = 430 + Math.sin(a) * 196;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - 24);
      ctx.stroke();
    }
  },
  volcano(ctx, scene) {
    skyAndGround(ctx, scene);
    tri(ctx, 128, 308, 300, 84, 472, 308);
    fill(ctx, scene.far);
    tri(ctx, 300, 84, 262, 140, 300, 126);
    ctx.lineTo(338, 140);
    ctx.closePath();
    fill(ctx, '#e8e0d2');
    ctx.strokeStyle = '#c96f4a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(300, 118);
    ctx.quadraticCurveTo(282, 180, 306, 236);
    ctx.stroke();
    const r = rng(scene.seed + 29);
    ctx.fillStyle = 'rgba(240,236,228,0.75)';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(300 + (r() - 0.5) * 60, 58 - i * 4, 30 + i * 12, 13, 0, 0, TAU);
      ctx.fill();
    }
    // Steaming pools in the foreground band.
    ctx.fillStyle = '#7fb5ad';
    for (const [x, w] of [[128, 150], [330, 180], [512, 130]]) {
      ctx.beginPath();
      ctx.ellipse(x, 424, w / 2, 24, 0, 0, TAU);
      ctx.fill();
    }
    silhouetteRow(ctx, scene, 312, 30, 52, shade(scene.far, 0.85));
  },
  observatory(ctx, scene) {
    skyAndGround(ctx, scene);
    const r = rng(scene.seed + 31);
    ctx.fillStyle = '#f2ead2';
    for (let i = 0; i < 40; i++) {
      circ(ctx, r() * PIC_W, r() * 250, r() < 0.12 ? 2.8 : 1.7);
      ctx.fill();
    }
    circ(ctx, 496, 88, 66); fill(ctx, '#ffe66d');
    circ(ctx, 470, 72, 58); fill(ctx, scene.sky[0]);
    // Hill and dome.
    ctx.fillStyle = scene.far;
    ctx.beginPath();
    ctx.moveTo(0, 308);
    ctx.quadraticCurveTo(300, 196, PIC_W, 308);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a9bb5';
    ctx.beginPath();
    ctx.arc(300, 252, 92, Math.PI, TAU);
    ctx.fill();
    ctx.fillRect(208, 252, 184, 40);
    ctx.fillStyle = scene.ink;
    ctx.fillRect(292, 176, 15, 44);
    ctx.save();
    ctx.translate(300, 196);
    ctx.rotate(-0.62);
    rr(ctx, 0, -9, 96, 18, 8); fill(ctx, '#c9cfc0');
    rr(ctx, 84, -12, 16, 24, 4); fill(ctx, scene.accent);
    ctx.restore();
    rr(ctx, 284, 240, 30, 32, 12); fill(ctx, '#f0d9a0');
  },
};

// ------------------------------------------------------------------
// Props. Local coords: origin at the feet, up is negative, a prop is
// roughly 56 wide and 64 tall before its scale. p.c is its main
// colour, scene.ink the outline.
// ------------------------------------------------------------------

function shadow(ctx, w) {
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.beginPath();
  ctx.ellipse(0, 3, w, 6, 0, 0, TAU);
  ctx.fill();
}

const PROPS = {
  lantern(ctx, p, scene) {
    ctx.strokeStyle = scene.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -86);
    ctx.lineTo(0, -64);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -42, 21, 24, 0, 0, TAU);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    ctx.strokeStyle = shade(p.c, 0.72);
    ctx.lineWidth = 2;
    for (const dx of [-12, 0, 12]) {
      ctx.beginPath();
      ctx.ellipse(dx * 0.4, -42, 7, 23, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.fillStyle = scene.ink;
    ctx.fillRect(-8, -68, 16, 5);
    ctx.fillRect(-8, -20, 16, 5);
    ctx.strokeStyle = scene.accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(0, -2);
    ctx.stroke();
  },
  banner(ctx, p, scene) {
    ctx.fillStyle = shade(scene.ink, 1.4);
    ctx.fillRect(-2.4, -84, 4.8, 84);
    tri(ctx, 2, -84, 44, -72, 2, -58);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.4);
    circ(ctx, 15, -71, 5.4);
    fill(ctx, '#f2ead2');
    circ(ctx, 0, -86, 4.4);
    fill(ctx, scene.accent);
  },
  stall(ctx, p, scene) {
    shadow(ctx, 34);
    ctx.fillStyle = '#8a6a4a';
    ctx.fillRect(-30, -34, 60, 34);
    stroke(ctx, scene.ink, 2.4);
    ctx.strokeRect(-30, -34, 60, 34);
    for (let i = 0; i < 4; i++) {
      circ(ctx, -19 + i * 13, -38, 7.4);
      fill(ctx, [p.c, scene.accent, '#e3d3ae', shade(p.c, 1.25)][i]);
    }
    for (const dx of [-32, 32]) {
      ctx.fillStyle = '#6e5138';
      ctx.fillRect(dx - 2.4, -72, 4.8, 72);
    }
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? '#f0e6ce' : p.c;
      ctx.beginPath();
      ctx.moveTo(-38 + i * 15.2, -70);
      ctx.lineTo(-30.4 + i * 15.2, -88);
      ctx.lineTo(-15.2 + i * 15.2, -70);
      ctx.closePath();
      ctx.fill();
    }
    stroke(ctx, scene.ink, 2.2);
    ctx.beginPath();
    ctx.moveTo(-38, -70);
    ctx.lineTo(0, -89);
    ctx.lineTo(38, -70);
    ctx.stroke();
  },
  crate(ctx, p, scene) {
    shadow(ctx, 26);
    rr(ctx, -24, -44, 48, 44, 3);
    fill(ctx, shade(p.c, 1.12));
    stroke(ctx, scene.ink, 2.6);
    ctx.strokeStyle = shade(p.c, 0.66);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-24, -44);
    ctx.lineTo(24, 0);
    ctx.moveTo(24, -44);
    ctx.lineTo(-24, 0);
    ctx.moveTo(-24, -22);
    ctx.lineTo(24, -22);
    ctx.stroke();
  },
  barrel(ctx, p, scene) {
    shadow(ctx, 22);
    ctx.beginPath();
    ctx.moveTo(-17, -52);
    ctx.quadraticCurveTo(-24, -26, -17, 0);
    ctx.lineTo(17, 0);
    ctx.quadraticCurveTo(24, -26, 17, -52);
    ctx.closePath();
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    ctx.fillStyle = shade(scene.ink, 1.5);
    ctx.fillRect(-20, -44, 40, 5);
    ctx.fillRect(-20, -13, 40, 5);
    ctx.beginPath();
    ctx.ellipse(0, -52, 17, 5.4, 0, 0, TAU);
    fill(ctx, shade(p.c, 1.3));
  },
  boat(ctx, p, scene) {
    ctx.beginPath();
    ctx.moveTo(-36, -16);
    ctx.lineTo(36, -16);
    ctx.lineTo(24, 2);
    ctx.lineTo(-24, 2);
    ctx.closePath();
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    ctx.fillStyle = shade(scene.ink, 1.4);
    ctx.fillRect(-2, -78, 4, 62);
    tri(ctx, 3, -76, 3, -20, 34, -20);
    fill(ctx, '#f0e6ce');
    stroke(ctx, scene.ink, 2.2);
    tri(ctx, -3, -68, -3, -20, -27, -20);
    fill(ctx, shade(p.c, 1.3));
    circ(ctx, 14, -34, 5);
    fill(ctx, scene.accent);
  },
  pine(ctx, p, scene) {
    shadow(ctx, 22);
    ctx.fillStyle = '#6e5138';
    ctx.fillRect(-4, -18, 8, 18);
    for (let i = 0; i < 3; i++) {
      const w = 34 - i * 8;
      const y = -14 - i * 22;
      tri(ctx, -w, y, 0, y - 34, w, y);
      fill(ctx, shade(p.c, 0.82 + i * 0.16));
      stroke(ctx, scene.ink, 2);
    }
  },
  snowman(ctx, p, scene) {
    shadow(ctx, 24);
    circ(ctx, 0, -18, 20); fill(ctx, '#f4f1e6'); stroke(ctx, scene.ink, 2.4);
    circ(ctx, 0, -48, 14.4); fill(ctx, '#f8f5ec'); stroke(ctx, scene.ink, 2.4);
    tri(ctx, 12, -48, 30, -44, 12, -41);
    fill(ctx, '#d9772e');
    circ(ctx, -5, -52, 2.2); fill(ctx, scene.ink);
    circ(ctx, 5, -52, 2.2); ctx.fill();
    ctx.fillStyle = p.c;
    ctx.fillRect(-13, -38, 26, 7);
    ctx.fillRect(6, -34, 8, 18);
    ctx.fillStyle = scene.ink;
    ctx.fillRect(-11, -66, 22, 5);
    ctx.fillRect(-7.4, -78, 14.8, 13);
    circ(ctx, 0, -22, 2.6); ctx.fill();
    circ(ctx, 0, -13, 2.6); ctx.fill();
  },
  lamp(ctx, p, scene) {
    shadow(ctx, 16);
    ctx.fillStyle = shade(scene.ink, 1.35);
    ctx.fillRect(-2.6, -66, 5.2, 66);
    ctx.fillRect(-11, -4, 22, 5);
    circ(ctx, 0, -76, 17);
    fill(ctx, 'rgba(244,217,138,0.30)');
    rr(ctx, -10, -88, 20, 24, 5);
    fill(ctx, '#f4d98a');
    stroke(ctx, scene.ink, 2.6);
    tri(ctx, -14, -88, 0, -100, 14, -88);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.2);
  },
  bench(ctx, p, scene) {
    shadow(ctx, 32);
    ctx.fillStyle = p.c;
    for (let i = 0; i < 3; i++) ctx.fillRect(-32, -46 + i * 9, 64, 6.4);
    ctx.fillRect(-34, -22, 68, 7);
    stroke(ctx, scene.ink, 2);
    ctx.strokeRect(-34, -22, 68, 7);
    ctx.fillStyle = shade(scene.ink, 1.4);
    ctx.fillRect(-29, -15, 6, 15);
    ctx.fillRect(23, -15, 6, 15);
  },
  sign(ctx, p, scene) {
    shadow(ctx, 15);
    ctx.fillStyle = '#6e5138';
    ctx.fillRect(-3, -58, 6, 58);
    rr(ctx, -6, -84, 48, 26, 5);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    tri(ctx, 42, -84, 56, -71, 42, -58);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.4);
    ctx.fillStyle = '#f2ead2';
    ctx.font = '900 17px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('→', 17, -70);
  },
  umbrella(ctx, p, scene) {
    shadow(ctx, 26);
    ctx.strokeStyle = scene.ink;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(4, -58);
    ctx.lineTo(4, -6);
    ctx.arc(-2, -6, 6, 0, Math.PI, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -56, 38, Math.PI, TAU);
    ctx.closePath();
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    ctx.strokeStyle = shade(p.c, 0.7);
    ctx.lineWidth = 2.2;
    for (const dx of [-24, -8, 8, 24]) {
      ctx.beginPath();
      ctx.moveTo(0, -94);
      ctx.quadraticCurveTo(dx, -80, dx * 1.45, -56);
      ctx.stroke();
    }
    circ(ctx, 0, -96, 3.6);
    fill(ctx, scene.accent);
  },
  cactus(ctx, p, scene) {
    shadow(ctx, 20);
    ctx.fillStyle = p.c;
    rr(ctx, -10, -78, 20, 78, 10); ctx.fill();
    rr(ctx, -30, -56, 12, 30, 6); ctx.fill();
    rr(ctx, -30, -34, 22, 11, 5); ctx.fill();
    rr(ctx, 18, -66, 12, 34, 6); ctx.fill();
    rr(ctx, 8, -40, 22, 11, 5); ctx.fill();
    stroke(ctx, scene.ink, 2.2);
    rr(ctx, -10, -78, 20, 78, 10); ctx.stroke();
    circ(ctx, 0, -82, 6);
    fill(ctx, scene.accent);
    circ(ctx, 0, -82, 2.6);
    fill(ctx, '#f2ead2');
  },
  palm(ctx, p, scene) {
    shadow(ctx, 24);
    ctx.strokeStyle = '#8a6a4a';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(6, -44, 18, -74);
    ctx.stroke();
    ctx.strokeStyle = p.c;
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.08 + i * 0.17);
      ctx.beginPath();
      ctx.moveTo(18, -76);
      ctx.quadraticCurveTo(18 + Math.cos(a) * 30, -76 - Math.sin(a) * 26, 18 + Math.cos(a) * 46, -70 - Math.sin(a) * 8);
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
    circ(ctx, 12, -70, 5.4); fill(ctx, '#6e5138');
    circ(ctx, 24, -68, 5.4); ctx.fill();
  },
  tent(ctx, p, scene) {
    shadow(ctx, 36);
    tri(ctx, -40, 0, 0, -64, 40, 0);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    tri(ctx, -15, 0, 0, -40, 15, 0);
    fill(ctx, shade(p.c, 0.62));
    tri(ctx, 0, -64, 22, -56, 0, -48);
    fill(ctx, scene.accent);
    ctx.strokeStyle = shade(scene.ink, 1.3);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -64);
    ctx.lineTo(0, -46);
    ctx.stroke();
  },
  fish(ctx, p, scene) {
    ctx.beginPath();
    ctx.ellipse(0, -34, 30, 15, 0, 0, TAU);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.4);
    tri(ctx, -26, -34, -46, -50, -46, -18);
    fill(ctx, shade(p.c, 0.78));
    stroke(ctx, scene.ink, 2.2);
    tri(ctx, -6, -47, 8, -60, 14, -46);
    fill(ctx, shade(p.c, 1.25));
    circ(ctx, 17, -38, 3.6);
    fill(ctx, '#f8f5ec');
    circ(ctx, 18, -38, 1.9);
    fill(ctx, scene.ink);
    ctx.strokeStyle = shade(p.c, 0.66);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(6, -34, 11, -1.1, 1.1);
    ctx.stroke();
    circ(ctx, 34, -52, 3.4);
    stroke(ctx, 'rgba(255,255,255,0.75)', 1.6);
  },
  coral(ctx, p, scene) {
    shadow(ctx, 26);
    ctx.strokeStyle = p.c;
    ctx.lineCap = 'round';
    const branch = (x, y, len, ang, w, depth) => {
      if (depth === 0 || len < 7) {
        circ(ctx, x, y, w * 0.72);
        fill(ctx, shade(p.c, 1.3));
        return;
      }
      const nx = x + Math.cos(ang) * len;
      const ny = y + Math.sin(ang) * len;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      branch(nx, ny, len * 0.74, ang - 0.5, w * 0.74, depth - 1);
      branch(nx, ny, len * 0.74, ang + 0.46, w * 0.74, depth - 1);
    };
    const r = rng(p.seed);
    branch(0, 0, 26, -Math.PI / 2 + (r() - 0.5) * 0.3, 10, 4);
    ctx.lineCap = 'butt';
  },
  shell(ctx, p, scene) {
    shadow(ctx, 24);
    ctx.beginPath();
    ctx.arc(0, -6, 27, Math.PI, TAU);
    ctx.closePath();
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    ctx.strokeStyle = shade(p.c, 0.68);
    ctx.lineWidth = 2.4;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(i * 12, -6 - Math.sqrt(Math.max(0, 27 * 27 - (i * 12) ** 2)) + 3);
      ctx.stroke();
    }
    circ(ctx, 0, -14, 6.4);
    fill(ctx, '#f4ecd8');
    stroke(ctx, scene.ink, 2);
  },
  pumpkin(ctx, p, scene) {
    shadow(ctx, 27);
    ctx.beginPath();
    ctx.ellipse(0, -24, 29, 24, 0, 0, TAU);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    ctx.strokeStyle = shade(p.c, 0.7);
    ctx.lineWidth = 2.4;
    for (const dx of [-17, -8, 8, 17]) {
      ctx.beginPath();
      ctx.ellipse(dx * 0.55, -24, Math.abs(dx) * 0.62, 23, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.fillStyle = '#5c7d4a';
    rr(ctx, -4, -56, 8, 13, 3);
    ctx.fill();
    tri(ctx, 4, -52, 22, -58, 10, -44);
    fill(ctx, '#7d9b5c');
  },
  haystack(ctx, p, scene) {
    shadow(ctx, 32);
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.quadraticCurveTo(-30, -52, 0, -66);
    ctx.quadraticCurveTo(30, -52, 34, 0);
    ctx.closePath();
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.4);
    ctx.strokeStyle = shade(p.c, 0.72);
    ctx.lineWidth = 2.2;
    const r = rng(p.seed);
    for (let i = 0; i < 9; i++) {
      const x = -24 + r() * 48;
      const y = -8 - r() * 40;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 12, y - 5);
      ctx.stroke();
    }
  },
  bamboo(ctx, p, scene) {
    shadow(ctx, 20);
    for (const [dx, h] of [[-14, 74], [0, 92], [14, 66]]) {
      ctx.fillStyle = shade(p.c, dx === 0 ? 1.1 : 0.88);
      rr(ctx, dx - 5, -h, 10, h, 5);
      ctx.fill();
      stroke(ctx, scene.ink, 1.8);
      rr(ctx, dx - 5, -h, 10, h, 5);
      ctx.stroke();
      ctx.fillStyle = shade(p.c, 0.66);
      for (let y = -h + 20; y < -8; y += 21) ctx.fillRect(dx - 5, y, 10, 3.4);
      ctx.strokeStyle = shade(p.c, 1.25);
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dx, -h + 4);
        ctx.quadraticCurveTo(dx + s * 18, -h - 4, dx + s * 26, -h + 8);
        ctx.stroke();
      }
      ctx.lineCap = 'butt';
    }
  },
  telescope(ctx, p, scene) {
    shadow(ctx, 26);
    ctx.strokeStyle = shade(scene.ink, 1.4);
    ctx.lineWidth = 4.4;
    for (const dx of [-20, 0, 20]) {
      ctx.beginPath();
      ctx.moveTo(0, -38);
      ctx.lineTo(dx, 0);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(0, -44);
    ctx.rotate(-0.58);
    rr(ctx, -34, -10, 72, 20, 9);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.6);
    rr(ctx, 30, -13, 14, 26, 4);
    fill(ctx, scene.accent);
    stroke(ctx, scene.ink, 2.2);
    rr(ctx, -44, -6, 12, 12, 4);
    fill(ctx, shade(p.c, 0.7));
    ctx.restore();
  },
  cat(ctx, p, scene) {
    shadow(ctx, 24);
    // Sitting cat, tail curled round: Pip in disguise, probably.
    ctx.beginPath();
    ctx.ellipse(0, -20, 19, 21, 0, 0, TAU);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.4);
    circ(ctx, 3, -50, 14.4);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.4);
    tri(ctx, -8, -60, -6, -76, 3, -63);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.2);
    tri(ctx, 8, -63, 17, -76, 18, -59);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.2);
    ctx.strokeStyle = p.c;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -8);
    ctx.quadraticCurveTo(-34, -6, -30, -30);
    ctx.stroke();
    ctx.lineCap = 'butt';
    circ(ctx, -2, -52, 2.2); fill(ctx, scene.ink);
    circ(ctx, 9, -52, 2.2); ctx.fill();
    ctx.strokeStyle = scene.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(3.4, -45, 4, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = scene.accent;
    ctx.fillRect(-7, -39, 21, 5);
    circ(ctx, 3.4, -31, 3.6);
    fill(ctx, '#e0c458');
  },
  fountain(ctx, p, scene) {
    shadow(ctx, 36);
    ctx.beginPath();
    ctx.ellipse(0, -8, 38, 13, 0, 0, TAU);
    fill(ctx, shade(p.c, 1.15));
    stroke(ctx, scene.ink, 2.6);
    ctx.beginPath();
    ctx.ellipse(0, -11, 31, 9, 0, 0, TAU);
    fill(ctx, '#7fb5c9');
    ctx.fillStyle = shade(p.c, 0.92);
    ctx.fillRect(-5, -46, 10, 36);
    ctx.beginPath();
    ctx.ellipse(0, -46, 19, 7, 0, 0, TAU);
    fill(ctx, shade(p.c, 1.15));
    stroke(ctx, scene.ink, 2.2);
    circ(ctx, 0, -58, 6.4);
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2);
    ctx.strokeStyle = 'rgba(190,225,238,0.9)';
    ctx.lineWidth = 2.6;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, -56);
      ctx.quadraticCurveTo(s * 22, -50, s * 27, -14);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(s * 14, -44);
      ctx.quadraticCurveTo(s * 26, -38, s * 30, -14);
      ctx.stroke();
    }
  },
  shelf(ctx, p, scene) {
    shadow(ctx, 30);
    rr(ctx, -30, -88, 60, 88, 3);
    fill(ctx, shade(p.c, 0.8));
    stroke(ctx, scene.ink, 2.6);
    const r = rng(p.seed);
    const bookCols = ['#e63946', '#06d6a0', '#118ab2', '#ffb703', '#9b5de5', '#f15bb5'];
    for (let shelf = 0; shelf < 3; shelf++) {
      const base = -8 - shelf * 28;
      let x = -25;
      while (x < 20) {
        const w = 6 + r() * 5;
        const h = 17 + r() * 7;
        ctx.fillStyle = bookCols[Math.floor(r() * bookCols.length)];
        ctx.fillRect(x, base - h, w, h);
        x += w + 1.6;
      }
      ctx.fillStyle = shade(p.c, 1.15);
      ctx.fillRect(-30, base, 60, 4.4);
    }
  },
  globe(ctx, p, scene) {
    shadow(ctx, 22);
    ctx.fillStyle = '#6e5138';
    ctx.fillRect(-3, -26, 6, 22);
    ctx.beginPath();
    ctx.ellipse(0, -3, 17, 4.6, 0, 0, TAU);
    ctx.fill();
    circ(ctx, 0, -56, 27);
    fill(ctx, '#7fa8b8');
    stroke(ctx, scene.ink, 2.6);
    ctx.save();
    circ(ctx, 0, -56, 27);
    ctx.clip();
    ctx.fillStyle = p.c;
    const r = rng(p.seed);
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(-18 + r() * 36, -74 + r() * 36, 7 + r() * 9, 5 + r() * 7, r() * 3, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = '#b5823c';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(0, -56, 31, Math.PI * 0.72, Math.PI * 1.62);
    ctx.stroke();
  },
  chair(ctx, p, scene) {
    shadow(ctx, 26);
    ctx.fillStyle = p.c;
    rr(ctx, -24, -64, 15, 52, 7); ctx.fill();
    rr(ctx, -26, -30, 52, 17, 7); ctx.fill();
    rr(ctx, 13, -44, 14, 32, 7); ctx.fill();
    stroke(ctx, scene.ink, 2.4);
    rr(ctx, -26, -30, 52, 17, 7); ctx.stroke();
    rr(ctx, -24, -64, 15, 52, 7); ctx.stroke();
    ctx.fillStyle = shade(p.c, 1.28);
    rr(ctx, -17, -38, 34, 11, 5); ctx.fill();
    ctx.fillStyle = '#6e5138';
    ctx.fillRect(-21, -13, 6, 13);
    ctx.fillRect(15, -13, 6, 13);
  },
  kelp(ctx, p, scene) {
    ctx.strokeStyle = p.c;
    ctx.lineCap = 'round';
    for (const [dx, h, w] of [[-13, 66, 6], [0, 88, 7.4], [13, 58, 6]]) {
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(dx, 0);
      ctx.bezierCurveTo(dx - 13, -h * 0.34, dx + 13, -h * 0.66, dx - 4, -h);
      ctx.stroke();
      ctx.fillStyle = shade(p.c, 1.35);
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.ellipse(dx + (i % 2 ? 8 : -8), -h * i / 3.4, 8, 4.4, i % 2 ? 0.6 : -0.6, 0, TAU);
        ctx.fill();
      }
    }
    ctx.lineCap = 'butt';
  },
  cloud(ctx, p, scene) {
    ctx.fillStyle = 'rgba(246,242,232,0.92)';
    for (const [dx, dy, r] of [[-24, -34, 17], [0, -44, 23], [25, -34, 18], [2, -30, 20]]) {
      circ(ctx, dx, dy, r);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.07)';
    ctx.beginPath();
    ctx.ellipse(2, -26, 34, 9, 0, 0, TAU);
    ctx.fill();
  },
  bird(ctx, p, scene) {
    ctx.strokeStyle = scene.ink;
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-13, -40, 13, Math.PI * 1.12, Math.PI * 1.94);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(13, -40, 13, Math.PI * 1.06, Math.PI * 1.88);
    ctx.stroke();
    ctx.lineCap = 'butt';
    circ(ctx, 0, -38, 3.4);
    fill(ctx, p.c);
  },
  star(ctx, p, scene) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 9 : 21;
      const x = Math.cos(a) * r;
      const y = -42 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    fill(ctx, p.c);
    stroke(ctx, scene.ink, 2.2);
    circ(ctx, 0, -42, 4);
    fill(ctx, '#f8f0d0');
  },
};

export const PAINTED_KINDS = Object.keys(PROPS);

// Draw one whole picture at (ox, oy): backdrop, then props back to
// front (sky, middle, foreground), each with its own flip and scale.
export function drawPicture(ctx, scene, props, ox, oy) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.beginPath();
  ctx.rect(0, 0, PIC_W, PIC_H);
  ctx.clip();
  BACKDROPS[scene.backdrop](ctx, scene);
  const order = { sky: 0, mid: 1, ground: 2 };
  const sorted = [...props].sort((a, b) => order[a.zone] - order[b.zone] || a.y - b.y);
  for (const p of sorted) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(p.flip * p.s, p.s);
    PROPS[p.type](ctx, p, scene);
    ctx.restore();
  }
  // Inner frame line so the picture reads as a framed painting.
  ctx.strokeStyle = 'rgba(20,16,24,0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, PIC_W - 3, PIC_H - 3);
  ctx.restore();
}
