// Mode zombies (coopératif) : tous les joueurs ensemble contre des manches de zombies de plus en plus fortes.
// Points gagnés en touchant / tuant, à dépenser dans la boîte mystère, les armes au mur, les atouts et la forge.
// Un joueur à terre peut être réanimé par un allié ; la partie s'arrête quand tout le monde est à terre.
import * as THREE from 'three';
import { hasModel, modelGeo } from './models.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ColorBuilder, roundedBox } from './geo.js';
import { WEAPONS, RARITIES, NADES, wstats, rollWeapon, weaponModel } from './weapons.js';
import { clamp, angleLerp, angleDiff, mulberry32 } from './util.js';
import { sfx, playFx, playGroan, playJingle, playBoom } from './audio.js';
import * as T from './textures.js';

// ------------------------------------------------------------------ réglages
export const Z = {
  startPts: 500, hitPts: 10, killPts: 50, headPts: 100, meleePts: 130,
  claw: 45, clawCd: 1.15, clawRange: 1.3,
  bleed: 30, revive: 4, regenDelay: 4, regenRate: 45,
  breakTime: 12, maxPerks: 4, rise: 1.3,
};
// dégâts des zombies selon la difficulté choisie dans le menu
const ZDIFF = { facile: 0.65, normal: 1, difficile: 1.3 };

// nombre de zombies d'une manche (selon le nombre de joueurs), leur vie et leur vitesse
export const zCount = (w, n) => Math.min(160, Math.round((5 + w * 2.4 + w * w * 0.16) * (0.65 + 0.35 * Math.max(1, n))));
export const zHp = (w) => w < 10 ? 90 + 55 * (w - 1) : Math.round(585 * Math.pow(1.1, w - 9));
function zSpeedRoll(w) {
  const sprint = clamp((w - 5) * 0.12, 0, 0.7), run = clamp((w - 2) * 0.18, 0, 0.92), x = Math.random();
  return x < sprint ? 4.3 + Math.random() * 0.5 : x < run ? 2.8 + Math.random() * 0.5 : 1.2 + Math.random() * 0.5;
}

// ------------------------------------------------------------------ atouts, stations, bonus
export const PERKS = {
  cuir:    { name: 'Cuirasse',       icon: '🛡️', color: 0xc42a2a, css: '#ff5a5a', cost: 2500, desc: '250 PV au lieu de 100' },
  vif:     { name: 'Main leste',     icon: '⚡', color: 0x23a540, css: '#5dff7a', cost: 3000, desc: 'rechargement 2× plus rapide' },
  rafale:  { name: 'Double détente', icon: '🔥', color: 0xd27a12, css: '#ffae3d', cost: 2000, desc: 'tir plus rapide et +35 % de dégâts' },
  souffle: { name: 'Second souffle', icon: '💙', color: 0x2f7cf0, css: '#6fb0ff', cost: 1500, desc: 'réanime 2× plus vite (seul : te relève une fois tout seul)' },
  sprint:  { name: 'Jambes de feu',  icon: '👟', color: 0xd9c22c, css: '#ffec5a', cost: 2000, desc: 'tu cours plus vite' },
};
export const PERK_KEYS = Object.keys(PERKS);
// armes au mur : prix (les munitions coûtent la moitié)
export const WALL = { smg: 1000, shotgun: 1200, rifle: 1500, dmr: 1800, lmg: 2200 };
const ST_ORDER = ['box', 'cuir', 'w:smg', 'vif', 'forge', 'w:shotgun', 'rafale', 'souffle', 'w:rifle', 'sprint', 'w:dmr', 'w:lmg'];
export const BOX_COST = 950, FORGE_COST = 5000;

export function stationInfo(st, solo = false) {
  if (st === 'box') return { name: 'Boîte mystère', icon: '🎁', css: '#ffd34d', color: 0xffc23a, cost: BOX_COST, desc: 'une arme au hasard' };
  if (st === 'forge') return { name: 'Forge', icon: '⚒️', css: '#ff8a3d', color: 0xff6a1a, cost: FORGE_COST, desc: 'arme en main ★ Mythique, +60 % de dégâts' };
  if (st.startsWith('w:')) { const k = st.slice(2); return { name: WEAPONS[k].name, icon: '🔫', css: '#d7dde3', color: 0x8a9099, cost: WALL[k], ammo: Math.round(WALL[k] / 2), key: k, desc: 'arme au mur' }; }
  const P = PERKS[st];
  return { ...P, cost: st === 'souffle' && solo ? 500 : P.cost, perk: st };
}

export const POWERUPS = {
  ammo:  { name: 'MUNITIONS MAX',    icon: '🎒', color: 0x6cff6c, w: 3 },
  insta: { name: 'MORT INSTANTANÉE', icon: '💀', color: 0xff4d4d, w: 2, dur: 30 },
  x2:    { name: 'POINTS ×2',        icon: '✖️', color: 0xffd34d, w: 2, dur: 30 },
  nuke:  { name: 'KABOUM !',         icon: '☢️', color: 0xffa040, w: 1.2 },
  carp:  { name: 'CHARPENTIER',      icon: '🪵', color: 0xc08a50, w: 1 },
};
const POW_KEYS = Object.keys(POWERUPS);
function rollPow() {
  const tot = POW_KEYS.reduce((a, k) => a + POWERUPS[k].w, 0);
  let x = Math.random() * tot;
  for (const k of POW_KEYS) { x -= POWERUPS[k].w; if (x <= 0) return k; }
  return 'ammo';
}

// les atouts sont stockés en codes de 2 lettres (cu, vi, ra, so, sp) pour alléger le réseau
export const hasPerk = (e, k) => !!e?.perks && e.perks.includes(k.slice(0, 2));

// ------------------------------------------------------------------ modèle 3D du zombie
// 4 tenues ; la géométrie est construite une seule fois et partagée entre tous les zombies
const VARIANTS = [
  { skin: 0x86966a, shirt: 0x6b5d45, pants: 0x3a3e48, hair: 0x2b2418 },            // vagabond
  { skin: 0x9aa489, shirt: 0xcfc9b6, pants: 0x202228, hair: 0x141414, tie: 0x7a1820 }, // employé de bureau
  { skin: 0x7b8862, shirt: 0x8a6c45, pants: 0x34557a, hair: 0x5a3a1a, overalls: 1 }, // ouvrier
  { skin: 0xa3ab92, shirt: 0x93b0a8, pants: 0x93b0a8, hair: 0x6e6658, bare: 1 },     // blouse d'hôpital
];
const BLOOD = 0x5a0f0f, DARK = 0x16120e;
let zMat = null, eyeMat = null, eyeGeo = null;
const zGeos = [];
function sharedGeo(g) { g.userData.shared = true; return g; }
// modèle Blender (blender/characters.py) : rôles 1 peau, 2 cheveux, 3 chemise, 4 pantalon
function blenderVariant(V) {
  const R = (top, leg) => ({ 1: V.skin, 2: V.hair, 3: top, 4: leg });
  const cloth = R(V.shirt, V.pants);
  const part = (roles, ...names) => {
    const gs = names.filter(Boolean).map(n => modelGeo(n, roles, 0.9));
    const g = gs.length === 1 ? gs[0] : mergeGeometries(gs);
    if (gs.length > 1) gs.forEach(x => x.dispose());
    return sharedGeo(g);
  };
  return {
    hips: part(cloth, 'z_hips'), thigh: part(cloth, 'z_thigh'), shin: part(R(V.shirt, V.bare ? V.skin : V.pants), 'z_shin'),
    torso: part(cloth, 'z_torso', V.tie && 'z_tie', V.overalls && 'z_overalls'), head: part(cloth, 'z_head'),
    upper: part(R(V.bare ? V.skin : V.shirt, V.pants), 'z_upper'), fore: part(cloth, 'z_fore'),
  };
}
function buildVariant(v) {
  const V = VARIANTS[v];
  if (hasModel('z_torso')) return blenderVariant(V);
  const G = {};
  { const b = new ColorBuilder();
    b.add(roundedBox(0.34, 0.2, 0.22, 0.06), V.pants, [0, 0, 0]);
    b.box(0.1, 0.06, 0.02, BLOOD, [0.08, 0.02, -0.115]);
    G.hips = sharedGeo(b.build()); }
  { const b = new ColorBuilder();
    b.capsule(0.085, 0.26, V.pants, [0, -0.2, 0]);
    b.box(0.08, 0.07, 0.02, DARK, [0.03, -0.28, -0.08], [0, 0, 0.4]); // déchirure
    G.thigh = sharedGeo(b.build()); }
  { const b = new ColorBuilder();
    b.capsule(0.072, 0.26, V.bare ? V.skin : V.pants, [0, -0.18, 0]);
    b.add(roundedBox(0.12, 0.08, 0.24, 0.03), 0x2a241e, [0, -0.43, -0.05]);
    G.shin = sharedGeo(b.build()); }
  { const b = new ColorBuilder();
    b.add(roundedBox(0.36, 0.5, 0.24, 0.08), V.shirt, [0, 0.27, 0]);
    if (V.overalls) { b.add(roundedBox(0.3, 0.3, 0.25, 0.05), V.pants, [0, 0.16, 0]); for (const x of [-0.1, 0.1]) b.box(0.05, 0.28, 0.25, V.pants, [x, 0.4, 0]); }
    if (V.tie) b.box(0.05, 0.26, 0.02, V.tie, [0, 0.36, -0.125]);
    // taches de sang, chemise déchirée, côtes visibles
    b.box(0.14, 0.11, 0.02, BLOOD, [-0.07, 0.3, -0.125], [0, 0, 0.3]);
    b.box(0.08, 0.16, 0.02, BLOOD, [0.1, 0.12, -0.125]);
    for (let i = 0; i < 3; i++) b.box(0.12, 0.018, 0.02, 0xd8ccb0, [0.08, 0.38 - i * 0.045, -0.128]);
    b.box(0.09, 0.07, 0.02, DARK, [-0.12, 0.05, -0.122], [0, 0, -0.5]);
    b.capsule(0.055, 0.06, V.skin, [0, 0.56, 0]);
    G.torso = sharedGeo(b.build()); }
  { const b = new ColorBuilder();
    b.sphere(0.125, V.skin, [0, 0.02, 0], [1, 1.1, 1.05], 14);
    b.sphere(0.095, V.skin, [0, -0.05, -0.03], [1.05, 0.85, 1.1], 12);
    for (const sd of [-1, 1]) {
      b.sphere(0.033, DARK, [sd * 0.046, 0.03, -0.1], [1.1, 0.9, 0.6], 8); // orbites creuses
      b.sphere(0.028, V.skin, [sd * 0.125, 0.0, 0.0], [0.6, 1, 1], 6);
    }
    b.box(0.075, 0.045, 0.03, 0x2a0606, [0, -0.085, -0.11]);  // bouche ouverte
    for (const x of [-0.022, 0, 0.022]) b.box(0.012, 0.015, 0.012, 0xd8d0b8, [x, -0.066, -0.122]); // dents
    b.box(0.07, 0.05, 0.02, BLOOD, [0.06, 0.08, -0.105], [0, 0.4, 0.3]); // plaie
    b.sphere(0.13, V.hair, [-0.02, 0.07, 0.02], [0.85, 0.55, 0.95], 10);  // cheveux clairsemés
    G.head = sharedGeo(b.build()); }
  { const b = new ColorBuilder();
    b.sphere(0.075, V.shirt, [0, 0, 0], [1, 0.9, 1], 10);
    b.capsule(0.062, 0.18, V.bare ? V.skin : V.shirt, [0, -0.15, 0]);
    G.upper = sharedGeo(b.build()); }
  { const b = new ColorBuilder();
    b.capsule(0.052, 0.17, V.skin, [0, -0.11, 0]);
    b.add(roundedBox(0.08, 0.1, 0.04, 0.015), V.skin, [0, -0.27, 0]);
    for (const x of [-0.025, 0, 0.025]) b.capsule(0.011, 0.05, 0x5f6b48, [x, -0.34, -0.012], [0.4, 0, 0]); // doigts crochus
    b.box(0.05, 0.04, 0.02, BLOOD, [0, -0.2, -0.05]);
    G.fore = sharedGeo(b.build()); }
  return G;
}

export class ZombieChar {
  constructor(variant = 0) {
    const v = ((variant % VARIANTS.length) + VARIANTS.length) % VARIANTS.length;
    if (!zGeos[v]) zGeos[v] = buildVariant(v);
    if (!zMat) zMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.0 });
    if (!eyeMat) { eyeMat = new THREE.MeshBasicMaterial({ color: 0xffc83a }); eyeGeo = sharedGeo(new THREE.SphereGeometry(0.017, 8, 6)); }
    const G = zGeos[v];
    const mk = (geo, parent, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, zMat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; };
    this.seed = Math.random() * 10;
    this.limp = Math.random() < 0.4 ? (Math.random() < 0.5 ? -1 : 1) : 0;
    this.root = new THREE.Group();
    this.body = new THREE.Group(); this.root.add(this.body);
    this.hips = new THREE.Group(); this.hips.position.y = 0.92; this.body.add(this.hips);
    mk(G.hips, this.hips);
    this.legs = [];
    for (const side of [-1, 1]) {
      const thigh = new THREE.Group(); thigh.position.set(side * 0.1, -0.04, 0); this.hips.add(thigh);
      mk(G.thigh, thigh);
      const knee = new THREE.Group(); knee.position.y = -0.42; thigh.add(knee);
      mk(G.shin, knee);
      this.legs.push({ thigh, knee });
    }
    this.spine = new THREE.Group(); this.spine.position.y = 0.98; this.body.add(this.spine);
    mk(G.torso, this.spine);
    this.head = new THREE.Group(); this.head.position.y = 0.7; this.spine.add(this.head);
    mk(G.head, this.head);
    for (const sd of [-1, 1]) { const e = new THREE.Mesh(eyeGeo, eyeMat); e.position.set(sd * 0.046, 0.03, -0.112); this.head.add(e); }
    this.arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group(); shoulder.position.set(side * 0.24, 0.45, 0); this.spine.add(shoulder);
      mk(G.upper, shoulder);
      const elbow = new THREE.Group(); elbow.position.y = -0.29; shoulder.add(elbow);
      mk(G.fore, elbow);
      this.arms.push({ shoulder, elbow, side });
    }
    this.phase = Math.random() * 6; this.recoil = 0; this.deadT = 0; this.t = 0;
  }
  setWeapon() {}
  muzzleWorld(target) { return this.head.getWorldPosition(target); }
  // s : {speed, dead}
  update(dt, s) {
    this.t += dt;
    this.recoil = Math.max(0, this.recoil - dt * 2.8);
    if (s.dead) {
      this.deadT = Math.min(1, this.deadT + dt * 2.4);
      const e = 1 - Math.pow(1 - this.deadT, 3);
      this.body.rotation.x = e * (Math.PI / 2) * 0.98;
      this.body.position.y = e * 0.12; this.body.position.z = e * 0.5;
      this.arms[0].shoulder.rotation.set(0.4, 0, -e * 1.3); this.arms[1].shoulder.rotation.set(0.4, 0, e * 1.3);
      return;
    }
    this.deadT = 0; this.body.rotation.x = 0; this.body.position.z = 0;
    const moving = s.speed > 0.2;
    this.phase += dt * (moving ? 1.5 + s.speed * 1.6 : 0.6);
    const amp = moving ? Math.min(1.1, 0.35 + s.speed / 4) : 0.08;
    const sw = Math.sin(this.phase) * amp, fast = s.speed > 3.6;
    // démarche traînante, jambe raide pour certains
    this.legs[0].thigh.rotation.x = sw * 0.75;
    this.legs[1].thigh.rotation.x = -sw * (this.limp ? 0.45 : 0.75);
    this.legs[0].knee.rotation.x = Math.max(0, -Math.sin(this.phase + 0.6)) * amp * 1.0 + 0.08;
    this.legs[1].knee.rotation.x = Math.max(0, Math.sin(this.phase + 0.6)) * amp * (this.limp ? 0.3 : 1.0) + 0.08;
    this.body.position.y = Math.abs(Math.cos(this.phase)) * 0.05 * amp;
    this.body.rotation.z = this.limp * Math.sin(this.phase) * 0.06;
    // buste penché en avant, balancement, tête qui pend
    this.spine.rotation.x = -(fast ? 0.42 : 0.2) + Math.sin(this.phase * 2) * 0.03;
    this.spine.rotation.z = Math.sin(this.phase * 0.5) * 0.09;
    this.spine.rotation.y = Math.sin(this.phase) * 0.1 * amp;
    this.head.rotation.z = Math.sin(this.t * 0.8 + this.seed) * 0.28;
    this.head.rotation.x = (fast ? 0.35 : 0.15) + Math.sin(this.t * 1.3 + this.seed) * 0.08;
    // bras tendus vers l'avant ; coup de griffe (recoil 1 -> 0)
    const sw2 = Math.sin(this.recoil * Math.PI);
    for (const a of this.arms) {
      const lag = a.side > 0 ? sw2 : Math.sin(Math.max(0, this.recoil - 0.15) * Math.PI);
      const reach = fast ? 1.0 + Math.sin(this.phase + (a.side > 0 ? 0 : Math.PI)) * 0.6 : 1.3 + Math.sin(this.phase * 0.7 + a.side) * 0.12;
      a.shoulder.rotation.set(reach + lag * 0.9 - this.spine.rotation.x, a.side * 0.15, -a.side * (0.12 + lag * 0.25));
      a.elbow.rotation.set(0.25 - lag * 0.2, 0, 0);
    }
  }
  dispose() { this.root.removeFromParent(); }
}

// ------------------------------------------------------------------ modèles des stations et des bonus
function signSprite(l1, l2, css) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(8,8,10,.78)'; ctx.beginPath(); ctx.roundRect(6, 6, 308, 84, 14); ctx.fill();
  ctx.strokeStyle = css; ctx.lineWidth = 4; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff'; ctx.font = 'bold 30px Segoe UI, sans-serif'; ctx.fillText(l1, 160, 36);
  ctx.fillStyle = css; ctx.font = 'bold 24px Segoe UI, sans-serif'; ctx.fillText(l2, 160, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false }));
  s.scale.set(1.25, 0.375, 1);
  return s;
}

// st : type de station ; tournée de façon à ce que l'avant (-z) regarde l'intérieur de la pièce
export function stationModel(st, solo) {
  const info = stationInfo(st, solo);
  const g = new THREE.Group();
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.2, ...o });
  const glow = (c) => new THREE.MeshBasicMaterial({ color: c });
  // corps détaillé fait dans Blender (blender/maison.py), sinon version en code
  const model = (name, parent, rough, metal, roles = {}) => {
    if (!hasModel(name)) return false;
    parent.add(new THREE.Mesh(modelGeo(name, roles, 0.9), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal })));
    return true;
  };
  if (st === 'box') {
    // coffre en bois cerclé d'or, couvercle qui s'ouvre, colonne de lumière au-dessus
    const det = model('s_box', g, 0.6, 0.3);
    if (!det) {
    const b = new ColorBuilder();
    b.add(roundedBox(1.0, 0.42, 0.6, 0.03), 0x5a3b1e, [0, 0.21, 0]);
    for (const x of [-0.42, 0, 0.42]) b.box(0.06, 0.44, 0.62, 0xc9a23a, [x, 0.21, 0]);
    b.box(0.18, 0.14, 0.03, 0xc9a23a, [0, 0.3, -0.31]);
    g.add(new THREE.Mesh(b.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.3 })));
    }
    const lid = new THREE.Group(); lid.position.set(0, 0.42, 0.3); g.add(lid);
    if (!(det && model('s_box_lid', lid, 0.6, 0.3))) {
    const lb = new ColorBuilder();
    lb.add(roundedBox(1.0, 0.14, 0.6, 0.03), 0x6a4624, [0, 0.07, -0.3]);
    for (const x of [-0.42, 0, 0.42]) lb.box(0.06, 0.15, 0.62, 0xc9a23a, [x, 0.07, -0.3]);
    lid.add(new THREE.Mesh(lb.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.3 })));
    }
    g.userData.lid = lid;
    for (const sd of [-1, 1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.2), glow(0x9fe8ff)); q.position.set(sd * 0.22, 0.24, -0.305); q.rotation.y = Math.PI; g.add(q); }
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 14, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    beam.position.y = 7.4; g.add(beam); g.userData.beam = beam;
    const sg = signSprite('🎁 Boîte mystère', `${info.cost} pts`, info.css); sg.position.y = 1.15; g.add(sg);
  } else if (st.startsWith('w:')) {
    // râtelier mural : planche, arme accrochée, prix
    if (!model('s_rack', g, 0.75, 0.1)) {
    const b = new ColorBuilder();
    b.add(roundedBox(1.0, 0.95, 0.12, 0.02), 0x3b2c1e, [0, 1.05, 0.22]);
    b.box(1.04, 0.05, 0.16, 0x23190f, [0, 1.54, 0.22]); b.box(1.04, 0.05, 0.16, 0x23190f, [0, 0.56, 0.22]);
    b.add(roundedBox(1.0, 0.56, 0.6, 0.03), 0x4a3a2a, [0, 0.28, 0]);
    for (const x of [-0.3, 0.3]) b.box(0.05, 0.1, 0.08, 0x777777, [x, 0.98, 0.13]);
    g.add(new THREE.Mesh(b.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })));
    }
    const wm = weaponModel(info.key, 0); wm.rotation.y = Math.PI / 2; wm.position.set(0, 1.08, 0.1); wm.scale.setScalar(1.25); g.add(wm);
    const sg = signSprite(info.name, `${info.cost} pts · munitions ${info.ammo}`, info.css); sg.position.y = 1.85; g.add(sg);
  } else if (st === 'forge') {
    // machine d'amélioration : socle métallique, foyer rougeoyant, enclume
    if (!model('s_forge', g, 0.5, 0.45)) {
    const b = new ColorBuilder();
    b.add(roundedBox(1.0, 1.0, 0.6, 0.05), 0x2b2d31, [0, 0.5, 0]);
    b.add(roundedBox(0.9, 0.12, 0.5, 0.03), 0x4a4d55, [0, 1.06, 0]);
    b.add(roundedBox(0.5, 0.18, 0.22, 0.03), 0x1c1d20, [0, 1.21, 0]);
    b.box(0.7, 0.06, 0.3, 0x1c1d20, [0, 1.33, 0]);
    for (const x of [-0.46, 0.46]) b.cyl(0.05, 0.05, 1.6, 0x55585f, [x, 0.8, 0.25]);
    b.box(1.0, 0.1, 0.12, 0x55585f, [0, 1.6, 0.25]);
    g.add(new THREE.Mesh(b.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.7 })));
    }
    const fire = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.4), glow(0xff5a12)); fire.position.set(0, 0.5, -0.305); fire.rotation.y = Math.PI; g.add(fire);
    g.userData.fire = fire;
    const sg = signSprite('⚒️ Forge', `${info.cost} pts`, info.css); sg.position.y = 1.95; g.add(sg);
  } else {
    // distributeur d'atout : grande machine colorée avec écran lumineux
    const P = PERKS[st];
    const det = model('s_perk', g, 0.45, 0.25, { 1: P.color });
    if (!det) {
    const body = new THREE.Mesh(roundedBox(0.95, 1.9, 0.58, 0.06), std(P.color));
    body.position.y = 0.95; g.add(body);
    const dark = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.55, 0.04), std(0x111111, { roughness: 0.2 }));
    dark.position.set(0, 0.55, -0.29); g.add(dark);
    }
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.62), glow(new THREE.Color(P.color).lerp(new THREE.Color(0xffffff), 0.45)));
    screen.position.set(0, 1.35, -0.296); screen.rotation.y = Math.PI; g.add(screen);
    for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 10), glow(new THREE.Color(P.color).lerp(new THREE.Color(0xffffff), 0.2))); c.position.set(-0.2 + i * 0.2, 0.6, -0.33); g.add(c); }
    if (!det) {
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.97, 0.12, 0.6), std(0xdddddd, { metalness: 0.6 }));
    top.position.y = 1.92; g.add(top);
    }
    const sg = signSprite(`${P.icon} ${P.name}`, `${info.cost} pts`, P.css); sg.position.y = 2.25; g.add(sg);
    g.userData.screen = screen;
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export function powerupModel(p) {
  const P = POWERUPS[p];
  const g = new THREE.Group();
  const spin = new THREE.Group(); g.add(spin);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.radialGlow(), color: P.color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.scale.setScalar(1.5); halo.position.y = 0.9; g.add(halo);
  const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 24), new THREE.MeshStandardMaterial({ color: P.color, emissive: P.color, emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.3 }));
  coin.rotation.x = Math.PI / 2; coin.position.y = 0.9; spin.add(coin);
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d'); ctx.font = '84px Segoe UI Emoji, Apple Color Emoji, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.icon, 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false, depthTest: false }));
  icon.scale.setScalar(0.5); icon.position.y = 0.9; icon.renderOrder = 5; g.add(icon);
  g.userData.spin = spin; g.userData.halo = halo;
  return g;
}

// ------------------------------------------------------------------ logique de jeu (méthodes ajoutées à Game)
const d2 = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;

export const ZombieMixin = {
  allies() { const r = []; for (const e of this.ents.values()) if (!e.isZ) r.push(e); return r; },
  zSolo() { return this.allies().length <= 1; },

  // tout le monde commence ensemble, dans une pièce de la maison
  zSpawnSpots(n) {
    const c = this.map.spawns[0], out = [];
    for (let k = 0; out.length < n && k < 400; k++) {
      const r = 0.5 + Math.sqrt(k) * 0.35, a = k * 2.39996;
      const x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r;
      if (!this.map.nav.isFree(x, z) || !this.map.phys.lineOfSight(c.x, 1, c.z, x, 1, z)) continue;
      if (out.some(p => d2(p, { x, z }) < 0.75 * 0.75)) continue;
      out.push({ x, z });
    }
    while (out.length < n) out.push({ x: c.x + out.length * 0.05, z: c.z });
    return out;
  },

  // début de partie : stations à la place des caisses, pistolet + 500 points pour tout le monde
  zInit() {
    this.zw = { wave: 0, toSpawn: 0, spawnT: 0, breakT: 4, instaT: 0, x2T: 0, powN: 0, seq: 0, t: 0, left: 0 };
    this.zStats = { downs: 0, revives: 0, earned: 0, bought: 0 };
    this.zMax = this.q.trees < 200 ? 14 : this.q.post ? 24 : 20;
    this.myRevive = null; this.groanCd = 0;
    // les objets de la carte sont remplacés par les stations
    for (const it of [...this.items.values()]) { this.scene.remove(it.mesh); }
    this.items.clear();
    const rr = mulberry32((this.opts.seed ^ 0x2bad5eed) >>> 0);
    const crates = this.map.items.filter(it => it.kind === 'crate');
    for (let k = crates.length - 1; k > 0; k--) { const j = Math.floor(rr() * (k + 1)); [crates[k], crates[j]] = [crates[j], crates[k]]; }
    const h = this.map.house, used = [];
    ST_ORDER.forEach((st, i) => {
      let p = crates[i];
      if (!p) {
        // pas assez de caisses : un endroit libre dans la maison, loin des autres stations
        for (let k = 0; k < 60 && !p; k++) {
          const q = this.map.randomFreePoint(rr);
          if (q.x < h.x0 + 1 || q.x > h.x1 - 1 || q.z < h.z0 + 1 || q.z > h.z1 - 1) continue;
          if (used.some(u => d2(u, q) < 3.5 * 3.5)) continue;
          p = { x: q.x, z: q.z, rot: Math.floor(rr() * 4) * Math.PI / 2 };
        }
      }
      if (!p) return;
      used.push(p);
      this.addItem({ id: 90000 + i, kind: 'zst', st, x: p.x, z: p.z, rot: p.rot || 0 });
    });
    for (const e of this.ents.values()) {
      e.pts = Z.startPts; e.perks = ''; e.maxHp = 100; e.down = false;
      if (e === this.me || (this.isHost && e.isBot)) this.zGiveStart(e);
    }
  },
  zGiveStart(e) {
    const w = wstats('pistol', 0);
    e.inv.slots = [{ key: 'pistol', rar: 0, mag: w.mag, reserve: w.reserve * 2 }, null];
    e.inv.cur = 0; e.inv.nades.frag = 2; e.inv.nadeSel = 'frag';
    this.syncWeaponVisual(e);
  },

  // ---------------- hôte : boucle du mode
  zUpdate(dt) {
    const W = this.zw;
    W.t += dt;
    W.instaT = Math.max(0, W.instaT - dt); W.x2T = Math.max(0, W.x2T - dt);
    const allies = this.allies();
    for (const e of allies) {
      e.rv = e === this.me ? this.myRevive : e.isBot ? e.brain?.revive || null : e.rv;
      if (!e.alive) continue;
      if (e.down) {
        let rev = null;
        for (const o of allies) if (o !== e && o.alive && !o.down && o.rv === e.id && d2(o, e) < 2.1 * 2.1) { rev = o; break; }
        if (rev) {
          e.revT = (e.revT || 0) + dt * (hasPerk(rev, 'souffle') ? 2 : 1);
          if (e.revT >= Z.revive) this.zRevive(e, rev);
        } else {
          e.revT = 0;
          if (e.selfRev > 0) { if ((e.selfRev -= dt) <= 0) this.zRevive(e, e); }
          else if ((e.bleedT -= dt) <= 0) this.zBleedOut(e);
        }
        continue;
      }
      // la vie remonte toute seule après quelques secondes sans blessure
      if (W.t - (e.hurtAt || -99) > Z.regenDelay && e.hp < e.maxHp) e.hp = Math.min(e.maxHp, e.hp + Z.regenRate * dt);
    }
    // bonus au sol : expiration et ramassage au contact
    for (const it of [...this.items.values()]) {
      if (it.kind !== 'zpow') continue;
      it.life = (it.life ?? 25) - dt;
      if (it.life <= 0) { this.removeItem(it.id); this.broadcast({ t: 'take', id: it.id, by: '', d: { kind: 'zexp' } }); continue; }
      for (const a of allies) if (a.alive && !a.down && d2(a, it) < 1.25 * 1.25) { this.zTakePow(a, it); break; }
    }
    // corps des zombies : retirés après quelques secondes
    let zs = 0;
    for (const e of [...this.ents.values()]) {
      if (!e.isZ) continue;
      if (e.alive) zs++;
      else if ((e.goneT -= dt) <= 0) { this.removeEntity(e.id); this.broadcast({ t: 'leave', id: e.id }); }
    }
    // manches
    if (W.breakT > 0) {
      if ((W.breakT -= dt) <= 0) this.zStartWave(W.wave + 1);
    } else if (W.wave > 0) {
      if (W.toSpawn > 0 && zs < this.zMax) {
        if ((W.spawnT -= dt) <= 0) { W.spawnT = Math.max(0.35, 2.1 - W.wave * 0.12) * (0.6 + Math.random() * 0.7); if (this.zSpawn()) { W.toSpawn--; zs++; } }
      } else if (W.toSpawn <= 0 && zs === 0) {
        W.breakT = Z.breakTime;
        const m = { t: 'zwave', w: W.wave, end: 1 };
        this.broadcast(m); this.zWaveMsg(m);
      }
    }
    W.left = W.toSpawn + zs;
    // fin de partie : tout le monde est à terre ou mort
    if (allies.length && allies.every(a => !a.alive || (a.down && !(a.selfRev > 0)))) {
      this.broadcast({ t: 'end', winner: null, zw: W.wave });
      this.endGame(null);
    }
  },

  zStartWave(n) {
    const W = this.zw, allies = this.allies();
    W.wave = n; W.toSpawn = zCount(n, allies.length); W.spawnT = 1.2; W.powN = 0; W.hp = zHp(n);
    for (const a of allies) {
      a.barrPts = 0;
      if (!a.alive) this.zRespawnAlly(a);
      // +1 grenade par manche (max 4)
      else this.zGive(a, { kind: 'nade', nade: 'frag', n: 1 });
      // les bots alliés trouvent de meilleures armes au fil des manches
      if (a.isBot && n > 1 && n % 2 === 1) {
        const r = rollWeapon(), rar = Math.min(3, Math.floor(n / 4));
        if (!WEAPONS[r.weapon].melee) this.zGive(a, { kind: 'weapon', weapon: r.weapon, rar: Math.max(rar, r.rar) });
        this.zGive(a, { kind: 'zmax' });
      }
    }
    const m = { t: 'zwave', w: n };
    this.broadcast(m); this.zWaveMsg(m);
  },

  // un joueur mort revient au début de la manche suivante, près d'un allié, avec un pistolet
  zRespawnAlly(a) {
    const mate = this.allies().find(o => o !== a && o.alive && !o.down);
    let p = mate ? null : this.map.spawns[0];
    if (mate) for (let k = 0; k < 12 && !p; k++) {
      const ang = Math.random() * Math.PI * 2, x = mate.x + Math.cos(ang) * 1.2, z = mate.z + Math.sin(ang) * 1.2;
      if (this.map.nav.isFree(x, z) && this.map.phys.lineOfSight(mate.x, 1, mate.z, x, 1, z)) p = { x, z };
    }
    p ||= mate || this.map.spawns[0];
    const m = { t: 'respawn', id: a.id, x: +p.x.toFixed(2), z: +p.z.toFixed(2), w: ['pistol', 0] };
    this.broadcast(m); this.applyRespawn(m);
    a.perks = ''; a.maxHp = 100;
  },

  zSpawn() {
    const h = this.map.house, allies = this.allies().filter(a => a.alive);
    let best = null;
    for (let k = 0; k < 40 && !best; k++) {
      const p = this.map.randomFreePoint();
      if (p.x > h.x0 - 0.8 && p.x < h.x1 + 0.8 && p.z > h.z0 - 0.8 && p.z < h.z1 + 0.8) continue;
      const dm = Math.sqrt(Math.min(...allies.map(a => d2(a, p))));
      if (dm < (k < 25 ? 10 : 6) || dm > 46) continue;
      best = p;
    }
    if (!best) return false;
    const W = this.zw, id = 'z' + (W.seq++);
    const e = this.addEntity({ id, name: 'Zombie', color: 0x55603f, isBot: true, isZ: true, variant: W.seq % 4, x: best.x, z: best.z });
    e.hp = e.maxHp = W.hp; e.zs = zSpeedRoll(W.wave); e.riseT = Z.rise;
    e.brain = { target: null, scanT: 0, atkT: 0.6, hitT: 0, path: null, pathT: 0, stuckT: 0, lx: e.x, lz: e.z, idleT: 0 };
    return true;
  },

  // ---------------- IA des zombies (hôte)
  updateZombie(e, dt) {
    const B = e.brain;
    if (e.riseT > 0) { e.riseT -= dt; e.speed = 0; return; }
    B.atkT -= dt;
    B.scanT -= dt;
    if (B.scanT <= 0) {
      B.scanT = 0.35 + Math.random() * 0.2;
      let best = null, bd = Infinity;
      for (const t of this.ents.values()) {
        if (t.isZ || !t.alive || t.down) continue;
        const d = d2(e, t);
        if (d < bd) { bd = d; best = t; }
      }
      B.target = best?.id || null;
      B.direct = best && bd < 8 * 8 && !(B.noDirect > 0) && this.map.phys.lineOfSight(e.x, e.y + 1.3, e.z, best.x, best.y + 1.3, best.z);
      // trop longtemps loin de tout le monde : il réapparaît ailleurs
      B.idleT = bd > 18 * 18 ? B.idleT + 0.45 : 0;
      if (B.idleT > 40) { B.idleT = 0; const ok = this.zSpawnPoint(); if (ok) { e.x = e.tx = ok.x; e.z = e.tz = ok.z; B.path = null; } }
    }
    const tgt = B.target ? this.ents.get(B.target) : null;
    // coup de griffe (avec un temps d'élan)
    if (B.hitT > 0 && (B.hitT -= dt) <= 0 && tgt && tgt.alive && !tgt.down && d2(e, tgt) < 1.75 * 1.75) {
      this.applyDamage(e.id, tgt.id, Z.claw, false, 'zclaw');
    }
    if (!tgt) { e.speed = 0; return; }
    // portes : il ouvre une porte fermée, il arrache les planches d'une porte barricadée
    const dr = this.map.doors.length ? this.nearestDoor(e, 1.3) : null;
    let blocked = false;
    if (dr && !dr.open) {
      if (dr.barr > 0) { blocked = true; if (B.atkT <= 0) { B.atkT = 1.0; e.char.recoil = 1; e.atkN = (e.atkN || 0) + 1; this.doorDamage(dr.id, 34); } }
      else if (performance.now() - (dr.closedAt || 0) > 900) this.hostDoor(e.id, dr.id, 'toggle');
    }
    const dx = tgt.x - e.x, dz = tgt.z - e.z, d = Math.hypot(dx, dz) || 1;
    let mvx = 0, mvz = 0;
    if (d < Z.clawRange && Math.abs(tgt.y - e.y) < 1.3) {
      if (B.atkT <= 0) { B.atkT = Z.clawCd; B.hitT = 0.28; e.char.recoil = 1; e.atkN = (e.atkN || 0) + 1; this.zSwipeFx(e); }
    } else if (B.direct) { mvx = dx / d; mvz = dz / d; }
    else {
      B.pathT -= dt;
      if (!B.path || B.pathT <= 0) { B.path = this.map.nav.findPath(e.x, e.z, tgt.x, tgt.z, 8000); B.pathT = 1.1 + Math.random() * 0.8; }
      if (B.path && B.path.length) {
        const wp = B.path[0], wx = wp.x - e.x, wz = wp.z - e.z, wd = Math.hypot(wx, wz);
        if (wd < 0.45) B.path.shift(); else { mvx = wx / wd; mvz = wz / wd; }
      } else { mvx = dx / d; mvz = dz / d; }
    }
    if (blocked) { mvx *= 0.15; mvz *= 0.15; }
    // ne pas s'empiler : les zombies se poussent
    for (const o of this.ents.values()) {
      if (o === e || !o.isZ || !o.alive) continue;
      const ox = e.x - o.x, oz = e.z - o.z, od = ox * ox + oz * oz;
      if (od < 0.5 && od > 1e-4) { const k = (0.5 - od) * 2.2 / Math.sqrt(od); mvx += ox * k; mvz += oz * k; }
    }
    const ml = Math.hypot(mvx, mvz);
    if (ml > 1) { mvx /= ml; mvz /= ml; }
    const ox = e.x, oz = e.z;
    this.map.phys.move(e, mvx * e.zs * dt, mvz * e.zs * dt, dt);
    e.speed = Math.hypot(e.x - ox, e.z - oz) / dt;
    const want = d < 3 || !ml ? Math.atan2(-dx, -dz) : Math.atan2(-mvx, -mvz);
    e.yaw = angleLerp(e.yaw, want, Math.min(1, dt * 6));
    B.stuckT += dt;
    B.noDirect = Math.max(0, (B.noDirect || 0) - dt);
    if (B.stuckT > 1.2) {
      if (Math.hypot(e.x - B.lx, e.z - B.lz) < 0.3 && ml > 0.2 && !blocked) {
        // coincé devant une vitre : il la brise (et passe par la fenêtre), sinon il cherche un autre chemin
        const win = this.map.windows.find(w => !w.broken && e.x > w.x0 - 1.1 && e.x < w.x1 + 1.1 && e.z > w.z0 - 1.1 && e.z < w.z1 + 1.1);
        if (win) { e.char.recoil = 1; e.atkN = (e.atkN || 0) + 1; this.breakWindow(win.id, false, new THREE.Vector3(mvx, 0, mvz)); }
        else { B.path = null; B.direct = false; B.noDirect = 4; }
        if (e.onGround && Math.random() < 0.6) e.vy = 6.5;
      }
      B.stuckT = 0; B.lx = e.x; B.lz = e.z;
    }
  },
  zSpawnPoint() {
    const h = this.map.house, allies = this.allies().filter(a => a.alive && !a.down);
    for (let k = 0; k < 30; k++) {
      const p = this.map.randomFreePoint();
      if (p.x > h.x0 - 0.8 && p.x < h.x1 + 0.8 && p.z > h.z0 - 0.8 && p.z < h.z1 + 0.8) continue;
      const dm = Math.sqrt(Math.min(...allies.map(a => d2(a, p))));
      if (dm > 10 && dm < 35) return p;
    }
    return null;
  },

  // ---------------- dégâts (hôte)
  zApplyDamage(attackerId, targetId, dmg, head, weaponKey) {
    const t = this.ents.get(targetId), a = attackerId ? this.ents.get(attackerId) : null;
    if (!t || !t.alive || this.state !== 'play' || t.down) return;
    if (a && a !== t && !!a.isZ === !!t.isZ) return;         // pas de tir ami
    if (t.spawnProt > 0 && a !== t) return;
    const W = this.zw;
    dmg = clamp(dmg, 0, 5000);
    if (t.isZ) {
      if (a && !a.alive && !NADES[weaponKey]) return;
      const x2 = W.x2T > 0 ? 2 : 1;
      if (W.instaT > 0 && a) dmg = t.hp + 1;
      t.hp -= dmg;
      if (a && !a.isZ) this.zAddPts(a, Z.hitPts * x2);
      if (t.hp > 0) return;
      t.hp = 0; t.alive = false; t.goneT = 4;
      if (a && !a.isZ) {
        a.kills++;
        const melee = !weaponKey || WEAPONS[weaponKey]?.melee;
        this.zAddPts(a, (melee ? Z.meleePts : head ? Z.headPts : Z.killPts) * x2);
      }
      const km = { t: 'kill', killer: attackerId, victim: targetId, w: weaponKey, hs: head ? 1 : 0 };
      this.broadcast(km); this.onKill(km);
      // bonus : 3 % de chances, 4 par manche au maximum
      if (W.powN < 4 && Math.random() < 0.03) {
        W.powN++;
        const id = this.nextItemId;
        this.spawnItem({ kind: 'zpow', pow: rollPow(), x: t.x, z: t.z });
        const it = this.items.get(id); if (it) it.life = 25;
      }
      return;
    }
    // un allié est blessé
    if (a?.isZ) dmg *= ZDIFF[this.opts.diff] ?? 1;
    if (weaponKey !== 'zclaw' && t.ar > 0) { const ab = Math.min(t.ar, dmg); t.ar -= ab; dmg -= ab; }
    t.hp -= dmg; t.hurtAt = W.t;
    const msg = { t: 'dmg', target: targetId, from: attackerId, dmg, ax: a?.x, az: a?.z };
    if (targetId === this.myId) this.onHurt(msg);
    else if (this.mode === 'host' && !t.isBot) this.net.send(targetId, msg);
    if (weaponKey === 'zclaw') this.zClawFx(t);
    if (t.hp <= 0) this.zDown(t);
  },
  zAddPts(e, n) { e.pts = (e.pts || 0) + n; if (e === this.me) this.zStats.earned += n; },

  zDown(t) {
    t.hp = 0; t.down = true; t.crouch = true; t.bleedT = Z.bleed; t.revT = 0; t.healT = 0;
    // seul avec Second souffle : il se relève tout seul une fois
    t.selfRev = this.zSolo() && hasPerk(t, 'souffle') ? 5 : 0;
    t.perks = ''; t.maxHp = 100;
    if (t.isBot) t.brain.revive = null;
    const m = { t: 'zdown', id: t.id, self: t.selfRev > 0 ? 1 : 0 };
    this.broadcast(m); this.zOnDown(m);
  },
  zRevive(e, by) {
    e.down = false; e.crouch = false; e.hp = Math.max(50, e.hp); e.revT = 0; e.selfRev = 0; e.spawnProt = 1.5; e.hurtAt = this.zw.t;
    const m = { t: 'zrev', id: e.id, by: by.id };
    this.broadcast(m); this.zOnRev(m);
  },
  zBleedOut(e) {
    e.down = false; e.alive = false; e.hp = 0; e.crouch = false;
    const km = { t: 'kill', killer: e.id, victim: e.id, w: 'bleed' };
    this.broadcast(km); this.onKill(km);
  },

  // donne un objet à une entité : appliqué par son "propriétaire" (moi, un bot de l'hôte, ou le client concerné)
  zGive(e, d) {
    if (e === this.me || (this.isHost && e.isBot)) this.applyTake(e.id, d);
    else if (this.mode === 'host') this.net.send(e.id, { t: 'take', id: -1, by: e.id, d });
  },
  zTell(e, text) {
    if (e === this.me) this.hud.centerMsg(text, 1600);
    else if (this.mode === 'host' && !e.isBot) this.net.send(e.id, { t: 'zmsg', text });
  },
  zHasWeapon(e, key) {
    if (e === this.me || e.isBot) return e.inv.slots.some(s => s && s.key === key);
    return (e.invKeys || []).some(k => (Array.isArray(k) ? k[0] : k) === key);
  },
  zCurPap(e) { return e === this.me || e.isBot ? !!e.inv.slots[e.inv.cur]?.pap : !!e.wpap; },

  // achat à une station (hôte)
  zBuy(e, it) {
    if (!e.alive || e.down || this.state !== 'play') return;
    const info = stationInfo(it.st, this.zSolo());
    let cost = info.cost, d = null, perk = null;
    if (it.st === 'box') {
      const r = rollWeapon();
      d = { kind: 'weapon', weapon: r.weapon, rar: r.rar };
    } else if (info.key) {
      if (this.zHasWeapon(e, info.key)) { cost = info.ammo; d = { kind: 'zammo', key: info.key }; }
      else d = { kind: 'weapon', weapon: info.key, rar: 0 };
    } else if (it.st === 'forge') {
      if (!e.weapon || WEAPONS[e.weapon]?.melee) return this.zTell(e, 'Prends une arme à feu en main pour la forger');
      if (this.zCurPap(e)) return this.zTell(e, 'Cette arme est déjà forgée ★');
      d = { kind: 'zup', key: e.weapon };
    } else if (info.perk) {
      if (hasPerk(e, info.perk)) return this.zTell(e, `Tu as déjà ${info.name}`);
      if ((e.perks || '').length / 2 >= Z.maxPerks) return this.zTell(e, `${Z.maxPerks} atouts au maximum`);
      perk = info.perk;
    }
    if ((e.pts || 0) < cost) return this.zTell(e, `Pas assez de points : il en faut ${cost}`);
    e.pts -= cost;
    if (perk) {
      e.perks = (e.perks || '') + perk.slice(0, 2);
      if (perk === 'cuir') { e.maxHp = 250; e.hp = Math.min(250, e.hp + 150); }
    }
    if (d) this.zGive(e, d);
    const bm = { t: 'zbuy', st: it.st, id: it.id, by: e.id, c: cost };
    this.broadcast(bm); this.zOnBuy(bm);
  },

  // bonus ramassé (hôte)
  zTakePow(e, it) {
    const W = this.zw, p = it.pow;
    this.removeItem(it.id);
    this.broadcast({ t: 'take', id: it.id, by: e.id, d: { kind: 'zpowtake' } });
    const allies = this.allies();
    if (p === 'insta') W.instaT = POWERUPS.insta.dur;
    else if (p === 'x2') W.x2T = POWERUPS.x2.dur;
    else if (p === 'ammo') { for (const a of allies) if (a === this.me || a.isBot) this.applyTake(a.id, { kind: 'zmax' }); }
    else if (p === 'nuke') {
      for (const z of [...this.ents.values()]) if (z.isZ && z.alive) this.zApplyDamage(null, z.id, 1e4, false, 'nuke');
      for (const a of allies) if (a.alive) this.zAddPts(a, 400);
    } else if (p === 'carp') {
      for (const dr of this.map.doors) if (!dr.open && dr.barr < 99) this.sendDoor(dr.id, false, 100, null);
      for (const a of allies) if (a.alive) this.zAddPts(a, 200);
    }
    const m = { t: 'zpow', p, by: e.id };
    this.broadcast(m); this.zOnPow(m);
  },

  // ---------------- effets visibles par tout le monde
  zOnNet(m) {
    switch (m.t) {
      case 'zwave': this.zWaveMsg(m); return true;
      case 'zdown': this.zOnDown(m); return true;
      case 'zrev': this.zOnRev(m); return true;
      case 'zpow': this.zOnPow(m); return true;
      case 'zbuy': this.zOnBuy(m); return true;
      case 'zmsg': this.hud.centerMsg(String(m.text).slice(0, 80), 1600); return true;
    }
    return false;
  },
  zWaveMsg(m) {
    this.zw.wave = m.w;
    if (m.end) { this.hud.centerMsg(`Manche ${m.w} terminée ! Prochaine dans ${Z.breakTime} s`, 3500); playJingle('end'); }
    else { this.hud.centerMsg(m.w === 1 ? 'MANCHE 1 · Ils arrivent… tenez bon ensemble !' : `MANCHE ${m.w}`, 3500); playJingle('start'); this.hud.zWavePulse?.(); }
  },
  zOnDown(m) {
    const e = this.ents.get(m.id);
    if (!e) return;
    e.down = true; e.crouch = true;
    this.hud.feed(`<span style="color:#ff6b6b">🩸 ${e.name} est à terre !</span>`);
    if (e === this.me) {
      this.zStats.downs++; this.myRevive = null;
      this.hud.centerMsg(m.self ? 'À TERRE… Second souffle va te relever !' : (this.zSolo() ? 'À TERRE !' : 'À TERRE ! Un allié peut te réanimer (E)'), 2600);
      sfx.hurt();
    }
  },
  zOnRev(m) {
    const e = this.ents.get(m.id), by = this.ents.get(m.by);
    if (!e) return;
    e.down = false; e.crouch = false;
    this.hud.feed(m.id === m.by ? `💙 ${e.name} se relève !` : `💙 ${by?.name || '?'} a réanimé ${e.name}`);
    if (e === this.me) { this.hud.centerMsg('Réanimé ! De retour au combat', 1500); sfx.heal(); }
    if (m.by === this.myId && m.id !== m.by) { this.zStats.revives++; this.myRevive = null; sfx.heal(); }
  },
  zOnPow(m) {
    const P = POWERUPS[m.p];
    if (!P) return;
    this.hud.centerMsg(`${P.icon} ${P.name}`, 2200);
    playJingle('pow');
    if (m.p === 'ammo' && !this.isHost) this.applyTake(this.myId, { kind: 'zmax' });
    if (m.p === 'nuke') { this.hud.zFlash?.(); if (!this.skipRender) playBoom(0.8); }
  },
  zOnBuy(m) {
    const it = this.items.get(m.id);
    if (it) {
      const [pan, d] = this.panAt(it.x, it.z);
      if (d < 20 && m.by !== this.myId) playJingle('buy', Math.max(0, 1 - d / 20) * 0.6, pan);
      if (it.st === 'box' && it.mesh.userData.lid) it.mesh.userData.openT = 2.2;
    }
    if (m.by !== this.myId) return;
    this.zStats.bought++;
    playJingle('buy');
    const info = it ? stationInfo(it.st, this.zSolo()) : null;
    if (info?.perk) { this.hud.toast(`<b style="color:${info.css}">${info.icon} ${info.name}</b> : ${info.desc}`); sfx.medkit(); }
    else if (it?.st === 'box') this.hud.centerMsg('🎁 La boîte s\'ouvre…', 1000);
  },
  zSwipeFx(e) {
    if (this.skipRender) return;
    const [pan, d] = this.panAt(e.x, e.z);
    if (d < 18) playFx(['fx/swish' + (1 + (e.atkN || 0) % 3), 0.75], 0.5 * (1 - d / 18), pan, d / 30);
  },
  zClawFx(t) {
    if (this.skipRender) return;
    const [pan, d] = this.panAt(t.x, t.z);
    if (d < 20) playFx(['fx/kflesh', 0.85], (t === this.me ? 0.8 : 0.5) * (1 - d / 20), pan, d / 30);
  },

  // ---------------- visuels (toutes les machines)
  zVisual(e, dt) {
    if (e.isZ) {
      if (!this.isHost && e.riseT > 0) e.riseT -= dt;
      const rise = e.riseT > 0 ? (e.riseT / Z.rise) * 1.75 : 0;
      e.char.root.position.y = e.y - rise;
      // gémissements (synthétisés), pas trop souvent
      if (e.alive && !this.skipRender) {
        e.groanT = (e.groanT ?? Math.random() * 4) - dt;
        if (e.groanT <= 0) {
          e.groanT = 3 + Math.random() * 5;
          const [pan, d] = this.panAt(e.x, e.z);
          if (d < 24 && this.groanCd <= 0) { this.groanCd = 0.3; playGroan(0.55 * (1 - d / 24) ** 1.3, pan, e.zs > 3.5 ? 1.35 : 0.9 + (e.variant || 0) * 0.06, e.zs > 3.5 ? 0.7 : 1.1); }
        }
      }
    }
  },
  zTick(dt) {
    this.groanCd = Math.max(0, (this.groanCd || 0) - dt);
    // animations des stations : couvercle de la boîte, foyer de la forge, écrans
    const t = performance.now() / 1000;
    for (const it of this.items.values()) {
      const u = it.mesh.userData;
      if (it.kind === 'zst') {
        if (u.lid) {
          u.openT = Math.max(0, (u.openT || 0) - dt);
          const want = u.openT > 0 ? -1.7 : 0;
          u.lid.rotation.x += (want - u.lid.rotation.x) * Math.min(1, dt * 6);
          if (u.beam) u.beam.material.opacity = 0.12 + Math.sin(t * 2) * 0.04;
        }
        if (u.fire) u.fire.material.color.setHSL(0.05 + Math.sin(t * 7) * 0.015, 1, 0.5 + Math.sin(t * 11) * 0.06);
      } else if (it.kind === 'zpow') {
        const age = (performance.now() - (it.born || 0)) / 1000;
        it.mesh.visible = age < 20 || Math.sin(age * (age > 23 ? 30 : 16)) > 0;
        if (u.halo) u.halo.scale.setScalar(1.4 + Math.sin(t * 4) * 0.15);
      }
    }
  },

  // ---------------- bots alliés : réanimer, suivre les joueurs
  zBotGoal(e, B) {
    let down = null, dd = 30 * 30;
    for (const o of this.ents.values()) {
      if (o.isZ || o === e || !o.alive || !o.down) continue;
      const d = d2(o, e);
      if (d < dd) { dd = d; down = o; }
    }
    if (down) {
      if (dd < 1.25 * 1.25) { B.revive = down.id; return null; }
      B.revive = null;
      return { x: down.x, z: down.z };
    }
    B.revive = null;
    let lead = null, ld = Infinity;
    for (const o of this.ents.values()) {
      if (o.isZ || o.isBot || !o.alive || o.down) continue;
      const d = d2(o, e);
      if (d < ld) { ld = d; lead = o; }
    }
    if (lead && ld > 5 * 5) return { x: lead.x, z: lead.z };
    return null;
  },

  zStatLines() {
    const S = this.stats, Zs = this.zStats;
    return [
      ['Manche atteinte', this.zw.wave],
      ['Zombies tués', this.kills],
      ['Points gagnés', Zs.earned],
      ['Tirs à la tête', S.heads],
      ['Précision', S.shots ? Math.round(100 * S.hits / S.shots) + ' %' : '—'],
      ['À terre', Zs.downs],
      ['Réanimations', Zs.revives],
      ['Record', localStorage.getItem('mr_zbest') ? 'manche ' + localStorage.getItem('mr_zbest') : '—'],
    ];
  },
};
