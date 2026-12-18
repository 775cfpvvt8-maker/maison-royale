// Génération procédurale d'une maison (petite / moyenne / grande) à partir d'une graine partagée.
import * as THREE from 'three';
import { mulberry32 } from './util.js';
import { MeshBuilder } from './builder.js';
import { Physics, STEP } from './physics.js';
import * as T from './textures.js';
import { randomWeaponKey } from './weapons.js';

export const MAPS = {
  petite:  { cols: 3, rows: 2, size: [6.5, 8], yard: 7,  items: [2, 3], label: 'Petite maison' },
  moyenne: { cols: 4, rows: 3, size: [6.5, 8.5], yard: 9, items: [2, 3], label: 'Maison moyenne' },
  grande:  { cols: 6, rows: 4, size: [7, 9], yard: 11, items: [2, 4], label: 'Grande maison' },
};

const WALL_H = 3.1, WALL_T = 0.24, DOOR_W = 1.5, DOOR_H = 2.3;
const ROOM_TYPES = ['salon', 'cuisine', 'chambre', 'bain', 'bureau', 'jeux', 'garage'];
const PAPERS = [['#d9cbb0', '#cfbf9f'], ['#b9cfd8', '#a8c0cc'], ['#e3c7c7', '#d8b5b5'], ['#cfd9b9', '#c0cca7'], ['#e8e0cf', '#ddd2bd'], ['#c9c0dd', '#b9aed2']];

export function generateMap(mapKey, seed) {
  const cfg = MAPS[mapKey] || MAPS.moyenne;
  const r = mulberry32(seed);
  const phys = new Physics();
  const group = new THREE.Group();
  const B = new MeshBuilder();
  const extraMeshes = [];

  // ---------- matériaux
  const std = (o) => new THREE.MeshStandardMaterial(o);
  B.define('grass', std({ map: T.grass(), roughness: 1 }), 4);
  B.define('path', std({ map: T.concrete(), roughness: 0.95 }), 2);
  B.define('brick', std({ map: T.brick(), roughness: 0.9 }), 2.4);
  B.define('wood', std({ map: T.woodFloor(), roughness: 0.6 }), 3);
  B.define('tile', std({ map: T.tileFloor(), roughness: 0.35 }), 1.6);
  B.define('carpetR', std({ map: T.carpet('#7d2f3a'), roughness: 1 }), 2);
  B.define('carpetB', std({ map: T.carpet('#2f4d7d'), roughness: 1 }), 2);
  B.define('concrete', std({ map: T.concrete(), roughness: 0.9 }), 2);
  B.define('trim', std({ color: 0xf2efe8, roughness: 0.5 }), 1);
  B.define('wallTop', std({ color: 0x8c8478, roughness: 0.9 }), 1);
  PAPERS.forEach((p, i) => B.define('paper' + i, std({ map: T.wallpaper(p[0], p[1]), roughness: 0.85 }), 2.2));
  B.define('woodDark', std({ color: 0x5b3a22, roughness: 0.6 }), 1);
  B.define('woodLight', std({ color: 0xb98a5a, roughness: 0.55 }), 1);
  B.define('white', std({ color: 0xf4f4f4, roughness: 0.35 }), 1);
  B.define('steel', std({ color: 0xb8bcc2, roughness: 0.25, metalness: 0.8 }), 1);
  B.define('black', std({ color: 0x15161a, roughness: 0.3, metalness: 0.2 }), 1);
  B.define('screen', std({ color: 0x1b2a44, roughness: 0.1, metalness: 0.4, emissive: 0x0b1a33 }), 1);
  B.define('sofaR', std({ map: T.fabric('#8e3b3b'), roughness: 0.95 }), 1);
  B.define('sofaG', std({ map: T.fabric('#3f6b4a'), roughness: 0.95 }), 1);
  B.define('sofaB', std({ map: T.fabric('#3b4f8e'), roughness: 0.95 }), 1);
  B.define('bedW', std({ map: T.fabric('#eae6dc'), roughness: 0.95 }), 1);
  B.define('bedC', std({ map: T.fabric('#c9824a'), roughness: 0.95 }), 1);
  B.define('crate', std({ color: 0xa47a48, roughness: 0.8 }), 1);
  B.define('crateDark', std({ color: 0x6e4f2c, roughness: 0.8 }), 1);
  B.define('red', std({ color: 0xb8322c, roughness: 0.4 }), 1);
  B.define('green', std({ color: 0x2f7d45, roughness: 0.6 }), 1);
  B.define('yellow', std({ color: 0xd9a92b, roughness: 0.6 }), 1);
  B.define('blue', std({ color: 0x2b5fa8, roughness: 0.6 }), 1);
  B.define('hedge', std({ color: 0x2e6b2a, roughness: 1 }), 1);
  B.define('fence', std({ color: 0xe9e4d6, roughness: 0.7 }), 1);
  B.define('glass', new THREE.MeshStandardMaterial({ color: 0x9fd3ff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1, depthWrite: false }), 1);
  B.define('carBody', std({ color: 0xc0392b, roughness: 0.25, metalness: 0.6 }), 1);
  B.define('tire', std({ color: 0x111111, roughness: 0.9 }), 1);

  // ---------- dimensions des pièces
  const colW = [], rowD = [];
  for (let i = 0; i < cfg.cols; i++) colW.push(Math.round(r.range(cfg.size[0], cfg.size[1]) * 2) / 2);
  for (let j = 0; j < cfg.rows; j++) rowD.push(Math.round(r.range(cfg.size[0], cfg.size[1]) * 2) / 2);
  const W = colW.reduce((a, b) => a + b, 0), D = rowD.reduce((a, b) => a + b, 0);
  const X0 = -W / 2, Z0 = -D / 2;
  const colX = [X0]; colW.forEach(w => colX.push(colX[colX.length - 1] + w));
  const rowZ = [Z0]; rowD.forEach(d => rowZ.push(rowZ[rowZ.length - 1] + d));

  const rooms = [];
  for (let j = 0; j < cfg.rows; j++) for (let i = 0; i < cfg.cols; i++) {
    rooms.push({
      i, j, x0: colX[i], x1: colX[i + 1], z0: rowZ[j], z1: rowZ[j + 1],
      type: ROOM_TYPES[Math.floor(r() * ROOM_TYPES.length)],
      paper: 'paper' + Math.floor(r() * PAPERS.length),
      rects: [], // zones occupées (meubles + passages de portes)
    });
  }
  // une cuisine et un salon garantis
  rooms[0].type = 'salon';
  if (rooms.length > 2) rooms[rooms.length - 1].type = 'cuisine';
  const roomAt = (i, j) => rooms[j * cfg.cols + i];

  const Y = cfg.yard;
  const bounds = { minX: X0 - Y, maxX: X0 + W + Y, minZ: Z0 - D * 0 - Y, maxZ: Z0 + D + Y };

  // ---------- sol extérieur, allée, sols des pièces
  B.box(bounds.minX - 30, -0.5, bounds.minZ - 30, bounds.maxX + 30, 0, bounds.maxZ + 30, [null, null, 'grass', null, null, null]);
  B.box(X0 - 1.2, 0, Z0 - 1.2, X0 + W + 1.2, 0.02, Z0 + D + 1.2, [null, null, 'path', null, null, null]);
  for (const room of rooms) {
    const fl = { salon: 'wood', cuisine: 'tile', chambre: r() < 0.5 ? 'carpetR' : 'carpetB', bain: 'tile', bureau: 'wood', jeux: 'carpetB', garage: 'concrete' }[room.type];
    B.box(room.x0, 0.02, room.z0, room.x1, 0.04, room.z1, [null, null, fl, null, null, null]);
  }

  // ---------- murs
  const doorZones = [];
  // mur le long de X (z constant) de xa à xb, ouvertures [{at, w, kind}]
  function wallX(z, xa, xb, openings, matNeg, matPos) {
    const segs = cut(xa, xb, openings);
    for (const s of segs) {
      const mats = [matPos, matPos, 'wallTop', null, matPos, matNeg];
      if (s.kind === 'solid') addWallBox(s.a, 0, z - WALL_T / 2, s.b, WALL_H, z + WALL_T / 2, mats);
      else if (s.kind === 'door') {
        addWallBox(s.a, DOOR_H, z - WALL_T / 2, s.b, WALL_H, z + WALL_T / 2, mats);
        doorFrame(s.a, s.b, z, 'x');
        doorZones.push({ x0: s.a - 0.2, x1: s.b + 0.2, z0: z - 1.3, z1: z + 1.3 });
      } else if (s.kind === 'window') {
        addWallBox(s.a, 0, z - WALL_T / 2, s.b, 1.0, z + WALL_T / 2, mats);
        addWallBox(s.a, 2.2, z - WALL_T / 2, s.b, WALL_H, z + WALL_T / 2, mats);
        B.box(s.a, 1.0, z - 0.02, s.b, 2.2, z + 0.02, 'glass');
        B.box(s.a - 0.06, 0.95, z - WALL_T / 2 - 0.06, s.b + 0.06, 1.02, z + WALL_T / 2 + 0.06, 'trim');
      }
    }
  }
  function wallZ(x, za, zb, openings, matNeg, matPos) {
    const segs = cut(za, zb, openings);
    for (const s of segs) {
      const mats = [matPos, matNeg, 'wallTop', null, matPos, matPos];
      if (s.kind === 'solid') addWallBox(x - WALL_T / 2, 0, s.a, x + WALL_T / 2, WALL_H, s.b, mats);
      else if (s.kind === 'door') {
        addWallBox(x - WALL_T / 2, DOOR_H, s.a, x + WALL_T / 2, WALL_H, s.b, mats);
        doorFrame(s.a, s.b, x, 'z');
        doorZones.push({ x0: x - 1.3, x1: x + 1.3, z0: s.a - 0.2, z1: s.b + 0.2 });
      } else if (s.kind === 'window') {
        addWallBox(x - WALL_T / 2, 0, s.a, x + WALL_T / 2, 1.0, s.b, mats);
        addWallBox(x - WALL_T / 2, 2.2, s.a, x + WALL_T / 2, WALL_H, s.b, mats);
        B.box(x - 0.02, 1.0, s.a, x + 0.02, 2.2, s.b, 'glass');
        B.box(x - WALL_T / 2 - 0.06, 0.95, s.a - 0.06, x + WALL_T / 2 + 0.06, 1.02, s.b + 0.06, 'trim');
      }
    }
  }
  function cut(a, b, openings) {
    const segs = []; let cur = a;
    openings.sort((p, q) => p.at - q.at);
    for (const o of openings) {
      const s = Math.max(a + 0.3, o.at - o.w / 2), e = Math.min(b - 0.3, o.at + o.w / 2);
      if (e <= s || s < cur) continue;
      if (s > cur) segs.push({ a: cur, b: s, kind: 'solid' });
      segs.push({ a: s, b: e, kind: o.kind });
      cur = e;
    }
    if (cur < b) segs.push({ a: cur, b, kind: 'solid' });
    return segs;
  }
  function addWallBox(x0, y0, z0, x1, y1, z1, mats) {
    B.box(x0, y0, z0, x1, y1, z1, mats);
    phys.add(x0, y0, z0, x1, y1, z1);
  }
  function doorFrame(a, b, c, axis) {
    const t = WALL_T / 2 + 0.04;
    if (axis === 'x') {
      B.box(a - 0.08, 0, c - t, a, DOOR_H + 0.08, c + t, 'trim');
      B.box(b, 0, c - t, b + 0.08, DOOR_H + 0.08, c + t, 'trim');
      B.box(a - 0.08, DOOR_H, c - t, b + 0.08, DOOR_H + 0.1, c + t, 'trim');
    } else {
      B.box(c - t, 0, a - 0.08, c + t, DOOR_H + 0.08, a, 'trim');
      B.box(c - t, 0, b, c + t, DOOR_H + 0.08, b + 0.08, 'trim');
      B.box(c - t, DOOR_H, a - 0.08, c + t, DOOR_H + 0.1, b + 0.08, 'trim');
    }
  }

  // murs intérieurs (avec porte ou grande ouverture)
  for (let j = 0; j < cfg.rows; j++) for (let i = 0; i < cfg.cols - 1; i++) {
    const x = colX[i + 1], za = rowZ[j], zb = rowZ[j + 1];
    const a = roomAt(i, j), b = roomAt(i + 1, j);
    if (r() < 0.12) { doorZones.push({ x0: x - 1.3, x1: x + 1.3, z0: za, z1: zb }); continue; } // pièce ouverte
    const ops = [{ at: r.range(za + 1.4, zb - 1.4), w: DOOR_W, kind: 'door' }];
    if (r() < 0.25) ops.push({ at: ops[0].at < (za + zb) / 2 ? zb - 1.2 : za + 1.2, w: 1.1, kind: 'door' });
    wallZ(x, za, zb, ops, a.paper, b.paper);
  }
  for (let j = 0; j < cfg.rows - 1; j++) for (let i = 0; i < cfg.cols; i++) {
    const z = rowZ[j + 1], xa = colX[i], xb = colX[i + 1];
    const a = roomAt(i, j), b = roomAt(i, j + 1);
    if (r() < 0.12) { doorZones.push({ x0: xa, x1: xb, z0: z - 1.3, z1: z + 1.3 }); continue; }
    wallX(z, xa, xb, [{ at: r.range(xa + 1.4, xb - 1.4), w: DOOR_W, kind: 'door' }], a.paper, b.paper);
  }
  // murs extérieurs : portes d'entrée + fenêtres
  const extOpen = (len, start, isDoorSide) => {
    const ops = [];
    const n = Math.max(1, Math.round(len / 5));
    for (let k = 0; k < n; k++) {
      const at = start + (k + 0.5) * len / n + r.range(-0.6, 0.6);
      const door = isDoorSide(k, n);
      ops.push({ at, w: door ? DOOR_W : 1.6, kind: door ? 'door' : 'window' });
    }
    return ops;
  };
  for (let i = 0; i < cfg.cols; i++) {
    const xa = colX[i], xb = colX[i + 1], len = xb - xa;
    wallX(Z0, xa, xb, extOpen(len, xa, (k, n) => k === 0 && (i === 1 || r() < 0.35)), 'brick', roomAt(i, 0).paper);
    wallX(Z0 + D, xa, xb, extOpen(len, xa, (k, n) => k === n - 1 && (i === cfg.cols - 2 || r() < 0.3)), roomAt(i, cfg.rows - 1).paper, 'brick');
  }
  for (let j = 0; j < cfg.rows; j++) {
    const za = rowZ[j], zb = rowZ[j + 1], len = zb - za;
    wallZ(X0, za, zb, extOpen(len, za, () => r() < 0.3), 'brick', roomAt(0, j).paper);
    wallZ(X0 + W, za, zb, extOpen(len, za, () => r() < 0.3), roomAt(cfg.cols - 1, j).paper, 'brick');
  }
  // poteaux d'angle
  for (const x of [X0, X0 + W]) for (const z of [Z0, Z0 + D]) addWallBox(x - 0.2, 0, z - 0.2, x + 0.2, WALL_H + 0.05, z + 0.2, 'brick');
  // plinthes (décor seulement)
  for (const room of rooms) {
    const t = WALL_T / 2;
    B.box(room.x0 + t, 0.04, room.z0 + t, room.x1 - t, 0.14, room.z0 + t + 0.02, 'trim');
    B.box(room.x0 + t, 0.04, room.z1 - t - 0.02, room.x1 - t, 0.14, room.z1 - t, 'trim');
    B.box(room.x0 + t, 0.04, room.z0 + t, room.x0 + t + 0.02, 0.14, room.z1 - t, 'trim');
    B.box(room.x1 - t - 0.02, 0.04, room.z0 + t, room.x1 - t, 0.14, room.z1 - t, 'trim');
  }

  // ---------- meubles
  const solid = (x0, y0, z0, x1, y1, z1, mats, opts) => { B.box(x0, y0, z0, x1, y1, z1, mats); phys.add(x0, y0, z0, x1, y1, z1, opts); };
  const overlaps = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0;

  // Place un meuble (largeur w le long du mur, profondeur d) contre un mur aléatoire de la pièce
  function placeAgainstWall(room, w, d, buildFn, tries = 14) {
    const m = WALL_T / 2 + 0.05;
    for (let t = 0; t < tries; t++) {
      const side = r.int(0, 3);
      let rect, dir;
      if (side === 0) { const x = r.range(room.x0 + m, room.x1 - m - w); rect = { x0: x, x1: x + w, z0: room.z0 + m, z1: room.z0 + m + d }; dir = 0; }
      else if (side === 1) { const x = r.range(room.x0 + m, room.x1 - m - w); rect = { x0: x, x1: x + w, z0: room.z1 - m - d, z1: room.z1 - m }; dir = 2; }
      else if (side === 2) { const z = r.range(room.z0 + m, room.z1 - m - w); rect = { x0: room.x0 + m, x1: room.x0 + m + d, z0: z, z1: z + w }; dir = 1; }
      else { const z = r.range(room.z0 + m, room.z1 - m - w); rect = { x0: room.x1 - m - d, x1: room.x1 - m, z0: z, z1: z + w }; dir = 3; }
      if (rect.x0 < room.x0 + m - 0.01 || rect.x1 > room.x1 - m + 0.01 || rect.z0 < room.z0 + m - 0.01 || rect.z1 > room.z1 - m + 0.01) continue;
      if (doorZones.some(z => overlaps(z, rect))) continue;
      const pad = { x0: rect.x0 - 0.5, x1: rect.x1 + 0.5, z0: rect.z0 - 0.5, z1: rect.z1 + 0.5 };
      if (room.rects.some(q => overlaps(q, pad))) continue;
      room.rects.push(rect);
      buildFn(rect, dir);
      return rect;
    }
    return null;
  }
  function placeFree(room, w, d, buildFn, tries = 14) {
    const m = 1.0;
    for (let t = 0; t < tries; t++) {
      if (room.x1 - room.x0 - 2 * m - w < 0 || room.z1 - room.z0 - 2 * m - d < 0) return null;
      const x = r.range(room.x0 + m, room.x1 - m - w), z = r.range(room.z0 + m, room.z1 - m - d);
      const rect = { x0: x, x1: x + w, z0: z, z1: z + d };
      if (doorZones.some(q => overlaps(q, rect))) continue;
      const pad = { x0: x - 0.7, x1: x + w + 0.7, z0: z - 0.7, z1: z + d + 0.7 };
      if (room.rects.some(q => overlaps(q, pad))) continue;
      room.rects.push(rect);
      buildFn(rect);
      return rect;
    }
    return null;
  }
  // rectangle "frontal" : renvoie un sous-rectangle collé au mur (dir 0: mur -z, 2: +z, 1: -x, 3: +x), profondeur dd depuis le mur
  function sub(rect, dir, from, to) {
    if (dir === 0) return [rect.x0, rect.z0 + from, rect.x1, rect.z0 + to];
    if (dir === 2) return [rect.x0, rect.z1 - to, rect.x1, rect.z1 - from];
    if (dir === 1) return [rect.x0 + from, rect.z0, rect.x0 + to, rect.z1];
    return [rect.x1 - to, rect.z0, rect.x1 - from, rect.z1];
  }

  const F = {
    sofa(room) {
      const mat = r.pick(['sofaR', 'sofaG', 'sofaB']);
      placeAgainstWall(room, 2.2, 0.95, (rc, dir) => {
        const [a0, b0, a1, b1] = sub(rc, dir, 0, 0.95);
        solid(a0, 0, b0, a1, 0.45, b1, mat);
        const [c0, d0, c1, d1] = sub(rc, dir, 0, 0.25);
        solid(c0, 0.45, d0, c1, 0.95, d1, mat);
        // accoudoirs
        if (dir === 0 || dir === 2) { solid(a0, 0.45, b0, a0 + 0.2, 0.68, b1, mat); solid(a1 - 0.2, 0.45, b0, a1, 0.68, b1, mat); }
        else { solid(a0, 0.45, b0, a1, 0.68, b0 + 0.2, mat); solid(a0, 0.45, b1 - 0.2, a1, 0.68, b1, mat); }
      });
    },
    tv(room) {
      placeAgainstWall(room, 1.8, 0.5, (rc, dir) => {
        const [a0, b0, a1, b1] = sub(rc, dir, 0, 0.5);
        solid(a0, 0, b0, a1, 0.5, b1, 'woodDark');
        const [c0, d0, c1, d1] = sub(rc, dir, 0.15, 0.25);
        const sx = (dir === 0 || dir === 2) ? 0.15 : 0, sz = sx ? 0 : 0.15;
        solid(c0 + sx, 0.55, d0 + sz, c1 - sx, 1.35, d1 - sz, 'black');
        const [e0, f0, e1, f1] = sub(rc, dir, 0.25, 0.27);
        B.box(e0 + sx + 0.05, 0.6, f0 + sz + 0.05, e1 - sx - 0.05, 1.3, f1 - sz - 0.05, 'screen');
      });
    },
    table(room, w = 1.7, d = 1.0) {
      placeFree(room, w, d, (rc) => {
        B.box(rc.x0, 0.72, rc.z0, rc.x1, 0.78, rc.z1, 'woodLight');
        for (const [x, z] of [[rc.x0 + 0.08, rc.z0 + 0.08], [rc.x1 - 0.14, rc.z0 + 0.08], [rc.x0 + 0.08, rc.z1 - 0.14], [rc.x1 - 0.14, rc.z1 - 0.14]]) B.box(x, 0, z, x + 0.06, 0.72, z + 0.06, 'woodDark');
        phys.add(rc.x0, 0, rc.z0, rc.x1, 0.78, rc.z1, { bullet: false });
        phys.add(rc.x0, 0.72, rc.z0, rc.x1, 0.78, rc.z1, { solid: false });
        // chaises
        for (const s of [-1, 1]) {
          const cx = (rc.x0 + rc.x1) / 2, cz = s < 0 ? rc.z0 - 0.5 : rc.z1 + 0.05;
          B.box(cx - 0.22, 0.42, cz, cx + 0.22, 0.47, cz + 0.45, 'woodDark');
          B.box(cx - 0.22, 0, cz + 0.05, cx - 0.18, 0.42, cz + 0.09, 'woodDark');
          B.box(cx + 0.18, 0, cz + 0.05, cx + 0.22, 0.42, cz + 0.09, 'woodDark');
          B.box(cx - 0.22, 0, cz + 0.36, cx - 0.18, 0.42, cz + 0.4, 'woodDark');
          B.box(cx + 0.18, 0, cz + 0.36, cx + 0.22, 0.42, cz + 0.4, 'woodDark');
          const bz = s < 0 ? cz : cz + 0.41;
          B.box(cx - 0.22, 0.47, bz, cx + 0.22, 1.0, bz + 0.04, 'woodDark');
          phys.add(cx - 0.22, 0, cz, cx + 0.22, 0.47, cz + 0.45, { bullet: false });
        }
      });
    },
    bed(room) {
      const blanket = r.pick(['bedC', 'sofaB', 'sofaR', 'sofaG']);
      placeAgainstWall(room, 1.7, 2.2, (rc, dir) => {
        solid(rc.x0, 0, rc.z0, rc.x1, 0.35, rc.z1, 'woodDark');
        B.box(rc.x0 + 0.05, 0.35, rc.z0 + 0.05, rc.x1 - 0.05, 0.55, rc.z1 - 0.05, 'bedW');
        phys.add(rc.x0, 0.35, rc.z0, rc.x1, 0.55, rc.z1);
        const [h0, i0, h1, i1] = sub(rc, dir, 0, 0.1);
        solid(h0, 0, i0, h1, 1.15, i1, 'woodDark');
        const [p0, q0, p1, q1] = sub(rc, dir, 0.15, 0.55);
        B.box(p0 + 0.15, 0.55, q0, p1 - 0.15, 0.68, q1, 'white');
        const [b0, c0, b1, c1] = sub(rc, dir, 0.75, 2.15);
        B.box(b0, 0.55, c0, b1, 0.6, c1, blanket);
      }, 20);
    },
    wardrobe(room) {
      placeAgainstWall(room, 1.3, 0.6, (rc, dir) => {
        solid(rc.x0, 0, rc.z0, rc.x1, 2.05, rc.z1, 'woodLight');
        const [a0, b0, a1, b1] = sub(rc, dir, 0.6, 0.62);
        B.box(a0 + 0.02, 0.05, b0, a1 - 0.02, 2.0, b1, 'woodDark');
      });
    },
    shelf(room) {
      placeAgainstWall(room, 1.4, 0.38, (rc, dir) => {
        solid(rc.x0, 0, rc.z0, rc.x1, 1.95, rc.z1, 'woodDark');
        const along = dir === 0 || dir === 2;
        for (let k = 0; k < 4; k++) {
          const y = 0.15 + k * 0.45;
          let pos = 0.05;
          while (pos < 1.3) {
            const bw = r.range(0.04, 0.09), bh = r.range(0.22, 0.36);
            const mat = r.pick(['red', 'green', 'yellow', 'blue', 'white', 'black']);
            const [a0, b0, a1, b1] = sub(rc, dir, 0.38, 0.4);
            if (along) B.box(rc.x0 + pos, y, Math.min(b0, b1) - 0.0, rc.x0 + pos + bw, y + bh, Math.max(b0, b1), mat);
            else B.box(Math.min(a0, a1), y, rc.z0 + pos, Math.max(a0, a1), y + bh, rc.z0 + pos + bw, mat);
            pos += bw + 0.01;
          }
        }
      });
    },
    counter(room) {
      placeAgainstWall(room, Math.min(3.2, room.x1 - room.x0 - 1.5), 0.65, (rc, dir) => {
        solid(rc.x0, 0, rc.z0, rc.x1, 0.9, rc.z1, 'white');
        B.box(rc.x0 - 0.02, 0.9, rc.z0 - 0.02, rc.x1 + 0.02, 0.95, rc.z1 + 0.02, 'black');
        phys.add(rc.x0, 0.9, rc.z0, rc.x1, 0.95, rc.z1);
        const [a0, b0, a1, b1] = sub(rc, dir, 0.1, 0.45);
        const mx = (a0 + a1) / 2, mz = (b0 + b1) / 2;
        B.box(mx - 0.25, 0.92, mz - 0.18, mx + 0.25, 0.96, mz + 0.18, 'steel');
      });
      placeAgainstWall(room, 0.8, 0.75, (rc) => {
        solid(rc.x0, 0, rc.z0, rc.x1, 1.95, rc.z1, 'steel');
      });
    },
    bath(room) {
      placeAgainstWall(room, 1.75, 0.85, (rc) => {
        solid(rc.x0, 0, rc.z0, rc.x1, 0.58, rc.z1, 'white');
        B.box(rc.x0 + 0.1, 0.5, rc.z0 + 0.1, rc.x1 - 0.1, 0.59, rc.z1 - 0.1, 'tile');
      });
      placeAgainstWall(room, 0.7, 0.5, (rc) => {
        solid(rc.x0, 0, rc.z0, rc.x1, 0.85, rc.z1, 'white');
        B.box(rc.x0 + 0.1, 0.85, rc.z0 + 0.1, rc.x1 - 0.1, 0.9, rc.z1 - 0.1, 'steel');
      });
    },
    desk(room) {
      placeAgainstWall(room, 1.5, 0.75, (rc, dir) => {
        B.box(rc.x0, 0.72, rc.z0, rc.x1, 0.78, rc.z1, 'woodLight');
        B.box(rc.x0, 0, rc.z0, rc.x0 + 0.06, 0.72, rc.z1, 'woodDark');
        B.box(rc.x1 - 0.06, 0, rc.z0, rc.x1, 0.72, rc.z1, 'woodDark');
        phys.add(rc.x0, 0, rc.z0, rc.x1, 0.78, rc.z1, { bullet: false });
        phys.add(rc.x0, 0.72, rc.z0, rc.x1, 0.78, rc.z1, { solid: false });
        const [a0, b0, a1, b1] = sub(rc, dir, 0.1, 0.16);
        const cx = (a0 + a1) / 2, cz = (b0 + b1) / 2;
        const along = dir === 0 || dir === 2;
        if (along) { B.box(cx - 0.35, 0.85, b0, cx + 0.35, 1.25, b1, 'black'); B.box(cx - 0.05, 0.78, b0, cx + 0.05, 0.85, b1, 'black'); }
        else { B.box(a0, 0.85, cz - 0.35, a1, 1.25, cz + 0.35, 'black'); B.box(a0, 0.78, cz - 0.05, a1, 0.85, cz + 0.05, 'black'); }
      });
    },
    crates(room, n = 2) {
      for (let k = 0; k < n; k++) {
        const s = r.range(0.8, 1.05);
        placeFree(room, s, s, (rc) => {
          solid(rc.x0, 0, rc.z0, rc.x1, s, rc.z1, 'crate');
          B.box(rc.x0 - 0.01, s * 0.45, rc.z0 - 0.01, rc.x1 + 0.01, s * 0.55, rc.z1 + 0.01, 'crateDark');
          if (r() < 0.45) {
            const t = s * 0.75, ox = rc.x0 + (s - t) / 2, oz = rc.z0 + (s - t) / 2;
            solid(ox, s, oz, ox + t, s + t, oz + t, 'crate');
          }
        });
      }
    },
    pool(room) {
      placeFree(room, 2.6, 1.4, (rc) => {
        solid(rc.x0, 0, rc.z0, rc.x1, 0.85, rc.z1, 'woodDark');
        B.box(rc.x0 + 0.1, 0.85, rc.z0 + 0.1, rc.x1 - 0.1, 0.88, rc.z1 - 0.1, 'sofaG');
        phys.add(rc.x0, 0.85, rc.z0, rc.x1, 0.88, rc.z1);
      });
    },
    car(room) {
      placeFree(room, 1.9, 4.0, (rc) => buildCar(rc));
    },
  };

  function buildCar(rc) {
    const along = (rc.z1 - rc.z0) > (rc.x1 - rc.x0);
    solid(rc.x0, 0.3, rc.z0, rc.x1, 0.95, rc.z1, 'carBody');
    if (along) {
      const z0 = rc.z0 + 1.0, z1 = rc.z1 - 1.2;
      solid(rc.x0 + 0.1, 0.95, z0, rc.x1 - 0.1, 1.5, z1, 'glass');
      B.box(rc.x0 + 0.12, 1.48, z0 + 0.05, rc.x1 - 0.12, 1.55, z1 - 0.05, 'carBody');
      for (const z of [rc.z0 + 0.7, rc.z1 - 0.7]) for (const x of [rc.x0 - 0.05, rc.x1 - 0.2]) B.box(x, 0, z - 0.33, x + 0.25, 0.65, z + 0.33, 'tire');
    } else {
      const x0 = rc.x0 + 1.0, x1 = rc.x1 - 1.2;
      solid(x0, 0.95, rc.z0 + 0.1, x1, 1.5, rc.z1 - 0.1, 'glass');
      B.box(x0 + 0.05, 1.48, rc.z0 + 0.12, x1 - 0.05, 1.55, rc.z1 - 0.12, 'carBody');
      for (const x of [rc.x0 + 0.7, rc.x1 - 0.7]) for (const z of [rc.z0 - 0.05, rc.z1 - 0.2]) B.box(x - 0.33, 0, z, x + 0.33, 0.65, z + 0.25, 'tire');
    }
    phys.add(rc.x0, 0, rc.z0, rc.x1, 0.3, rc.z1);
  }

  for (const room of rooms) {
    switch (room.type) {
      case 'salon': F.sofa(room); F.tv(room); F.table(room, 1.2, 0.7); F.shelf(room); break;
      case 'cuisine': F.counter(room); F.table(room); break;
      case 'chambre': F.bed(room); F.wardrobe(room); F.desk(room); break;
      case 'bain': F.bath(room); F.shelf(room); F.crates(room, 1); break;
      case 'bureau': F.desk(room); F.shelf(room); F.shelf(room); F.crates(room, 1); break;
      case 'jeux': F.pool(room); F.sofa(room); F.tv(room); break;
      case 'garage': F.crates(room, 4); F.shelf(room); break;
    }
    if (r() < 0.6) F.crates(room, 1);
    // plantes en pot (décor, petites collisions)
    if (r() < 0.6) {
      const m = 0.5;
      const corners = [[room.x0 + m, room.z0 + m], [room.x1 - m, room.z0 + m], [room.x0 + m, room.z1 - m], [room.x1 - m, room.z1 - m]];
      const [px, pz] = r.pick(corners);
      const rect = { x0: px - 0.3, x1: px + 0.3, z0: pz - 0.3, z1: pz + 0.3 };
      if (!room.rects.some(q => overlaps(q, rect)) && !doorZones.some(q => overlaps(q, rect))) {
        room.rects.push(rect);
        extraMeshes.push(['plant', px, pz]);
        phys.add(px - 0.22, 0, pz - 0.22, px + 0.22, 0.5, pz + 0.22);
      }
    }
    // lampe de plafond (décor)
    extraMeshes.push(['lamp', (room.x0 + room.x1) / 2, (room.z0 + room.z1) / 2]);
  }

  // ---------- jardin
  const yardRects = [{ x0: X0 - 1.5, x1: X0 + W + 1.5, z0: Z0 - 1.5, z1: Z0 + D + 1.5 }];
  // clôture invisible + visuelle
  const fx0 = bounds.minX, fx1 = bounds.maxX, fz0 = bounds.minZ, fz1 = bounds.maxZ;
  phys.add(fx0 - 1, 0, fz0 - 1, fx0, 6, fz1 + 1, { bullet: false });
  phys.add(fx1, 0, fz0 - 1, fx1 + 1, 6, fz1 + 1, { bullet: false });
  phys.add(fx0 - 1, 0, fz0 - 1, fx1 + 1, 6, fz0, { bullet: false });
  phys.add(fx0 - 1, 0, fz1, fx1 + 1, 6, fz1 + 1, { bullet: false });
  for (let x = fx0; x <= fx1; x += 1.2) {
    B.box(x - 0.05, 0, fz0 - 0.05, x + 0.05, 1.1, fz0 + 0.05, 'fence');
    B.box(x - 0.05, 0, fz1 - 0.05, x + 0.05, 1.1, fz1 + 0.05, 'fence');
  }
  for (let z = fz0; z <= fz1; z += 1.2) {
    B.box(fx0 - 0.05, 0, z - 0.05, fx0 + 0.05, 1.1, z + 0.05, 'fence');
    B.box(fx1 - 0.05, 0, z - 0.05, fx1 + 0.05, 1.1, z + 0.05, 'fence');
  }
  for (const y of [0.4, 0.85]) {
    B.box(fx0, y, fz0 - 0.03, fx1, y + 0.08, fz0 + 0.03, 'fence');
    B.box(fx0, y, fz1 - 0.03, fx1, y + 0.08, fz1 + 0.03, 'fence');
    B.box(fx0 - 0.03, y, fz0, fx0 + 0.03, y + 0.08, fz1, 'fence');
    B.box(fx1 - 0.03, y, fz0, fx1 + 0.03, y + 0.08, fz1, 'fence');
  }
  const yardFree = (rect) => !yardRects.some(q => overlaps(q, rect)) && rect.x0 > fx0 + 0.8 && rect.x1 < fx1 - 0.8 && rect.z0 > fz0 + 0.8 && rect.z1 < fz1 - 0.8;
  const yardPlace = (w, d, fn, tries = 30) => {
    for (let t = 0; t < tries; t++) {
      const x = r.range(fx0 + 1, fx1 - 1 - w), z = r.range(fz0 + 1, fz1 - 1 - d);
      const rect = { x0: x, x1: x + w, z0: z, z1: z + d };
      const pad = { x0: x - 1.2, x1: x + w + 1.2, z0: z - 1.2, z1: z + d + 1.2 };
      if (!yardFree(pad)) continue;
      yardRects.push(rect);
      fn(rect);
      return rect;
    }
    return null;
  };
  const nTrees = Math.round((W + D) / 4);
  for (let k = 0; k < nTrees; k++) yardPlace(0.8, 0.8, (rc) => {
    const cx = (rc.x0 + rc.x1) / 2, cz = (rc.z0 + rc.z1) / 2;
    extraMeshes.push(['tree', cx, cz, r.range(0.8, 1.3)]);
    phys.add(cx - 0.25, 0, cz - 0.25, cx + 0.25, 3, cz + 0.25);
  });
  const nHedges = Math.round((W + D) / 8);
  for (let k = 0; k < nHedges; k++) {
    const horiz = r() < 0.5, len = r.range(2.5, 4.5);
    yardPlace(horiz ? len : 0.8, horiz ? 0.8 : len, (rc) => solid(rc.x0, 0, rc.z0, rc.x1, 1.15, rc.z1, 'hedge'));
  }
  yardPlace(1.9, 4.0, buildCar);
  if (mapKey !== 'petite') yardPlace(4.0, 1.9, buildCar);
  for (let k = 0; k < Math.round(nHedges * 0.8); k++) yardPlace(1, 1, (rc) => {
    solid(rc.x0, 0, rc.z0, rc.x1, 1, rc.z1, 'crate');
    B.box(rc.x0 - 0.01, 0.45, rc.z0 - 0.01, rc.x1 + 0.01, 0.55, rc.z1 + 0.01, 'crateDark');
  });

  B.build(group);
  phys.build();

  // ---------- objets décoratifs non-boîtes
  const potM = new THREE.MeshStandardMaterial({ color: 0xb5563a, roughness: 0.8 });
  const leafM = new THREE.MeshStandardMaterial({ color: 0x3e8e41, roughness: 0.9, flatShading: true });
  const trunkM = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
  const treeM = new THREE.MeshStandardMaterial({ color: 0x2f7a32, roughness: 0.9, flatShading: true });
  const lampM = new THREE.MeshStandardMaterial({ color: 0xfff2cc, emissive: 0xffe2a0, emissiveIntensity: 1.2 });
  const plantGeo = new THREE.IcosahedronGeometry(0.32, 1);
  const potGeo = new THREE.CylinderGeometry(0.2, 0.15, 0.42, 14);
  const treeGeo = new THREE.IcosahedronGeometry(1.4, 1);
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.24, 2.2, 10);
  const lampGeo = new THREE.SphereGeometry(0.22, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  for (const [kind, x, z, s] of extraMeshes) {
    if (kind === 'plant') {
      const pot = new THREE.Mesh(potGeo, potM); pot.position.set(x, 0.21, z); pot.castShadow = true; group.add(pot);
      const leaf = new THREE.Mesh(plantGeo, leafM); leaf.position.set(x, 0.72, z); leaf.scale.set(1, 1.3, 1); leaf.castShadow = true; group.add(leaf);
    } else if (kind === 'tree') {
      const tr = new THREE.Mesh(trunkGeo, trunkM); tr.position.set(x, 1.1 * s, z); tr.scale.setScalar(s); tr.castShadow = true; group.add(tr);
      for (let k = 0; k < 3; k++) {
        const l = new THREE.Mesh(treeGeo, treeM);
        l.position.set(x + (k - 1) * 0.5 * s, (2.6 + (k % 2) * 0.7) * s, z + ((k * 7) % 3 - 1) * 0.4 * s);
        l.scale.setScalar(s * (0.8 + (k % 2) * 0.3));
        l.castShadow = true; group.add(l);
      }
    } else if (kind === 'lamp') {
      const l = new THREE.Mesh(lampGeo, lampM); l.position.set(x, WALL_H - 0.05, z); l.rotation.x = Math.PI; group.add(l);
    }
  }

  // ---------- grille de navigation pour les bots
  const nav = buildNav(phys, bounds);

  // ---------- points d'apparition et objets
  const freePoints = [];
  for (let gz = 1; gz < nav.h - 1; gz += 2) for (let gx = 1; gx < nav.w - 1; gx += 2) {
    if (!nav.blocked[gz * nav.w + gx]) {
      const p = nav.toWorld(gx, gz);
      freePoints.push(p);
    }
  }
  const inHouse = (p) => p.x > X0 + 0.4 && p.x < X0 + W - 0.4 && p.z > Z0 + 0.4 && p.z < Z0 + D - 0.4;
  const items = [];
  let itemId = 1;
  const takenPts = [];
  const farFrom = (p, list, d) => list.every(q => (q.x - p.x) ** 2 + (q.z - p.z) ** 2 > d * d);
  const roomPoints = (room) => freePoints.filter(p => p.x > room.x0 + 0.6 && p.x < room.x1 - 0.6 && p.z > room.z0 + 0.6 && p.z < room.z1 - 0.6);
  for (const room of rooms) {
    const pts = roomPoints(room);
    const n = r.int(cfg.items[0], cfg.items[1]);
    for (let k = 0; k < n && pts.length; k++) {
      const p = pts.splice(Math.floor(r() * pts.length), 1)[0];
      if (!farFrom(p, takenPts, 1.4)) continue;
      takenPts.push(p);
      const roll = r();
      if (roll < 0.62) items.push({ id: itemId++, kind: 'weapon', weapon: randomWeaponKey(r), x: p.x, z: p.z });
      else if (roll < 0.82) items.push({ id: itemId++, kind: 'med', x: p.x, z: p.z });
      else items.push({ id: itemId++, kind: 'ammo', x: p.x, z: p.z });
    }
  }
  const outside = freePoints.filter(p => !inHouse(p) && (p.x < X0 - 1.5 || p.x > X0 + W + 1.5 || p.z < Z0 - 1.5 || p.z > Z0 + D + 1.5));
  for (let k = 0; k < Math.round(rooms.length / 2) && outside.length; k++) {
    const p = outside.splice(Math.floor(r() * outside.length), 1)[0];
    items.push({ id: itemId++, kind: r() < 0.7 ? 'weapon' : 'med', weapon: randomWeaponKey(r), x: p.x, z: p.z });
  }

  // points d'apparition éloignés les uns des autres
  const spawns = [];
  const cand = freePoints.slice();
  for (let t = 0; t < 400 && spawns.length < 12; t++) {
    const p = cand[Math.floor(r() * cand.length)];
    if (farFrom(p, spawns, 6) && farFrom(p, takenPts, 1)) spawns.push(p);
  }
  while (spawns.length < 12) spawns.push(cand[Math.floor(r() * cand.length)]);

  return {
    key: mapKey, label: cfg.label, group, phys, nav, items, spawns, bounds, rooms,
    house: { x0: X0, x1: X0 + W, z0: Z0, z1: Z0 + D },
    wallsForMinimap: phys.boxes.filter(b => b.maxY > 2 && b.solid && b.bullet),
    nextItemId: itemId + 1000,
    randomFreePoint: (rr = Math.random) => freePoints[Math.floor(rr() * freePoints.length)],
  };
}

// --------- grille de navigation (A*)
function buildNav(phys, bounds) {
  const cs = 0.5;
  const w = Math.ceil((bounds.maxX - bounds.minX) / cs), h = Math.ceil((bounds.maxZ - bounds.minZ) / cs);
  const blocked = new Uint8Array(w * h);
  const rad = 0.32;
  for (const b of phys.boxes) {
    if (!b.solid || b.maxY <= STEP || b.minY > 1.7) continue;
    const gx0 = Math.max(0, Math.floor((b.minX - rad - bounds.minX) / cs));
    const gx1 = Math.min(w - 1, Math.floor((b.maxX + rad - bounds.minX) / cs));
    const gz0 = Math.max(0, Math.floor((b.minZ - rad - bounds.minZ) / cs));
    const gz1 = Math.min(h - 1, Math.floor((b.maxZ + rad - bounds.minZ) / cs));
    for (let z = gz0; z <= gz1; z++) for (let x = gx0; x <= gx1; x++) blocked[z * w + x] = 1;
  }
  for (let x = 0; x < w; x++) { blocked[x] = 1; blocked[(h - 1) * w + x] = 1; }
  for (let z = 0; z < h; z++) { blocked[z * w] = 1; blocked[z * w + w - 1] = 1; }
  const toWorld = (gx, gz) => ({ x: bounds.minX + (gx + 0.5) * cs, z: bounds.minZ + (gz + 0.5) * cs });
  const toGrid = (x, z) => [Math.max(0, Math.min(w - 1, Math.floor((x - bounds.minX) / cs))), Math.max(0, Math.min(h - 1, Math.floor((z - bounds.minZ) / cs)))];

  function nearestFree(gx, gz) {
    if (!blocked[gz * w + gx]) return [gx, gz];
    for (let rr = 1; rr < 8; rr++) for (let dz = -rr; dz <= rr; dz++) for (let dx = -rr; dx <= rr; dx++) {
      const x = gx + dx, z = gz + dz;
      if (x >= 0 && z >= 0 && x < w && z < h && !blocked[z * w + x]) return [x, z];
    }
    return [gx, gz];
  }

  function findPath(ax, az, bx, bz, maxIter = 6000) {
    const [sx, sz] = nearestFree(...toGrid(ax, az));
    const [tx, tz] = nearestFree(...toGrid(bx, bz));
    const start = sz * w + sx, goal = tz * w + tx;
    const g = new Map([[start, 0]]), came = new Map();
    const open = [[0, start]];
    const closed = new Set();
    const hfn = (i) => { const x = i % w, z = (i / w) | 0; const dx = Math.abs(x - tx), dz = Math.abs(z - tz); return Math.max(dx, dz) + 0.41 * Math.min(dx, dz); };
    let iter = 0;
    while (open.length && iter++ < maxIter) {
      // tas binaire minimal
      const cur = heapPop(open)[1];
      if (cur === goal) break;
      if (closed.has(cur)) continue;
      closed.add(cur);
      const cx = cur % w, cz = (cur / w) | 0;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dz) continue;
        const nx = cx + dx, nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= w || nz >= h) continue;
        const ni = nz * w + nx;
        if (blocked[ni]) continue;
        if (dx && dz && (blocked[cz * w + nx] || blocked[nz * w + cx])) continue;
        const ng = g.get(cur) + (dx && dz ? 1.414 : 1);
        if (ng < (g.get(ni) ?? Infinity)) { g.set(ni, ng); came.set(ni, cur); heapPush(open, [ng + hfn(ni), ni]); }
      }
    }
    if (!came.has(goal) && start !== goal) return null;
    const path = [];
    let c = goal;
    while (c !== undefined && c !== start) { path.push(toWorld(c % w, (c / w) | 0)); c = came.get(c); }
    path.reverse();
    // simplification : ne garder qu'un point sur deux en ligne droite
    return path.filter((p, i) => i % 2 === 1 || i === path.length - 1);
  }
  return { w, h, cs, blocked, toWorld, toGrid, findPath, isFree: (x, z) => { const [gx, gz] = toGrid(x, z); return !blocked[gz * w + gx]; } };
}

function heapPush(h, v) {
  h.push(v); let i = h.length - 1;
  while (i > 0) { const p = (i - 1) >> 1; if (h[p][0] <= h[i][0]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; }
}
function heapPop(h) {
  const top = h[0], last = h.pop();
  if (h.length) {
    h[0] = last; let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1; let m = i;
      if (l < h.length && h[l][0] < h[m][0]) m = l;
      if (r < h.length && h[r][0] < h[m][0]) m = r;
      if (m === i) break;
      [h[m], h[i]] = [h[i], h[m]]; i = m;
    }
  }
  return top;
}
