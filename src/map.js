// Génération procédurale d'une maison moderne fermée (toit, plafonds, fenêtres, portes, meubles détaillés)
// au milieu d'un paysage (route, maisons voisines, forêt, collines, montagnes). Même graine = même carte pour tous.
import * as THREE from 'three';
import { mulberry32 } from './util.js';
import { MeshBuilder } from './builder.js';
import { ColorBuilder, gableRoof, gableEnds, roundedBox } from './geo.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Physics, STEP } from './physics.js';
import * as T from './textures.js';
import * as P from './props.js';

export const MAPS = {
  petite:  { cols: 3, rows: 2, size: [6.5, 8], yard: 8,  items: [2, 3], label: 'Petite maison' },
  moyenne: { cols: 4, rows: 3, size: [6.5, 8.5], yard: 10, items: [2, 3], label: 'Maison moyenne' },
  grande:  { cols: 6, rows: 4, size: [7, 9], yard: 12, items: [2, 4], label: 'Grande maison' },
  // école : deux rangées de salles de part et d'autre d'un long couloir (cantine, gymnase, toilettes, direction)
  ecole: { cols: 5, rows: 3, size: [7, 8.5], rowSizes: [[7, 8], [3.4, 3.8], [7, 8]], yard: 12, items: [2, 3], label: 'École',
    layout: (i, j, r) => j === 1 ? 'couloir' : j === 0 ? ['classe', 'classe', 'cantine', 'cantine', 'classe'][i] : ['gymnase', 'gymnase', 'classe', 'bain', 'bureau'][i],
    open: (a, b) => (a === b && ['couloir', 'cantine', 'gymnase'].includes(a)) ? true : undefined },
  // supermarché : un grand hall de rayons ouvert, les caisses devant, la réserve et le bureau au fond
  supermarche: { cols: 4, rows: 3, size: [9, 10.5], yard: 12, items: [3, 4], label: 'Supermarché',
    layout: (i, j) => j === 0 ? ['caisse', 'caisse', 'caisse', 'bureau'][i] : j === 1 ? 'rayon' : ['reserve', 'rayon', 'rayon', 'reserve'][i],
    open: (a, b) => (['rayon', 'caisse'].includes(a) && ['rayon', 'caisse'].includes(b)) ? true : (a === 'reserve' && b === 'reserve') ? false : undefined },
  // manoir : beaucoup de grandes pièces luxueuses
  manoir: { cols: 5, rows: 4, size: [7.5, 9.5], yard: 14, items: [2, 3], label: 'Manoir',
    types: ['grandsalon', 'salleamanger', 'bibliotheque', 'chambre', 'chambre', 'bain', 'bureau', 'jeux', 'cuisine', 'hall'],
    layout: (i, j, r, cfg) => (i === 2 && j <= 1) ? 'hall' : null,
    open: (a, b) => (a === 'hall' && b === 'hall') ? true : undefined },
};

export const WALL_H = 3.1;
const WALL_T = 0.24, DOOR_W = 1.5, DOOR_H = 2.3;
const ROOM_TYPES = ['salon', 'cuisine', 'chambre', 'bain', 'bureau', 'jeux', 'garage'];
const PAINTS = ['#e9e4da', '#dfe6e8', '#e8ddd6', '#dde3d6', '#f0ece4', '#d9dde6'];

// q : niveau de détail {trees, grass, flowers}
export function generateMap(mapKey, seed, q = { trees: 200, grass: 1500 }) {
  const cfg = MAPS[mapKey] || MAPS.moyenne;
  const r = mulberry32(seed);
  const phys = new Physics();
  const group = new THREE.Group();
  const roofGroup = new THREE.Group();   // masqué quand on est à l'intérieur
  group.add(roofGroup);
  const B = new MeshBuilder();
  const D = new ColorBuilder();          // mobilier et détails (couleurs par sommet)
  const DR = new ColorBuilder();         // détails du toit (masqués avec le toit)
  const glow = new ColorBuilder();       // lampes (émissives, sans ombre)

  // pièces détaillées faites dans Blender (blender/maison.py) : fusionnées comme le reste, et jamais de tirage
  // aléatoire ni de collision en plus, pour que la carte soit la même avec ou sans elles.
  // pose() renvoie false si le modèle manque : on garde alors la version en code.
  const pieces = new Map();
  const piece = (name, roles, sx = 1, sy = 1, sz = 1) => {
    const k = [name, roles ? Object.values(roles).join('_') : '', sx.toFixed(3), sy, sz].join('|');
    if (!pieces.has(k)) pieces.set(k, P.piece(name, roles, sx, sy, sz));
    return pieces.get(k);
  };
  const pose = (b, name, pos, rot = 0, roles, sx, sy, sz) => { const g = piece(name, roles, sx, sy, sz); if (g) b.addBuilt(g, pos, rot); return !!g; };
  // rotation d'une pièce murale (avant vers -z) pour qu'elle regarde vers « out » (-1 / +1) le long de l'axe normal au mur
  const outRot = (axis, out) => axis === 'x' ? (out < 0 ? 0 : Math.PI) : (out < 0 ? Math.PI / 2 : -Math.PI / 2);
  const home = mapKey !== 'ecole' && mapKey !== 'supermarche';
  const extOps = [];   // ouvertures des façades (volets, jardinières)

  // ---------- matériaux
  const std = (o) => new THREE.MeshStandardMaterial(o);
  B.define('grass', std({ ...T.grass(), roughness: 1 }), 5);
  B.define('path', std({ ...T.paving(), roughness: 0.9 }), 1.6);
  B.define('asphalt', std({ ...T.asphalt(), roughness: 0.92 }), 6);
  B.define('sidewalk', std({ ...T.concrete('#a3a29e'), roughness: 0.9 }), 2);
  B.define('render', std({ ...T.plaster('#efede8'), roughness: 0.92 }), 3);
  B.define('renderGrey', std({ ...T.plaster('#6d7177'), roughness: 0.9 }), 3);
  B.define('cladding', std({ ...T.woodPanel('#8a5a34'), roughness: 0.7 }), 2);
  B.define('brick', std({ ...T.brick(), roughness: 0.9 }), 2.4);
  B.define('stone', std({ ...T.stone(), roughness: 0.95 }), 1.5);
  B.define('wood0', std({ ...T.woodFloor(0), roughness: 0.55 }), 3);
  B.define('wood1', std({ ...T.woodFloor(1), roughness: 0.5 }), 3);
  B.define('wood2', std({ ...T.woodFloor(2), roughness: 0.55 }), 3);
  B.define('tile', std({ ...T.tileFloor(false), roughness: 0.25 }), 1.4);
  B.define('tileDark', std({ ...T.tileFloor(true), roughness: 0.3 }), 1.4);
  B.define('carpetR', std({ ...T.carpet('#7d2f3a'), roughness: 1 }), 2);
  B.define('carpetB', std({ ...T.carpet('#2f4d7d'), roughness: 1 }), 2);
  B.define('concrete', std({ ...T.concrete(), roughness: 0.9 }), 2);
  B.define('trim', std({ color: 0xf5f3ee, roughness: 0.45 }), 1);
  B.define('frame', std({ color: 0x2b2e33, roughness: 0.4, metalness: 0.3 }), 1);
  B.define('wallTop', std({ color: 0x9a948a, roughness: 0.9 }), 1);
  B.define('ceiling', std({ color: 0xf7f6f2, roughness: 0.95, emissive: 0xece8e0, emissiveIntensity: 0.8 }), 1, { shadow: false });
  PAINTS.forEach((c, i) => B.define('paint' + i, std({ ...T.plaster(c), roughness: 0.9 }), 2.5));
  B.define('accent0', std({ ...T.woodPanel('#7b5434'), roughness: 0.6 }), 1.6);
  B.define('accent1', std({ ...T.plaster('#3d5a6c'), roughness: 0.9 }), 2.5);
  B.define('accent2', std({ ...T.plaster('#6b7a4f'), roughness: 0.9 }), 2.5);
  B.define('glass', new THREE.MeshStandardMaterial({ color: 0xa8d4f0, transparent: true, opacity: 0.18, roughness: 0.02, metalness: 0.9, depthWrite: false, envMapIntensity: 1.5 }), 1);
  B.define('doorWood', std({ ...T.woodPanel('#6b4527'), roughness: 0.6 }), 1.2);
  // portes intérieures mobiles
  const vcMat = std({ vertexColors: true, roughness: 0.7, metalness: 0.05 });
  const doors = [], doorGroup = new THREE.Group();
  const doorTex = T.woodPanel('#6b4527');
  const doorMat = std({ ...doorTex, roughness: 0.6 });
  const knobGeo = new THREE.SphereGeometry(0.035, 10, 8), knobMat = std({ color: 0xc8a24a, roughness: 0.3, metalness: 0.9 });
  B.define('hedge', std({ ...T.leaves('#2f6b2a'), roughness: 1 }), 1.2);
  B.define('fence', std({ ...T.woodPanel('#9c7650'), roughness: 0.8 }), 1.5);
  B.define('dirt', std({ ...T.dirt(), roughness: 1 }), 1.5);
  B.define('rugA', std({ ...T.rug('#c9b79c', '#7d2f3a'), roughness: 1 }), 1, { shadow: false });
  B.define('rugB', std({ ...T.rug('#2f3e56', '#d9a441'), roughness: 1 }), 1, { shadow: false });
  B.define('water', new THREE.MeshStandardMaterial({ color: 0x2aa6c9, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.85, envMapIntensity: 1.6 }), 3);
  B.define('roof', std({ ...T.roofTiles('#3f444c'), roughness: 0.8, side: THREE.DoubleSide }), 1, { group: 'roof' });
  B.define('roofRed', std({ ...T.roofTiles('#8c3b2a'), roughness: 0.8 }), 1);
  B.define('roofGrey', std({ ...T.roofTiles('#4b5058'), roughness: 0.8 }), 1);
  B.define('gable', std({ ...T.plaster('#efede8'), roughness: 0.92, side: THREE.DoubleSide }), 3, { group: 'roof' });
  B.define('chimney', std({ ...T.brick(), roughness: 0.9 }), 2.4, { group: 'roof' });
  for (const k of ['siding0', 'siding1', 'siding2']) B.define(k, std({ ...T.siding(['#d8d2c4', '#a9b8c2', '#c9a98e'][+k.slice(-1)]), roughness: 0.85 }), 2);
  B.define('paintings0', std({ ...T.painting(0), roughness: 0.6 }), 1, { shadow: false });
  B.define('paintings1', std({ ...T.painting(1), roughness: 0.6 }), 1, { shadow: false });
  B.define('paintings2', std({ ...T.painting(2), roughness: 0.6 }), 1, { shadow: false });

  // ---------- dimensions des pièces
  const colW = [], rowD = [];
  for (let i = 0; i < cfg.cols; i++) { const sz = cfg.colSizes?.[i] || cfg.size; colW.push(Math.round(r.range(sz[0], sz[1]) * 2) / 2); }
  for (let j = 0; j < cfg.rows; j++) { const sz = cfg.rowSizes?.[j] || cfg.size; rowD.push(Math.round(r.range(sz[0], sz[1]) * 2) / 2); }
  const W = colW.reduce((a, b) => a + b, 0), Dp = rowD.reduce((a, b) => a + b, 0);
  const X0 = -W / 2, Z0 = -Dp / 2;
  const colX = [X0]; colW.forEach(w => colX.push(colX[colX.length - 1] + w));
  const rowZ = [Z0]; rowD.forEach(d => rowZ.push(rowZ[rowZ.length - 1] + d));

  const rooms = [];
  for (let j = 0; j < cfg.rows; j++) for (let i = 0; i < cfg.cols; i++) {
    const accent = r() < 0.45;
    rooms.push({
      i, j, x0: colX[i], x1: colX[i + 1], z0: rowZ[j], z1: rowZ[j + 1],
      type: (cfg.types || ROOM_TYPES)[Math.floor(r() * (cfg.types || ROOM_TYPES).length)],
      paper: 'paint' + Math.floor(r() * PAINTS.length),
      accentSide: accent ? r.int(0, 3) : -1, accentMat: 'accent' + r.int(0, 2),
      rects: [],
    });
  }
  if (cfg.layout) { for (const room of rooms) { const t = cfg.layout(room.i, room.j, r, cfg); if (t) room.type = t; } }
  else {
    rooms[0].type = 'salon';
    if (rooms.length > 2) rooms[rooms.length - 1].type = 'cuisine';
    if (rooms.length > 4) rooms[1].type = 'chambre';
  }
  const roomAt = (i, j) => rooms[j * cfg.cols + i];
  // matériau de la face d'un mur vue depuis une pièce (side : 0 = mur -z, 1 = +z, 2 = -x, 3 = +x)
  const wallMat = (room, side) => (room.accentSide === side ? room.accentMat : room.paper);

  const Y = cfg.yard;
  const bounds = { minX: X0 - Y, maxX: X0 + W + Y, minZ: Z0 - Y, maxZ: Z0 + Dp + Y };
  const overlaps = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0;

  // ---------- sols
  const FAR = 400;
  B.box(-FAR, -0.5, -FAR, FAR, 0, FAR, [null, null, 'grass', null, null, null]);
  B.box(X0 - 1.4, 0, Z0 - 1.4, X0 + W + 1.4, 0.025, Z0 + Dp + 1.4, [null, null, 'path', null, null, null]);
  const floorOf = { salon: 'wood0', cuisine: 'tileDark', chambre: r() < 0.5 ? 'wood2' : 'carpetB', bain: 'tile', bureau: 'wood1', jeux: 'carpetR', garage: 'concrete',
    classe: 'wood1', couloir: 'tile', cantine: 'tileDark', gymnase: 'wood0', rayon: 'tile', caisse: 'tile', reserve: 'concrete',
    grandsalon: 'wood2', salleamanger: 'wood0', bibliotheque: 'carpetR', hall: 'tileDark' };
  for (const room of rooms) B.box(room.x0, 0.025, room.z0, room.x1, 0.04, room.z1, [null, null, floorOf[room.type], null, null, null]);
  // son des pas selon le sol
  for (const room of rooms) { const f = floorOf[room.type]; room.step = f.startsWith('wood') ? 'wood' : f.startsWith('carpet') ? 'carpet' : f === 'concrete' ? 'concrete' : 'tile'; }
  // plafonds (une seule face, visible d'en dessous)
  for (const room of rooms) {
    B.box(room.x0, WALL_H, room.z0, room.x1, WALL_H + 0.01, room.z1, [null, null, null, 'ceiling', null, null]);
    phys.add(room.x0, WALL_H, room.z0, room.x1, WALL_H + 0.2, room.z1, { solid: false });
    // corniche
    const t = WALL_T / 2;
    B.box(room.x0 + t, WALL_H - 0.08, room.z0 + t, room.x1 - t, WALL_H, room.z0 + t + 0.05, 'trim');
    B.box(room.x0 + t, WALL_H - 0.08, room.z1 - t - 0.05, room.x1 - t, WALL_H, room.z1 - t, 'trim');
    B.box(room.x0 + t, WALL_H - 0.08, room.z0 + t, room.x0 + t + 0.05, WALL_H, room.z1 - t, 'trim');
    B.box(room.x1 - t - 0.05, WALL_H - 0.08, room.z0 + t, room.x1 - t, WALL_H, room.z1 - t, 'trim');
    // spots encastrés / plafonnier
    const cx = (room.x0 + room.x1) / 2, cz = (room.z0 + room.z1) / 2;
    if (['cuisine', 'bureau', 'garage', 'bain', 'classe', 'couloir', 'cantine', 'gymnase', 'rayon', 'caisse', 'reserve'].includes(room.type)) {
      for (const ox of [-1.4, 1.4]) for (const oz of [-1.4, 1.4]) { glow.cyl(0.09, 0.09, 0.02, 0xfff4d6, [cx + ox, WALL_H - 0.01, cz + oz], [0, 0, 0], 12); pose(D, 'p_spot', [cx + ox, WALL_H, cz + oz]); }
    } else {
      glow.cyl(0.32, 0.32, 0.03, 0xfff4d6, [cx, WALL_H - 0.02, cz], [0, 0, 0], 24);
      if (!pose(D, 'p_ceil', [cx, WALL_H, cz])) D.cyl(0.36, 0.36, 0.02, 0xdedede, [cx, WALL_H - 0.005, cz], [0, 0, 0], 24);
    }
  }

  // ---------- murs
  const doorZones = [], windowZones = [], extDoors = [];
  // vitres cassables : chaque vitre bloque le passage (pas les balles) jusqu'à ce qu'on tire dedans
  const windows = [], glassGeos = [];
  let glassVerts = 0;
  function addGlass(x0, y0, z0, x1, y1, z1) {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const n = g.attributes.position.count;
    const box = phys.add(x0, y0, Math.min(z0, z1) - 0.02, x1, y1, Math.max(z0, z1) + 0.02, { bullet: false });
    windows.push({ id: windows.length, x0, y0, z0: z0 - 0.02, x1, y1, z1: z1 + 0.02, box, vStart: glassVerts, vCount: n, broken: false });
    glassVerts += n;
    glassGeos.push(g);
  }
  function addWallBox(x0, y0, z0, x1, y1, z1, mats) {
    B.box(x0, y0, z0, x1, y1, z1, mats);
    phys.add(x0, y0, z0, x1, y1, z1);
  }
  function cut(a, b, openings) {
    const segs = []; let cur = a;
    openings.sort((p, q) => p.at - q.at);
    for (const o of openings) {
      const s = Math.max(a + 0.35, o.at - o.w / 2), e = Math.min(b - 0.35, o.at + o.w / 2);
      if (e <= s || s < cur + 0.05) continue;
      if (s > cur) segs.push({ a: cur, b: s, kind: 'solid' });
      segs.push({ a: s, b: e, kind: o.kind });
      cur = e;
    }
    if (cur < b) segs.push({ a: cur, b, kind: 'solid' });
    return segs;
  }
  // mur parallèle à X (z constant). negMat / posMat : matériaux des faces -z / +z. extSide : -1/+1 si mur extérieur
  function wallX(z, xa, xb, openings, negMat, posMat, extSide = 0, leafSide = -1) {
    const z0 = z - WALL_T / 2, z1 = z + WALL_T / 2;
    for (const s of cut(xa, xb, openings)) {
      // faces de bout seulement aux extrémités du mur : entre deux morceaux, elles se superposaient
      // et laissaient voir un filet de l'autre couleur au-dessus des portes
      const mats = [null, null, 'wallTop', null, posMat, negMat];
      if (s.kind === 'solid') addWallBox(s.a, 0, z0, s.b, WALL_H, z1, [s.b >= xb ? posMat : null, s.a <= xa ? posMat : null, 'wallTop', null, posMat, negMat]);
      // pas de « tableaux » ici : le cadre (frameOpening) couvre les côtés de l'ouverture ; deux faces au même endroit scintillaient
      if (s.kind === 'door') {
        addWallBox(s.a, DOOR_H, z0, s.b, WALL_H, z1, mats);
        frameOpening(s.a, s.b, z, 'x', 0, DOOR_H, extSide);
        doorZones.push({ x0: s.a - 0.25, x1: s.b + 0.25, z0: z - 1.4, z1: z + 1.4 });
        if (extSide) extDoors.push({ x: (s.a + s.b) / 2, z, axis: 'x', out: extSide, w: s.b - s.a });
        else if (r() < 0.8) doorLeaf(s.a, s.b, z, 'x', leafSide);
      } else if (s.kind === 'window') {
        addWallBox(s.a, 0, z0, s.b, 0.95, z1, mats.map((m, i) => i === 2 ? null : m)); // dessus caché par l'appui du cadre
        addWallBox(s.a, 2.25, z0, s.b, WALL_H, z1, mats);
        addGlass(s.a, 0.95, z - 0.012, s.b, 2.25, z + 0.012);
        frameOpening(s.a, s.b, z, 'x', 0.95, 2.25, extSide, true);
        windowZones.push({ x0: s.a - 0.3, x1: s.b + 0.3, z0: z - 0.6, z1: z + 0.6 });
      }
      if (extSide && s.kind !== 'door') { // soubassement en pierre côté extérieur
        const zz = extSide < 0 ? z0 : z1;
        B.box(s.a, 0, Math.min(zz, zz + extSide * 0.05), s.b, 0.5, Math.max(zz, zz + extSide * 0.05), 'stone');
      }
    }
  }
  function wallZ(x, za, zb, openings, negMat, posMat, extSide = 0, leafSide = -1) {
    const x0 = x - WALL_T / 2, x1 = x + WALL_T / 2;
    for (const s of cut(za, zb, openings)) {
      const mats = [posMat, negMat, 'wallTop', null, null, null];
      if (s.kind === 'solid') addWallBox(x0, 0, s.a, x1, WALL_H, s.b, [posMat, negMat, 'wallTop', null, s.b >= zb ? posMat : null, s.a <= za ? posMat : null]);
      if (s.kind === 'door') {
        addWallBox(x0, DOOR_H, s.a, x1, WALL_H, s.b, mats);
        frameOpening(s.a, s.b, x, 'z', 0, DOOR_H, extSide);
        doorZones.push({ x0: x - 1.4, x1: x + 1.4, z0: s.a - 0.25, z1: s.b + 0.25 });
        if (extSide) extDoors.push({ x, z: (s.a + s.b) / 2, axis: 'z', out: extSide, w: s.b - s.a });
        else if (r() < 0.8) doorLeaf(s.a, s.b, x, 'z', leafSide);
      } else if (s.kind === 'window') {
        addWallBox(x0, 0, s.a, x1, 0.95, s.b, mats.map((m, i) => i === 2 ? null : m));
        addWallBox(x0, 2.25, s.a, x1, WALL_H, s.b, mats);
        addGlass(x - 0.012, 0.95, s.a, x + 0.012, 2.25, s.b);
        frameOpening(s.a, s.b, x, 'z', 0.95, 2.25, extSide, true);
        windowZones.push({ x0: x - 0.6, x1: x + 0.6, z0: s.a - 0.3, z1: s.b + 0.3 });
      }
      if (extSide && s.kind !== 'door') {
        const xx = extSide < 0 ? x0 : x1;
        B.box(Math.min(xx, xx + extSide * 0.05), 0, s.a, Math.max(xx, xx + extSide * 0.05), 0.5, s.b, 'stone');
      }
    }
  }
  // cadre (huisserie / menuiserie) d'une ouverture ; isWin : fenêtre avec croisillon, appui, rideaux
  function frameOpening(a, b, c, axis, y0, y1, extSide, isWin) {
    const t = WALL_T / 2 + 0.035, fw = 0.07;
    const mat = isWin ? 'frame' : 'trim';
    if (extSide) extOps.push({ a, b, c, axis, out: extSide, isWin });
    const bx = (p0, p1, q0, q1, ya, yb, m) => axis === 'x' ? B.box(p0, ya, q0, p1, yb, q1, m) : B.box(q0, ya, p0, q1, yb, p1, m);
    bx(a - fw, a, c - t, c + t, y0, y1 + fw, mat);
    bx(b, b + fw, c - t, c + t, y0, y1 + fw, mat);
    bx(a - fw, b + fw, c - t, c + t, y1, y1 + fw, mat);
    if (isWin) {
      bx(a - fw, b + fw, c - t, c + t, y0 - 0.04, y0, 'frame');
      const m = (a + b) / 2;
      bx(m - 0.025, m + 0.025, c - 0.04, c + 0.04, y0, y1, 'frame');                    // meneau
      bx(a, b, c - 0.04, c + 0.04, y0 + (y1 - y0) * 0.62, y0 + (y1 - y0) * 0.62 + 0.04, 'frame'); // traverse
      if (extSide) { // appui extérieur
        const o = extSide;
        bx(a - 0.12, b + 0.12, o < 0 ? c - t - 0.12 : c + t - 0.02, o < 0 ? c - t + 0.02 : c + t + 0.12, y0 - 0.07, y0 - 0.02, 'trim');
        // rideaux côté intérieur
        const inSide = -o;
        const q0 = inSide < 0 ? c - t - 0.09 : c + t + 0.03, q1 = q0 + 0.06;
        const col = [0xd8cbb3, 0x7c8b99, 0xa65f4b, 0xe7e3da][Math.floor(r() * 4)];
        for (const [p0, p1] of [[a - 0.35, a + 0.05], [b - 0.05, b + 0.35]]) {
          for (let k = 0; k < 4; k++) {
            const pw = (p1 - p0) / 4;
            const geo = new THREE.BoxGeometry(axis === 'x' ? pw * 1.05 : 0.06, 2.45, axis === 'x' ? 0.06 : pw * 1.05);
            const pp = p0 + pw * (k + 0.5), qq = (q0 + q1) / 2 + (k % 2 ? 0.025 : -0.025) * inSide;
            D.add(geo, k % 2 ? col : new THREE.Color(col).multiplyScalar(0.88).getHex(), axis === 'x' ? [pp, 1.45, qq] : [qq, 1.45, pp]);
          }
        }
        D.add(new THREE.CylinderGeometry(0.015, 0.015, b - a + 0.9, 6), 0x2b2b2b, axis === 'x' ? [(a + b) / 2, 2.72, (q0 + q1) / 2] : [(q0 + q1) / 2, 2.72, (a + b) / 2], axis === 'x' ? [0, 0, Math.PI / 2] : [Math.PI / 2, 0, 0]);
      }
    }
  }
  // porte intérieure : battant qui pivote sur sa charnière en "a" (ouverte au départ, côté side -1 / +1)
  // deux boîtes de collision : position ouverte (contre le mur) et fermée (dans l'ouverture), activées tour à tour
  function doorLeaf(a, b, c, axis, side) {
    const L = b - a - 0.05, th = 0.05;
    const q0 = side < 0 ? c - WALL_T / 2 - L : c + WALL_T / 2, q1 = side < 0 ? c - WALL_T / 2 : c + WALL_T / 2 + L;
    const id = doors.length;
    const openBox = axis === 'x' ? phys.add(a, 0, q0, a + 0.06, DOOR_H, q1) : phys.add(q0, 0, a, q1, DOOR_H, a + 0.06);
    const closedBox = axis === 'x' ? phys.add(a, 0, c - 0.05, b, DOOR_H, c + 0.05, { solid: false, bullet: false }) : phys.add(c - 0.05, 0, a, c + 0.05, DOOR_H, b, { solid: false, bullet: false });
    openBox.mat = closedBox.mat = 'w'; openBox.door = closedBox.door = id;
    // maillage : pivot à la charnière
    const pivot = new THREE.Group();
    const dg = piece('p_door', null, L / 1.45);
    if (dg) {   // battant à panneaux, poignée, charnières
      const g = dg.clone(); if (axis === 'z') g.rotateY(-Math.PI / 2);
      const m = new THREE.Mesh(g, vcMat); m.position.y = 0.01; m.castShadow = m.receiveShadow = true;
      if (axis === 'x') { pivot.position.set(a + 0.03, 0, c); m.position.x = 0.01; } else { pivot.position.set(c, 0, a + 0.03); m.position.z = 0.01; }
      pivot.add(m);
      for (const sd of [-1, 1]) { const q = c + sd * WALL_T / 2; pose(D, 'p_switch', axis === 'x' ? [b + 0.16, 1.15, q] : [q, 1.15, b + 0.16], outRot(axis, sd)); }
    } else {
    const leaf = new THREE.Mesh(axis === 'x' ? new THREE.BoxGeometry(L, DOOR_H - 0.04, th) : new THREE.BoxGeometry(th, DOOR_H - 0.04, L), doorMat);
    leaf.castShadow = leaf.receiveShadow = true;
    if (axis === 'x') { pivot.position.set(a + 0.03, 0, c); leaf.position.set(L / 2 + 0.01, (DOOR_H - 0.04) / 2 + 0.01, 0); }
    else { pivot.position.set(c, 0, a + 0.03); leaf.position.set(0, (DOOR_H - 0.04) / 2 + 0.01, L / 2 + 0.01); }
    pivot.add(leaf);
    for (const sd of [-1, 1]) {
      const knob = new THREE.Mesh(knobGeo, knobMat);
      if (axis === 'x') knob.position.set(L - 0.07, 1.05, sd * (th / 2 + 0.03)); else knob.position.set(sd * (th / 2 + 0.03), 1.05, L - 0.07);
      pivot.add(knob);
    }
    }
    // angle ouvert : le battant se range contre le mur, du côté "side"
    const openAng = axis === 'x' ? (side > 0 ? -Math.PI / 2 : Math.PI / 2) : (side > 0 ? Math.PI / 2 : -Math.PI / 2);
    pivot.rotation.y = openAng;
    doorGroup.add(pivot);
    const cx = axis === 'x' ? (a + b) / 2 : c, cz = axis === 'x' ? c : (a + b) / 2;
    doors.push({ id, axis, a, b, c, side, L, pivot, openBox, closedBox, openAng, ang: openAng, open: true, barr: 0, x: cx, z: cz });
  }

  // murs intérieurs
  for (let j = 0; j < cfg.rows; j++) for (let i = 0; i < cfg.cols - 1; i++) {
    const x = colX[i + 1], za = rowZ[j], zb = rowZ[j + 1];
    const a = roomAt(i, j), b = roomAt(i + 1, j);
    const opn = cfg.open?.(a.type, b.type) ?? cfg.open?.(b.type, a.type);
    if (opn === true || (opn == null && r() < 0.12 && a.type !== 'bain' && b.type !== 'bain')) { doorZones.push({ x0: x - 1.4, x1: x + 1.4, z0: za, z1: zb }); continue; }
    const ops = [{ at: r.range(za + 1.5, zb - 1.5), w: DOOR_W, kind: 'door' }];
    if (r() < 0.2) ops.push({ at: ops[0].at < (za + zb) / 2 ? zb - 1.3 : za + 1.3, w: 1.1, kind: 'door' });
    wallZ(x, za, zb, ops, wallMat(a, 3), wallMat(b, 2), 0, r() < 0.5 ? -1 : 1);
  }
  for (let j = 0; j < cfg.rows - 1; j++) for (let i = 0; i < cfg.cols; i++) {
    const z = rowZ[j + 1], xa = colX[i], xb = colX[i + 1];
    const a = roomAt(i, j), b = roomAt(i, j + 1);
    const opn = cfg.open?.(a.type, b.type) ?? cfg.open?.(b.type, a.type);
    if (opn === true || (opn == null && r() < 0.12 && a.type !== 'bain' && b.type !== 'bain')) { doorZones.push({ x0: xa, x1: xb, z0: z - 1.4, z1: z + 1.4 }); continue; }
    wallX(z, xa, xb, [{ at: r.range(xa + 1.5, xb - 1.5), w: DOOR_W, kind: 'door' }], wallMat(a, 1), wallMat(b, 0), 0, r() < 0.5 ? -1 : 1);
  }
  // murs extérieurs : enduit blanc + bardage bois sur certaines travées
  const extMat = () => (r() < 0.3 ? 'cladding' : 'render');
  const extOpen = (len, start, doorWanted) => {
    const ops = [], n = Math.max(1, Math.round(len / 4.2));
    for (let k = 0; k < n; k++) {
      const at = start + (k + 0.5) * len / n + r.range(-0.4, 0.4);
      const door = doorWanted(k, n);
      ops.push({ at, w: door ? DOOR_W : r.range(1.4, 2.0), kind: door ? 'door' : 'window' });
    }
    return ops;
  };
  for (let i = 0; i < cfg.cols; i++) {
    const xa = colX[i], xb = colX[i + 1], len = xb - xa;
    wallX(Z0, xa, xb, extOpen(len, xa, (k) => k === 0 && (i === 1 || r() < 0.3)), extMat(), wallMat(roomAt(i, 0), 0), -1);
    wallX(Z0 + Dp, xa, xb, extOpen(len, xa, (k, n) => k === n - 1 && (i === cfg.cols - 2 || r() < 0.25)), wallMat(roomAt(i, cfg.rows - 1), 1), extMat(), 1);
  }
  for (let j = 0; j < cfg.rows; j++) {
    const za = rowZ[j], zb = rowZ[j + 1], len = zb - za;
    wallZ(X0, za, zb, extOpen(len, za, () => r() < 0.3), extMat(), wallMat(roomAt(0, j), 2), -1);
    wallZ(X0 + W, za, zb, extOpen(len, za, () => r() < 0.3), wallMat(roomAt(cfg.cols - 1, j), 3), extMat(), 1);
  }
  for (const x of [X0, X0 + W]) for (const z of [Z0, Z0 + Dp]) addWallBox(x - 0.2, 0, z - 0.2, x + 0.2, WALL_H + 0.05, z + 0.2, 'renderGrey');
  // volets et jardinières des façades (maisons et manoir)
  if (home) {
    const col = { 1: [0x3d6b4f, 0x34608a, 0x7a2e2e, 0x5b6770][(seed >>> 4) % 4] };
    extOps.forEach((o, i) => {
      if (!o.isWin) return;
      const lo = o.axis === 'x' ? X0 : Z0, hi = lo + (o.axis === 'x' ? W : Dp);
      let sw = Math.min(0.5, o.a - lo - 0.35, hi - o.b - 0.35), nearDoor = false;
      for (const q of extOps) {   // place libre jusqu'à l'ouverture voisine
        if (q === o || q.axis !== o.axis || q.c !== o.c) continue;
        const gap = q.a >= o.b ? q.a - o.b : o.a - q.b;
        sw = Math.min(sw, q.isWin ? gap / 2 - 0.12 : gap - 0.6);
        if (!q.isWin && gap < 0.8) nearDoor = true;
      }
      const f = o.c + o.out * WALL_T / 2, rot = outRot(o.axis, o.out);
      const at = (p, y) => o.axis === 'x' ? [p, y, f] : [f, y, p];
      if (sw > 0.24) for (const s of [-1, 1]) pose(D, 'p_shutter', at(s < 0 ? o.a - 0.1 - sw / 2 : o.b + 0.1 + sw / 2, 0.935), rot, col, sw / 0.5);
      if (i % 2 === 0 && !nearDoor) pose(D, 'p_flowerbox', at((o.a + o.b) / 2, 0.62), rot, null, (o.b - o.a) / 1.5);
    });
  }
  // plinthes
  for (const room of rooms) {
    const t = WALL_T / 2;
    B.box(room.x0 + t, 0.04, room.z0 + t, room.x1 - t, 0.13, room.z0 + t + 0.02, 'trim');
    B.box(room.x0 + t, 0.04, room.z1 - t - 0.02, room.x1 - t, 0.13, room.z1 - t, 'trim');
    B.box(room.x0 + t, 0.04, room.z0 + t, room.x0 + t + 0.02, 0.13, room.z1 - t, 'trim');
    B.box(room.x1 - t - 0.02, 0.04, room.z0 + t, room.x1 - t, 0.13, room.z1 - t, 'trim');
  }

  // ---------- toit (deux pans, débord, gouttières, cheminée)
  {
    const alongX = W >= Dp;
    const short = alongX ? Dp : W;
    const rh = Math.min(5.5, short * 0.32);
    const ov = 0.6;
    const roofGeo = gableRoof(W + 0.4, Dp + 0.4, rh, ov, alongX, 1.6);
    const ends = gableEnds(W + 0.4, Dp + 0.4, rh, ov, alongX);
    const roofMat = B.buckets.get('roof').mat, gableMat = B.buckets.get('gable').mat;
    const rm = new THREE.Mesh(roofGeo, roofMat); rm.position.y = WALL_H; rm.castShadow = true; rm.receiveShadow = true; roofGroup.add(rm);
    const em = new THREE.Mesh(ends, gableMat); em.position.y = WALL_H; em.castShadow = true; em.receiveShadow = true; roofGroup.add(em);
    // bandeau de rive (sous le toit), gouttières et descentes
    const hw = (W + 0.4) / 2 + ov, hd = (Dp + 0.4) / 2 + ov;
    if (alongX) {
      for (const s of [-1, 1]) {
        DR.box(hw * 2, 0.18, 0.05, 0x2b2e33, [0, WALL_H - 0.05, s * hd]);
        DR.cyl(0.07, 0.07, hw * 2, 0x6d7177, [0, WALL_H - 0.04, s * (hd + 0.05)], [0, 0, Math.PI / 2], 8);
        for (const x of [-hw + 0.3, hw - 0.3]) DR.cyl(0.045, 0.045, WALL_H, 0x6d7177, [x, WALL_H / 2, s * (hd + 0.05)], [0, 0, 0], 8);
      }
    } else {
      for (const s of [-1, 1]) {
        DR.box(0.05, 0.18, hd * 2, 0x2b2e33, [s * hw, WALL_H - 0.05, 0]);
        DR.cyl(0.07, 0.07, hd * 2, 0x6d7177, [s * (hw + 0.05), WALL_H - 0.04, 0], [Math.PI / 2, 0, 0], 8);
        for (const z of [-hd + 0.3, hd - 0.3]) DR.cyl(0.045, 0.045, WALL_H, 0x6d7177, [s * (hw + 0.05), WALL_H / 2, z], [0, 0, 0], 8);
      }
    }
    // cheminée
    const cx = alongX ? W * 0.25 : short * 0.18, cz = alongX ? -short * 0.18 : Dp * 0.25;
    B.box(cx - 0.4, WALL_H, cz - 0.4, cx + 0.4, WALL_H + rh + 1.0, cz + 0.4, 'chimney');
    DR.box(0.95, 0.1, 0.95, 0x3a3d42, [cx, WALL_H + rh + 1.05, cz]);
    DR.cyl(0.1, 0.1, 0.4, 0x3a3d42, [cx, WALL_H + rh + 1.3, cz], [0, 0, 0], 10);
    // lucarnes, antenne et sorties de ventilation ; enseigne sur l'école et le supermarché
    const long = alongX ? W : Dp, half = alongX ? hd : hw;
    const onRoof = (t, k) => alongX ? [t * long, WALL_H + rh * (1 - k), -k * half] : [-k * half, WALL_H + rh * (1 - k), t * long];
    if (home) for (const t of long > 26 ? [-0.38, -0.2, -0.02] : [-0.3, -0.02]) pose(DR, 'p_dormer', onRoof(t, 0.62), alongX ? 0 : Math.PI / 2);
    pose(DR, 'p_antenna', onRoof(-0.1, 0));
    for (const t of [0.12, -0.44]) pose(DR, 'p_vent', onRoof(t, 0.3));
    const front = extDoors.find(d => d.axis === 'x' && d.out < 0);
    if (!home && front) {
      const sw = mapKey === 'ecole' ? 1.7 : 3.3;
      pose(DR, mapKey === 'ecole' ? 'p_sign_ecole' : 'p_sign_market', [Math.max(-W / 2 + sw, Math.min(W / 2 - sw, front.x)), WALL_H + 0.12, -hd + 0.05], 0, { 1: mapKey === 'ecole' ? 0x2e5f8a : 0xc0392b });
    }
    // panneaux solaires
    if (r() < 0.7) {
      const slopeA = Math.atan2(rh, (alongX ? Dp : W) / 2 + ov);
      const nP = Math.max(2, Math.floor((alongX ? W : Dp) / 3));
      for (let k = 0; k < nP; k++) {
        const t = -((nP - 1) / 2) + k;
        const sp = new ColorBuilder();
        sp.box(1.6, 0.05, 1.0, 0x1b2a44, [0, 0, 0]);
        for (let g = -1; g <= 1; g++) sp.box(0.01, 0.052, 1.0, 0x8a96a8, [g * 0.53, 0, 0]);
        sp.box(1.62, 0.055, 0.02, 0xc9ced4, [0, 0, 0.5]); sp.box(1.62, 0.055, 0.02, 0xc9ced4, [0, 0, -0.5]);
        const geo = sp.build();
        const d = ((alongX ? Dp : W) / 2 + ov) * 0.5;
        const y = WALL_H + rh * 0.5 + 0.06;
        if (alongX) { geo.rotateX(slopeA); DR.addBuilt(geo, [t * 1.75, y, d], 0); }
        else { geo.rotateX(slopeA); DR.addBuilt(geo, [d, y, t * 1.75], Math.PI / 2); }
        geo.dispose();
      }
    }
  }

  // ---------- porches des portes extérieures (auvent, marches, appliques, paillasson)
  for (const d of extDoors) {
    const o = d.out, w = d.w + 0.8;
    if (d.axis === 'x') {
      const zf = d.z + o * (WALL_T / 2);
      B.box(d.x - w / 2, 0.025, Math.min(zf, zf + o * 1.3), d.x + w / 2, 0.14, Math.max(zf, zf + o * 1.3), 'stone');
      B.box(d.x - w / 2 - 0.2, DOOR_H + 0.25, Math.min(zf, zf + o * 1.4), d.x + w / 2 + 0.2, DOOR_H + 0.35, Math.max(zf, zf + o * 1.4), 'frame');
      for (const sx of [-1, 1]) { if (!pose(D, 'p_sconce', [d.x + sx * (d.w / 2 + 0.3), 1.9, zf], outRot('x', o))) D.box(0.12, 0.25, 0.12, 0x2b2e33, [d.x + sx * (d.w / 2 + 0.3), 1.9, zf + o * 0.08]); glow.box(0.08, 0.15, 0.04, 0xffe2a8, [d.x + sx * (d.w / 2 + 0.3), 1.9, zf + o * 0.15]); }
      D.box(1.0, 0.02, 0.6, 0x5b4636, [d.x, 0.15, zf + o * 0.5]);
    } else {
      const xf = d.x + o * (WALL_T / 2);
      B.box(Math.min(xf, xf + o * 1.3), 0.025, d.z - w / 2, Math.max(xf, xf + o * 1.3), 0.14, d.z + w / 2, 'stone');
      B.box(Math.min(xf, xf + o * 1.4), DOOR_H + 0.25, d.z - w / 2 - 0.2, Math.max(xf, xf + o * 1.4), DOOR_H + 0.35, d.z + w / 2 + 0.2, 'frame');
      for (const sz of [-1, 1]) { if (!pose(D, 'p_sconce', [xf, 1.9, d.z + sz * (d.w / 2 + 0.3)], outRot('z', o))) D.box(0.12, 0.25, 0.12, 0x2b2e33, [xf + o * 0.08, 1.9, d.z + sz * (d.w / 2 + 0.3)]); glow.box(0.04, 0.15, 0.08, 0xffe2a8, [xf + o * 0.15, 1.9, d.z + sz * (d.w / 2 + 0.3)]); }
      D.box(0.6, 0.02, 1.0, 0x5b4636, [xf + o * 0.5, 0.15, d.z]);
    }
  }

  // ---------- mobilier
  const solid = (x0, y0, z0, x1, y1, z1, opts) => phys.add(x0, y0, z0, x1, y1, z1, opts);
  const ROT = [Math.PI, -Math.PI / 2, 0, Math.PI / 2]; // dir 0 : mur -z ; 1 : mur -x ; 2 : mur +z ; 3 : mur +x
  function placeAgainstWall(room, w, d, buildFn, tries = 16, tall = false) {
    const m = WALL_T / 2 + 0.04;
    for (let t = 0; t < tries; t++) {
      const side = r.int(0, 3);
      let rect, dir;
      if (side === 0) { const x = r.range(room.x0 + m, room.x1 - m - w); rect = { x0: x, x1: x + w, z0: room.z0 + m, z1: room.z0 + m + d }; dir = 0; }
      else if (side === 1) { const x = r.range(room.x0 + m, room.x1 - m - w); rect = { x0: x, x1: x + w, z0: room.z1 - m - d, z1: room.z1 - m }; dir = 2; }
      else if (side === 2) { const z = r.range(room.z0 + m, room.z1 - m - w); rect = { x0: room.x0 + m, x1: room.x0 + m + d, z0: z, z1: z + w }; dir = 1; }
      else { const z = r.range(room.z0 + m, room.z1 - m - w); rect = { x0: room.x1 - m - d, x1: room.x1 - m, z0: z, z1: z + w }; dir = 3; }
      if (rect.x0 < room.x0 + m - 0.01 || rect.x1 > room.x1 - m + 0.01 || rect.z0 < room.z0 + m - 0.01 || rect.z1 > room.z1 - m + 0.01) continue;
      if (doorZones.some(z => overlaps(z, rect))) continue;
      if (tall && windowZones.some(z => overlaps(z, rect))) continue;
      const pad = { x0: rect.x0 - 0.5, x1: rect.x1 + 0.5, z0: rect.z0 - 0.5, z1: rect.z1 + 0.5 };
      if (room.rects.some(q => overlaps(q, pad))) continue;
      rect.tall = tall;
      room.rects.push(rect);
      buildFn(rect, dir, (rect.x0 + rect.x1) / 2, (rect.z0 + rect.z1) / 2);
      return rect;
    }
    return null;
  }
  function placeFree(room, w, d, buildFn, tries = 16, margin = 1.0) {
    for (let t = 0; t < tries; t++) {
      if (room.x1 - room.x0 - 2 * margin - w < 0 || room.z1 - room.z0 - 2 * margin - d < 0) return null;
      const x = r.range(room.x0 + margin, room.x1 - margin - w), z = r.range(room.z0 + margin, room.z1 - margin - d);
      const rect = { x0: x, x1: x + w, z0: z, z1: z + d };
      if (doorZones.some(q => overlaps(q, rect))) continue;
      const pad = { x0: x - 0.7, x1: x + w + 0.7, z0: z - 0.7, z1: z + d + 0.7 };
      if (room.rects.some(q => overlaps(q, pad))) continue;
      room.rects.push(rect);
      buildFn(rect, (x + x + w) / 2, (z + z + d) / 2);
      return rect;
    }
    return null;
  }
  const put = (geo, cx, cz, rot) => { D.addBuilt(geo, [cx, 0.04, cz], rot); geo.dispose(); };
  // place des meubles identiques en grille régulière dans une pièce (tables d'élèves, caisses…)
  function gridPlace(room, w, d, gapX, gapZ, fn, margin = 1.3) {
    const W2 = room.x1 - room.x0 - 2 * margin, D2 = room.z1 - room.z0 - 2 * margin;
    const nx = Math.max(0, Math.floor((W2 + gapX) / (w + gapX))), nz = Math.max(0, Math.floor((D2 + gapZ) / (d + gapZ)));
    const ox = room.x0 + margin + (W2 - (nx * w + (nx - 1) * gapX)) / 2, oz = room.z0 + margin + (D2 - (nz * d + (nz - 1) * gapZ)) / 2;
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
      const x = ox + a * (w + gapX), z = oz + b * (d + gapZ);
      const rect = { x0: x, x1: x + w, z0: z, z1: z + d };
      if (doorZones.some(q => overlaps(q, rect))) continue;
      const pad = { x0: x - 0.3, x1: x + w + 0.3, z0: z - 0.3, z1: z + d + 0.3 };
      if (room.rects.some(q => overlaps(q, pad))) continue;
      room.rects.push(rect);
      fn(rect, x + w / 2, z + d / 2);
    }
  }
  const box = (rc, h, opts) => solid(rc.x0, 0, rc.z0, rc.x1, h, rc.z1, opts);
  const along = (dir) => dir === 0 || dir === 2;

  const F = {
    sofa(room) {
      const col = r.pick([0x6d7f8a, 0x8a6d5a, 0x4f6b58, 0x9a8f80, 0x3f4f6b]);
      placeAgainstWall(room, 2.3, 0.95, (rc, dir, cx, cz) => { put(P.sofa(2.3, 0.95, col, r.pick([0xe9c46a, 0xe76f51, 0xf4f1de])), cx, cz, ROT[dir]); box(rc, 0.55); });
    },
    tv(room) {
      placeAgainstWall(room, 1.9, 0.45, (rc, dir, cx, cz) => { put(P.tvUnit(1.9, 0.45), cx, cz, ROT[dir]); box(rc, 0.5); });
    },
    coffee(room) {
      placeFree(room, 1.1, 0.65, (rc, cx, cz) => {
        put(P.coffeeTable(1.1, 0.65), cx, cz, 0);
        solid(rc.x0, 0, rc.z0, rc.x1, 0.45, rc.z1, { bullet: false });
        const rug = new THREE.Mesh(new THREE.PlaneGeometry(rc.x1 - rc.x0 + 1.6, rc.z1 - rc.z0 + 1.2).rotateX(-Math.PI / 2), B.buckets.get(r() < 0.5 ? 'rugA' : 'rugB').mat);
        rug.position.set(cx, 0.052, cz); rug.receiveShadow = true; group.add(rug);
      });
    },
    lamp(room) {
      placeAgainstWall(room, 0.4, 0.4, (rc, dir, cx, cz) => { put(P.floorLamp(), cx, cz, 0); solid(cx - 0.15, 0, cz - 0.15, cx + 0.15, 1.75, cz + 0.15); glow.cyl(0.12, 0.12, 0.02, 0xfff1c4, [cx, 1.5, cz], [0, 0, 0], 12); });
    },
    shelf(room) {
      placeAgainstWall(room, 1.4, 0.36, (rc, dir, cx, cz) => { put(P.bookshelf(1.4, 0.36, r), cx, cz, ROT[dir]); box(rc, 1.95); }, 16, true);
    },
    dining(room) {
      placeFree(room, 1.8, 0.95, (rc, cx, cz) => {
        put(P.diningTable(1.8, 0.95), cx, cz, 0);
        solid(rc.x0, 0, rc.z0, rc.x1, 0.77, rc.z1, { bullet: false });
        solid(rc.x0, 0.72, rc.z0, rc.x1, 0.77, rc.z1, { solid: false });
        const chairCol = r.pick([P.PAL.oak, 0x2b2e33, 0xf1f0ec]);
        for (const sx of [-0.45, 0.45]) {
          put(P.chair(chairCol), cx + sx, cz - 0.75, Math.PI); solid(cx + sx - 0.22, 0, cz - 0.97, cx + sx + 0.22, 0.48, cz - 0.53, { bullet: false });
          put(P.chair(chairCol), cx + sx, cz + 0.75, 0); solid(cx + sx - 0.22, 0, cz + 0.53, cx + sx + 0.22, 0.48, cz + 0.97, { bullet: false });
        }
        const pg = P.pendant(r.pick([0x1b1c1f, 0xc8a24a, 0xf1f0ec])); D.addBuilt(pg, [cx, WALL_H, cz], 0); pg.dispose();
        glow.cyl(0.19, 0.19, 0.01, 0xfff3d1, [cx, WALL_H - 1.115, cz], [0, 0, 0], 16);
      });
    },
    kitchen(room) {
      const w = Math.min(3.4, Math.max(room.x1 - room.x0, room.z1 - room.z0) - 2);
      placeAgainstWall(room, w, 0.65, (rc, dir, cx, cz) => { put(P.kitchenRun(w, 0.65, r), cx, cz, ROT[dir]); box(rc, 0.94); }, 20, true);
      placeAgainstWall(room, 0.8, 0.72, (rc, dir, cx, cz) => { put(P.fridge(0.8, 0.72), cx, cz, ROT[dir]); box(rc, 1.9).mat = 'm'; }, 16, true);
    },
    bed(room) {
      const blanket = r.pick([0xc9824a, 0x3b5f8e, 0x8e3b4f, 0x4f7a5a, 0xd9c7a6]);
      placeAgainstWall(room, 1.7, 2.15, (rc, dir, cx, cz) => {
        put(P.bed(1.6, 2.05, blanket, r), cx, cz, ROT[dir]);
        box(rc, 0.55);
        // tables de chevet
        for (const s of [-1, 1]) {
          const off = s * 1.12, tw = [[0, -0.82], [-0.82, 0], [0, 0.82], [0.82, 0]][dir];
          const nx = (along(dir) ? cx + off : cx) + tw[0], nz = (along(dir) ? cz : cz + off) + tw[1];
          const nr = { x0: nx - 0.25, x1: nx + 0.25, z0: nz - 0.25, z1: nz + 0.25 };
          if (nr.x0 < room.x0 + 0.15 || nr.x1 > room.x1 - 0.15 || nr.z0 < room.z0 + 0.15 || nr.z1 > room.z1 - 0.15) continue;
          if (doorZones.some(q => overlaps(q, nr)) || room.rects.some(q => q !== rc && overlaps(q, nr))) continue;
          put(P.nightstand(), nx, nz, ROT[dir]);
          solid(nr.x0, 0, nr.z0, nr.x1, 0.55, nr.z1);
        }
      }, 24);
    },
    wardrobe(room) {
      placeAgainstWall(room, 1.4, 0.62, (rc, dir, cx, cz) => { put(P.wardrobe(1.4, 0.62), cx, cz, ROT[dir]); box(rc, 2.08); }, 16, true);
    },
    desk(room) {
      placeAgainstWall(room, 1.5, 0.72, (rc, dir, cx, cz) => {
        put(P.desk(1.5, 0.72, r), cx, cz, ROT[dir]);
        solid(rc.x0, 0, rc.z0, rc.x1, 0.78, rc.z1, { bullet: false });
        solid(rc.x0, 0.72, rc.z0, rc.x1, 0.78, rc.z1, { solid: false });
        const off = [[0, 0.7], [0.7, 0], [0, -0.7], [-0.7, 0]][dir];
        put(P.officeChair(r.pick([0x1b1c1f, 0x3d5a6c, 0x7a2e2e])), cx + off[0], cz + off[1], ROT[(dir + 2) % 4]);
      });
    },
    bath(room) {
      placeAgainstWall(room, 1.75, 0.82, (rc, dir, cx, cz) => { put(P.bathtub(1.75, 0.82), cx, cz, ROT[dir]); box(rc, 0.58); });
      placeAgainstWall(room, 0.5, 0.7, (rc, dir, cx, cz) => { put(P.toilet(), cx, cz, ROT[dir]); box(rc, 0.5); });
      placeAgainstWall(room, 0.9, 0.48, (rc, dir, cx, cz) => { put(P.vanity(0.9), cx, cz, ROT[dir]); box(rc, 0.9); });
    },
    pool(room) {
      placeFree(room, 2.5, 1.4, (rc, cx, cz) => { put(P.poolTable(2.5, 1.4), cx, cz, 0); box(rc, 0.85); });
    },
    arcade(room) {
      placeAgainstWall(room, 0.72, 0.76, (rc, dir, cx, cz) => { put(P.arcade(r.pick([0xe74c3c, 0x8e44ad, 0x16a085])), cx, cz, ROT[dir]); box(rc, 1.8); }, 16, true);
    },
    car(room) { placeFree(room, 1.9, 4.4, (rc, cx, cz) => { put(P.car(r.pick([0xc0392b, 0x2c3e50, 0xecf0f1, 0x16a085])), cx, cz, 0); carPhys(cx, cz, false); }, 10, 0.6); },
    garageShelf(room) {
      placeAgainstWall(room, 1.8, 0.48, (rc, dir, cx, cz) => { put(P.garageShelf(1.8, r), cx, cz, ROT[dir]); box(rc, 1.95); }, 16, true);
    },
    crates(room, n = 2) {
      for (let k = 0; k < n; k++) {
        const s = r.range(0.8, 1.0);
        placeFree(room, s, s, (rc, cx, cz) => {
          put(P.crate(s), cx, cz, 0); box(rc, s);
          if (r() < 0.4) { const t = s * 0.72; D.addBuilt(P.crate(t), [cx, s + 0.04, cz], r() * 0.5); solid(cx - t / 2, s, cz - t / 2, cx + t / 2, s + t, cz + t / 2); }
        }, 16, 0.8);
      }
    },
    barrel(room) {
      placeAgainstWall(room, 0.62, 0.62, (rc, dir, cx, cz) => { put(P.barrel(r.pick([0x2e6da4, 0xc0392b, 0x4b5a2a])), cx, cz, 0); box(rc, 0.9).mat = 'm'; });
    },
    // ---- école
    board(room) {   // tableau vert au mur
      placeAgainstWall(room, 2.8, 0.12, (rc, dir, cx, cz) => {
        if (pose(D, 'p_board', [cx, 0.04, cz], ROT[dir])) return;
        const a = along(dir), off = [[0, 0.05], [0.05, 0], [0, -0.05], [-0.05, 0]][dir];
        D.box(a ? 2.8 : 0.04, 1.15, a ? 0.04 : 2.8, 0x2f5a43, [cx + off[0] * 0, 1.55, cz + off[1] * 0]);
        D.box(a ? 2.9 : 0.06, 0.06, a ? 0.08 : 2.9, 0xb9a27a, [cx, 0.95, cz]);
        D.box(a ? 2.95 : 0.05, 1.25, a ? 0.03 : 2.95, 0x9b7b52, [cx - off[0] * 0.4, 1.55, cz - off[1] * 0.4]);
      }, 16, true);
    },
    pupils(room) {  // rangées de tables d'élèves avec chaises
      gridPlace(room, 1.15, 0.55, 0.9, 1.25, (rc, cx, cz) => {
        if (!pose(D, 'p_pupil', [cx, 0.04, cz])) {
        D.box(1.15, 0.04, 0.55, 0xd9c7a0, [cx, 0.74, cz]);
        for (const sx of [-0.52, 0.52]) for (const sz of [-0.22, 0.22]) D.box(0.04, 0.72, 0.04, 0x55606b, [cx + sx, 0.37, cz + sz]);
        }
        for (const sx of [-0.3, 0.3]) put(P.chair(0x3d6fa8), cx + sx, cz + 0.55, 0);
        solid(rc.x0, 0, rc.z0, rc.x1, 0.76, rc.z1, { bullet: false });
      });
    },
    lockers(room) {  // casiers métalliques
      const n = r.int(3, 5), w = n * 0.42;
      placeAgainstWall(room, w, 0.45, (rc, dir, cx, cz) => {
        const a = along(dir), col = r.pick([0x3d6fa8, 0xc0392b, 0x2e8b57, 0xd4a017]);
        for (let k = 0; k < n; k++) {
          const o = -w / 2 + 0.21 + k * 0.42;
          if (pose(D, 'p_locker', [a ? cx + o : cx, 0.04, a ? cz : cz + o], ROT[dir], { 1: col })) continue;
          D.box(a ? 0.4 : 0.45, 1.9, a ? 0.45 : 0.4, col, [a ? cx + o : cx, 0.95, a ? cz : cz + o]);
          D.box(a ? 0.06 : 0.47, 0.12, a ? 0.47 : 0.06, 0xdddddd, [a ? cx + o + 0.12 : cx, 1.2, a ? cz : cz + o + 0.12]);
        }
        box(rc, 1.9).mat = 'm';
      }, 20, true);
    },
    canteen(room) {  // longues tables avec bancs
      const place = (rc, cx, cz) => {
        if (!pose(D, 'p_canteen', [cx, 0.04, cz])) {
        D.box(2.4, 0.05, 0.8, 0xe6e1d6, [cx, 0.74, cz]);
        for (const sx of [-1.1, 1.1]) D.box(0.06, 0.72, 0.7, 0x6d747c, [cx + sx, 0.37, cz]);
        for (const sz of [-0.62, 0.62]) { D.box(2.3, 0.05, 0.3, 0x3d6fa8, [cx, 0.44, cz + sz]); D.box(0.05, 0.42, 0.25, 0x6d747c, [cx - 1, 0.21, cz + sz]); D.box(0.05, 0.42, 0.25, 0x6d747c, [cx + 1, 0.21, cz + sz]); }
        }
        solid(rc.x0, 0, rc.z0 - 0.5, rc.x1, 0.47, rc.z1 + 0.5, { bullet: false });
        solid(rc.x0, 0, rc.z0, rc.x1, 0.77, rc.z1, { bullet: false });
      };
      // placement glouton sur une grille fine : évite les passages ouverts et les portes
      let n = 0;
      for (let z = room.z0 + 1.0; z + 0.8 <= room.z1 - 1.0 && n < 5; z += 0.3) {
        for (let x = room.x0 + 0.7; x + 2.4 <= room.x1 - 0.7 && n < 5; x += 0.3) {
          const rect = { x0: x, x1: x + 2.4, z0: z, z1: z + 0.8 };
          const pad = { x0: x - 0.7, x1: x + 3.1, z0: z - 1.0, z1: z + 1.8 };
          if (doorZones.some(q => overlaps(q, rect)) || room.rects.some(q => overlaps(q, pad))) continue;
          room.rects.push(rect); place(rect, x + 1.2, z + 0.4); n++;
        }
      }
    },
    hoop(room) {  // panneaux de basket aux deux bouts
      const cx = (room.x0 + room.x1) / 2, cz = (room.z0 + room.z1) / 2, t = WALL_T / 2;
      const alongXr = room.x1 - room.x0 > room.z1 - room.z0;
      for (const s of [-1, 1]) {
        if (pose(D, 'p_hoop', alongXr ? [s < 0 ? room.x0 + t : room.x1 - t, 0.04, cz] : [cx, 0.04, s < 0 ? room.z0 + t : room.z1 - t], outRot(alongXr ? 'z' : 'x', -s))) continue;
        if (alongXr) { const x = s < 0 ? room.x0 + t + 0.06 : room.x1 - t - 0.06; D.box(0.05, 1.05, 1.8, 0xf4f4f4, [x, 2.75, cz]); D.cyl(0.23, 0.23, 0.03, 0xe67e22, [x - s * 0.3, 2.35, cz], [0, 0, 0], 16); }
        else { const z = s < 0 ? room.z0 + t + 0.06 : room.z1 - t - 0.06; D.box(1.8, 1.05, 0.05, 0xf4f4f4, [cx, 2.75, z]); D.cyl(0.23, 0.23, 0.03, 0xe67e22, [cx, 2.35, z - s * 0.3], [0, 0, 0], 16); }
      }
      D.cyl(1.6, 1.6, 0.005, 0xc0392b, [cx, 0.045, cz], [0, 0, 0], 32);
    },
    mats(room) {  // tapis de sport empilés (couvert bas)
      for (let k = 0; k < 3; k++) placeFree(room, 2.0, 1.0, (rc, cx, cz) => {
        const h = r.pick([0.3, 0.6, 0.9]);
        for (let y = 0; y < h - 0.01; y += 0.3) { const c = y % 0.6 < 0.1 ? 0x2f6fb5 : 0x3b82c4; if (!pose(D, 'p_mat', [cx, y + 0.02, cz], 0, { 1: c })) D.box(2.0, 0.28, 1.0, c, [cx, y + 0.14, cz]); }
        box(rc, h);
      }, 12, 1.0);
    },
    // ---- supermarché
    aisles(room) {  // longues étagères de produits, en rangées parallèles
      const m = 1.55, alongXr = room.x1 - room.x0 >= room.z1 - room.z0;
      const L = (alongXr ? room.x1 - room.x0 : room.z1 - room.z0) - 2 * m;
      const span = alongXr ? room.z1 - room.z0 : room.x1 - room.x0;
      const nRows = Math.max(1, Math.floor((span - 1.6) / 2.6));
      const cols = [0xe74c3c, 0xf1c40f, 0x27ae60, 0x2980b9, 0xe67e22, 0x8e44ad, 0xecf0f1, 0x16a085];
      for (let k = 0; k < nRows; k++) {
        const q = (alongXr ? room.z0 : room.x0) + (span - (nRows - 1) * 2.6) / 2 + k * 2.6;
        // trou au milieu de chaque rangée, pour circuler
        const gap = r() < 0.6 ? 1.4 : 0;
        const segs = gap ? [[0, L / 2 - gap / 2], [L / 2 + gap / 2, L]] : [[0, L]];
        for (const [s0, s1] of segs) {
          const len = s1 - s0, mid = (alongXr ? room.x0 : room.z0) + m + (s0 + s1) / 2;
          const rc = alongXr ? { x0: mid - len / 2, x1: mid + len / 2, z0: q - 0.35, z1: q + 0.35 } : { x0: q - 0.35, x1: q + 0.35, z0: mid - len / 2, z1: mid + len / 2 };
          if (doorZones.some(z => overlaps(z, rc))) continue;
          room.rects.push({ ...rc, tall: true });
          const cx = (rc.x0 + rc.x1) / 2, cz = (rc.z0 + rc.z1) / 2;
          D.box(alongXr ? len : 0.7, 0.08, alongXr ? 0.7 : len, 0x8a9099, [cx, 0.05, cz]);
          D.box(alongXr ? len : 0.06, 1.75, alongXr ? 0.06 : len, 0x9aa1aa, [cx, 0.9, cz]);
          if (piece('p_prod0', { 1: cols[0] })) for (const s of [-1, 1]) {   // montants et porte-étiquettes
            const e = s * (len / 2 + 0.02); D.box(alongXr ? 0.04 : 0.72, 1.8, alongXr ? 0.72 : 0.04, 0x7a818a, alongXr ? [cx + e, 0.91, cz] : [cx, 0.91, cz + e]);
            for (const y of [0.45, 0.95, 1.45]) {
              D.box(alongXr ? len : 0.01, 0.05, alongXr ? 0.01 : len, 0xc0392b, alongXr ? [cx, y - 0.005, cz + s * 0.356] : [cx + s * 0.356, y - 0.005, cz]);
              for (let q = 0.4; q < len - 0.3; q += 0.7) D.box(alongXr ? 0.12 : 0.004, 0.036, alongXr ? 0.004 : 0.12, 0xfaf6ea, alongXr ? [cx - len / 2 + q, y - 0.005, cz + s * 0.364] : [cx + s * 0.364, y - 0.005, cz - len / 2 + q]);
            }
          }
          for (const y of [0.45, 0.95, 1.45]) {
            D.box(alongXr ? len : 0.7, 0.03, alongXr ? 0.7 : len, 0xbfc5cc, [cx, y, cz]);
            // produits colorés de chaque côté
            const n = Math.max(1, Math.floor(len / 0.35));
            for (let p = 0; p < n; p++) {
              if (r() < 0.12) continue;
              const o = -len / 2 + 0.18 + p * (len - 0.36) / Math.max(1, n - 1), h = r.range(0.18, 0.4), c = cols[Math.floor(r() * cols.length)];
              // cartons, bouteilles, conserves ou paquets, par groupes de trois
              const pg = piece('p_prod' + (Math.floor(p / 3) + Math.round(y * 2) + k) % 4, { 1: c });
              if (pg) {
                const g = pg.clone(); g.scale(1, h, 1);
                for (const sd of [-0.18, 0.18]) D.addBuilt(g, alongXr ? [cx + o, y + 0.016, cz + sd] : [cx + sd, y + 0.016, cz + o], alongXr ? 0 : Math.PI / 2);
                g.dispose(); continue;
              }
              for (const sd of [-0.18, 0.18]) D.box(alongXr ? 0.28 : 0.26, h, alongXr ? 0.26 : 0.28, c, alongXr ? [cx + o, y + 0.015 + h / 2, cz + sd] : [cx + sd, y + 0.015 + h / 2, cz + o]);
            }
          }
          solid(rc.x0, 0, rc.z0, rc.x1, 1.8, rc.z1);
        }
      }
    },
    checkout(room) {  // caisses enregistreuses
      gridPlace(room, 0.8, 2.2, 1.6, 9, (rc, cx, cz) => {
        if (!pose(D, 'p_checkout', [cx, 0.04, cz])) {
        D.box(0.8, 0.9, 2.2, 0x34495e, [cx, 0.45, cz]);
        D.box(0.5, 0.03, 1.4, 0x222222, [cx, 0.915, cz - 0.3]);
        D.box(0.35, 0.25, 0.3, 0x2c3e50, [cx, 1.05, cz + 0.75]);
        D.box(0.3, 0.2, 0.03, 0x7fdbff, [cx, 1.25, cz + 0.75]);
        D.cyl(0.03, 0.03, 1.2, 0xbdc3c7, [cx, 1.5, cz + 1.0], [0, 0, 0], 6);
        }
        glow.box(0.25, 0.2, 0.05, 0x2ecc71, [cx, 2.2, cz + 1.0]);
        box(rc, 0.92).mat = 'm';
      }, 1.0);
    },
    // ---- manoir
    fireplace(room) {  // cheminée en pierre
      placeAgainstWall(room, 1.8, 0.5, (rc, dir, cx, cz) => {
        const a = along(dir);
        if (pose(D, 'p_fireplace', [cx, 0.04, cz], ROT[dir])) {   // flammes au-dessus des bûches
          for (const [o, h, rr, c] of [[-0.13, 0.26, 0.065, 0xd2480c], [0.02, 0.36, 0.08, 0xc03a08], [0.15, 0.22, 0.06, 0xd2480c]])
            glow.add(new THREE.ConeGeometry(rr, h, 7), c, [a ? cx + o : cx, 0.27 + h / 2, a ? cz : cz + o]);
          box(rc, 1.25); return;
        }
        D.box(a ? 1.8 : 0.5, 1.2, a ? 0.5 : 1.8, 0xb8ad9c, [cx, 0.6, cz]);
        D.box(a ? 2.0 : 0.6, 0.1, a ? 0.6 : 2.0, 0x7a6a55, [cx, 1.25, cz]);
        const f = [[0, 0.26], [0.26, 0], [0, -0.26], [-0.26, 0]][dir];
        D.box(a ? 0.9 : 0.02, 0.7, a ? 0.02 : 0.9, 0x1c1a18, [cx + f[0], 0.45, cz + f[1]]);
        glow.box(a ? 0.6 : 0.03, 0.22, a ? 0.03 : 0.6, 0xff8a2a, [cx + f[0] * 1.04, 0.25, cz + f[1] * 1.04]);
        box(rc, 1.25);
      }, 16, true);
    },
    plant(room) {
      placeAgainstWall(room, 0.45, 0.45, (rc, dir, cx, cz) => { put(P.plant(r, r() < 0.5), cx, cz, r() * 6); solid(cx - 0.2, 0, cz - 0.2, cx + 0.2, 0.5, cz + 0.2); });
    },
  };
  function carPhys(cx, cz, rotated) {
    const m = (b) => { b.mat = 'm'; };   // carrosserie : impacts métalliques
    if (!rotated) { m(solid(cx - 0.9, 0.3, cz - 2.15, cx + 0.9, 0.95, cz + 2.15)); m(solid(cx - 0.8, 0.95, cz - 0.9, cx + 0.8, 1.45, cz + 1.3)); m(solid(cx - 0.9, 0, cz - 2.15, cx + 0.9, 0.3, cz + 2.15)); }
    else { m(solid(cx - 2.15, 0.3, cz - 0.9, cx + 2.15, 0.95, cz + 0.9)); m(solid(cx - 1.3, 0.95, cz - 0.8, cx + 0.9, 1.45, cz + 0.8)); m(solid(cx - 2.15, 0, cz - 0.9, cx + 2.15, 0.3, cz + 0.9)); }
  }

  // ---------- caisses d'armes (2 armes chacune), posées dans des coins stratégiques
  const lootCrates = [];
  const CW = 1.04, CD = 0.64, CH = 0.56;
  function lootCrateIn(room) {
    const m = WALL_T / 2 + 0.06;
    const cands = [];
    // coins : chaque coin, caisse le long de l'un ou l'autre mur
    for (const cx of [0, 1]) for (const cz of [0, 1]) for (const alongX of [true, false]) {
      const w = alongX ? CW : CD, d = alongX ? CD : CW;
      const x0 = cx ? room.x1 - m - w - 0.05 : room.x0 + m + 0.05, z0 = cz ? room.z1 - m - d - 0.05 : room.z0 + m + 0.05;
      // dos contre le mur, ouverture vers l'intérieur de la pièce
      const rot = alongX ? (cz ? 0 : Math.PI) : (cx ? Math.PI / 2 : -Math.PI / 2);
      cands.push({ rect: { x0, x1: x0 + w, z0, z1: z0 + d }, rot });
    }
    for (let k = cands.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [cands[k], cands[j]] = [cands[j], cands[k]]; }
    for (const c of cands) {
      const rc = c.rect;
      const front = { x0: rc.x0 - 0.5, x1: rc.x1 + 0.5, z0: rc.z0 - 0.5, z1: rc.z1 + 0.5 };
      if (doorZones.some(q => overlaps(q, front))) continue;
      if (room.rects.some(q => overlaps(q, front))) continue;
      room.rects.push(rc);
      // espace libre réservé devant l'ouverture (les armes y sortent)
      const fx = -Math.sin(c.rot), fz = -Math.cos(c.rot), L = 1.1;
      room.rects.push({ x0: Math.min(rc.x0, rc.x0 + fx * L), x1: Math.max(rc.x1, rc.x1 + fx * L), z0: Math.min(rc.z0, rc.z0 + fz * L), z1: Math.max(rc.z1, rc.z1 + fz * L) });
      return c;
    }
    return null;
  }
  function addLootCrate(c) {
    const rc = c.rect, cx = (rc.x0 + rc.x1) / 2, cz = (rc.z0 + rc.z1) / 2;
    solid(rc.x0, 0, rc.z0, rc.x1, CH, rc.z1);
    const fx = -Math.sin(c.rot), fz = -Math.cos(c.rot);
    lootCrates.push({ x: cx, z: cz, rot: c.rot, fx: Math.round(fx), fz: Math.round(fz) });
  }
  {
    // les pièces sont parcourues en ordre aléatoire ; ~1 caisse par pièce (plus dans les grandes maisons)
    const order = rooms.slice();
    for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
    for (const room of order) { const c = lootCrateIn(room); if (c) addLootCrate(c); }
    const extra = Math.max(1, Math.round(rooms.length / 4));
    for (let k = 0; k < extra; k++) { const c = lootCrateIn(order[k % order.length]); if (c) addLootCrate(c); }
  }

  for (const room of rooms) {
    switch (room.type) {
      case 'salon': F.sofa(room); F.tv(room); F.coffee(room); F.shelf(room); F.lamp(room); F.plant(room); break;
      case 'cuisine': F.kitchen(room); F.dining(room); F.plant(room); break;
      case 'chambre': F.bed(room); F.wardrobe(room); F.desk(room); F.plant(room); break;
      case 'bain': F.bath(room); F.plant(room); break;
      case 'bureau': F.desk(room); F.shelf(room); F.shelf(room); F.crates(room, 1); F.plant(room); break;
      case 'jeux': F.pool(room); F.sofa(room); F.tv(room); F.arcade(room); break;
      case 'garage': if (room.x1 - room.x0 > 4.2 && room.z1 - room.z0 > 6.4) F.car(room); F.crates(room, 3); F.garageShelf(room); F.barrel(room); break;
      // école
      case 'classe': F.board(room); F.desk(room); F.pupils(room); F.shelf(room); F.plant(room); break;
      case 'couloir': F.lockers(room); F.lockers(room); F.plant(room); break;
      case 'cantine': F.canteen(room); F.kitchen(room); break;
      case 'gymnase': F.hoop(room); F.mats(room); F.crates(room, 1); break;
      // supermarché
      case 'rayon': F.aisles(room); break;
      case 'caisse': F.checkout(room); F.plant(room); break;
      case 'reserve': F.crates(room, 4); F.garageShelf(room); F.garageShelf(room); F.barrel(room); F.barrel(room); break;
      // manoir
      case 'grandsalon': F.sofa(room); F.sofa(room); F.coffee(room); F.fireplace(room); F.lamp(room); F.lamp(room); F.plant(room); F.plant(room); break;
      case 'salleamanger': F.dining(room); F.dining(room); F.shelf(room); F.plant(room); break;
      case 'bibliotheque': for (let k = 0; k < 6; k++) F.shelf(room); F.desk(room); F.lamp(room); F.sofa(room); break;
      case 'hall': F.plant(room); F.plant(room); F.lamp(room); F.coffee(room); break;
    }
    if (r() < 0.5) F.crates(room, 1);
    // tableaux aux murs
    for (let k = 0; k < 2; k++) paintingOn(room);
  }
  function paintingOn(room) {
    const t = WALL_T / 2 + 0.01;
    for (let tries = 0; tries < 10; tries++) {
      const side = r.int(0, 3), w = r.range(0.7, 1.3), h = w * r.range(0.6, 0.9), y = 1.55;
      let rect;
      if (side < 2) {
        const x = r.range(room.x0 + 0.5, room.x1 - 0.5 - w), z = side === 0 ? room.z0 + t : room.z1 - t;
        rect = { x0: x, x1: x + w, z0: z - 0.3, z1: z + 0.3 };
        if (windowZones.some(q => overlaps(q, rect)) || doorZones.some(q => overlaps(q, rect)) || room.rects.some(q => q.tall && overlaps(q, { x0: rect.x0, x1: rect.x1, z0: rect.z0 - 0.4, z1: rect.z1 + 0.4 }))) continue;
        const zz = side === 0 ? z : z - 0.03;
        B.box(x - 0.04, y - 0.04, zz, x + w + 0.04, y + h + 0.04, zz + 0.03, 'frame');
        // toile décollée de 6 mm du cadre : à 1 mm elle scintillait de loin sur PC
        const pz = side === 0 ? zz + 0.036 : zz - 0.006;
        B.box(x, y, pz, x + w, y + h, pz + 0.001, [null, null, null, null, side === 0 ? 'paintings' + r.int(0, 2) : null, side === 1 ? 'paintings' + r.int(0, 2) : null]);
      } else {
        const z = r.range(room.z0 + 0.5, room.z1 - 0.5 - w), x = side === 2 ? room.x0 + t : room.x1 - t;
        rect = { x0: x - 0.3, x1: x + 0.3, z0: z, z1: z + w };
        if (windowZones.some(q => overlaps(q, rect)) || doorZones.some(q => overlaps(q, rect)) || room.rects.some(q => q.tall && overlaps(q, { x0: rect.x0 - 0.4, x1: rect.x1 + 0.4, z0: rect.z0, z1: rect.z1 }))) continue;
        const xx = side === 2 ? x : x - 0.03;
        B.box(xx, y - 0.04, z - 0.04, xx + 0.03, y + h + 0.04, z + w + 0.04, 'frame');
        const px = side === 2 ? xx + 0.036 : xx - 0.006;
        B.box(px, y, z, px + 0.001, y + h, z + w, [side === 2 ? 'paintings' + r.int(0, 2) : null, side === 3 ? 'paintings' + r.int(0, 2) : null, null, null, null, null]);
      }
      return;
    }
  }

  // ---------- jardin
  const fx0 = bounds.minX, fx1 = bounds.maxX, fz0 = bounds.minZ, fz1 = bounds.maxZ;
  phys.add(fx0 - 1, 0, fz0 - 1, fx0, 6, fz1 + 1, { bullet: false });
  phys.add(fx1, 0, fz0 - 1, fx1 + 1, 6, fz1 + 1, { bullet: false });
  phys.add(fx0 - 1, 0, fz0 - 1, fx1 + 1, 6, fz0, { bullet: false });
  phys.add(fx0 - 1, 0, fz1, fx1 + 1, 6, fz1 + 1, { bullet: false });
  // clôture moderne à lames horizontales
  const fenceSeg = (x0, z0, x1, z1) => {
    for (let k = 0; k < 5; k++) B.box(x0, 0.12 + k * 0.24, z0, x1, 0.12 + k * 0.24 + 0.17, z1, 'fence');
  };
  fenceSeg(fx0, fz1 - 0.04, fx1, fz1 + 0.04);
  fenceSeg(fx0 - 0.04, fz0, fx0 + 0.04, fz1);
  fenceSeg(fx1 - 0.04, fz0, fx1 + 0.04, fz1);
  // devant : portail ouvert sur l'allée
  const gateX = colX[1] + colW[1] / 2;
  fenceSeg(fx0, fz0 - 0.04, gateX - 1.8, fz0 + 0.04);
  fenceSeg(gateX + 1.8, fz0 - 0.04, fx1, fz0 + 0.04);
  const post = (x, z) => { if (!pose(D, 'p_post', [x, 0, z])) D.box(0.1, 1.35, 0.1, 0x2b2e33, [x, 0.675, z]); };
  for (let x = fx0; x <= fx1 + 0.01; x += 2.4) for (const z of [fz0, fz1]) post(x, z);
  for (let z = fz0; z <= fz1 + 0.01; z += 2.4) for (const x of [fx0, fx1]) post(x, z);
  // le portail reste fermé pour le jeu (mur invisible déjà en place)
  if (!pose(D, 'p_gate', [gateX, 0, fz0 - 0.05])) {
  D.box(3.6, 1.2, 0.06, 0x2b2e33, [gateX, 0.7, fz0 - 0.05]);
  for (let k = 0; k < 12; k++) D.box(0.03, 1.1, 0.07, 0x3a3d42, [gateX - 1.65 + k * 0.3, 0.7, fz0 - 0.05]);
  }
  // allée pavée vers la porte d'entrée
  B.box(gateX - 1.2, 0, fz0, gateX + 1.2, 0.03, Z0 - 1.4, [null, null, 'path', null, null, null]);
  D.addBuilt(P.mailbox(), [gateX + 2.2, 0, fz0 + 0.5], 0);

  const yardRects = [{ x0: X0 - 1.6, x1: X0 + W + 1.6, z0: Z0 - 1.6, z1: Z0 + Dp + 1.6 }, { x0: gateX - 1.4, x1: gateX + 1.4, z0: fz0, z1: Z0 }];
  const yardFree = (rect) => !yardRects.some(q => overlaps(q, rect)) && rect.x0 > fx0 + 0.8 && rect.x1 < fx1 - 0.8 && rect.z0 > fz0 + 0.8 && rect.z1 < fz1 - 0.8;
  const yardPlace = (w, d, fn, tries = 40) => {
    for (let t = 0; t < tries; t++) {
      const x = r.range(fx0 + 1, fx1 - 1 - w), z = r.range(fz0 + 1, fz1 - 1 - d);
      const rect = { x0: x, x1: x + w, z0: z, z1: z + d };
      const pad = { x0: x - 1.2, x1: x + w + 1.2, z0: z - 1.2, z1: z + d + 1.2 };
      if (!yardFree(pad)) continue;
      yardRects.push(rect);
      fn(rect, x + w / 2, z + d / 2);
      return rect;
    }
    return null;
  };
  // caisses d'armes dans le jardin, à couvert
  {
    const nYard = 2 + (rooms.length > 8 ? 1 : 0);
    for (let k = 0; k < nYard; k++) {
      const rot = [0, Math.PI / 2, Math.PI, -Math.PI / 2][r.int(0, 3)];
      const alongX = Math.abs(Math.sin(rot)) < 0.5;
      yardPlace(alongX ? CW : CD, alongX ? CD : CW, (rc) => addLootCrate({ rect: rc, rot }));
    }
  }
  // massifs fleuris le long de la façade
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? X0 + 0.5 : gateX + 1.8, x1 = s < 0 ? gateX - 1.8 : X0 + W - 0.5;
    if (x1 - x0 < 1) continue;
    B.box(x0, 0, Z0 - 2.4, x1, 0.12, Z0 - 1.6, [null, null, 'dirt', null, 'stone', 'stone']);
    for (let x = x0 + 0.4; x < x1 - 0.3; x += 0.9) { const g = P.bush(r, 0.55, true); D.addBuilt(g, [x, 0.08, Z0 - 2.0], r() * 6); g.dispose(); }
  }
  const leafBroad = new ColorBuilder(), leafPine = new ColorBuilder(), barkB = new ColorBuilder();
  const nTrees = Math.round((W + Dp) / 4);
  for (let k = 0; k < nTrees; k++) yardPlace(0.8, 0.8, (rc, cx, cz) => {
    const pine = r() < 0.35;
    const t = pine ? P.treePineParts(r, r.range(0.9, 1.15)) : P.treeBroadParts(r, r.range(0.95, 1.25));
    const rot = r() * 6;
    barkB.addBuilt(t.trunk, [cx, 0, cz], rot); (pine ? leafPine : leafBroad).addBuilt(t.leaves, [cx, 0, cz], rot);
    t.trunk.dispose(); t.leaves.dispose();
    solid(cx - 0.25, 0, cz - 0.25, cx + 0.25, 3, cz + 0.25);
  });
  const nHedges = Math.round((W + Dp) / 8);
  for (let k = 0; k < nHedges; k++) {
    const horiz = r() < 0.5, len = r.range(2.5, 4.5);
    yardPlace(horiz ? len : 0.8, horiz ? 0.8 : len, (rc) => { B.box(rc.x0, 0, rc.z0, rc.x1, 1.15, rc.z1, 'hedge'); solid(rc.x0, 0, rc.z0, rc.x1, 1.15, rc.z1); });
  }
  yardPlace(1.9, 4.4, (rc, cx, cz) => { D.addBuilt(P.car(r.pick([0x2c3e50, 0xc0392b, 0xf1c40f, 0xbdc3c7])), [cx, 0, cz], 0); carPhys(cx, cz, false); });
  if (mapKey !== 'petite') yardPlace(4.4, 1.9, (rc, cx, cz) => { D.addBuilt(P.car(r.pick([0x16a085, 0x8e44ad, 0x34495e])), [cx, 0, cz], Math.PI / 2); carPhys(cx, cz, true); });
  // piscine (moyenne / grande)
  if (mapKey !== 'petite') yardPlace(4.2, 2.6, (rc) => {
    B.box(rc.x0, 0, rc.z0, rc.x1, 0.75, rc.z1, ['stone', 'stone', 'path', null, 'stone', 'stone']);
    B.box(rc.x0 + 0.25, 0.75, rc.z0 + 0.25, rc.x1 - 0.25, 0.76, rc.z1 - 0.25, 'water');
    solid(rc.x0, 0, rc.z0, rc.x1, 0.75, rc.z1);
    const g = P.lounger(0x2a9d8f); D.addBuilt(g, [rc.x1 + 0.8, 0, (rc.z0 + rc.z1) / 2], Math.PI / 2); g.dispose();
  });
  yardPlace(2.4, 2.4, (rc, cx, cz) => { D.addBuilt(P.gardenSet(), [cx, 0, cz], r() * 6); solid(cx - 0.55, 0, cz - 0.55, cx + 0.55, 0.76, cz + 0.55); });
  yardPlace(0.8, 0.8, (rc, cx, cz) => { D.addBuilt(P.bbq(), [cx, 0, cz], 0); solid(cx - 0.3, 0, cz - 0.3, cx + 0.3, 1.0, cz + 0.3); });
  for (let k = 0; k < Math.round(nHedges * 0.8); k++) yardPlace(1, 1, (rc, cx, cz) => { D.addBuilt(P.crate(0.95), [cx, 0, cz], r() * 0.4); solid(rc.x0, 0, rc.z0, rc.x1, 0.95, rc.z1); });
  for (let k = 0; k < nHedges; k++) yardPlace(0.9, 0.9, (rc, cx, cz) => { const g = P.bush(r, 0.9, r() < 0.4); D.addBuilt(g, [cx, 0, cz], 0); g.dispose(); solid(cx - 0.35, 0, cz - 0.35, cx + 0.35, 0.8, cz + 0.35); });

  // ---------- paysage (décor seulement, au-delà de la clôture)
  const road = { z0: fz0 - 12, z1: fz0 - 4 };
  B.box(-FAR, 0, road.z0, FAR, 0.02, road.z1, [null, null, 'asphalt', null, null, null]);
  B.box(-FAR, 0, road.z1, FAR, 0.14, fz0 - 1.2, [null, null, 'sidewalk', null, null, 'sidewalk']);
  B.box(-FAR, 0, road.z0 - 2.8, FAR, 0.14, road.z0, [null, null, 'sidewalk', null, 'sidewalk', null]);
  const roadMid = (road.z0 + road.z1) / 2;
  for (let x = -150; x < 150; x += 6) D.box(3, 0.005, 0.15, 0xe8e8e8, [x, 0.025, roadMid]);
  B.box(gateX - 1.4, 0, fz0 - 1.2, gateX + 1.4, 0.15, fz0, [null, null, 'path', null, null, null]);
  for (let x = Math.floor(fx0 / 20) * 20 - 60; x < fx1 + 60; x += 20) {
    const g = P.streetLamp(); D.addBuilt(g, [x, 0, road.z1 + 1.2], 0); g.dispose();
    glow.box(0.24, 0.02, 0.45, 0xfff1c4, [x, 5.23, road.z1 + 0.1]);
  }
  // voitures garées
  for (let k = 0; k < 4; k++) { const x = r.range(fx0 - 30, fx1 + 30); const g = P.car(r.pick([0xc0392b, 0x2c3e50, 0xecf0f1, 0x16a085, 0xf39c12])); D.addBuilt(g, [x, 0, road.z0 + 1.3], Math.PI / 2 * (r() < 0.5 ? 1 : -1)); g.dispose(); }

  // maisons voisines (de l'autre côté de la route et derrière)
  const neighbors = [];
  for (let x = fx0 - 40; x < fx1 + 40; x += r.range(17, 22)) neighbors.push({ x, z: road.z0 - 13, face: 1 });
  for (let x = fx0 - 10; x < fx1 + 10; x += r.range(18, 24)) neighbors.push({ x, z: fz1 + 16, face: -1 });
  for (const n of neighbors) neighborHouse(n.x, n.z, n.face);

  function neighborHouse(cx, cz, face) {
    const w = r.range(9, 13), d = r.range(8, 10), h = r.range(3.0, 3.4) * (r() < 0.4 ? 2 : 1);
    const wallK = r.pick(['siding0', 'siding1', 'siding2', 'render', 'brick']);
    const roofK = r.pick(['roofRed', 'roofGrey']);
    B.box(cx - w / 2, 0, cz - d / 2, cx + w / 2, h, cz + d / 2, wallK);
    B.box(cx - w / 2 - 0.03, 0, cz - d / 2 - 0.03, cx + w / 2 + 0.03, 0.5, cz + d / 2 + 0.03, 'stone');
    // toit
    const rg = gableRoof(w, d, Math.min(3.5, d * 0.35), 0.5, true, 1.6);
    const rmesh = new THREE.Mesh(rg, B.buckets.get(roofK).mat); rmesh.position.set(cx, h, cz); rmesh.castShadow = true; rmesh.receiveShadow = true; group.add(rmesh);
    const re = new THREE.Mesh(gableEnds(w, d, Math.min(3.5, d * 0.35), 0.5, true), B.buckets.get('gable').mat); re.position.set(cx, h, cz); re.castShadow = true; group.add(re);
    // façade : fenêtres, porte, garage
    const fz = cz + face * (d / 2 + 0.02);
    const floors = h > 4 ? 2 : 1;
    const nW = Math.floor(w / 2.6);
    for (let f = 0; f < floors; f++) for (let k = 0; k < nW; k++) {
      const wx = cx - w / 2 + (k + 0.5) * w / nW;
      if (f === 0 && k === Math.floor(nW / 2)) continue;
      const lit = r() < 0.35;
      const y = 1.0 + f * 3.1;
      D.box(1.3, 1.3, 0.06, 0x2b2e33, [wx, y + 0.65, fz]);
      (lit ? glow : D).box(1.15, 1.15, 0.07, lit ? 0xffd89a : 0x2a3b4c, [wx, y + 0.65, fz + face * 0.005]);
      D.box(0.04, 1.15, 0.08, 0x2b2e33, [wx, y + 0.65, fz]);
      D.box(1.5, 0.06, 0.2, 0xf1f0ec, [wx, y - 0.02, fz + face * 0.08]);
      if (r() < 0.4) for (const s of [-1, 1]) D.box(0.5, 1.4, 0.05, r.pick([0x2e5f8a, 0x3d6b4f, 0x7a2e2e]), [wx + s * 0.95, y + 0.65, fz + face * 0.03]);
    }
    const doorX = cx - w / 2 + (Math.floor(nW / 2) + 0.5) * w / nW;
    D.box(1.1, 2.2, 0.08, r.pick([0x7a2e2e, 0x2e5f8a, 0x1b1c1f, 0x6b4527]), [doorX, 1.1, fz]);
    D.sphere(0.04, 0xc8a24a, [doorX + 0.38, 1.05, fz + face * 0.06], 1, 6);
    glow.box(0.12, 0.2, 0.06, 0xffe2a8, [doorX + 0.85, 2.0, fz + face * 0.04]);
    D.box(1.6, 0.15, 1.2, 0x9a9b9d, [doorX, 0.075, fz + face * 0.6]);
    if (r() < 0.6) { const g = P.car(r.pick([0xecf0f1, 0x2c3e50, 0xc0392b])); D.addBuilt(g, [cx + w / 2 + 2, 0, cz + face * 1.5], 0); g.dispose(); }
    for (let k = 0; k < 2; k++) { const g = P.bush(r, 0.8, true); D.addBuilt(g, [cx + r.range(-w / 2, w / 2), 0, fz + face * 1.4], 0); g.dispose(); }
    pose(D, 'p_antenna', [cx - w * 0.2, h + Math.min(3.5, d * 0.35), cz]);
    // cheminée
    B.box(cx + w * 0.25 - 0.35, h, cz - 0.35, cx + w * 0.25 + 0.35, h + 3.2, cz + 0.35, 'brick');
  }

  // ---------- assemblage
  B.build(group, { roof: roofGroup });
  const dMesh = new THREE.Mesh(D.build(), vcMat); dMesh.castShadow = !(q.shadow <= 1024); dMesh.receiveShadow = true; group.add(dMesh);
  const drMesh = new THREE.Mesh(DR.build(), vcMat); drMesh.castShadow = true; roofGroup.add(drMesh);
  const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(4, 4, 4), toneMapped: false });
  const gMesh = new THREE.Mesh(glow.build(), glowMat); group.add(gMesh);
  { const m = new THREE.Mesh(barkB.build(), P.barkMaterial(T.bark())); m.castShadow = true; m.receiveShadow = true; group.add(m); }
  for (const [lb, tex] of [[leafBroad, T.leafCluster()], [leafPine, T.pineFrond()]]) {
    const m = new THREE.Mesh(lb.build(), P.foliageMaterial(tex));
    m.castShadow = true; m.receiveShadow = true; group.add(m);
  }
  let glassMesh = null;
  if (glassGeos.length) {
    const gg = mergeGeometries(glassGeos, false);
    glassGeos.forEach(g => g.dispose());
    glassMesh = new THREE.Mesh(gg, B.buckets.get('glass').mat);
    glassMesh.renderOrder = 2;
    group.add(glassMesh);
  }
  phys.build();

  // forêt, collines et montagnes (instanciées, peu coûteuses)
  const grassOk = (x, z) => !yardRects.some(q => x > q.x0 - 0.3 && x < q.x1 + 0.3 && z > q.z0 - 0.3 && z < q.z1 + 0.3);
  scenery(group, mulberry32(seed ^ 0x5eed1234), bounds, road, q, grassOk); // graine séparée : le décor dépend de la qualité, pas le jeu

  // ---------- navigation des bots
  const nav = buildNav(phys, bounds);

  // ---------- points d'apparition et objets
  const freePoints = [];
  for (let gz = 1; gz < nav.h - 1; gz += 2) for (let gx = 1; gx < nav.w - 1; gx += 2) {
    if (!nav.blocked[gz * nav.w + gx]) freePoints.push(nav.toWorld(gx, gz));
  }
  const inHouse = (p) => p.x > X0 + 0.4 && p.x < X0 + W - 0.4 && p.z > Z0 + 0.4 && p.z < Z0 + Dp - 0.4;
  const items = [];
  let itemId = 1;
  const takenPts = [];
  const farFrom = (p, list, dd) => list.every(qq => (qq.x - p.x) ** 2 + (qq.z - p.z) ** 2 > dd * dd);
  const roomPoints = (room) => freePoints.filter(p => p.x > room.x0 + 0.6 && p.x < room.x1 - 0.6 && p.z > room.z0 + 0.6 && p.z < room.z1 - 0.6);
  for (const c of lootCrates) {
    // le contenu est tiré au sort à l'ouverture (vrai hasard, pas lié à la carte)
    items.push({ id: itemId++, kind: 'crate', x: c.x, z: c.z, rot: c.rot, fx: c.fx, fz: c.fz });
    takenPts.push({ x: c.x + c.fx * 0.9, z: c.z + c.fz * 0.9 });
  }
  // objet au sol : soins (bandage / trousse / grosse trousse), munitions, ou parfois un gilet
  const floorItem = (id, p, healP) => {
    const x = r();
    if (x < 0.1) { const q = r(); return { id, kind: 'armor', rar: q < 0.6 ? 0 : q < 0.88 ? 1 : q < 0.97 ? 2 : 3, x: p.x, z: p.z }; }
    if (x > 0.955) return { id, kind: 'att', att: ['sil', 'scope', 'mag'][Math.floor(r() * 3)], x: p.x, z: p.z };
    if (x < 0.1 + healP * 0.9) { const q = r(); return { id, kind: q < 0.45 ? 'bandage' : q < 0.85 ? 'med' : 'bigmed', x: p.x, z: p.z }; }
    return { id, kind: 'ammo', x: p.x, z: p.z };
  };
  for (const room of rooms) {
    const pts = roomPoints(room);
    const n = Math.max(1, Math.round(r.int(cfg.items[0], cfg.items[1]) * 0.5));
    for (let k = 0; k < n && pts.length; k++) {
      const p = pts.splice(Math.floor(r() * pts.length), 1)[0];
      if (!farFrom(p, takenPts, 1.4)) continue;
      takenPts.push(p);
      items.push(floorItem(itemId++, p, 0.5));
    }
  }
  const outside = freePoints.filter(p => !inHouse(p) && (p.x < X0 - 1.5 || p.x > X0 + W + 1.5 || p.z < Z0 - 1.5 || p.z > Z0 + Dp + 1.5));
  for (let k = 0; k < Math.round(rooms.length / 3) && outside.length; k++) {
    const p = outside.splice(Math.floor(r() * outside.length), 1)[0];
    items.push(floorItem(itemId++, p, 0.6));
  }
  // points d'apparition dispersés : un par pièce (le plus loin possible des autres), puis le jardin
  const spawns = [];
  const nearCrate = (p) => lootCrates.some(c => (c.x - p.x) ** 2 + (c.z - p.z) ** 2 < 2.2 * 2.2);
  const roomCand = [];
  for (const room of rooms) {
    const cx = (room.x0 + room.x1) / 2, cz = (room.z0 + room.z1) / 2;
    const pts = roomPoints(room).filter(p => !nearCrate(p) && farFrom(p, takenPts, 0.9));
    if (!pts.length) continue;
    pts.sort((a, b) => ((a.x - cx) ** 2 + (a.z - cz) ** 2) - ((b.x - cx) ** 2 + (b.z - cz) ** 2));
    roomCand.push(pts[Math.floor(r() * Math.min(4, pts.length))]);
  }
  const yardCand = outside.filter(p => !nearCrate(p));
  const pickFar = (list) => {
    let best = -1, bd = -1;
    for (let i = 0; i < list.length; i++) {
      let d = Infinity;
      for (const s2 of spawns) d = Math.min(d, (s2.x - list[i].x) ** 2 + (s2.z - list[i].z) ** 2);
      if (!spawns.length) d = r();
      if (d > bd) { bd = d; best = i; }
    }
    return best < 0 ? null : list.splice(best, 1)[0];
  };
  while (roomCand.length && spawns.length < 12) spawns.push(pickFar(roomCand));
  while (yardCand.length && spawns.length < 12) { const p = pickFar(yardCand); if (!p) break; spawns.push(p); }
  while (spawns.length < 12) spawns.push(freePoints[Math.floor(r() * freePoints.length)]);

  return {
    key: mapKey, label: cfg.label, group, roofGroup, phys, doors, doorGroup, nav, items, spawns, bounds, rooms, windows, glassMesh,
    house: { x0: X0, x1: X0 + W, z0: Z0, z1: Z0 + Dp },
    wallsForMinimap: phys.boxes.filter(b => b.maxY > 2 && b.maxY < WALL_H + 0.1 && b.solid && b.bullet && b.door == null),
    nextItemId: itemId + 1000,
    randomFreePoint: (rr = Math.random) => freePoints[Math.floor(rr() * freePoints.length)],
  };
}

// --------- paysage lointain : forêt instanciée, herbe, collines, montagnes, nuages
function scenery(group, r, bounds, road, q, grassOk) {
  const cx = (bounds.minX + bounds.maxX) / 2, cz = (bounds.minZ + bounds.maxZ) / 2;
  const inner = Math.max(bounds.maxX - bounds.minX, bounds.maxZ - bounds.minZ) / 2 + 30;
  const vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  const dummy = new THREE.Object3D();
  const d0ShadowOk = () => false; // forêt lointaine : hors de la zone d'ombre
  // forêt
  const kinds = [P.treeBroadParts(r, 1.25), P.treeBroadParts(r, 1.0), P.treePineParts(r, 1.3), P.treePineParts(r, 1.05)];
  const leafTex = [T.leafCluster(), T.leafCluster(), T.pineFrond(), T.pineFrond()];
  const per = Math.ceil(q.trees / kinds.length);
  kinds.forEach((parts, ki) => {
    const im = new THREE.InstancedMesh(parts.trunk, P.barkMaterial(T.bark()), per);
    const il = new THREE.InstancedMesh(parts.leaves, P.foliageMaterial(leafTex[ki]), per);
    let n = 0;
    for (let t = 0; t < per * 4 && n < per; t++) {
      const a = r() * Math.PI * 2, d = inner + Math.pow(r(), 0.7) * 120;
      const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (z > road.z0 - 30 && z < road.z1 + 3) continue;             // pas sur la route ni les maisons d'en face
      if (z > bounds.maxZ + 8 && z < bounds.maxZ + 26 && x > bounds.minX - 20 && x < bounds.maxX + 20) continue;
      dummy.position.set(x, 0, z);
      dummy.rotation.set(0, r() * 6.28, 0);
      dummy.scale.setScalar(0.8 + r() * 0.7);
      dummy.updateMatrix();
      im.setMatrixAt(n, dummy.matrix);
      il.setMatrixAt(n++, dummy.matrix);
    }
    im.count = il.count = n;
    im.castShadow = il.castShadow = d0ShadowOk(ki);
    im.receiveShadow = il.receiveShadow = true;
    group.add(im, il);
  });
  // collines (anneau ondulé) et montagnes
  const hills = new THREE.RingGeometry(inner + 90, 420, 96, 6);
  hills.rotateX(-Math.PI / 2);
  const hp = hills.attributes.position, hc = new Float32Array(hp.count * 3);
  const col = new THREE.Color();
  for (let i = 0; i < hp.count; i++) {
    const x = hp.getX(i), z = hp.getZ(i), d = Math.hypot(x, z);
    const a = Math.atan2(z, x);
    const k = Math.min(1, (d - inner - 90) / 120);
    const y = k * (14 + Math.sin(a * 5 + 1.3) * 10 + Math.sin(a * 13) * 5 + Math.sin(a * 2.7 + d * 0.02) * 8);
    hp.setY(i, Math.max(0, y) - 0.2);
    col.setHSL(0.27 + Math.sin(a * 7) * 0.02, 0.45, 0.28 + k * 0.08);
    hc[i * 3] = col.r; hc[i * 3 + 1] = col.g; hc[i * 3 + 2] = col.b;
  }
  hills.setAttribute('color', new THREE.BufferAttribute(hc, 3));
  hills.computeVertexNormals();
  const hm = new THREE.Mesh(hills, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }));
  hm.receiveShadow = true;
  group.add(hm);
  const mb = new ColorBuilder();
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * Math.PI * 2 + r() * 0.3, d = 520 + r() * 120;
    const h = 90 + r() * 110, rad = 80 + r() * 70;
    mb.add(new THREE.ConeGeometry(rad, h, 7, 1), 0x56657a, [Math.cos(a) * d, h / 2 - 5, Math.sin(a) * d], [0, r() * 3, 0]);
    mb.add(new THREE.ConeGeometry(rad * 0.32, h * 0.32, 7, 1), 0xf2f5f8, [Math.cos(a) * d, h - h * 0.16 - 4.8, Math.sin(a) * d], [0, r() * 3, 0]);
  }
  const mm = new THREE.Mesh(mb.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }));
  group.add(mm);
  // touffes d'herbe (plans croisés)
  if (q.grass > 0) {
    const blade = new THREE.PlaneGeometry(0.5, 0.45);
    blade.translate(0, 0.22, 0);
    const b2 = blade.clone().rotateY(Math.PI / 2);
    const merged = new ColorBuilder();
    merged.add(blade, 0xffffff); merged.add(b2, 0xffffff);
    const tg = merged.build();
    const gm = new THREE.MeshStandardMaterial({ map: T.grassBlade(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 1, vertexColors: true });
    const im = new THREE.InstancedMesh(tg, gm, q.grass);
    let n = 0;
    for (let t = 0; t < q.grass * 3 && n < q.grass; t++) {
      const x = r.range(bounds.minX + 0.3, bounds.maxX - 0.3), z = r.range(bounds.minZ + 0.3, bounds.maxZ - 0.3);
      if (!grassOk(x, z)) continue;
      dummy.position.set(x, 0, z);
      dummy.rotation.set(0, r() * 3, 0);
      dummy.scale.setScalar(0.35 + r() * 0.35);
      dummy.updateMatrix();
      im.setMatrixAt(n++, dummy.matrix);
    }
    im.count = n;
    group.add(im);
    group.userData.grass = im;
  }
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
      const l = 2 * i + 1, rr = l + 1; let m = i;
      if (l < h.length && h[l][0] < h[m][0]) m = l;
      if (rr < h.length && h[rr][0] < h[m][0]) m = rr;
      if (m === i) break;
      [h[m], h[i]] = [h[i], h[m]]; i = m;
    }
  }
  return top;
}
