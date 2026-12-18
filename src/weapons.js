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

const matCache = {};
function mat(color, rough = 0.5, metal = 0.5) {
  const k = color + '_' + rough + '_' + metal;
  return matCache[k] || (matCache[k] = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
}

function box(g, w, h, d, x, y, z, m) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  g.add(mesh);
  return mesh;
}
function cyl(g, r, l, x, y, z, m, axis = 'z') {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 12), m);
  if (axis === 'z') mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  g.add(mesh);
  return mesh;
}

// Modèle d'arme : le canon pointe vers -Z (l'avant), la poignée est à l'origine.
export function weaponModel(key) {
  const g = new THREE.Group();
  const dark = mat(0x22252b, 0.45, 0.7);
  const metal = mat(0x6b7078, 0.3, 0.9);
  const accent = mat(WEAPONS[key]?.color ?? 0x888888, 0.4, 0.3);
  const wood = mat(0x6b4226, 0.7, 0.05);
  switch (key) {
    case 'pistol':
      box(g, 0.05, 0.07, 0.22, 0, 0.06, -0.07, dark);
      box(g, 0.045, 0.13, 0.06, 0, -0.02, 0.01, accent).rotation.x = 0.25;
      cyl(g, 0.012, 0.05, 0, 0.075, -0.2, metal);
      break;
    case 'smg':
      box(g, 0.06, 0.09, 0.34, 0, 0.05, -0.1, dark);
      box(g, 0.045, 0.14, 0.05, 0, -0.03, 0.0, accent).rotation.x = 0.2;
      box(g, 0.04, 0.18, 0.05, 0, -0.06, -0.14, metal);
      cyl(g, 0.016, 0.12, 0, 0.06, -0.32, metal);
      box(g, 0.03, 0.05, 0.16, 0, 0.04, 0.14, dark);
      break;
    case 'shotgun':
      cyl(g, 0.028, 0.62, 0, 0.07, -0.34, metal);
      cyl(g, 0.024, 0.5, 0, 0.02, -0.3, wood);
      box(g, 0.07, 0.1, 0.22, 0, 0.04, -0.02, dark);
      box(g, 0.06, 0.12, 0.32, 0, -0.01, 0.22, wood).rotation.x = 0.12;
      box(g, 0.075, 0.03, 0.08, 0, 0.12, -0.05, accent);
      break;
    case 'rifle':
      box(g, 0.065, 0.11, 0.45, 0, 0.05, -0.13, dark);
      cyl(g, 0.018, 0.3, 0, 0.07, -0.5, metal);
      box(g, 0.05, 0.2, 0.08, 0, -0.08, -0.16, accent).rotation.x = -0.25;
      box(g, 0.045, 0.13, 0.05, 0, -0.04, 0.02, dark).rotation.x = 0.25;
      box(g, 0.06, 0.12, 0.25, 0, 0.03, 0.22, dark);
      box(g, 0.03, 0.04, 0.16, 0, 0.13, -0.12, metal);
      break;
    case 'sniper':
      box(g, 0.06, 0.1, 0.55, 0, 0.04, -0.1, wood);
      cyl(g, 0.016, 0.6, 0, 0.07, -0.65, metal);
      cyl(g, 0.035, 0.28, 0, 0.16, -0.12, dark);
      cyl(g, 0.04, 0.03, 0, 0.16, -0.27, accent);
      box(g, 0.05, 0.13, 0.05, 0, -0.04, 0.05, dark).rotation.x = 0.25;
      box(g, 0.065, 0.14, 0.22, 0, 0.0, 0.25, wood);
      break;
    default:
      break;
  }
  // point de sortie du canon
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.07, { pistol: -0.24, smg: -0.4, shotgun: -0.66, rifle: -0.66, sniper: -0.96 }[key] ?? -0.3);
  g.add(muzzle);
  g.userData.muzzle = muzzle;
  return g;
}

// Objets au sol (armes, soins, munitions) avec halo coloré
export function pickupModel(item) {
  const g = new THREE.Group();
  let color;
  if (item.kind === 'weapon') {
    const w = weaponModel(item.weapon);
    w.rotation.y = Math.PI / 2;
    w.scale.setScalar(1.5);
    w.position.y = 0.35;
    g.add(w);
    color = WEAPONS[item.weapon].color;
  } else if (item.kind === 'med') {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.24), mat(0xffffff, 0.5, 0));
    b.position.y = 0.3; b.castShadow = true; g.add(b);
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.06, 0.18), mat(0xe53935, 0.5, 0));
    c1.position.y = 0.3; g.add(c1);
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.06), mat(0xe53935, 0.5, 0));
    c2.position.y = 0.3; g.add(c2);
    color = 0xff4d4d;
  } else {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.24), mat(0x556b2f, 0.7, 0.1));
    b.position.y = 0.28; b.castShadow = true; g.add(b);
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.05, 0.25), mat(0xd4af37, 0.4, 0.6));
    l.position.y = 0.32; g.add(l);
    color = 0xd4af37;
  }
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.55, 32),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })
  );
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03;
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
