// Vue à la première personne : bras gantés + arme tenue devant la caméra.
// Tout est réduit (échelle S) et rapproché d'autant : vu depuis la caméra c'est identique,
// mais ça reste plus près que les murs (rayon du joueur 0,35 m), donc l'arme ne rentre jamais dans un mur.
import * as THREE from 'three';
import { ColorBuilder } from './geo.js';
import { hasModel, modelGeo } from './models.js';
import { weaponModel , WEAPONS} from './weapons.js';

const S = 0.32;
const SIGHT_Y = { pistol: 0.115, smg: 0.19, shotgun: 0.135, rifle: 0.205, sniper: 0.2 };
const SKIN = 0xd9a07a, GLOVE = 0x23262b;

function armGeo(sleeve) {
  // bras et main gantée modélisés dans Blender (blender/characters.py)
  if (hasModel('v_arm')) return modelGeo('v_arm', { 3: sleeve, 7: new THREE.Color(sleeve).multiplyScalar(0.7).getHex() }, 0.8);
  const b = new ColorBuilder();
  // avant-bras (manche) le long de -z, main au bout (z = 0)
  b.capsule(0.052, 0.34, sleeve, [0, 0, 0.24], [Math.PI / 2, 0, 0]);
  b.cyl(0.058, 0.058, 0.05, new THREE.Color(sleeve).multiplyScalar(0.7).getHex(), [0, 0, 0.07], [Math.PI / 2, 0, 0], 12); // poignet de manche
  b.cyl(0.045, 0.045, 0.03, SKIN, [0, 0, 0.035], [Math.PI / 2, 0, 0], 10);
  b.box(0.085, 0.06, 0.1, GLOVE, [0, 0, -0.02], [0, 0, 0], 0.02);               // main gantée
  for (let i = 0; i < 4; i++) b.box(0.018, 0.022, 0.06, GLOVE, [-0.03 + i * 0.02, -0.012, -0.085], [0.5, 0, 0], 0.008);
  b.box(0.022, 0.022, 0.06, GLOVE, [0.045, 0.01, -0.045], [0, -0.6, 0], 0.008);  // pouce
  return b.build();
}

export class ViewModel {
  constructor(color) {
    this.root = new THREE.Group();
    this.root.scale.setScalar(S);
    this.rig = new THREE.Group();          // position de l'arme (hanche / visée)
    this.root.add(this.rig);
    this.gunHolder = new THREE.Group();
    this.rig.add(this.gunHolder);
    const sleeve = new THREE.Color(color).lerp(new THREE.Color(0x2b2f36), 0.45).getHex();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
    const g = armGeo(sleeve);
    this.armR = new THREE.Mesh(g, mat);
    this.armL = new THREE.Mesh(g, mat);
    this.rig.add(this.armR, this.armL);
    this.geo = g;
    this.key = undefined;
    this.ads = 0; this.bobT = 0; this.kick = 0; this.swapT = 0;
    this.swayX = 0; this.swayY = 0; this.lastYaw = 0; this.lastPitch = 0;
    this.punchSide = 0;
    this.root.traverse(o => { o.castShadow = false; o.receiveShadow = false; o.frustumCulled = false; });
  }

  setWeapon(key, rar = 0) {
    key = key || null;
    const ck = key ? key + ':' + rar : null;
    if (ck === this.ck) return;
    this.ck = ck;
    // this.key = silhouette de l'arme (pistol, smg, shotgun, rifle, sniper) pour la pose et la visée
    this.key = key ? (WEAPONS[key]?.model || key) : null;
    if (this.weapon) this.gunHolder.remove(this.weapon);
    this.weapon = key ? weaponModel(key, rar) : null;
    if (this.weapon) {
      this.weapon.traverse(o => { o.castShadow = false; o.frustumCulled = false; });
      this.gunHolder.add(this.weapon);
    }
    this.swapT = 1;
  }

  fire() {
    this.kick = 1;
    if (!this.key) this.punchSide ^= 1;
  }

  muzzleWorld(target) {
    if (this.weapon) return this.weapon.userData.muzzle.getWorldPosition(target);
    return this.armR.getWorldPosition(target);
  }

  // s : {aim, speed, onGround, crouch, reload (0..1 ou -1), yaw, pitch, sprint, visible}
  update(dt, s) {
    this.root.visible = s.visible;
    const k = Math.min(1, dt * 12);
    const melee = this.key === 'melee';
    this.ads += ((s.aim && this.key && !melee ? 1 : 0) - this.ads) * Math.min(1, dt * 16);
    this.kick = Math.max(0, this.kick - dt * (melee ? 3.2 : this.key ? 9 : 5));
    this.swapT = Math.max(0, this.swapT - dt * 3.5);
    const moving = s.onGround && s.speed > 0.5;
    this.bobT += dt * (moving ? s.speed * 1.9 : 1.2);
    const bobA = moving ? Math.min(1, s.speed / 5) * (1 - this.ads * 0.85) : 0.15 * (1 - this.ads);
    // balancement quand on tourne la tête
    let dyaw = s.yaw - this.lastYaw; if (dyaw > Math.PI) dyaw -= Math.PI * 2; if (dyaw < -Math.PI) dyaw += Math.PI * 2;
    const dp = s.pitch - this.lastPitch;
    this.lastYaw = s.yaw; this.lastPitch = s.pitch;
    this.swayX += (THREE.MathUtils.clamp(dyaw * 3, -0.08, 0.08) - this.swayX) * k;
    this.swayY += (THREE.MathUtils.clamp(-dp * 3, -0.08, 0.08) - this.swayY) * k;
    const sw = 1 - this.ads * 0.8;

    const a = this.ads;
    const sightY = SIGHT_Y[this.key] ?? 0.12;
    // hanche → visée
    const hip = [0.21, -0.22, -0.4], adsP = [0, -sightY, -0.34];
    let x = hip[0] + (adsP[0] - hip[0]) * a, y = hip[1] + (adsP[1] - hip[1]) * a, z = hip[2] + (adsP[2] - hip[2]) * a;
    x += Math.sin(this.bobT) * 0.012 * bobA + this.swayX * 0.4 * sw;
    y += -Math.abs(Math.cos(this.bobT)) * 0.014 * bobA + this.swayY * 0.4 * sw - this.swapT * 0.25;
    if (s.sprint && moving && !s.aim) { x += 0.04; y -= 0.04; }
    if (!melee) z += this.kick * (this.key === 'sniper' || this.key === 'shotgun' ? 0.09 : 0.045);
    this.rig.position.set(x, y, z);
    let rx = (melee ? 0 : this.kick * (this.key ? 0.12 : 0)) + this.swapT * -0.6, rz = 0, ry = this.swayX * sw;
    if (s.sprint && moving && !s.aim) { ry += 0.5; rz += 0.25; rx -= 0.1; }
    // rechargement : l'arme s'incline et descend
    if (s.reload >= 0) {
      const r = Math.sin(Math.min(1, s.reload) * Math.PI);
      rx -= r * 0.5; rz += r * 0.6; this.rig.position.y -= r * 0.08;
    }
    this.rig.rotation.set(rx, ry, rz);

    if (melee) {
      // arme blanche : lame vers le haut, coup en diagonale
      const p = 1 - this.kick, sw2 = this.kick > 0 ? Math.sin(Math.min(1, p * 1.15) * Math.PI) : 0;
      const wind = this.kick > 0.85 ? (this.kick - 0.85) / 0.15 : 0;
      this.gunHolder.position.set(-0.24 * sw2, 0.07 * sw2 + 0.03 * wind, -0.1 * sw2);
      this.gunHolder.rotation.set(1.05 - 1.1 * sw2 + 0.35 * wind, 0.95 * sw2, 0.35 - 1.35 * sw2);
      // la main droite suit la poignée
      this.armR.position.set(0.0, -0.02, 0.07).applyEuler(this.gunHolder.rotation).add(this.gunHolder.position);
      this.armR.rotation.set(0.35 - 0.3 * sw2, 0.3 + 0.5 * sw2, -0.1);
      this.rig.position.y += 0.07; this.rig.position.x -= 0.02;
      this.armL.position.set(-0.45, -0.35, 0.2); this.armL.rotation.set(0.2, -0.3, 0.3);
    } else if (this.key) {
      this.gunHolder.rotation.set(0, 0, 0);
      this.gunHolder.position.set(0, 0, 0);
      // main droite sur la poignée, main gauche sous le garde-main
      const fore = this.key === 'pistol' ? -0.02 : this.key === 'smg' ? -0.2 : -0.3;
      this.armR.position.set(0.01, -0.07, 0.06); this.armR.rotation.set(0.25, 0.25, -0.1);
      this.armL.position.set(-0.02, -0.06, fore); this.armL.rotation.set(0.15, -0.55, 0.35);
      const reloadHand = s.reload >= 0 ? Math.sin(Math.min(1, s.reload) * Math.PI) : 0;
      this.armL.position.y -= reloadHand * 0.12;
      this.armL.position.z += reloadHand * 0.1;
    } else {
      // poings : coups alternés
      const p = this.kick;
      const ext = Math.sin(Math.min(1, p) * Math.PI) * 0.22;
      this.armR.position.set(0.02, -0.06, -0.02 - (this.punchSide === 0 ? ext : 0)); this.armR.rotation.set(0.1, 0.1, -0.2);
      this.armL.position.set(-0.36, -0.06, -0.02 - (this.punchSide === 1 ? ext : 0)); this.armL.rotation.set(0.1, -0.1, 0.2);
    }
  }

  dispose() {
    this.geo.dispose();
    this.armR.material.dispose();
  }
}
