// Définition des armes + modèles 3D procéduraux
import * as THREE from 'three';

export const WEAPONS = {
  pistol:  { name: 'Pistolet',        dmg: 20, rate: 0.28, mag: 12, reserve: 48, spread: 0.012, range: 70,  reload: 1.2, auto: false, pellets: 1, rarity: 3, color: 0x9aa0a8, sound: 'pistol' },
  smg:     { name: 'Mitraillette',    dmg: 12, rate: 0.075, mag: 30, reserve: 90, spread: 0.04, range: 45,  reload: 1.7, auto: true,  pellets: 1, rarity: 3, color: 0x4a90e2, sound: 'smg' },
  shotgun: { name: 'Fusil à pompe',   dmg: 13, rate: 0.85, mag: 6,  reserve: 24, spread: 0.09, range: 22,  reload: 2.3, auto: false, pellets: 8, rarity: 2, color: 0x2ecc71, sound: 'shotgun' },
  rifle:   { name: "Fusil d'assaut",  dmg: 17, rate: 0.115, mag: 30, reserve: 90, spread: 0.022, range: 90, reload: 2.0, auto: true,  pellets: 1, rarity: 2, color: 0xa855f7, sound: 'rifle' },
  sniper:  { name: 'Sniper',          dmg: 85, rate: 1.3, mag: 5,  reserve: 15, spread: 0.002, range: 160, reload: 2.6, auto: false, pellets: 1, rarity: 1, color: 0xf5b800, sound: 'sniper', scope: true },
};
export const FIST = { name: 'Poings', dmg: 18, rate: 0.45, mag: Infinity, range: 1.9, melee: true, spread: 0 };
export const WEAPON_KEYS = Object.keys(WEAPONS);

export function randomWeaponKey(r) {
  const pool = [];
  for (const k of WEAPON_KEYS) for (let i = 0; i < WEAPONS[k].rarity; i++) pool.push(k);
  return pool[Math.floor(r() * pool.length)];
}

// ------------------------------------------------------------------ modèles 3D détaillés
// Le canon pointe vers -Z, la poignée est à l'origine. Un seul maillage par arme (couleurs par sommet).
import { ColorBuilder, roundedBox } from './geo.js';

let wMat = null;
const wMatGet = () => wMat || (wMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.55 }));
const geoCache = {};
const MUZZLE_Z = { pistol: -0.25, smg: -0.44, shotgun: -0.7, rifle: -0.74, sniper: -1.04 };

function buildWeaponGeo(key) {
  const b = new ColorBuilder();
  const dark = 0x1f2226, mid = 0x34383e, steel = 0x7d838c, acc = WEAPONS[key]?.color ?? 0x888888, wood = 0x6b4226, rub = 0x141414, red = 0xff3030;
  const RX = [Math.PI / 2, 0, 0];
  const rb = (w, h, d, c, pos, rot, r = 0.008) => b.add(roundedBox(w, h, d, r), c, pos, rot);
  switch (key) {
    case 'pistol':
      rb(0.045, 0.05, 0.2, mid, [0, 0.075, -0.07]);            // culasse
      for (let i = 0; i < 5; i++) b.box(0.047, 0.035, 0.005, dark, [0, 0.08, 0.0 - i * 0.012]); // stries
      rb(0.042, 0.035, 0.17, dark, [0, 0.035, -0.08]);          // carcasse
      rb(0.04, 0.12, 0.055, acc, [0, -0.025, 0.012], [0.22, 0, 0]); // poignée
      b.add(new THREE.TorusGeometry(0.022, 0.005, 5, 10, Math.PI), dark, [0, 0.02, -0.04], [0, Math.PI / 2, Math.PI]); // pontet
      b.cyl(0.009, 0.009, 0.03, steel, [0, 0.075, -0.18], RX, 8);
      b.box(0.012, 0.012, 0.012, dark, [0, 0.105, -0.155]); b.box(0.02, 0.012, 0.01, dark, [0, 0.105, 0.02]); // organes de visée
      break;
    case 'smg':
      rb(0.055, 0.075, 0.3, mid, [0, 0.055, -0.1]);
      rb(0.045, 0.04, 0.12, dark, [0, 0.11, -0.12]);                   // rail
      for (let i = 0; i < 6; i++) b.box(0.05, 0.008, 0.01, steel, [0, 0.132, -0.06 - i * 0.02]);
      rb(0.035, 0.035, 0.045, dark, [0, 0.15, -0.1]); b.box(0.025, 0.02, 0.005, red, [0, 0.15, -0.124]); // point rouge
      rb(0.04, 0.12, 0.05, acc, [0, -0.025, 0.01], [0.22, 0, 0]);
      rb(0.036, 0.17, 0.045, dark, [0, -0.05, -0.13], [-0.08, 0, 0]);   // chargeur
      b.cyl(0.015, 0.015, 0.1, dark, [0, 0.055, -0.3], RX, 10);
      b.cyl(0.02, 0.02, 0.05, rub, [0, 0.055, -0.37], RX, 10);          // silencieux court
      b.box(0.02, 0.02, 0.2, steel, [0, 0.06, 0.15]);                   // crosse fil
      rb(0.03, 0.07, 0.02, rub, [0, 0.04, 0.25]);
      break;
    case 'shotgun':
      b.cyl(0.026, 0.026, 0.62, steel, [0, 0.085, -0.36], RX, 12);
      b.cyl(0.02, 0.02, 0.5, dark, [0, 0.035, -0.32], RX, 10);          // magasin tubulaire
      rb(0.06, 0.06, 0.16, wood, [0, 0.045, -0.36]);                    // pompe
      for (let i = 0; i < 4; i++) b.box(0.062, 0.006, 0.12, 0x4a2c18, [0, 0.045 - 0.022 + i * 0.015, -0.36]);
      rb(0.065, 0.09, 0.24, mid, [0, 0.055, -0.02]);
      rb(0.05, 0.13, 0.06, wood, [0, -0.03, 0.1], [0.35, 0, 0]);
      rb(0.055, 0.1, 0.3, wood, [0, 0.0, 0.27], [0.15, 0, 0]);
      rb(0.058, 0.11, 0.03, rub, [0, -0.02, 0.42], [0.15, 0, 0]);
      b.sphere(0.008, acc, [0, 0.115, -0.66], 1, 6);
      b.box(0.068, 0.012, 0.18, acc, [0, 0.1, -0.02]);
      break;
    case 'rifle':
      rb(0.06, 0.1, 0.42, mid, [0, 0.055, -0.12]);                       // boîte de culasse
      rb(0.07, 0.085, 0.3, dark, [0, 0.06, -0.42]);                      // garde-main
      for (let i = 0; i < 5; i++) b.box(0.072, 0.02, 0.025, rub, [0, 0.06, -0.31 - i * 0.05]); // aérations
      b.box(0.04, 0.012, 0.6, steel, [0, 0.11, -0.25]);                  // rail
      for (let i = 0; i < 14; i++) b.box(0.045, 0.008, 0.012, dark, [0, 0.12, -0.02 - i * 0.04]);
      rb(0.05, 0.05, 0.13, dark, [0, 0.16, -0.1]); b.cyl(0.024, 0.024, 0.01, 0x7ec8ff, [0, 0.16, -0.17], RX, 12); // lunette holo
      b.cyl(0.016, 0.016, 0.16, steel, [0, 0.07, -0.64], RX, 10);
      b.cyl(0.024, 0.024, 0.06, dark, [0, 0.07, -0.72], RX, 8);          // cache-flamme
      rb(0.045, 0.19, 0.075, acc, [0, -0.07, -0.17], [-0.28, 0, 0]);     // chargeur courbe
      rb(0.04, 0.13, 0.05, dark, [0, -0.04, 0.03], [0.28, 0, 0]);
      rb(0.035, 0.1, 0.04, dark, [0, -0.02, -0.4], [0.1, 0, 0]);         // poignée avant
      rb(0.055, 0.09, 0.26, mid, [0, 0.035, 0.22]);
      rb(0.058, 0.13, 0.04, rub, [0, 0.03, 0.36]);
      break;
    case 'sniper':
      rb(0.058, 0.09, 0.5, wood, [0, 0.04, -0.12]);
      rb(0.05, 0.07, 0.16, mid, [0, 0.085, -0.02]);
      b.cyl(0.017, 0.015, 0.66, steel, [0, 0.07, -0.68], RX, 10);
      b.cyl(0.03, 0.03, 0.08, dark, [0, 0.07, -1.0], RX, 10);            // frein de bouche
      b.cyl(0.034, 0.034, 0.3, dark, [0, 0.17, -0.12], RX, 14);          // lunette
      b.cyl(0.045, 0.034, 0.06, dark, [0, 0.17, -0.3], RX, 14);
      b.cyl(0.04, 0.034, 0.05, dark, [0, 0.17, 0.05], RX, 14);
      b.cyl(0.04, 0.04, 0.005, 0x4fa3ff, [0, 0.17, -0.33], RX, 14);
      b.cyl(0.014, 0.014, 0.05, acc, [0, 0.215, -0.12], [0, 0, 0], 8);  // molette
      for (const z of [-0.2, -0.04]) b.box(0.03, 0.05, 0.03, dark, [0, 0.125, z]);
      b.cyl(0.008, 0.008, 0.06, steel, [0.04, 0.09, 0.0], [0, 0, Math.PI / 2], 6); // levier culasse
      b.sphere(0.014, steel, [0.07, 0.09, 0.0], 1, 6);
      rb(0.045, 0.13, 0.05, wood, [0, -0.04, 0.08], [0.3, 0, 0]);
      rb(0.062, 0.14, 0.24, wood, [0, 0.0, 0.26]);
      rb(0.064, 0.15, 0.03, rub, [0, 0.0, 0.39]);
      // bipied replié
      for (const x of [-0.02, 0.02]) b.box(0.008, 0.008, 0.22, dark, [x, 0.01, -0.5]);
      break;
  }
  return b.build();
}

export function weaponModel(key) {
  if (!geoCache[key]) geoCache[key] = buildWeaponGeo(key);
  const m = new THREE.Mesh(geoCache[key], wMatGet());
  m.castShadow = true;
  const g = new THREE.Group();
  g.add(m);
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.07, MUZZLE_Z[key] ?? -0.3);
  g.add(muzzle);
  g.userData.muzzle = muzzle;
  return g;
}

let pickGeo = null;
function pickupGeos() {
  if (pickGeo) return pickGeo;
  const med = new ColorBuilder();
  med.add(roundedBox(0.36, 0.22, 0.26, 0.04), 0xf2f2f2, [0, 0.3, 0]);
  med.add(roundedBox(0.3, 0.05, 0.27, 0.01), 0xe53935, [0, 0.3, 0]);
  med.box(0.09, 0.03, 0.27, 0xffffff, [0, 0.3, 0.0]);
  med.box(0.03, 0.09, 0.27, 0xffffff, [0, 0.3, 0.0]);
  med.box(0.12, 0.03, 0.03, 0x333333, [0, 0.43, 0]);
  const ammo = new ColorBuilder();
  ammo.add(roundedBox(0.38, 0.2, 0.24, 0.02), 0x4b5a2a, [0, 0.27, 0]);
  ammo.add(roundedBox(0.39, 0.05, 0.25, 0.01), 0x3a4720, [0, 0.36, 0]);
  ammo.box(0.12, 0.03, 0.03, 0x222222, [0, 0.4, 0]);
  ammo.box(0.2, 0.08, 0.005, 0xd4af37, [0, 0.26, -0.123]);
  for (let i = 0; i < 4; i++) ammo.cyl(0.012, 0.012, 0.06, 0xd4af37, [-0.09 + i * 0.06, 0.42, 0.06], [0, 0, 0], 6);
  pickGeo = { med: med.build(), ammo: ammo.build() };
  pickGeo.med.userData.shared = pickGeo.ammo.userData.shared = true;
  return pickGeo;
}

// Objets au sol (armes, soins, munitions) avec halo coloré
// ---------------------------------------------------------------- caisse d'armes (2 armes dedans)
let crateGeo = null;
function crateGeos() {
  if (crateGeo) return crateGeo;
  const OL = 0x4d5b2c, OLD = 0x3a4521, MET = 0x2b2f2a, Y = 0xf2b51d;
  const b = new ColorBuilder();
  b.add(roundedBox(1.0, 0.44, 0.6, 0.03), OL, [0, 0.27, 0]);
  for (const x of [-0.3, 0.3]) b.box(0.08, 0.06, 0.64, MET, [x, 0.03, 0]);            // patins
  for (const x of [-0.49, 0.49]) for (const z of [-0.29, 0.29]) b.box(0.04, 0.46, 0.04, MET, [x, 0.27, z]); // coins métal
  b.box(1.02, 0.05, 0.62, MET, [0, 0.07, 0]);
  b.box(0.72, 0.07, 0.005, Y, [0, 0.27, -0.302]);                                       // bande jaune
  for (let i = 0; i < 6; i++) b.box(0.05, 0.075, 0.006, 0x1d1d1d, [-0.3 + i * 0.12, 0.27, -0.304], [0, 0, 0.6]);
  b.box(0.2, 0.08, 0.004, 0xe9e4d4, [0.3, 0.38, -0.302]);                               // étiquette
  for (const x of [-0.3, 0.3]) b.box(0.07, 0.07, 0.03, 0x8a8f94, [x, 0.46, -0.31]);     // loquets
  for (const x of [-0.51, 0.51]) b.box(0.03, 0.05, 0.2, MET, [x, 0.33, 0]);             // poignées
  b.box(0.94, 0.02, 0.54, 0x1e2416, [0, 0.485, 0]);                                     // intérieur sombre
  const l = new ColorBuilder();                                                          // couvercle (charnière à l'arrière)
  l.add(roundedBox(1.02, 0.08, 0.62, 0.02), OLD, [0, 0.04, -0.31]);
  l.box(0.3, 0.012, 0.3, 0xe9e4d4, [0, 0.085, -0.31]);
  l.box(0.04, 0.02, 0.6, MET, [-0.35, 0.085, -0.31]); l.box(0.04, 0.02, 0.6, MET, [0.35, 0.085, -0.31]);
  crateGeo = { body: b.build(), lid: l.build() };
  crateGeo.body.userData.shared = crateGeo.lid.userData.shared = true;
  return crateGeo;
}
// caisse : face avant vers -z local ; userData.lid = couvercle à ouvrir
export function crateModel(open = false) {
  const g = new THREE.Group();
  const geo = crateGeos();
  const body = new THREE.Mesh(geo.body, wMatGet()); body.castShadow = true; body.receiveShadow = true;
  const lid = new THREE.Mesh(geo.lid, wMatGet()); lid.castShadow = true;
  const hinge = new THREE.Group(); hinge.position.set(0, 0.49, 0.31); hinge.add(lid);
  if (open) hinge.rotation.x = 1.95;
  g.add(body, hinge);
  g.userData.lid = hinge;
  return g;
}

export function pickupModel(item) {
  if (item.kind === 'crate') {
    const g = crateModel(false);
    g.rotation.y = item.rot || 0;
    const color = 0xffc23a;
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.86, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; g.add(ring);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.45, 2.2, 14, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    beam.position.y = 1.1; g.add(beam);
    g.userData.glow = [ring, beam];
    return g;
  }
  const g = new THREE.Group();
  let color;
  if (item.kind === 'weapon') {
    const w = weaponModel(item.weapon);
    w.rotation.y = Math.PI / 2;
    w.scale.setScalar(1.5);
    w.position.y = 0.35;
    g.add(w);
    color = WEAPONS[item.weapon].color;
  } else {
    const m = new THREE.Mesh(pickupGeos()[item.kind === 'med' ? 'med' : 'ammo'], wMatGet());
    m.castShadow = true;
    g.add(m);
    color = item.kind === 'med' ? 0xff4d4d : 0xd4af37;
  }
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.55, 32),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })
  );
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05;
  g.add(ring);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.25, 1.6, 12, 1, true),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  beam.position.y = 0.8;
  g.add(beam);
  g.userData.spin = g.children[0];
  return g;
}
