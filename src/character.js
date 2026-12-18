// Personnage 3D articulé (construit en code), avec animations de marche, visée, accroupi et mort.
import * as THREE from 'three';
import { weaponModel } from './weapons.js';

const SKINS = [0xf2c9a0, 0xe0ac7e, 0xc68a5a, 0x8d5a3b, 0x5c3a24, 0xf7d9bd];
const HAIRS = [0x2b1a0e, 0x5a3311, 0xd9a441, 0x111111, 0x8b2e16, 0xcfcfcf];
const PANTS = [0x2c3e50, 0x3b3b3b, 0x1f3a5f, 0x4a3b2a, 0x2d4a2d];

const geoCache = {};
function capsule(r, len) {
  const k = r + '_' + len;
  return geoCache[k] || (geoCache[k] = new THREE.CapsuleGeometry(r, len, 6, 12));
}
function sphere(r) {
  const k = 's' + r;
  return geoCache[k] || (geoCache[k] = new THREE.SphereGeometry(r, 20, 16));
}
function mesh(geo, mat, parent, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export class Character {
  constructor(color, seed = Math.random()) {
    const pick = (arr, o) => arr[Math.floor(((seed * 9301 + o * 49297) % 1) * arr.length) % arr.length];
    const skinM = new THREE.MeshStandardMaterial({ color: pick(SKINS, 1), roughness: 0.65 });
    const shirtM = new THREE.MeshStandardMaterial({ color, roughness: 0.75 });
    const shirtDark = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.6), roughness: 0.8 });
    const pantsM = new THREE.MeshStandardMaterial({ color: pick(PANTS, 2), roughness: 0.85 });
    const shoeM = new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: 0.5 });
    const hairM = new THREE.MeshStandardMaterial({ color: pick(HAIRS, 3), roughness: 0.9 });
    const eyeW = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const eyeB = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2 });
    const beltM = new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.6, metalness: 0.2 });
    this.materials = [skinM, shirtM, shirtDark, pantsM, shoeM, hairM, eyeW, eyeB, beltM];

    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);

    // --- bassin & jambes
    this.hips = new THREE.Group();
    this.hips.position.y = 0.92;
    this.body.add(this.hips);
    mesh(new THREE.BoxGeometry(0.34, 0.14, 0.2), pantsM, this.hips, 0, 0.02, 0);
    mesh(new THREE.BoxGeometry(0.35, 0.05, 0.21), beltM, this.hips, 0, 0.09, 0);
    this.legs = [];
    for (const side of [-1, 1]) {
      const thigh = new THREE.Group();
      thigh.position.set(side * 0.1, -0.02, 0);
      this.hips.add(thigh);
      mesh(capsule(0.085, 0.3), pantsM, thigh, 0, -0.21, 0);
      const knee = new THREE.Group();
      knee.position.y = -0.42;
      thigh.add(knee);
      mesh(capsule(0.072, 0.3), pantsM, knee, 0, -0.2, 0);
      const shoe = mesh(new THREE.BoxGeometry(0.13, 0.09, 0.27), shoeM, knee, 0, -0.42, -0.05);
      shoe.geometry.translate(0, 0, 0);
      this.legs.push({ thigh, knee });
    }

    // --- buste
    this.spine = new THREE.Group();
    this.spine.position.y = 0.98;
    this.body.add(this.spine);
    const torso = mesh(capsule(0.19, 0.3), shirtM, this.spine, 0, 0.27, 0);
    torso.scale.set(1.12, 1, 0.72);
    mesh(new THREE.BoxGeometry(0.3, 0.06, 0.2), shirtDark, this.spine, 0, 0.5, 0); // col/épaules
    // cou + tête
    mesh(capsule(0.06, 0.06), skinM, this.spine, 0, 0.58, 0);
    this.head = new THREE.Group();
    this.head.position.y = 0.7;
    this.spine.add(this.head);
    const skull = mesh(sphere(0.15), skinM, this.head, 0, 0.02, 0);
    skull.scale.set(0.95, 1.08, 1);
    const hair = mesh(sphere(0.158), hairM, this.head, 0, 0.06, 0.02);
    hair.scale.set(1, 0.85, 1.02);
    // visage
    for (const s of [-1, 1]) {
      mesh(sphere(0.028), eyeW, this.head, s * 0.055, 0.03, -0.135);
      mesh(sphere(0.015), eyeB, this.head, s * 0.055, 0.03, -0.158);
      const brow = mesh(new THREE.BoxGeometry(0.05, 0.012, 0.01), hairM, this.head, s * 0.056, 0.075, -0.145);
      brow.rotation.z = -s * 0.15;
    }
    mesh(sphere(0.025), skinM, this.head, 0, -0.01, -0.155); // nez
    const mouth = mesh(new THREE.BoxGeometry(0.06, 0.012, 0.01), eyeB, this.head, 0, -0.065, -0.142);
    mouth.material = new THREE.MeshStandardMaterial({ color: 0x7a2e2e });
    for (const s of [-1, 1]) mesh(sphere(0.035), skinM, this.head, s * 0.15, 0.01, 0); // oreilles

    // --- bras
    this.arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.25, 0.46, 0);
      this.spine.add(shoulder);
      mesh(sphere(0.085), shirtM, shoulder, 0, 0, 0);
      mesh(capsule(0.07, 0.2), shirtM, shoulder, 0, -0.15, 0);
      const elbow = new THREE.Group();
      elbow.position.y = -0.3;
      shoulder.add(elbow);
      mesh(capsule(0.06, 0.2), skinM, elbow, 0, -0.13, 0);
      mesh(sphere(0.065), skinM, elbow, 0, -0.28, 0); // main
      this.arms.push({ shoulder, elbow });
    }

    // --- support d'arme (suit la visée)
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
    this.root.traverse(o => { o.userData.character = this; });
  }

  setWeapon(key) {
    if (key === this.weaponKey) return;
    this.weaponKey = key;
    if (this.weaponMesh) this.gunHolder.remove(this.weaponMesh);
    this.weaponMesh = key ? weaponModel(key) : null;
    if (this.weaponMesh) this.gunHolder.add(this.weaponMesh);
  }

  muzzleWorld(target) {
    if (this.weaponMesh) return this.weaponMesh.userData.muzzle.getWorldPosition(target);
    return this.arms[1].elbow.getWorldPosition(target);
  }

  // s : {speed (m/s), pitch, crouch, onGround, dead, moveAngle (angle de déplacement relatif)}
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

    // jambes
    const back = Math.cos(s.moveAngle || 0) < -0.3 ? -1 : 1;
    this.legs[0].thigh.rotation.x = sw * 0.8 * back - ck * 1.3 + air * 0.5;
    this.legs[1].thigh.rotation.x = -sw * 0.8 * back - ck * 1.1 - air * 0.3;
    this.legs[0].knee.rotation.x = Math.max(0, -Math.sin(this.phase + 0.6) * amp) * 1.1 + ck * 2.1 + air * 0.6;
    this.legs[1].knee.rotation.x = Math.max(0, Math.sin(this.phase + 0.6) * amp) * 1.1 + ck * 1.9 + air * 0.4;
    const bob = Math.abs(Math.cos(this.phase)) * 0.05 * amp;
    this.body.position.y = bob - ck * 0.38;

    // buste
    const pitch = s.pitch || 0;
    this.spine.rotation.x = ck * 0.25 - (moving ? 0.08 * amp : 0);
    this.spine.rotation.y = Math.sin(this.phase) * 0.08 * amp;
    this.head.rotation.x = pitch * 0.5;

    if (armed) {
      this.gunPivot.rotation.x = pitch - this.spine.rotation.x;
      this.gunHolder.position.z = -0.48 + this.recoil * 0.08;
      this.gunHolder.rotation.x = this.recoil * 0.25;
      const a = Math.PI / 2 + pitch - this.spine.rotation.x;
      // bras droit tient la crosse, bras gauche soutient le canon
      this.arms[1].shoulder.rotation.set(a - 0.05 + this.recoil * 0.15, 0, 0.08);
      this.arms[1].elbow.rotation.set(0.35, 0, 0);
      this.arms[0].shoulder.rotation.set(a + 0.15, 0, 0.0);
      this.arms[0].shoulder.rotation.y = -0.65;
      this.arms[0].elbow.rotation.set(0.25, 0, 0);
    } else {
      // poings en garde / balancier
      const punch = this.recoil;
      this.arms[0].shoulder.rotation.set(-sw * 0.7 + 0.9 * (s.fists ? 1 : 0), 0, 0.08);
      this.arms[1].shoulder.rotation.set(sw * 0.7 + (s.fists ? 0.9 + punch * 0.9 : 0), 0, -0.08);
      this.arms[0].elbow.rotation.set(s.fists ? 1.5 : 0.25, 0, 0);
      this.arms[1].elbow.rotation.set(s.fists ? 1.5 - punch * 1.4 : 0.25, 0, 0);
    }
  }

  dispose() {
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
  s.position.y = 2.15;
  return s;
}
