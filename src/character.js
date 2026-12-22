// Personnage 3D détaillé (gilet tactique, sac à dos, gants, bottes, coiffures variées), animé en code.
// Chaque membre est un seul maillage à couleurs par sommet : 12 objets par personnage seulement.
import * as THREE from 'three';
import { weaponModel } from './weapons.js';
import { ColorBuilder, roundedBox } from './geo.js';
import { hasModel, modelGeo } from './models.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const SKINS = [0xf3cfae, 0xe2b08a, 0xc68a5f, 0x9a6544, 0x6b4430, 0xf7dcc4];
const HAIRS = [0x2b1a0e, 0x5a3311, 0xd9a441, 0x161616, 0x8b2e16, 0xd8d2c8];
const SHIRTS = [0x2f3640, 0x4b5320, 0x6b6e70, 0x1e2a3a, 0x7a5c3e];
const PANTS = [0x2c3440, 0x3d3d38, 0x4a4535, 0x24303f, 0x5a5546];

let sharedMat = null;
function mat() {
  if (!sharedMat) sharedMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68, metalness: 0.04 });
  return sharedMat;
}

function mk(builder, parent, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(builder.build(), mat());
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

const darker = (c, k = 0.65) => new THREE.Color(c).multiplyScalar(k).getHex();

export class Character {
  constructor(color, seed = Math.random(), hat = -1) {
    let s = Math.floor(seed * 1e6) + 7;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
    const skin = pick(SKINS), hairC = pick(HAIRS), shirt = pick(SHIRTS), pants = pick(PANTS);
    const vest = color, vestDark = darker(color, 0.55);
    const boot = 0x1c1a18, sole = 0x0d0d0d, glove = 0x22252a, strap = 0x2a2a2a, metal = 0x8a8f96;
    const rh = Math.floor(rnd() * 6), hairStyle = hat >= 0 ? hat : rh;  // couvre-chef choisi, sinon au hasard
    const hasPads = rnd() < 0.6, hasPack = rnd() < 0.75;
    // accessoire du visage : barbe, lunettes, casque audio, écharpe, demi-masque ou rien (-1)
    // tiré en dernier pour que tout le reste du personnage soit inchangé
    let acc = Math.floor(rnd() * 8); if (acc > 4 || (acc === 2 && hairStyle === 3)) acc = -1;

    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);
    if (hasModel('c_torso')) {   // modèle détaillé fait dans Blender (blender/characters.py)
      this._blender({ skin, hairC, shirt, pants, vest, hairStyle, hasPads, hasPack, acc });
      this._finish();
      return;
    }

    // ---------------- bassin
    this.hips = new THREE.Group();
    this.hips.position.y = 0.92;
    this.body.add(this.hips);
    {
      const b = new ColorBuilder();
      b.add(roundedBox(0.36, 0.2, 0.22, 0.07), pants, [0, 0, 0]);
      b.add(roundedBox(0.37, 0.05, 0.23, 0.02), strap, [0, 0.085, 0]);
      b.box(0.06, 0.045, 0.02, metal, [0, 0.085, -0.118]);
      // holster et poche cuisse
      b.add(roundedBox(0.06, 0.16, 0.12, 0.02), strap, [0.2, -0.06, 0]);
      mk(b, this.hips);
    }
    this.legs = [];
    for (const side of [-1, 1]) {
      const thigh = new THREE.Group();
      thigh.position.set(side * 0.1, -0.04, 0);
      this.hips.add(thigh);
      const bt = new ColorBuilder();
      bt.capsule(0.088, 0.26, pants, [0, -0.2, 0]);
      bt.add(roundedBox(0.07, 0.12, 0.1, 0.02), darker(pants, 0.8), [side * 0.08, -0.2, -0.01]); // poche
      mk(bt, thigh);
      const knee = new THREE.Group();
      knee.position.y = -0.42;
      thigh.add(knee);
      const bk = new ColorBuilder();
      bk.capsule(0.074, 0.26, pants, [0, -0.18, 0]);
      if (hasPads) bk.add(roundedBox(0.11, 0.12, 0.05, 0.025), 0x2b2e33, [0, -0.02, -0.07]);
      // botte
      bk.add(roundedBox(0.13, 0.16, 0.15, 0.04), boot, [0, -0.39, 0.0]);
      bk.add(roundedBox(0.125, 0.08, 0.27, 0.035), boot, [0, -0.43, -0.055]);
      bk.add(roundedBox(0.135, 0.03, 0.29, 0.012), sole, [0, -0.47, -0.055]);
      bk.box(0.07, 0.01, 0.08, 0x555555, [0, -0.39, -0.12], [0.5, 0, 0]); // lacets
      mk(bk, knee);
      this.legs.push({ thigh, knee });
    }

    // ---------------- buste
    this.spine = new THREE.Group();
    this.spine.position.y = 0.98;
    this.body.add(this.spine);
    {
      const b = new ColorBuilder();
      // torse effilé (tour de taille plus fin)
      const prof = [];
      const pts = [[0.0, 0.0], [0.15, 0.0], [0.16, 0.08], [0.17, 0.2], [0.2, 0.36], [0.21, 0.44], [0.17, 0.5], [0.07, 0.54], [0.0, 0.54]];
      for (const [r, y] of pts) prof.push(new THREE.Vector2(r, y));
      b.add(new THREE.LatheGeometry(prof, 16), shirt, [0, 0.0, 0], [0, 0, 0], [1.08, 1, 0.68]);
      // gilet tactique
      b.add(roundedBox(0.38, 0.36, 0.25, 0.06), vest, [0, 0.27, 0]);
      b.add(roundedBox(0.3, 0.12, 0.04, 0.015), vestDark, [0, 0.2, -0.13]); // porte-chargeurs
      for (const x of [-0.09, 0, 0.09]) b.add(roundedBox(0.075, 0.13, 0.05, 0.015), vestDark, [x, 0.21, -0.145]);
      b.add(roundedBox(0.12, 0.08, 0.04, 0.015), vestDark, [-0.1, 0.36, -0.13]); // poche radio
      b.box(0.02, 0.12, 0.02, 0x111111, [-0.14, 0.44, -0.12]); // antenne radio
      // bretelles
      for (const x of [-0.12, 0.12]) b.box(0.05, 0.08, 0.27, vestDark, [x, 0.47, 0]);
      // col
      b.add(new THREE.TorusGeometry(0.075, 0.022, 6, 14), shirt, [0, 0.53, 0], [Math.PI / 2, 0, 0]);
      // sac à dos
      if (hasPack) {
        b.add(roundedBox(0.3, 0.36, 0.15, 0.05), darker(shirt, 0.9), [0, 0.28, 0.2]);
        b.add(roundedBox(0.24, 0.14, 0.06, 0.03), darker(shirt, 0.75), [0, 0.2, 0.29]);
        b.cyl(0.05, 0.05, 0.28, 0x3a3f2a, [0, 0.49, 0.2], [0, 0, Math.PI / 2], 10); // tapis de sol roulé
      }
      // cou
      b.capsule(0.055, 0.06, skin, [0, 0.58, 0]);
      mk(b, this.spine);
    }

    // ---------------- tête
    this.head = new THREE.Group();
    this.head.position.y = 0.72;
    this.spine.add(this.head);
    {
      const b = new ColorBuilder();
      b.sphere(0.13, skin, [0, 0.02, 0], [1, 1.12, 1.05], 18);
      b.sphere(0.1, skin, [0, -0.04, -0.03], [1.05, 0.9, 1.1], 14); // mâchoire
      b.sphere(0.025, skin, [0, 0.005, -0.142], [0.9, 1.1, 1.2], 8); // nez
      for (const sd of [-1, 1]) {
        b.sphere(0.03, skin, [sd * 0.13, 0.01, 0.0], [0.6, 1, 1], 8); // oreilles
        b.sphere(0.024, 0xffffff, [sd * 0.048, 0.035, -0.112], [1, 0.8, 0.6], 10);
        b.sphere(0.013, 0x2a1a10, [sd * 0.048, 0.035, -0.125], 1, 8);
        b.box(0.05, 0.012, 0.015, darker(hairC, 0.8), [sd * 0.05, 0.072, -0.118], [0, 0, -sd * 0.12]); // sourcils
      }
      b.box(0.05, 0.01, 0.01, 0x8a3e36, [0, -0.06, -0.122]); // bouche
      // coiffures
      if (hairStyle === 0) { // cheveux courts
        b.sphere(0.137, hairC, [0, 0.05, 0.012], [1, 0.82, 1.02], 16);
      } else if (hairStyle === 1) { // casquette
        b.sphere(0.138, vest, [0, 0.06, 0.005], [1, 0.72, 1.02], 16);
        b.add(new THREE.CylinderGeometry(0.11, 0.12, 0.015, 16, 1, false, Math.PI / 2, Math.PI), darker(vest, 0.7), [0, 0.065, -0.1], [0.1, 0, 0]);
        b.sphere(0.137, hairC, [0, 0.0, 0.02], [1, 0.6, 1], 12);
      } else if (hairStyle === 2) { // bonnet
        b.sphere(0.142, 0x2d2d33, [0, 0.07, 0.005], [1, 0.85, 1.02], 16);
        b.add(new THREE.TorusGeometry(0.128, 0.022, 6, 18), 0x24242a, [0, 0.03, 0.005], [Math.PI / 2, 0, 0]);
      } else if (hairStyle === 3) { // casque tactique
        b.sphere(0.152, 0x4a4d3a, [0, 0.06, 0.01], [1, 0.8, 1.04], 18);
        b.box(0.07, 0.04, 0.04, 0x222222, [0, 0.12, -0.13]); // support lunettes
        b.box(0.32, 0.025, 0.02, 0x333333, [0, 0.03, 0.0], [0, 0, 0]);
      } else if (hairStyle === 4) { // crête
        b.sphere(0.134, hairC, [0, 0.03, 0.015], [1, 0.7, 1], 14);
        for (let i = 0; i < 5; i++) b.add(new THREE.ConeGeometry(0.03, 0.09, 6), hairC, [0, 0.15 - i * 0.005, -0.08 + i * 0.045], [-0.4 + i * 0.2, 0, 0]);
      } else if (hairStyle === 6) { // béret
        b.sphere(0.137, hairC, [0, 0.03, 0.015], [1, 0.72, 1], 14);
        b.cyl(0.16, 0.15, 0.05, 0x7a1f2b, [0.02, 0.135, 0.01], [0, 0, -0.18], 18);
        b.sphere(0.018, 0x5a141e, [0.04, 0.17, 0.01], 1, 6);
      } else if (hairStyle === 7) { // bandana
        b.sphere(0.137, hairC, [0, 0.05, 0.012], [1, 0.82, 1.02], 16);
        b.sphere(0.141, 0xb3202a, [0, 0.07, 0.01], [1, 0.62, 1.03], 16);
        for (const k of [-1, 1]) b.add(roundedBox(0.04, 0.1, 0.02, 0.008), 0xb3202a, [k * 0.03, -0.0, 0.16], [0.3, 0, k * 0.3]);
      } else if (hairStyle === 8) { // couronne dorée
        b.sphere(0.137, hairC, [0, 0.05, 0.012], [1, 0.82, 1.02], 16);
        b.cyl(0.115, 0.11, 0.06, 0xe5b72e, [0, 0.15, 0.01], [0, 0, 0], 16);
        for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; b.add(new THREE.ConeGeometry(0.025, 0.07, 6), 0xf2c94c, [Math.sin(a) * 0.105, 0.21, Math.cos(a) * 0.105 + 0.01]); }
        b.sphere(0.02, 0xd7263d, [0, 0.15, -0.105], 1, 8);
      } else { // queue de cheval
        b.sphere(0.138, hairC, [0, 0.05, 0.012], [1, 0.84, 1.03], 16);
        b.capsule(0.04, 0.12, hairC, [0, -0.04, 0.16], [0.4, 0, 0]);
      }
      mk(b, this.head);
    }

    // ---------------- bras
    this.arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.25, 0.46, 0);
      this.spine.add(shoulder);
      const bs = new ColorBuilder();
      bs.sphere(0.085, vest, [0, 0, 0], [1, 0.9, 1], 12);
      bs.capsule(0.068, 0.18, shirt, [0, -0.15, 0]);
      if (side < 0) bs.add(roundedBox(0.07, 0.07, 0.03, 0.01), darker(vest, 0.6), [side * 0.065, -0.1, 0]); // écusson
      mk(bs, shoulder);
      const elbow = new THREE.Group();
      elbow.position.y = -0.3;
      shoulder.add(elbow);
      const be = new ColorBuilder();
      be.capsule(0.058, 0.17, shirt, [0, -0.11, 0]);
      be.cyl(0.062, 0.062, 0.05, darker(shirt, 0.8), [0, -0.2, 0], [0, 0, 0], 10); // manche retroussée
      be.capsule(0.05, 0.05, skin, [0, -0.23, 0]); // poignet
      // main gantée
      be.add(roundedBox(0.085, 0.1, 0.04, 0.018), glove, [0, -0.3, 0]);
      be.add(roundedBox(0.08, 0.05, 0.035, 0.015), glove, [0, -0.36, -0.012], [0.5, 0, 0]);
      be.capsule(0.016, 0.04, glove, [side * -0.045, -0.29, -0.02], [0.3, 0, side * 0.5]); // pouce
      mk(be, elbow);
      this.arms.push({ shoulder, elbow });
    }

    this._finish();
  }

  _blender(c) {
    const roles = {
      1: c.skin, 2: c.hairC, 3: c.shirt, 4: c.pants, 5: c.vest, 6: darker(c.vest, 0.55), 7: darker(c.shirt, 0.8), 8: darker(c.pants, 0.8),
      9: darker(c.shirt, 0.9), 10: darker(c.shirt, 0.75), 11: darker(c.vest, 0.7), 12: darker(c.hairC, 0.8),
    };
    const part = (...names) => {
      const gs = names.filter(Boolean).map(n => modelGeo(n, roles, 0.9)).filter(Boolean);
      if (gs.length === 1) return gs[0];
      const g = mergeGeometries(gs); gs.forEach(x => x.dispose()); return g;
    };
    const put = (geo, parent) => {
      const m = new THREE.Mesh(geo, mat());
      m.castShadow = true; m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    this.hips = new THREE.Group(); this.hips.position.y = 0.92; this.body.add(this.hips);
    put(part('c_hips'), this.hips);
    this.legs = [];
    for (const side of [-1, 1]) {
      const thigh = new THREE.Group(); thigh.position.set(side * 0.1, -0.04, 0); this.hips.add(thigh);
      put(part(side < 0 ? 'c_thigh_L' : 'c_thigh_R'), thigh);
      const knee = new THREE.Group(); knee.position.y = -0.42; thigh.add(knee);
      put(part('c_shin', c.hasPads && 'c_pads'), knee);
      this.legs.push({ thigh, knee });
    }
    this.spine = new THREE.Group(); this.spine.position.y = 0.98; this.body.add(this.spine);
    put(part('c_torso', c.hasPack && 'c_pack'), this.spine);
    this.head = new THREE.Group(); this.head.position.y = 0.72; this.spine.add(this.head);
    put(part('c_head', hasModel('c_hair' + c.hairStyle) ? 'c_hair' + c.hairStyle : 'c_hair0', hasModel('c_acc' + c.acc) && 'c_acc' + c.acc), this.head);
    this.arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group(); shoulder.position.set(side * 0.25, 0.46, 0); this.spine.add(shoulder);
      put(part(side < 0 ? 'c_upper_L' : 'c_upper_R'), shoulder);
      const elbow = new THREE.Group(); elbow.position.y = -0.3; shoulder.add(elbow);
      put(part(side < 0 ? 'c_fore_L' : 'c_fore_R'), elbow);
      this.arms.push({ shoulder, elbow });
    }
  }

  _finish() {
    // ---------------- arme
    this.gunPivot = new THREE.Group();
    this.gunPivot.position.set(0.0, 0.42, 0);
    this.spine.add(this.gunPivot);
    this.gunHolder = new THREE.Group();
    this.gunHolder.position.set(0.16, -0.06, -0.48);
    this.gunPivot.add(this.gunHolder);
    this.weaponKey = null;
    this.weaponMesh = null;

    this.phase = 0;
    this.recoil = 0;
    this.deadT = 0;
  }

  setWeapon(key, rar = 0) {
    const ck = key ? key + ':' + rar : null;
    if (ck === this.weaponKey) return;
    this.weaponKey = ck;
    if (this.weaponMesh) this.gunHolder.remove(this.weaponMesh);
    this.weaponMesh = key ? weaponModel(key, rar) : null;
    if (this.weaponMesh) this.gunHolder.add(this.weaponMesh);
  }

  muzzleWorld(target) {
    if (this.weaponMesh) return this.weaponMesh.userData.muzzle.getWorldPosition(target);
    return this.arms[1].elbow.getWorldPosition(target);
  }

  // s : {speed (m/s), pitch, crouch, onGround, dead, moveAngle, fists}
  update(dt, s) {
    const armed = !!this.weaponKey;
    this.recoil = Math.max(0, this.recoil - dt * 8);
    const crouchT = s.crouch ? 1 : 0;
    this.crouchK = (this.crouchK ?? 0) + (crouchT - (this.crouchK ?? 0)) * Math.min(1, dt * 12);
    const ck = this.crouchK;

    if (s.dead) {
      this.deadT = Math.min(1, this.deadT + dt * 2.2);
      const e = 1 - Math.pow(1 - this.deadT, 3);
      this.body.rotation.x = e * (Math.PI / 2) * 0.98;
      this.body.position.y = e * 0.12;
      this.body.position.z = e * 0.5;
      this.arms[0].shoulder.rotation.set(0, 0, -e * 1.2);
      this.arms[1].shoulder.rotation.set(0, 0, e * 1.2);
      return;
    }
    this.deadT = 0;
    this.body.rotation.x = 0;
    this.body.position.z = 0;

    const moving = s.speed > 0.3;
    this.phase += dt * (moving ? 2.2 + s.speed * 1.25 : 0);
    const amp = moving ? Math.min(1, s.speed / 5) : 0;
    const sw = Math.sin(this.phase) * amp;
    const air = s.onGround ? 0 : 1;
    this.breath = (this.breath || 0) + dt;

    const back = Math.cos(s.moveAngle || 0) < -0.3 ? -1 : 1;
    this.legs[0].thigh.rotation.x = sw * 0.8 * back - ck * 1.3 + air * 0.5;
    this.legs[1].thigh.rotation.x = -sw * 0.8 * back - ck * 1.1 - air * 0.3;
    this.legs[0].knee.rotation.x = Math.max(0, -Math.sin(this.phase + 0.6) * amp) * 1.1 + ck * 2.1 + air * 0.6;
    this.legs[1].knee.rotation.x = Math.max(0, Math.sin(this.phase + 0.6) * amp) * 1.1 + ck * 1.9 + air * 0.4;
    const bob = Math.abs(Math.cos(this.phase)) * 0.05 * amp;
    this.body.position.y = bob - ck * 0.38;

    const pitch = s.pitch || 0;
    this.spine.rotation.x = ck * 0.25 - (moving ? 0.08 * amp : 0) + Math.sin(this.breath * 1.8) * 0.012;
    this.spine.rotation.y = Math.sin(this.phase) * 0.08 * amp;
    this.head.rotation.x = pitch * 0.5;

    if (armed) {
      this.gunPivot.rotation.x = pitch - this.spine.rotation.x;
      this.gunHolder.position.z = -0.48 + this.recoil * 0.08;
      this.gunHolder.rotation.x = this.recoil * 0.25;
      const a = Math.PI / 2 + pitch - this.spine.rotation.x;
      this.arms[1].shoulder.rotation.set(a - 0.05 + this.recoil * 0.15, 0, 0.08);
      this.arms[1].elbow.rotation.set(0.35, 0, 0);
      this.arms[0].shoulder.rotation.set(a + 0.15, -0.65, 0.0);
      this.arms[0].elbow.rotation.set(0.25, 0, 0);
    } else {
      const punch = this.recoil;
      this.arms[0].shoulder.rotation.set(-sw * 0.7 + 0.9 * (s.fists ? 1 : 0), 0, 0.08);
      this.arms[1].shoulder.rotation.set(sw * 0.7 + (s.fists ? 0.9 + punch * 0.9 : 0), 0, -0.08);
      this.arms[0].elbow.rotation.set(s.fists ? 1.5 : 0.25, 0, 0);
      this.arms[1].elbow.rotation.set(s.fists ? 1.5 - punch * 1.4 : 0.25, 0, 0);
    }
  }

  dispose() {
    this.root.traverse(o => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
    this.root.removeFromParent();
  }
}

// Étiquette de nom au-dessus de la tête
export function nameTag(name, color) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.font = 'bold 30px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const w = Math.min(250, ctx.measureText(name).width + 24);
  ctx.fillStyle = 'rgba(0,0,0,.55)';
  ctx.beginPath(); ctx.roundRect(128 - w / 2, 10, w, 44, 12); ctx.fill();
  ctx.fillStyle = '#' + new THREE.Color(color).getHexString();
  ctx.fillRect(128 - w / 2 + 8, 48, w - 16, 3);
  ctx.fillStyle = '#fff';
  ctx.fillText(name, 128, 32);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false }));
  s.scale.set(1.1, 0.275, 1);
  s.position.y = 2.2;
  return s;
}
