// =====================================================
// INTERIOR: ROYAL MARKET HALL   (2 floors, joined by stairs)
// Floor 0: grand cashier counter, 4 shelf aisles, produce market, butcher + fish counter, bakery,
//          cheese and wine corner, fridge row, stone pillars, chandeliers, crest banners.
// Floor 1: royal pantry warehouse, cold room, packing table, office, staff dorm.
// Helpers (see inside_common.js): makePlan, shell, addStairs, solidBox, addChair, addBed.
// Builder parts used: box, cyl, cone, pyramid, ball, dot, slab, ellip.
// =====================================================
import { makePlan, shell, addStairs, solidBox, addChair, addBed } from './inside_common.js';

export const plan = makePlan(2);
plan.jobSpots.push({ id: 'cashier', label: 'Cashier', x: 0, z: -5.2, floor: 0 });

export function build(b, c) {
  // ---------- palette: forest green + gold on cream marble ----------
  const GOLD = 0xd9ac3c, GOLD_L = 0xf0cf72, GOLD_D = 0xa57c22;
  const GREEN = 0x1e4d37, GREEN_D = 0x133625, GREEN_M = 0x2f6b4d;
  const CREAM = 0xf3ead2, CREAM_D = 0xe0d4b4, STONE = 0xd8d0bc, STONE_D = 0xb4ab94;
  const WOOD = 0x6a4226, WOOD_L = 0x9a6a3a, WOOD_D = 0x45291a;
  const CREST = 0x8e1f2b, BRASS = 0xcaa24a, WICKER = 0xb98a4b, GLASS = 0xc9e6df, ICE = 0xdcecf2, DARK = 0x2a2118;
  const PROD = [0xc0392b, 0xe8b83a, 0x2e86c1, 0x58a05a, 0xf2e9d2, 0x8e5aa8, 0xe67e22, 0x2c8f7a, 0xd98cb3, 0x7a5230];
  const BOTTLE = [0x1f5a3a, 0x7a3b12, 0xcfe6d8, 0x6a1f2b, 0xe8b83a];

  let seed = 20260;                                            // fixed seed: the same shop every time
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  shell(b, plan, { floor: 0xf1e8d0, floorAlt: 0xe6dcc0, wall: 0x2f6b4d, ceiling: 0xf3ead2, trim: 0xd9ac3c });
  for (let k = 0; k < plan.stairs.length; k++) addStairs(b, plan, k, { stair: 0x45291a, tread: 0x9a6a3a, trim: 0x6a4226 });
  const T1 = plan.floors[1].top;

  // ---------- helpers ----------
  const solidCyl = (col, dia, h, x, z, fl = 0, lift = 0) => {       // round solid thing (barrel, pillar, plinth)
    const T = plan.floors[fl].top + lift;
    b.cyl(col, dia, h, x, T, z);
    plan.blocks.push([x - dia / 2, x + dia / 2, z - dia / 2, z + dia / 2, T, T + h]);
  };
  // wall-mounted parts: wall 'n' | 's' | 'w' | 'e', pos = along the wall, off = distance from the wall
  const wp = (wall, pos, off) => (wall === 'n' ? [pos, -8 + off] : wall === 's' ? [pos, 8 - off] : wall === 'w' ? [-12 + off, pos] : [12 - off, pos]);
  const wbox = (col, lw, h, dd, wall, pos, y, off, T) => {
    const [x, z] = wp(wall, pos, off);
    if (wall === 'n' || wall === 's') b.box(col, lw, h, dd, x, T + y, z); else b.box(col, dd, h, lw, x, T + y, z);
  };
  const wdot = (col, d, wall, pos, y, off, T) => { const [x, z] = wp(wall, pos, off); b.dot(col, d, x, T + y, z); };
  const wpyr = (col, w, h, wall, pos, y, off, T) => { const [x, z] = wp(wall, pos, off); b.pyramid(col, w, h, w, x, T + y, z); };

  const crest = (wall, pos, y, s, T) => {                            // gold shield with a crown
    wbox(GOLD, s, s * 1.15, 0.03, wall, pos, y, 0.07, T);
    wbox(CREST, s * 0.8, s * 0.95, 0.03, wall, pos, y + s * 0.08, 0.085, T);
    wbox(GOLD, s * 0.12, s * 0.8, 0.03, wall, pos, y + s * 0.15, 0.1, T);
    wbox(GOLD, s * 0.6, s * 0.12, 0.03, wall, pos, y + s * 0.5, 0.1, T);
    wbox(GOLD, s * 0.9, s * 0.1, 0.04, wall, pos, y + s * 1.15, 0.08, T);
    [-1, 0, 1].forEach((k) => wpyr(GOLD, s * 0.22, s * 0.28, wall, pos + k * s * 0.3, y + s * 1.25, 0.08, T));
  };
  const banner = (wall, pos, y, w, h, T) => {                        // hanging banner with a crest
    wbox(WOOD_D, w + 0.24, 0.06, 0.07, wall, pos, y + h, 0.05, T);
    wbox(GREEN_D, w, h, 0.03, wall, pos, y, 0.04, T);
    wbox(GOLD, w - 0.06, 0.04, 0.035, wall, pos, y + h - 0.12, 0.05, T);
    wbox(GOLD, w - 0.06, 0.04, 0.035, wall, pos, y + 0.1, 0.05, T);
    wbox(GOLD, 0.04, h - 0.2, 0.035, wall, pos - w / 2 + 0.05, y + 0.1, 0.05, T);
    wbox(GOLD, 0.04, h - 0.2, 0.035, wall, pos + w / 2 - 0.05, y + 0.1, 0.05, T);
    crest(wall, pos, y + h * 0.3, Math.min(0.5, w * 0.5), T);
    for (let i = 0; i <= 4; i++) wdot(GOLD, 0.07, wall, pos - w / 2 + 0.1 + (i * (w - 0.2)) / 4, y - 0.02, 0.05, T);
    [-1, 1].forEach((s) => wdot(GOLD_L, 0.08, wall, pos + s * (w / 2 + 0.13), y + h + 0.01, 0.05, T));
  };
  const painting = (wall, pos, y, w, h, kind, T) => {                // gold-framed painting
    wbox(GOLD, w + 0.14, h + 0.14, 0.05, wall, pos, y - 0.07, 0.04, T);
    if (kind === 0) {                                                // landscape
      wbox(0xbfd9e8, w, h, 0.03, wall, pos, y, 0.07, T);
      wbox(GREEN_M, w, h * 0.35, 0.035, wall, pos, y, 0.08, T);
      wdot(GOLD_L, h * 0.25, wall, pos + w * 0.25, y + h * 0.7, 0.14, T);
    } else if (kind === 1) {                                         // portrait
      wbox(GREEN_D, w, h, 0.03, wall, pos, y, 0.07, T);
      wdot(0xe8c9a0, h * 0.3, wall, pos, y + h * 0.62, 0.14, T);
      wbox(CREST, w * 0.55, h * 0.4, 0.035, wall, pos, y + h * 0.08, 0.08, T);
    } else {                                                         // still life
      wbox(CREAM, w, h, 0.03, wall, pos, y, 0.07, T);
      [0xc0392b, 0xe8b83a, 0x58a05a, 0x8e5aa8].forEach((col, i) => wdot(col, h * 0.22, wall, pos - w * 0.3 + i * w * 0.2, y + h * 0.3, 0.14, T));
      wbox(WOOD_L, w * 0.9, h * 0.12, 0.035, wall, pos, y + h * 0.1, 0.08, T);
    }
  };
  const pilaster = (wall, pos, T) => {                               // half pillar with gold bands
    wbox(STONE_D, 0.62, 0.2, 0.28, wall, pos, 0, 0.14, T);
    wbox(STONE, 0.5, 3.0, 0.22, wall, pos, 0.2, 0.11, T);
    [0.9, 1.9, 2.8].forEach((y) => wbox(GOLD, 0.54, 0.08, 0.24, wall, pos, y, 0.12, T));
    wbox(STONE_D, 0.62, 0.2, 0.28, wall, pos, 3.2, 0.14, T);
    wbox(GOLD, 0.66, 0.05, 0.3, wall, pos, 3.4, 0.15, T);
  };
  const pillar = (x, z, fl) => {                                     // free-standing stone pillar (solid)
    const T = plan.floors[fl].top;
    b.box(STONE_D, 0.95, 0.22, 0.95, x, T, z);
    b.cyl(STONE, 0.7, 2.9, x, T + 0.22, z);
    [0.3, 1.6, 2.95].forEach((y) => b.cyl(GOLD, 0.8, 0.1, x, T + y, z));
    b.box(STONE_D, 0.95, 0.2, 0.95, x, T + 3.12, z);
    b.box(GOLD, 1.0, 0.05, 1.0, x, T + 3.32, z);
    plan.blocks.push([x - 0.475, x + 0.475, z - 0.475, z + 0.475, T, T + 3.37]);
  };
  const chandelier = (x, z, T, y = 2.45) => {
    b.cyl(GOLD_D, 0.3, 0.08, x, T + 3.37, z);                        // ceiling rose
    b.box(GOLD_D, 0.03, 3.37 - y - 0.05, 0.03, x, T + y + 0.05, z);  // chain
    b.cyl(GOLD, 1.1, 0.06, x, T + y, z);
    b.cyl(GOLD_L, 0.5, 0.04, x, T + y + 0.06, z);
    b.ball(GOLD, 0.2, x, T + y - 0.12, z);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const px = x + Math.cos(a) * 0.5, pz = z + Math.sin(a) * 0.5;
      b.cyl(CREAM, 0.06, 0.2, px, T + y + 0.06, pz);
      b.dot(0xffe08a, 0.08, px, T + y + 0.3, pz);
    }
  };
  const lantern = (x, z, T, y = 2.4) => {
    b.box(GOLD_D, 0.02, 3.45 - y - 0.55, 0.02, x, T + y + 0.55, z);  // chain
    b.pyramid(GOLD, 0.4, 0.16, 0.4, x, T + y + 0.4, z);
    b.box(0xfff0b0, 0.24, 0.34, 0.24, x, T + y + 0.06, z);           // glowing glass
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => b.box(GOLD, 0.03, 0.4, 0.03, x + sx * 0.13, T + y + 0.03, z + sz * 0.13));
    b.box(GOLD, 0.3, 0.05, 0.3, x, T + y, z);
    b.ball(GOLD_L, 0.1, x, T + y - 0.05, z);
  };
  const plant = (x, z, fl) => {                                      // potted palm in a gold-banded pot
    const T = plan.floors[fl].top;
    solidCyl(0x7a3b12, 0.6, 0.5, x, z, fl);
    b.cyl(GOLD, 0.64, 0.06, x, T + 0.44, z);
    b.cyl(WOOD_D, 0.08, 0.7, x, T + 0.5, z);
    [[0, 0], [0.18, 0.1], [-0.18, 0.1], [0.05, -0.18]].forEach(([dx, dz], i) => {
      b.cone(i % 2 ? GREEN_M : 0x3f8a4f, 0.5, 0.9 + i * 0.1, x + dx, T + 0.9, z + dz);
    });
    b.ball(0x3f8a4f, 0.55, x, T + 1.2, z, 0.8);
  };

  // ---------- shelves and stock ----------
  const stock = (a0, a1, fixed, axis, y, T, skip) => {               // product boxes, tins, bottles and jars on a plank
    for (let v = a0; v < a1; v += 0.2 + rnd() * 0.08) {
      if (skip.some((p) => Math.abs(v - p) < 0.14)) continue;
      const x = axis === 'x' ? v : fixed, z = axis === 'x' ? fixed : v;
      const top = T + y + 0.04, t = Math.floor(rnd() * 4), col = pick(PROD);
      if (t === 0) b.box(col, 0.15, 0.14 + rnd() * 0.12, 0.12, x, top, z);
      else if (t === 1) { b.cyl(col, 0.13, 0.16, x, top, z); b.cyl(GOLD, 0.135, 0.02, x, top + 0.16, z); }
      else if (t === 2) { const bc = pick(BOTTLE); b.cyl(bc, 0.1, 0.2, x, top, z); b.cyl(bc, 0.04, 0.09, x, top + 0.2, z); }
      else { b.cyl(col, 0.14, 0.13, x, top, z); b.cyl(CREAM, 0.15, 0.03, x, top + 0.13, z); }
    }
  };
  const gondola = (cx, cz, len) => {                                 // double-sided carved wood shelf, gold edges
    solidBox(b, plan, WOOD, cx, cz, len, 0.7, 1.9, 0);
    const posts = [0, 1, 2, 3].map((i) => cx - len / 2 + (len * i) / 3);
    [0.2, 0.64, 1.08, 1.52].forEach((y) => {
      b.box(WOOD_L, len - 0.06, 0.04, 0.96, cx, y, cz);
      [-1, 1].forEach((s) => {
        b.box(GOLD, len - 0.06, 0.05, 0.025, cx, y - 0.005, cz + s * 0.4875);
        stock(cx - len / 2 + 0.12, cx + len / 2 - 0.12, cz + s * 0.4, 'x', y, 0, posts);
      });
    });
    posts.forEach((p) => b.box(WOOD_D, 0.1, 1.9, 0.98, p, 0, cz));
    b.box(WOOD_D, len + 0.1, 0.1, 1.0, cx, 1.9, cz);
    b.box(GOLD, len + 0.12, 0.04, 1.02, cx, 2.0, cz);
    for (let x = cx - len / 2 + 0.2; x < cx + len / 2; x += 0.5) [-1, 1].forEach((s) => b.dot(GOLD_L, 0.06, x, 1.95, cz + s * 0.51));
    b.box(WOOD_D, len + 0.04, 0.1, 0.98, cx, 0, cz);
    [-1, 1].forEach((s) => b.ball(GOLD, 0.18, cx + s * (len / 2 + 0.02), 2.12, cz));
  };
  const wallShelf = (x, z0, z1) => {                                 // single-sided shelf on the west wall
    const len = z1 - z0, cz = (z0 + z1) / 2;
    solidBox(b, plan, WOOD, x, cz, 0.5, len, 2.2, 0);
    const posts = [];
    for (let z = z0; z <= z1 + 0.01; z += len / 4) posts.push(z);
    [0.25, 0.7, 1.15, 1.6, 2.0].forEach((y) => {
      b.box(WOOD_L, 0.58, 0.04, len - 0.06, x + 0.04, y, cz);
      b.box(GOLD, 0.025, 0.05, len - 0.06, x + 0.29, y - 0.005, cz);
      stock(z0 + 0.12, z1 - 0.12, x + 0.2, 'z', y, 0, posts);
    });
    posts.forEach((p) => b.box(WOOD_D, 0.6, 2.2, 0.1, x + 0.05, 0, p));
    b.box(GOLD, 0.62, 0.05, len - 0.04, x + 0.06, 2.2, cz);
  };
  const fridge = (x) => {                                            // glass-door fridge on the north wall
    solidBox(b, plan, GREEN_D, x, -7.65, 1.05, 0.7, 2.1, 0);
    const fz = -7.3 + 0.015;
    b.box(GLASS, 0.85, 1.55, 0.03, x, 0.35, fz);
    [0.7, 1.1, 1.5].forEach((y) => {
      b.box(CREAM_D, 0.85, 0.03, 0.05, x, y, fz + 0.02);
      for (let i = 0; i < 4; i++) b.box(pick([0xf7f3ea, 0x2e86c1, 0xe8b83a, 0x58a05a, 0xd98cb3]), 0.12, 0.2, 0.08, x - 0.3 + i * 0.2, y + 0.03, fz + 0.045);
    });
    b.box(GOLD, 0.035, 0.55, 0.05, x + 0.38, 0.8, fz + 0.04);
    b.box(GOLD, 1.05, 0.1, 0.03, x, 0, fz);
    b.box(GOLD, 1.09, 0.08, 0.74, x, 2.1, -7.65);
    b.box(CREAM, 0.7, 0.12, 0.02, x, 1.93, fz);
    b.dot(GOLD, 0.07, x, 1.99, fz + 0.015);
  };

  // ---------- fruit and vegetable crates ----------
  const crate = (x, z, y, kind) => {                                 // wooden crate piled with produce
    b.box(WOOD_L, 0.6, 0.22, 0.5, x, y, z);
    b.box(WOOD_D, 0.62, 0.03, 0.52, x, y + 0.2, z);
    b.box(GOLD, 0.62, 0.02, 0.02, x, y + 0.1, z + 0.255);
    const top = y + 0.22;
    for (let i = 0; i < 9; i++) {
      const px = x - 0.2 + (i % 3) * 0.2 + (rnd() - 0.5) * 0.04, pz = z - 0.15 + Math.floor(i / 3) * 0.15, ph = top + (i % 2) * 0.08;
      if (kind === 0) b.ball(0xc0392b, 0.16, px, ph + 0.08, pz);                                  // apples
      else if (kind === 1) b.ball(0xe67e22, 0.16, px, ph + 0.08, pz);                             // oranges
      else if (kind === 2) b.ellip(0xf0d23a, 0.12, 0.1, 0.17, px, ph + 0.06, pz);                 // lemons
      else if (kind === 3) b.ellip(0x9ccb4a, 0.12, 0.17, 0.12, px, ph + 0.09, pz);                // pears
      else if (kind === 4) b.ball(0xd9322a, 0.15, px, ph + 0.075, pz);                            // tomatoes
      else if (kind === 5) b.ellip(0x4a2a6b, 0.13, 0.12, 0.3, px, ph + 0.07, pz);                 // aubergines
      else if (kind === 6) b.ellip(0xe9822b, 0.06, 0.06, 0.3, px, ph + 0.04, pz, 0, i * 0.5, 0);  // carrots
      else if (kind === 7) b.ball(0x7fb04a, 0.24, px, ph + 0.12, pz);                             // cabbages
      else if (kind === 8) b.ball(0xe07b1a, 0.22, px, ph + 0.1, pz, 0.8);                         // pumpkins
      else if (kind === 9) b.ball(i % 2 ? 0xf2c230 : 0x2fa04a, 0.15, px, ph + 0.075, pz);         // peppers
      else if (kind === 10) b.dot(0x6a2c91, 0.07, px, ph + 0.05, pz);                             // grapes
      else b.dot(0xd62a3a, 0.07, px, ph + 0.05, pz);                                              // strawberries
    }
  };

  // ---------- wall dressing (carved wainscot, gold rails, cornice) ----------
  const dressWalls = (T, fl) => {
    const runs = [['n', -11.8, 11.8], ['s', -11.8, 11.8], ['w', -7.8, 7.8], ['e', -7.8, 7.8]];
    runs.forEach(([wall, a, z]) => {
      for (let p = a + 0.6; p < z - 0.5; p += 1.2) {
        if (wall === 's' && fl === 0 && Math.abs(p) < 1.9) continue;                  // the door
        if (wall === 'e' && Math.abs(p) < 4.5) continue;                              // the staircase side
        wbox(WOOD, 1.08, 0.7, 0.04, wall, p, 0.22, 0.03, T);
        wbox(GOLD_D, 0.5, 0.04, 0.045, wall, p, 0.55, 0.035, T);
      }
      wbox(GOLD, z - a, 0.05, 0.08, wall, (a + z) / 2, 0.95, 0.045, T);
      wbox(STONE, z - a, 0.14, 0.08, wall, (a + z) / 2, 3.15, 0.045, T);
      wbox(GOLD, z - a, 0.1, 0.1, wall, (a + z) / 2, 3.3, 0.05, T);
    });
  };

  // =====================================================
  // FLOOR 0: the market hall
  // =====================================================
  dressWalls(0, 0);

  // --- cream marble floor with a dark green and gold diamond pattern ---
  for (let gx = -11; gx <= 11; gx += 2) for (let gz = -7; gz <= 7; gz += 2) {
    if (gx > 8.5 && Math.abs(gz) < 5) continue;
    b.slab(GREEN_D, 1.15, 0.02, 1.15, gx, 0.01, gz, 0, Math.PI / 4, 0);
    b.slab(GOLD, 0.62, 0.012, 0.62, gx, 0.026, gz, 0, Math.PI / 4, 0);
  }
  for (let gx = -10; gx <= 10; gx += 2) for (let gz = -6; gz <= 6; gz += 2) {
    if (gx > 8.5 && Math.abs(gz) < 5) continue;
    b.slab(GOLD, 0.36, 0.012, 0.36, gx, 0.016, gz, 0, Math.PI / 4, 0);
  }
  b.box(GOLD, 22.8, 0.015, 0.1, 0, 0.0, -7.55);
  b.box(GOLD, 22.8, 0.015, 0.1, 0, 0.0, 7.55);
  b.box(GOLD, 0.1, 0.015, 15.1, -11.4, 0.0, 0);
  b.box(GREEN, 2.2, 0.03, 10.8, 0, 0, 2.6);                                          // royal runner
  [-1.03, 1.03].forEach((x) => b.box(GOLD, 0.07, 0.035, 10.8, x, 0, 2.6));

  // --- stone pillars with gold bands, chandeliers and lanterns ---
  pillar(-3.4, 0.6, 0);
  pillar(3.4, 0.6, 0);
  [[0, 0.8], [0, -6.2], [-7.7, -1.5], [7.0, 0.2], [-7.7, 5.5], [7.0, 5.8]].forEach(([x, z]) => chandelier(x, z, 0));
  [[-2.5, 3.0], [2.5, 3.0], [-5.2, 3.4], [-10.5, 3.4], [10.5, 5.5], [10.5, -6.0], [-2.5, -6.8], [2.5, -6.8]].forEach(([x, z]) => lantern(x, z, 0));

  // --- grand cashier counter at the job spot (x 0, z -5.2 stands behind it) ---
  solidBox(b, plan, GREEN, 0, -3.7, 5.4, 1.0, 1.05, 0);
  solidBox(b, plan, CREAM, 0, -3.7, 5.6, 1.2, 0.06, 0, 1.05);
  [-4.3, -3.1].forEach((z) => b.box(GOLD, 5.62, 0.05, 0.04, 0, 1.07, z));
  b.box(GOLD, 5.4, 0.08, 0.04, 0, 0.98, -3.17);
  for (let i = -2; i <= 2; i++) {
    b.box(GOLD, 0.98, 0.78, 0.015, i, 0.11, -3.195);
    b.box(GREEN_M, 0.9, 0.7, 0.02, i, 0.15, -3.19);
    if (i !== 0) b.box(GOLD_D, 0.5, 0.04, 0.025, i, 0.48, -3.18);
  }
  b.box(GOLD, 0.5, 0.58, 0.02, 0, 0.2, -3.18);                                       // crest on the middle panel
  b.box(CREST, 0.4, 0.46, 0.02, 0, 0.26, -3.17);
  b.box(GOLD, 0.06, 0.38, 0.02, 0, 0.3, -3.16);
  [-1, 0, 1].forEach((k) => b.pyramid(GOLD, 0.12, 0.14, 0.12, k * 0.16, 0.8, -3.18));
  [-2.8, 2.8].forEach((x) => { b.ball(GOLD, 0.26, x, 1.2, -3.7); b.cyl(GOLD_D, 0.2, 0.15, x, 1.11, -3.7); });
  b.box(BRASS, 0.5, 0.3, 0.4, -1.2, 1.11, -3.75);                                    // brass register
  b.box(GOLD_D, 0.54, 0.05, 0.44, -1.2, 1.11, -3.75);
  b.slab(DARK, 0.3, 0.18, 0.03, -1.2, 1.55, -3.92, -0.3, 0, 0);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) b.box(CREAM, 0.07, 0.02, 0.05, -1.32 + i * 0.12, 1.42, -3.68 + j * 0.08);
  b.dot(GOLD_L, 0.06, -1.2, 1.3, -3.54);
  b.ball(GOLD, 0.14, -0.55, 1.18, -3.55);                                            // service bell
  b.cyl(GOLD_D, 0.16, 0.04, -0.55, 1.11, -3.55);
  b.cyl(BRASS, 0.35, 0.05, 1.0, 1.11, -3.7);                                         // brass scale
  b.cyl(BRASS, 0.06, 0.4, 1.0, 1.16, -3.7);
  b.box(BRASS, 0.7, 0.03, 0.03, 1.0, 1.56, -3.7);
  [-1, 1].forEach((s) => {
    b.box(GOLD_D, 0.01, 0.28, 0.01, 1.0 + s * 0.33, 1.28, -3.7);
    b.cyl(BRASS, 0.28, 0.03, 1.0 + s * 0.33, 1.25, -3.7);
  });
  b.ball(0xc0392b, 0.13, 0.67, 1.35, -3.7);
  b.cyl(DARK, 0.07, 0.05, 1.33, 1.28, -3.7);
  b.ball(GOLD, 0.08, 1.0, 1.6, -3.7);
  [0.22, 0.44, 0.66].forEach((y, i) => {                                             // basket stack
    b.cyl(WICKER, 0.5 - i * 0.04, 0.22, 2.1, 1.11 + y - 0.22, -3.7);
    b.cyl(WOOD_D, 0.52 - i * 0.04, 0.03, 2.1, 1.11 + y - 0.05, -3.7);
  });
  b.box(CREAM, 0.5, 0.2, 0.02, 0.1, 1.11, -4.2);                                     // ledger
  b.box(WOOD_D, 0.5, 0.04, 0.3, 0.1, 1.11, -3.9);

  // --- the central display: marble plinth with a brass scale and baskets ---
  solidCyl(CREAM_D, 2.0, 0.5, 0, 0.8);
  b.cyl(GOLD, 2.06, 0.06, 0, 0.5, 0.8);
  b.cyl(GREEN, 1.8, 0.1, 0, 0.56, 0.8);
  b.cyl(BRASS, 0.4, 0.1, 0, 0.66, 0.8);
  b.cyl(BRASS, 0.1, 1.5, 0, 0.76, 0.8);
  b.box(BRASS, 1.6, 0.05, 0.05, 0, 2.2, 0.8);
  b.ball(GOLD, 0.18, 0, 2.35, 0.8);
  [-1, 1].forEach((s) => {
    b.box(GOLD_D, 0.02, 0.8, 0.02, s * 0.75, 1.42, 0.8);
    b.cyl(BRASS, 0.6, 0.04, s * 0.75, 1.38, 0.8);
    b.cyl(GOLD_L, 0.62, 0.02, s * 0.75, 1.42, 0.8);
  });
  [[-0.9, 1.5], [-0.6, 1.5], [-0.75, 1.65]].forEach(([x, y], i) => b.ball(i === 2 ? 0xe8b83a : 0xc0392b, 0.18, x + 0.05, y, 0.8));
  [[0.6, 0.75], [0.8, 0.7], [0.9, 0.9]].forEach(([x, z0]) => b.ball(0xe67e22, 0.17, x, 1.5, z0 + 0.05));
  [[-0.65, 0.2], [0.65, 1.4], [-0.6, 1.4], [0.65, 0.2]].forEach(([x, z], i) => {
    b.cyl(WICKER, 0.42, 0.22, x, 0.66, z);
    [0, 1, 2].forEach((k) => b.ball(PROD[(i * 3 + k) % PROD.length], 0.15, x - 0.08 + k * 0.08, 0.92, z + (k % 2) * 0.06));
  });

  // --- 4 aisles of carved wooden shelves (gondolas) with a shelf run on the west wall ---
  [-5.3, -2.8, -0.3, 2.2].forEach((z) => gondola(-7.7, z, 4.4));
  wallShelf(-11.75, -5.6, 2.5);

  // --- fridge row on the north wall ---
  [-10.5, -9.4, -8.3, -7.2, -6.1, -5.0, 4.6, 5.7, 6.8, 7.9, 9.0].forEach((x) => fridge(x));

  // --- produce market: a long stall with an awning, crates of fruit and vegetables ---
  solidBox(b, plan, WOOD, -7.8, 4.7, 6.0, 0.9, 0.85, 0);
  b.box(WOOD_L, 6.1, 0.05, 1.0, -7.8, 0.85, 4.7);
  b.box(GOLD, 6.1, 0.06, 0.04, -7.8, 0.82, 5.2);
  [-10.85, -4.75].forEach((x) => [4.15, 5.25].forEach((z) => solidBox(b, plan, GOLD_D, x, z, 0.1, 0.1, 2.55, 0)));
  for (let i = 0; i < 10; i++) b.box(i % 2 ? CREAM : GREEN, 0.62, 0.08, 1.6, -10.8 + i * 0.62 + 0.31, 2.55, 4.7);
  for (let i = 0; i <= 10; i++) b.dot(GOLD, 0.08, -10.8 + i * 0.6, 2.52, 5.5);
  for (let i = 0; i < 9; i++) crate(-10.2 + i * 0.66, 4.7, 0.9, i % 12);
  solidBox(b, plan, WOOD, -8.1, 7.6, 5.0, 0.8, 0.85, 0);                              // second stall at the south wall
  b.box(WOOD_L, 5.1, 0.05, 0.8, -8.1, 0.85, 7.6);
  for (let i = 0; i < 7; i++) {
    crate(-10.2 + i * 0.7, 7.55, 0.9, (i + 9) % 12);
    if (i % 2 === 0) crate(-10.2 + i * 0.7, 7.68, 1.12, (i + 4) % 12);
  }

  // --- butcher and fish counter with a glass case ---
  solidBox(b, plan, GREEN, 6.2, -5.0, 3.6, 0.9, 0.85, 0);
  b.box(GOLD, 3.7, 0.05, 1.0, 6.2, 0.85, -5.0);
  b.box(GOLD, 3.6, 0.06, 0.03, 6.2, 0.1, -4.54);
  b.box(CREAM, 3.5, 0.06, 0.8, 6.2, 0.9, -5.0);                                       // marble top
  [4.5, 7.9].forEach((x) => [-5.4, -4.6].forEach((z) => b.box(GOLD, 0.05, 0.5, 0.05, x, 0.96, z)));
  [-5.4, -4.6].forEach((z) => b.box(GOLD, 3.5, 0.04, 0.04, 6.2, 1.46, z));
  b.box(GLASS, 3.5, 0.1, 0.03, 6.2, 0.98, -4.6);                                      // glass lip
  b.box(GLASS, 0.03, 0.5, 0.8, 4.5, 0.96, -5.0);
  b.box(GLASS, 0.03, 0.5, 0.8, 7.9, 0.96, -5.0);
  [0, 1, 2, 3].forEach((i) => b.ellip(i % 2 ? 0xe08080 : 0xc0504d, 0.3, 0.12, 0.2, 4.9 + i * 0.35, 1.02, -5.0 + (i % 2) * 0.12));   // meat
  [0, 1, 2].forEach((i) => b.slab(0xd9a0a0, 0.5, 0.1, 0.1, 5.15 + i * 0.4, 1.05, -4.8, 0, 0.2 * i, 0));                         // sausages
  b.box(0xe8f4f8, 1.4, 0.04, 0.7, 7.1, 0.96, -5.0);                                    // fish on ice
  [0, 1, 2].forEach((i) => {
    b.ellip(0x9fb8c8, 0.45, 0.12, 0.14, 6.85 + i * 0.28, 1.04, -5.15 + i * 0.12, 0, 0.15, 0);
    b.pyramid(0x7f98a8, 0.12, 0.12, 0.04, 7.08 + i * 0.28, 1.0, -5.1 + i * 0.12);
    b.dot(DARK, 0.04, 6.74 + i * 0.28, 1.06, -5.08 + i * 0.12);
  });
  b.box(DARK, 0.5, 0.04, 0.25, 8.0, 0.9, -4.7);                                       // cutting block and cleaver
  b.box(0xb8bcc4, 0.2, 0.02, 0.12, 8.0, 0.94, -4.7);
  b.box(WOOD_D, 3.7, 0.06, 0.06, 6.2, 2.7, -5.0);                                     // hanging rail with hams
  [0, 1, 2, 3, 4].forEach((i) => {
    b.box(GOLD_D, 0.01, 0.2, 0.01, 4.7 + i * 0.7, 2.5, -5.0);
    b.ellip(i % 2 ? 0xb5483a : 0xd98a7a, 0.3, 0.4, 0.25, 4.7 + i * 0.7, 2.1, -5.0);
  });
  b.box(WOOD_D, 1.3, 0.5, 0.05, 5.4, 2.9, -4.6);                                      // two hanging signs
  b.box(GOLD, 1.2, 0.4, 0.06, 5.4, 2.95, -4.6);
  b.ellip(0xd98a7a, 0.4, 0.22, 0.04, 5.4, 3.1, -4.55);
  b.box(WOOD_D, 1.3, 0.5, 0.05, 7.0, 2.9, -4.6);
  b.box(GOLD, 1.2, 0.4, 0.06, 7.0, 2.95, -4.6);
  b.ellip(0x9fb8c8, 0.4, 0.18, 0.04, 6.95, 3.1, -4.55);
  b.pyramid(0x7f98a8, 0.12, 0.14, 0.04, 7.2, 3.02, -4.55);

  // --- bakery stand: tiers of bread, baskets and cakes ---
  solidBox(b, plan, WOOD, 6.6, -1.2, 2.6, 1.0, 0.8, 0);
  b.box(GOLD, 2.7, 0.05, 1.1, 6.6, 0.8, -1.2);
  solidBox(b, plan, WOOD_L, 6.6, -1.3, 2.2, 0.6, 0.45, 0, 0.85);
  b.box(GOLD, 2.3, 0.04, 0.7, 6.6, 1.3, -1.3);
  b.box(GREEN, 2.5, 0.02, 0.9, 6.6, 0.85, -1.2);
  for (let i = 0; i < 5; i++) {
    b.ellip(0xc98a3c, 0.32, 0.18, 0.26, 5.6 + i * 0.4, 0.95, -0.95);                  // round loaves
    b.slab(0xd9a24a, 0.8, 0.1, 0.1, 5.8 + i * 0.1, 1.42 + i * 0.05, -1.3 + (i % 2) * 0.15, 0, 0.25 * i, 0);    // baguettes
  }
  [0, 1, 2].forEach((i) => {
    b.cyl(WICKER, 0.4, 0.18, 7.3, 0.85 + i * 0.0, -1.0 - i * 0.18);
    b.ellip(0xe0a85a, 0.16, 0.1, 0.26, 7.25 + i * 0.05, 1.07, -1.0 - i * 0.18, 0, 0.5 * i, 0);                   // croissants
  });
  [0, 1].forEach((i) => {
    b.cyl(CREAM, 0.34, 0.14, 5.75 + i * 0.5, 1.75, -1.3);
    b.cyl(0xd98cb3, 0.3, 0.1, 5.75 + i * 0.5, 1.89, -1.3);
    b.dot(0xc0392b, 0.08, 5.75 + i * 0.5, 2.0, -1.3);
  });
  b.cyl(CREAM, 0.5, 0.05, 6.6, 1.75, -1.3);
  b.ball(GOLD, 0.12, 6.6, 1.85, -1.3);
  b.box(WOOD_D, 1.4, 0.3, 0.04, 6.6, 1.95, -1.65);                                    // sign
  b.box(GOLD, 1.3, 0.04, 0.05, 6.6, 2.22, -1.65);

  // --- cheese and wine corner: cheese table, wine rack, barrels ---
  solidBox(b, plan, WOOD, 5.4, 5.1, 2.2, 1.0, 0.85, 0);
  b.box(GOLD, 2.3, 0.05, 1.1, 5.4, 0.85, 5.1);
  b.box(WOOD_L, 2.2, 0.03, 0.9, 5.4, 0.9, 5.1);
  [[4.8, 4.95, 0], [4.8, 4.95, 1], [5.5, 5.2, 0], [6.1, 4.9, 0]].forEach(([x, z, k], i) => {
    b.cyl(i % 2 ? 0xe8c15a : 0xe08a3a, 0.5, 0.14, x, 0.93 + k * 0.15, z);
    b.cyl(0xc99a3a, 0.5, 0.02, x, 1.07 + k * 0.15, z);
  });
  b.ellip(0xf0d27a, 0.3, 0.14, 0.22, 5.4, 0.96, 5.4);
  solidBox(b, plan, WOOD, 6.6, 7.75, 3.2, 0.5, 2.2, 0);                                // wine rack on the south wall
  for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) {
    b.dot(r % 2 ? 0x1f3d2a : 0x6a1f2b, 0.13, 5.15 + i * 0.26, 0.3 + r * 0.38, 7.47);
  }
  for (let r = 0; r <= 5; r++) b.box(GOLD_D, 3.2, 0.04, 0.04, 6.6, 0.1 + r * 0.38, 7.48);
  for (let i = 0; i <= 12; i++) b.box(GOLD_D, 0.03, 1.9, 0.04, 5.0 + i * 0.26, 0.1, 7.48);
  b.box(GOLD, 3.3, 0.08, 0.56, 6.6, 2.2, 7.72);
  [[8.9, 7.35], [8.9, 6.4]].forEach(([x, z]) => {
    solidCyl(WOOD_L, 0.9, 1.0, x, z);
    [0.15, 0.78].forEach((y) => b.cyl(GOLD, 0.93, 0.05, x, y, z));
    b.cyl(WOOD_D, 0.7, 0.03, x, 1.0, z);
    b.dot(GOLD_L, 0.07, x - 0.46, 0.5, z);
  });
  b.ellip(WOOD_L, 0.8, 0.8, 0.95, 8.9, 1.35, 6.9);                                     // small cask on top
  b.box(GOLD, 0.8, 0.05, 0.05, 8.9, 1.35, 6.43);

  // --- plants, banners with crests, paintings, pilasters: no empty walls ---
  plant(-3.2, 7.4, 0);
  plant(3.2, 7.4, 0);
  plant(11.4, -6.6, 0);
  plant(11.55, 7.5, 0);
  [-7.2, 7.2].forEach((x) => banner('n', x, 2.25, 0.95, 1.1, 0));
  [-2.4, 2.4].forEach((x) => banner('n', x, 1.1, 1.0, 2.2, 0));
  [-9.6, -4.8, 0, 4.8, 9.6].forEach((x) => crest('n', x, 3.0, 0.3, 0));
  [-3.5, 3.5, -11.4, 11.4].forEach((x) => pilaster('n', x, 0));
  [-7.2, 7.2].forEach((x) => pilaster('s', x, 0));
  [-2.4, 2.4].forEach((x) => banner('s', x, 1.5, 0.9, 1.8, 0));
  [-9.6, -4.8, 4.8, 9.6].forEach((x) => crest('s', x, 3.0, 0.3, 0));
  [-4.3, -1.3, 1.5].forEach((z, i) => painting('w', z, 2.4, 1.2, 0.8, i % 3, 0));
  banner('w', -7.0, 1.4, 0.9, 1.9, 0);
  banner('w', 4.3, 1.4, 0.9, 1.9, 0);
  [-6.2, 6.2].forEach((z) => crest('w', z, 3.0, 0.3, 0));
  banner('e', -4.4, 1.4, 0.8, 1.9, 0);
  banner('e', 4.35, 1.4, 0.7, 1.9, 0);
  [-6.2, 6.2].forEach((z) => crest('e', z, 3.0, 0.3, 0));
  pilaster('e', -7.65, 0);
  pilaster('e', 7.65, 0);

  // =====================================================
  // FLOOR 1: the royal pantry warehouse
  // =====================================================
  dressWalls(T1, 1);

  // --- plank floor ---
  for (let i = 0; i < 24; i++) {
    const x = -11.5 + i, col = i % 2 ? 0x7a5530 : 0x6b4a2a;
    if (x > 9.0) {
      b.box(col, 0.96, 0.02, 4.0, x, T1, -6.0);
      b.box(col, 0.96, 0.02, 4.0, x, T1, 6.0);
    } else b.box(col, 0.96, 0.02, 16, x, T1, 0);
  }

  // --- pillars, chandeliers, lanterns ---
  pillar(-3.6, 3.0, 1);
  pillar(3.6, 3.0, 1);
  [[0, 0.5], [-6.5, -1.5], [6.0, -1.5], [6.5, 5.5], [-8, 5.0]].forEach(([x, z]) => chandelier(x, z, T1));
  [[-2.5, -5.0], [2.5, -5.0], [-3.2, 5.0], [3.2, 5.0], [7.6, -5.2], [-7.5, 0.5]].forEach(([x, z]) => lantern(x, z, T1));

  // --- stacked goods ---
  const crateStack = (x, z, levels) => {
    const h = 0.45 * levels;
    solidBox(b, plan, WOOD_L, x, z, 1.2, 1.0, h, 1);
    for (let l = 0; l < levels; l++) {
      b.box(WOOD_D, 1.22, 0.04, 0.02, x, T1 + l * 0.45 + 0.2, z + 0.505);
      b.box(WOOD_D, 1.22, 0.04, 0.02, x, T1 + l * 0.45 + 0.4, z + 0.505);
      b.box(GOLD, 0.3, 0.16, 0.012, x - 0.3, T1 + l * 0.45 + 0.1, z + 0.51);
      b.dot(GREEN_M, 0.07, x - 0.3, T1 + l * 0.45 + 0.18, z + 0.52);
    }
    [-0.58, 0.58].forEach((dx) => b.box(WOOD_D, 0.06, h, 1.02, x + dx, T1, z));
    b.box(GOLD_D, 1.24, 0.03, 1.04, x, T1 + h, z);
    if (levels < 3) for (let i = 0; i < 5; i++) b.ball(pick(PROD), 0.18, x - 0.4 + i * 0.2, T1 + h + 0.1, z + ((i % 2) - 0.5) * 0.3);
  };
  const sackPile = (x, z) => {
    solidBox(b, plan, 0x8a7040, x, z, 1.2, 0.9, 0.45, 1);
    [[-0.3, 0, 0.45], [0.3, 0, 0.45], [0, 0.1, 0.8], [-0.35, 0.25, 0.1], [0.35, 0.25, 0.1]].forEach(([dx, dz, dy], i) => {
      b.ellip(i % 2 ? 0xdccfa9 : 0xcfc08e, 0.6, 0.35, 0.42, x + dx, T1 + 0.3 + dy * 0.7, z + dz);
      b.dot(GOLD, 0.06, x + dx, T1 + 0.45 + dy * 0.7, z + dz + 0.22);
    });
  };
  const barrel = (x, z) => {
    solidCyl(WOOD_L, 0.9, 1.0, x, z, 1);
    [0.15, 0.78].forEach((y) => b.cyl(GOLD, 0.93, 0.05, x, T1 + y, z));
    b.cyl(WOOD_D, 0.7, 0.03, x, T1 + 1.0, z);
  };
  [-4.6, -3.2, -1.8, -0.4, 1.0, 2.4, 3.8, 5.2, 6.6].forEach((x, i) => {            // row along the north wall
    if (i % 4 === 1) sackPile(x, -7.4); else crateStack(x, -7.4, 2 + (i % 2));
  });
  barrel(-4.2, -3.4); barrel(-3.1, -3.4); sackPile(-1.2, -3.4);                     // middle row
  crateStack(0.3, -3.4, 2); crateStack(1.7, -3.4, 3); barrel(3.1, -3.4); barrel(4.2, -3.4);
  sackPile(5.6, -3.4); crateStack(7.0, -3.4, 2);
  sackPile(6.0, 0.6); barrel(7.4, 2.4);

  // --- packing table ---
  solidBox(b, plan, WOOD, 0, -0.6, 3.2, 1.2, 0.85, 1);
  b.box(CREAM, 3.3, 0.05, 1.3, 0, T1 + 0.85, -0.6);
  b.box(GOLD, 3.3, 0.04, 0.04, 0, T1 + 0.88, 0.05);
  [-1.2, -0.4, 0.4].forEach((x, i) => { b.box(0xb98a4b, 0.45, 0.25, 0.35, x, T1 + 0.9, -0.5); b.box(GOLD, 0.47, 0.03, 0.06, x, T1 + 1.0, -0.5); });
  b.cyl(CREAM_D, 0.3, 0.4, 1.2, T1 + 0.9, -0.5);
  b.cyl(CREST, 0.32, 0.05, 1.2, T1 + 1.0, -0.5);
  b.cyl(BRASS, 0.3, 0.04, 1.0, T1 + 0.9, -0.9);
  b.cyl(BRASS, 0.05, 0.3, 1.0, T1 + 0.94, -0.9);
  b.box(BRASS, 0.5, 0.025, 0.025, 1.0, T1 + 1.22, -0.9);
  [-0.2, 0.2].forEach((dx) => b.cyl(BRASS, 0.2, 0.025, 1.0 + dx * 1.0, T1 + 1.0, -0.9));

  // --- cold room (north-west corner, frosted walls, door gap on its east side) ---
  solidBox(b, plan, ICE, -9.4, -4.4, 5.0, 0.16, 2.7, 1);                             // south wall
  solidBox(b, plan, ICE, -6.9, -7.25, 0.16, 1.3, 2.7, 1);                            // east wall, north part
  solidBox(b, plan, ICE, -6.9, -4.79, 0.16, 0.62, 2.7, 1);                           // east wall, south part
  [-6.58, -5.12].forEach((z) => b.box(GOLD, 0.24, 2.8, 0.1, -6.9, T1, z));           // door posts
  b.box(GOLD, 0.24, 0.1, 1.64, -6.9, T1 + 2.7, -5.85);
  for (let i = 0; i < 7; i++) b.box(0xe8f4f8, 0.03, 2.0, 0.12, -6.9, T1 + 0.4, -6.45 + i * 0.22);   // strip curtain
  b.box(GOLD, 5.0, 0.06, 0.2, -9.4, T1 + 2.7, -4.4);
  b.box(GREEN_D, 0.9, 0.35, 0.03, -9.4, T1 + 2.1, -4.3);
  b.box(GOLD, 0.8, 0.25, 0.04, -9.4, T1 + 2.15, -4.28);
  solidBox(b, plan, WOOD_L, -9.3, -7.6, 4.4, 0.5, 1.9, 1);                           // frost shelves
  [0.25, 0.7, 1.15, 1.6].forEach((y, r) => {
    b.box(0xb8c8d0, 4.4, 0.04, 0.58, -9.3, T1 + y, -7.58);
    for (let i = 0; i < 8; i++) {
      const x = -11.3 + i * 0.55;
      if (r % 2) b.ellip(0xd98a7a, 0.4, 0.14, 0.26, x, T1 + y + 0.14, -7.28);
      else b.cyl(i % 2 ? 0xe8c15a : 0xf0d27a, 0.4, 0.14, x, T1 + y + 0.04, -7.28);
    }
  });
  solidBox(b, plan, 0xbfe0ea, -11.5, -6.0, 0.8, 1.4, 0.9, 1);                        // blocks of ice
  b.box(0xdff2f8, 0.7, 0.2, 1.3, -11.5, T1 + 0.9, -6.0);
  [-1.6, -0.8, 0].forEach((dz) => { b.box(WOOD_D, 0.04, 0.5, 0.04, -9.0 + dz * 1.1, T1 + 2.1, -5.4); b.ellip(0xb5483a, 0.2, 0.34, 0.2, -9.0 + dz * 1.1, T1 + 1.65, -5.4); });
  b.box(WOOD_D, 2.0, 0.05, 0.05, -9.8, T1 + 2.55, -5.4);

  // --- office (south-east): desk, chair, filing cabinets, bookcase, globe ---
  b.box(GREEN, 3.4, 0.02, 2.6, 8.2, T1, 6.6);
  b.box(GOLD, 3.4, 0.02, 0.06, 8.2, T1, 5.32);
  solidBox(b, plan, WOOD, 8.2, 7.5, 1.8, 0.9, 0.78, 1);
  b.box(GREEN_D, 1.9, 0.04, 1.0, 8.2, T1 + 0.78, 7.5);
  b.box(GOLD, 1.9, 0.03, 0.03, 8.2, T1 + 0.8, 7.0);
  addChair(b, plan, 8.2, 6.4, 1, 0, GREEN_M);
  b.box(CREAM, 0.4, 0.04, 0.3, 7.7, T1 + 0.82, 7.5);                                  // ledger and quill
  b.box(WOOD_D, 0.42, 0.04, 0.32, 7.7, T1 + 0.8, 7.5);
  b.slab(CREAM, 0.03, 0.4, 0.02, 8.7, T1 + 0.95, 7.4, 0, 0, 0.9);
  b.cyl(GOLD_D, 0.3, 0.04, 8.2, T1 + 0.82, 7.6);                                      // globe
  b.cyl(GOLD, 0.05, 0.2, 8.2, T1 + 0.86, 7.6);
  b.ball(0x4a7fb0, 0.32, 8.2, T1 + 1.16, 7.6);
  [5.3, 4.4].forEach((x) => { solidBox(b, plan, GREEN_D, x, 7.65, 0.8, 0.6, 1.3, 1); [0.35, 0.8].forEach((y) => b.box(GOLD, 0.5, 0.05, 0.02, x, T1 + y, 7.33)); });
  solidBox(b, plan, WOOD, 11.75, 7.0, 0.5, 1.8, 2.2, 1);                              // bookcase on the east wall
  [0.3, 0.8, 1.3, 1.8].forEach((y) => {
    b.box(GOLD, 0.03, 0.04, 1.7, 11.48, T1 + y - 0.02, 7.0);
    for (let i = 0; i < 8; i++) b.box(pick(PROD), 0.1, 0.3, 0.16, 11.46, T1 + y, 6.25 + i * 0.2);
  });

  // --- staff dorm (south-west): 2 beds, a table with 4 chairs, chests ---
  b.box(GREEN, 2.0, 0.02, 3.2, -10.9, T1, 5.9);
  b.box(GREEN, 2.0, 0.02, 3.2, -7.9, T1, 5.9);
  addBed(b, plan, -10.9, 5.6, 1, 0, WOOD, GREEN_M);
  addBed(b, plan, -7.9, 5.6, 1, 0, WOOD_L, CREST);
  [-10.9, -7.9].forEach((x) => {
    solidBox(b, plan, WOOD, x, 7.5, 1.0, 0.5, 0.5, 1);                                // chest at the foot of the bed
    b.box(GOLD, 1.04, 0.05, 0.54, x, T1 + 0.5, 7.5);
    b.dot(GOLD_L, 0.08, x, T1 + 0.3, 7.76);
  });
  solidBox(b, plan, WOOD_L, -5.0, 6.3, 1.4, 0.9, 0.75, 1);
  b.box(GREEN_D, 1.5, 0.04, 1.0, -5.0, T1 + 0.75, 6.3);
  b.box(GOLD, 1.5, 0.03, 0.03, -5.0, T1 + 0.77, 6.05);
  b.cyl(GOLD, 0.12, 0.2, -5.0, T1 + 0.79, 6.3);
  b.dot(0xffe08a, 0.08, -5.0, T1 + 1.03, 6.3);
  [-5.35, -4.65].forEach((x) => { addChair(b, plan, x, 5.5, 1, Math.PI, WOOD_D); addChair(b, plan, x, 7.1, 1, 0, WOOD_D); });

  // --- floor 1 walls: banners, paintings, crests, pilasters ---
  [-7.2, -2.4, 2.4, 7.2].forEach((x) => banner('n', x, 2.15, 0.95, 1.2, T1));
  [-9.6, -4.8, 0, 4.8, 9.6].forEach((x) => crest('n', x, 3.0, 0.3, T1));
  [-3.5, 3.5].forEach((x) => pilaster('n', x, T1));
  [-9.6, -4.8, 4.8, 9.6].forEach((x) => crest('s', x, 3.0, 0.3, T1));
  [-7.2, -2.4, 2.4, 7.2].forEach((x, i) => (i % 2 ? banner('s', x, 1.5, 0.9, 1.8, T1) : painting('s', x, 1.8, 1.1, 0.8, i % 3, T1)));
  [-6.2, 6.2].forEach((z) => crest('w', z, 3.0, 0.3, T1));
  [-3.0, 0, 3.0].forEach((z, i) => (i === 1 ? banner('w', z, 1.3, 1.0, 1.9, T1) : painting('w', z, 1.8, 1.0, 0.8, i, T1)));
  painting('w', -7.2, 2.0, 0.8, 0.8, 1, T1);
  [-6.2, 6.2].forEach((z) => crest('e', z, 3.0, 0.3, T1));
  banner('e', -3.0, 1.3, 1.0, 1.9, T1);
  painting('e', 0, 1.9, 1.2, 0.8, 0, T1);
  banner('e', 3.0, 1.3, 1.0, 1.9, T1);
}
