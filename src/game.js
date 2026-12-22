// Cœur du jeu : monde, joueurs, bots, tirs, zone, réseau
import * as THREE from 'three';
import { generateMap } from './map.js';
import { Character, nameTag } from './character.js';
import { WEAPONS, FIST, FX, RARITIES, NADES, NADE_KEYS, ARMOR_PTS, HEALS, ATTS, attOk, rollAtt, pickupModel, wstats, wscore, rollWeapon, rollRarity, rollNade, nadeMesh } from './weapons.js';
import { rayVsCharacter, PLAYER_HEIGHT } from './physics.js';
import { playShot, playGun, playFx, playBoom, playHiss, playSwing, playStep, playImpact, sfx } from './audio.js';
import { clamp, angleLerp, angleDiff, mulberry32 } from './util.js';
import * as T from './textures.js';
import { ViewModel } from './viewmodel.js';
import { recordGame } from './profile.js';
import { WIND } from './props.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ZombieChar, ZombieMixin, stationModel, powerupModel, hasPerk } from './zombies.js';

// Difficulté des bots : temps de réaction, erreur de visée (départ / minimum / progrès par seconde), dégâts sur les humains
export const BOT_DIFF = {
  facile:    { react: 0.95, reactR: 0.6, aim: 0.24, aimMin: 0.1, aimGain: 0.035, dmg: 0.5, sight: 24, nade: 0.3 },
  normal:    { react: 0.55, reactR: 0.5, aim: 0.16, aimMin: 0.05, aimGain: 0.06, dmg: 0.7, sight: 32, nade: 0.6 },
  difficile: { react: 0.28, reactR: 0.3, aim: 0.11, aimMin: 0.028, aimGain: 0.09, dmg: 0.9, sight: 38, nade: 0.8 },
};

export const DM_TIME = 300;           // durée du match à mort (s)
export const TEAM_COLORS = [0x3d8bff, 0xff4d4d, 0x2ecc71, 0xf1c40f, 0xb36bff];
export const TEAM_NAMES = ['Bleue', 'Rouge', 'Verte', 'Jaune', 'Violette'];

// Niveaux de qualité graphique
export const QUALITY = {
  bas:   { pixel: 1,   shadow: 1024, post: false, ao: false, trees: 120, grass: 0 },
  moyen: { pixel: 1.5, shadow: 2048, post: false, ao: false, trees: 260, grass: 1200 },
  eleve: { pixel: 2,   shadow: 4096, post: true,  ao: true,  trees: 480, grass: 2600 },
};

const SNAP_RATE = 1 / 15, SEND_RATE = 1 / 20;
const EYE = 1.55;
const tmpC = new THREE.Color();
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), tmpV3 = new THREE.Vector3(), tmpV4 = new THREE.Vector3();

// distance le long du rayon jusqu'à une boîte {x0,y0,z0,x1,y1,z1}, ou null
function rayAABB(o, d, b) {
  let t0 = 0, t1 = Infinity;
  for (const [oc, dc, lo, hi] of [[o.x, d.x, b.x0, b.x1], [o.y, d.y, b.y0, b.y1], [o.z, d.z, b.z0, b.z1]]) {
    if (Math.abs(dc) < 1e-9) { if (oc < lo || oc > hi) return null; continue; }
    let ta = (lo - oc) / dc, tb = (hi - oc) / dc;
    if (ta > tb) [ta, tb] = [tb, ta];
    t0 = Math.max(t0, ta); t1 = Math.min(t1, tb);
    if (t0 > t1) return null;
  }
  return t0;
}

// graine d'apparence d'un joueur : tout le nom compte, et chaque machine trouve la même
const lookSeed = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };

export class Game {
  constructor(renderer, hud, input) {
    this.renderer = renderer;
    this.hud = hud;
    this.input = input;
    this.camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.05, 1600);
    this.q = QUALITY.moyen;
    this.running = false;
    this.fx = [];
    this.nadeProj = []; this.smokes = []; this.nadeSeq = 0;
  }

  // opts : {mode:'solo'|'host'|'client', mapKey, seed, players:[{id,name,color,isBot}], myId, net}
  start(opts) {
    this.stop();
    this.opts = opts;
    this.mode = opts.mode;
    this.isHost = opts.mode !== 'client';
    this.net = opts.net;
    this.myId = opts.myId;
    // difficulté des bots (réglée par l'hôte)
    this.botD = BOT_DIFF[opts.diff] || BOT_DIFF.normal;
    // mode de jeu : battle royale, équipes, match à mort (5 min, réapparition)
    this.gameMode = opts.game || 'br';
    this.teamMode = this.gameMode === 'teams';
    this.dm = this.gameMode === 'dm';
    this.zm = this.gameMode === 'zombies';  // zombies : tout le monde ensemble contre des manches de zombies
    this.teamSize = clamp(opts.teamSize || 2, 2, 3);
    this.dmLeft = DM_TIME;
    this.rng = mulberry32(opts.seed ^ 0x9e3779b9);

    // --- scène
    const scene = this.scene = new THREE.Scene();
    const q = this.q;
    // ciel physique + éclairage d'environnement (reflets sur vitres, métal, eau)
    const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 38), THREE.MathUtils.degToRad(35));
    const sky = new Sky();
    sky.scale.setScalar(1400);
    const su = sky.material.uniforms;
    su.turbidity.value = 4; su.rayleigh.value = 1.4; su.mieCoefficient.value = 0.004; su.mieDirectionalG.value = 0.8;
    su.sunPosition.value.copy(sunDir);
    if (!this.pmrem) this.pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    const sky2 = new Sky(); sky2.scale.setScalar(100);
    Object.keys(su).forEach(k => { if (sky2.material.uniforms[k]) sky2.material.uniforms[k].value = su[k].value; });
    envScene.add(sky2);
    envScene.add(new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2).translate(0, -1, 0), new THREE.MeshBasicMaterial({ color: 0x6e705f })));
    this.envRT?.dispose();
    this.envRT = this.pmrem.fromScene(envScene, 0.02);
    scene.environment = this.envRT.texture;
    scene.environmentIntensity = 0.5;
    // ciel visible : le vrai ciel calculé en direct, pour que le soleil puisse se coucher (jour / soir / nuit)
    su.sunPosition.value = sunDir.clone();
    sky.material.fragmentShader = sky.material.fragmentShader
      .replace('uniform float time;', 'uniform float time;\nuniform float skyGain;')
      .replace('gl_FragColor = vec4( texColor, 1.0 );', 'gl_FragColor = vec4( texColor * skyGain, 1.0 );');
    su.skyGain = { value: 0.32 };
    sky.frustumCulled = false; sky.renderOrder = -2;
    this.sky = sky;
    scene.add(sky);
    scene.fog = new THREE.FogExp2(0xc6d5e2, 0.0021);
    const hemi = this.hemi = new THREE.HemisphereLight(0xd8e6ff, 0x6b5a45, 0.75);
    scene.add(hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xfff0d8, 2.3);
    this.map = generateMap(opts.mapKey, opts.seed, q);
    const b = this.map.bounds;
    const span = Math.max(b.maxX - b.minX, b.maxZ - b.minZ) / 2 + 6;
    sun.position.copy(sunDir).multiplyScalar(80);
    sun.castShadow = true;
    sun.shadow.mapSize.set(q.shadow, q.shadow);
    Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 1, far: 200 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.035;
    sun.shadow.radius = 3;
    scene.add(sun);
    scene.add(sun.target);
    this.setupPost();
    scene.add(this.map.group);
    scene.add(this.map.doorGroup);

    // jour / soir / nuit : étoiles, lune, lampe torche (créées tout de suite pour éviter une recompilation en cours de partie)
    this.setupSkyNight(scene, span);
    this.tod = ['jour', 'soir', 'nuit', 'cycle'].includes(opts.tod) ? opts.tod : 'jour';
    this.dayT = { jour: 0, soir: 0.5, nuit: 1, cycle: 0 }[this.tod];
    this.applyTime(this.dayT);

    // flash de bouche (une seule lumière réutilisée)
    this.flashLight = new THREE.PointLight(0xffb347, 0, 4, 2);
    scene.add(this.flashLight);

    // zone (mur lumineux)
    const zr = Math.hypot(b.maxX - b.minX, b.maxZ - b.minZ) / 2 + 2;
    const zoneMat = new THREE.MeshBasicMaterial({ color: 0xb14cff, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false });
    this.zoneMesh = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 30, 64, 1, true), zoneMat);
    this.zoneMesh.position.y = 15;
    scene.add(this.zoneMesh);
    const scaleT = { petite: 0.75, moyenne: 1, grande: 1.3 }[opts.mapKey] || 1;
    const fr = this.map.randomFreePoint(this.rng);
    const h = this.map.house;
    const fc = { x: clamp(fr.x, h.x0 + 2, h.x1 - 2), z: clamp(fr.z, h.z0 + 2, h.z1 - 2) };
    this.zone = {
      cx: 0, cz: 0, r: zr, startR: zr, final: fc, phase: 0, t: 0, shrinking: false,
      phases: [[45, 30, 0.62], [30, 30, 0.36], [25, 25, 0.16], [20, 25, 0.05]].map(([w, s, f]) => [w * scaleT, s * scaleT, f]),
      from: { cx: 0, cz: 0, r: zr }, to: null,
    };

    // --- objets
    this.items = new Map();
    for (const it of this.map.items) this.addItem(it);
    this.nextItemId = this.map.nextItemId;

    // --- entités
    this.ents = new Map();
    this.playersList = opts.players;
    const zsp = this.zm ? this.zSpawnSpots(opts.players.length) : null;
    opts.players.forEach((p, i) => {
      if (zsp) { this.addEntity({ ...p, x: zsp[i].x, z: zsp[i].z }); return; }
      if (this.teamMode) {
        // équipes : les coéquipiers apparaissent ensemble
        const team = Math.floor(i / this.teamSize), k = i % this.teamSize;
        const sp = this.map.spawns[team % this.map.spawns.length];
        this.addEntity({ ...p, team, x: sp.x + (k - (this.teamSize - 1) / 2) * 0.8, z: sp.z + (k % 2) * 0.4 });
        return;
      }
      const sp = this.map.spawns[i % this.map.spawns.length];
      this.addEntity({ ...p, x: sp.x + (i >= this.map.spawns.length ? 0.6 : 0), z: sp.z });
    });
    if (this.dm || this.zm) { this.zone.r = this.zone.startR = this.zone.from.r = 1e4; this.zone.phases = []; }
    this.me = this.ents.get(this.myId);
    this.me.yaw = Math.atan2(this.me.x, this.me.z); // regarde vers la maison
    if (this.zm) this.zInit();
    this.spectate = null;
    // vue à la première personne
    if (this.vm) { this.camera.remove(this.vm.root); this.vm.dispose(); }
    this.vm = new ViewModel(this.me.color);
    this.camera.add(this.vm.root);
    this.camera.rotation.order = 'YXZ';
    scene.add(this.camera);
    this.eyeH = EYE;

    this.state = 'countdown';
    this.countdown = 3.5;
    this.snapT = 0; this.sendT = 0;
    this.kills = 0;
    this.lastHp = 100;
    // statistiques de fin de partie (joueur local)
    this.stats = { dmg: 0, shots: 0, hits: 0, heads: 0, wDmg: {}, t0: 0, tEnd: 0 };
    this.shotN = 0; this.lastHitShot = -1;
    this.recorded = false; this.unlocked = [];
    this.camDist = 2.6;
    this.shake = 0;
    this.hud.reset(this);
    this.hud.buildMinimap(this.map);
    this.hud.tutoStart(this);
    this.running = true;
    this.input.enabled = true;
  }

  setupPost() {
    this.composer?.dispose?.();
    this.composer = null;
    if (!this.q.post) return;
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    const c = new EffectComposer(this.renderer, rt);
    c.addPass(new RenderPass(this.scene, this.camera));
    if (this.q.ao) {
      const ao = new GTAOPass(this.scene, this.camera, size.x, size.y);
      ao.updateGtaoMaterial({ radius: 0.5, distanceExponent: 1, thickness: 1, scale: 1 });
      ao.blendIntensity = 0.85;
      c.addPass(ao);
    }
    c.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.22, 0.35, 3.0));
    c.addPass(new OutputPass());
    this.composer = c;
  }

  resize() {
    if (this.composer) {
      const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
      this.composer.setSize(innerWidth, innerHeight);
      this.composer.setPixelRatio?.(this.renderer.getPixelRatio());
      void size;
    }
  }

  stop() {
    this.running = false;
    this.input.enabled = false;
    if (this.scene) {
      this.scene.traverse(o => { if (o.geometry && !o.geometry.userData?.shared) o.geometry.dispose?.(); });
      this.scene = null;
    }
    this.fx = [];
    this.nadeProj = []; this.smokes = []; this.nadeSeq = 0;
  }

  // ---------------------------------------------------------------- entités
  addEntity(p) {
    const char = p.isZ ? new ZombieChar(p.variant || 0) : new Character(p.color, lookSeed(p.id + p.name), p.hat ?? -1);
    this.scene.add(char.root);
    const e = {
      id: p.id, name: String(p.name).replace(/[<>&"']/g, ''), color: p.color, isBot: !!p.isBot,
      x: p.x, y: 0, z: p.z, vy: 0, yaw: Math.random() * Math.PI * 2, pitch: 0,
      team: p.team ?? null, isZ: !!p.isZ, variant: p.variant || 0,
      hp: 100, alive: true, crouch: false, onGround: true, speed: 0, moveAngle: 0, weapon: null, kills: 0,
      char, tx: p.x, ty: 0, tz: p.z, tyaw: 0,
      inv: { slots: [null, null], cur: 0, reloadT: 0, fireCd: 0, nades: { frag: 0, impact: 0, smoke: 0 }, nadeSel: 'frag', nadeCd: 0 },
    };
    if (p.id !== this.myId && !p.isZ) {
      const mate = this.teamMode && e.team === this.myTeam();
      e.tag = nameTag((mate ? '🤝 ' : '') + p.name, this.teamMode ? TEAM_COLORS[e.team % TEAM_COLORS.length] : p.color);
      // coéquipier : son nom se voit à travers les murs
      if (mate) { e.tag.material.depthTest = false; e.tag.renderOrder = 10; }
      char.root.add(e.tag);
    }
    if (e.isBot) e.brain = { path: null, pathT: 0, target: null, seeT: 0, reactT: 0, strafe: 1, strafeT: 0, goal: null, stuckT: 0, lx: e.x, lz: e.z, scanT: Math.random() * 0.3, aimErr: 0, nadeCd: 3 + Math.random() * 5, smokeCd: 0 };
    this.ents.set(p.id, e);
    return e;
  }

  removeEntity(id) {
    const e = this.ents.get(id);
    if (!e) return;
    e.char.dispose();
    this.ents.delete(id);
  }

  // adversaire ? (en mode équipes, les coéquipiers ne sont pas des cibles)
  myTeam() { const i = this.playersList?.findIndex(p => p.id === this.myId) ?? -1; return this.teamMode && i >= 0 ? Math.floor(i / this.teamSize) : null; }
  isFoe(a, b) { return a !== b && (this.zm ? !!a.isZ !== !!b.isZ : !(this.teamMode && a.team != null && a.team === b.team)); }

  aliveCount() { let n = 0; for (const e of this.ents.values()) if (e.alive) n++; return n; }

  // ---------------------------------------------------------------- objets
  addItem(it) {
    const mesh = it.kind === 'zst' ? stationModel(it.st, this.opts.players.length <= 1) : it.kind === 'zpow' ? powerupModel(it.pow) : pickupModel(it);
    mesh.position.set(it.x, 0.02, it.z);
    if (it.kind === 'crate' || it.kind === 'zst') mesh.position.y = 0;
    if (it.kind === 'zst') mesh.rotation.y = it.rot || 0;
    this.scene.add(mesh);
    const rec = { ...it, mesh, born: performance.now() };
    // point d'accès devant la caisse (pour les bots)
    if (it.kind === 'crate') { rec.ax = it.x + (it.fx || 0) * 0.85; rec.az = it.z + (it.fz || 0) * 0.85; }
    this.items.set(it.id, rec);
  }
  removeItem(id) {
    const it = this.items.get(id);
    if (!it) return;
    this.items.delete(id);
    if (it.kind === 'crate') {
      // la caisse reste en place (elle sert de couvert) : on l'ouvre
      for (const gm of it.mesh.userData.glow || []) gm.visible = false;
      (this.openCrates ||= []).push({ mesh: it.mesh, t: 0 });
      const [pan, d] = this.panAt(it.x, it.z);
      sfx.crate(Math.max(0, 1 - d / 25), pan);
      return;
    }
    this.scene.remove(it.mesh);
  }
  spawnItem(data) { // hôte uniquement
    const it = { id: this.nextItemId++, ...data };
    this.addItem(it);
    this.broadcast({ t: 'item', it: { id: it.id, kind: it.kind, weapon: it.weapon, rar: it.rar, nade: it.nade, n: it.n, mag: it.mag, reserve: it.reserve, ap: it.ap, att: it.att, pow: it.pow, x: it.x, z: it.z } });
  }

  nearestItem(e, maxD = 1.7) {
    let best = null, bd = maxD * maxD;
    for (const it of this.items.values()) {
      if (it.pending) continue;
      const d = (it.x - e.x) ** 2 + (it.z - e.z) ** 2;
      if (d < bd) { bd = d; best = it; }
    }
    return best;
  }

  // demande de ramassage (par le joueur local ou un bot)
  requestPickup(e, it) {
    // accessoire : seulement s'il va sur une de nos armes
    if (it.kind === 'att' && this.attSlot(e, it.att) < 0) {
      if (e === this.me && performance.now() - (this.attWarnT || 0) > 1500) { this.attWarnT = performance.now(); this.hud.toast(`<span style="color:#ffb3b3">${ATTS[it.att].name} : aucune de tes armes ne peut l'accueillir</span>`); }
      return;
    }
    if (this.isHost) this.hostPickup(e.id, it.id);
    else { it.pending = true; setTimeout(() => { it.pending = false; }, 800); this.net.send({ t: 'pick', id: it.id }); }
  }
  hostPickup(entId, itemId) {
    const e = this.ents.get(entId), it = this.items.get(itemId);
    if (!e || !it || !e.alive) return;
    if ((it.x - e.x) ** 2 + (it.z - e.z) ** 2 > 3.5 * 3.5) return;
    if (it.kind === 'zst') return this.zBuy(e, it);
    if (it.kind === 'zpow') return this.zTakePow(e, it);
    const H = HEALS[it.kind];
    if (H) { if (H.over) { e.healT = H.over; e.healRate = H.hp / H.over; } else e.hp = Math.min(100, e.hp + H.hp); }
    if (it.kind === 'armor') e.ar = Math.max(e.ar || 0, it.ap ?? ARMOR_PTS[it.rar || 0]);
    if (it.kind === 'att' && e.isBot && this.attSlot(e, it.att) < 0) return;
    const data = { kind: it.kind, weapon: it.weapon, rar: it.rar, nade: it.nade, n: it.n, mag: it.mag, reserve: it.reserve, ap: it.ap, att: it.att };
    this.removeItem(itemId);
    this.broadcast({ t: 'take', id: itemId, by: entId, d: data });
    if (it.kind === 'crate') {
      // les deux armes sortent de la caisse, posées devant elle
      const fx = it.fx || 0, fz = it.fz || 0, sx = -fz, sz = fx;
      // tirage au sort au moment de l'ouverture : arme ET rareté au hasard
      for (let i = 0; i < 2; i++) {
        const roll = rollWeapon(), s = i ? 0.38 : -0.38;
        this.spawnItem({ kind: 'weapon', weapon: roll.weapon, rar: roll.rar, x: it.x + fx * 0.78 + sx * s, z: it.z + fz * 0.78 + sz * s });
      }
      // bonus : des grenades dans 60 % des caisses (seule source de grenades)
      if (Math.random() < 0.6) this.spawnItem({ kind: 'nade', nade: rollNade(), n: 2, x: it.x + fx * 1.25, z: it.z + fz * 1.25 });
      // et un gilet pare-balles dans 35 % des caisses (rareté au hasard)
      if (Math.random() < 0.35) this.spawnItem({ kind: 'armor', rar: rollRarity(), x: it.x + fx * 1.2 + sx * 0.7, z: it.z + fz * 1.2 + sz * 0.7 });
      // et un accessoire dans 45 % des caisses : silencieux, lunette ou chargeur XL
      if (Math.random() < 0.45) this.spawnItem({ kind: 'att', att: rollAtt(), x: it.x + fx * 1.2 - sx * 0.7, z: it.z + fz * 1.2 - sz * 0.7 });
    }
    this.applyTake(entId, data);
  }
  // appliqué par le "propriétaire" de l'entité (joueur local ou bot sur l'hôte)
  applyTake(entId, d) {
    const e = this.ents.get(entId);
    if (!e) return;
    const owner = entId === this.myId || (this.isHost && e.isBot);
    if (!owner) return;
    const inv = e.inv;
    if (d.kind === 'weapon') {
      const rar = d.rar || 0, w = wstats(d.weapon, rar);
      const att = d.att && typeof d.att === 'object' ? { ...d.att } : undefined;
      const slot = { key: d.weapon, rar, mag: d.mag ?? w.mag, reserve: d.reserve ?? w.reserve, att };
      let idx = this.zm ? inv.slots.findIndex(s => s && s.key === d.weapon) : -1;
      if (idx < 0) idx = inv.slots.findIndex(s => !s);
      if (idx < 0 && this.zm) idx = e.isBot ? (wscore(inv.slots[0].key, inv.slots[0].rar) <= wscore(inv.slots[1].key, inv.slots[1].rar) ? 0 : 1) : inv.cur;
      if (idx < 0) {
        idx = inv.cur;
        // un bot remplace son arme la plus faible
        if (e.isBot) idx = wscore(inv.slots[0].key, inv.slots[0].rar) <= wscore(inv.slots[1].key, inv.slots[1].rar) ? 0 : 1;
        const old = inv.slots[idx];
        this.dropWeapon(e, old);
      }
      inv.slots[idx] = slot;
      inv.cur = idx;
      inv.reloadT = 0;
      inv.fireCd = 0.25;
      if (e === this.me) { const R = RARITIES[rar]; sfx.weapon(); if (rar >= 2) sfx.rare(rar); this.hud.toast(`${w.name} <b style="color:${R.css}">${R.name}</b> ramassé`); }
    } else if (d.kind === 'ammo') {
      for (const s of inv.slots) if (s && !WEAPONS[s.key].melee) s.reserve += wstats(s.key, s.rar, s.att).mag * 2;
      if (e === this.me) { sfx.ammo(); this.hud.toast('Munitions +'); }
    } else if (HEALS[d.kind]) {
      if (e === this.me) {
        const H = HEALS[d.kind];
        d.kind === 'bandage' ? sfx.bandage() : sfx.medkit();
        this.hud.toast(H.over ? `${H.name} : +${H.hp} PV en ${H.over} s` : `${H.name} : +${H.hp} PV`);
      }
      return;
    } else if (d.kind === 'armor') {
      if (e === this.me) {
        const R = RARITIES[d.rar || 0];
        sfx.armor();
        this.hud.toast(`Gilet <b style="color:${R.css}">${R.name}</b> : ${d.ap ?? ARMOR_PTS[d.rar || 0]} d'armure`);
      }
      return;
    } else if (d.kind === 'nade') {
      const N = NADES[d.nade];
      if (N) {
        inv.nades[d.nade] = Math.min(N.max, inv.nades[d.nade] + (d.n || 1));
        if (!inv.nades[inv.nadeSel]) inv.nadeSel = d.nade;
        if (e === this.me) { sfx.pickup(); this.hud.toast(`<b style="color:${N.css}">${N.name}</b> ×${d.n || 1}`); }
      }
      return;
    } else if (d.kind === 'crate') {
      if (e === this.me) this.hud.toast('Caisse ouverte : 2 armes !');
      return;
    } else if (d.kind === 'zammo' || d.kind === 'zmax' || d.kind === 'zup') {
      // zombies : munitions d'une arme au mur, munitions max, arme forgée
      let n = 0;
      const up = d.kind === 'zup' ? (inv.slots[inv.cur]?.key === d.key ? inv.cur : inv.slots.findIndex(x => x && x.key === d.key)) : -1;
      inv.slots.forEach((s, i) => {
        if (!s || WEAPONS[s.key].melee) return;
        if (d.kind === 'zammo' && s.key !== d.key) return;
        if (d.kind === 'zup') { if (i !== up) return; s.rar = 3; s.pap = 1; }
        const w = wstats(s.key, s.rar, s.att);
        s.mag = w.mag; s.reserve = w.reserve * (s.pap ? 2 : 1); n++;
      });
      if (e === this.me && n) {
        if (d.kind === 'zup') { sfx.rare(3); this.hud.toast(`⚒️ <b style="color:${RARITIES[3].css}">${WEAPONS[d.key].name} ★</b> forgée : Mythique, +60 % de dégâts !`); this.hud.lastSlots = null; }
        else { sfx.ammo(); this.hud.toast(d.kind === 'zmax' ? '🎒 Munitions au maximum !' : 'Munitions rechargées'); }
      }
      if (d.kind !== 'zup') return;
    } else if (d.kind === 'att') {
      const i = this.attSlot(e, d.att);
      if (i < 0) return;
      const s = inv.slots[i];
      s.att = { ...(s.att || {}), [d.att]: 1 };
      if (e === this.me) { const A = ATTS[d.att]; sfx.weapon(); this.hud.toast(`<b style="color:${A.css}">${A.icon} ${A.name}</b> sur ${WEAPONS[s.key].name} : ${A.desc}`); this.hud.lastSlots = null; }
    }
    this.syncWeaponVisual(e);
  }
  dropWeapon(e, slot) {
    if (!slot) return;
    const a = this.rng() * Math.PI * 2;
    const data = { kind: 'weapon', weapon: slot.key, rar: slot.rar || 0, mag: slot.mag, reserve: slot.reserve, att: slot.att, x: e.x + Math.cos(a) * 0.9, z: e.z + Math.sin(a) * 0.9 };
    if (this.isHost) this.spawnItem(data);
    else this.net.send({ t: 'drop', d: data });
  }
  // emplacement qui peut recevoir l'accessoire a (arme en main d'abord), ou -1
  attSlot(e, a) {
    const inv = e.inv, order = [inv.cur, 1 - inv.cur];
    for (const i of order) { const s = inv.slots[i]; if (s && attOk(s.key, a) && !s.att?.[a]) return i; }
    return -1;
  }
  // caractéristiques de l'arme en main (avec accessoires)
  curStats(e) { const s = e.inv?.slots[e.inv.cur]; return s ? wstats(s.key, s.rar, s.att) : null; }
  syncWeaponVisual(e) {
    const s = e.inv.slots[e.inv.cur];
    e.weapon = s ? s.key : null;
    e.wr = s ? s.rar || 0 : 0;
    e.char.setWeapon(e.weapon, e.wr);
  }

  // ---------------------------------------------------------------- réseau
  broadcast(msg) { if (this.mode === 'host') this.net.broadcast(msg); }

  onNet(from, m) { // messages reçus (hôte : from = id du client ; client : from = 'host')
    if (!this.running) return;
    if (this.isHost) {
      const e = this.ents.get(from);
      if (!e) return;
      switch (m.t) {
        case 'st':
          if (!e.alive) break;
          e.tx = m.x; e.ty = m.y; e.tz = m.z; e.tyaw = m.yaw; e.pitch = m.pitch; e.crouch = m.c; e.weapon = m.w; e.wr = m.wr || 0;
          e.speed = m.s; e.moveAngle = m.ma; e.onGround = m.g; e.invKeys = m.inv; e.nadesR = m.nd;
          if (this.zm) { e.rv = typeof m.rv === 'string' ? m.rv : null; e.wpap = !!m.wp; if (e.down) e.crouch = true; }
          e.char.setWeapon(m.w, e.wr);
          break;
        case 'hit': this.applyDamage(from, m.target, m.dmg, m.head, m.w); break;
        case 'fx': this.showShotFx(from, m); this.broadcast({ ...m, from }); break;
        case 'glass': this.breakWindow(m.i, true, m.d ? new THREE.Vector3(...m.d) : null); this.broadcast(m); break;
        case 'nade': if (m.by === from) { this.spawnNadeProj(m, false); this.broadcast(m); } break;
        case 'pick': this.hostPickup(from, m.id); break;
        case 'door': this.hostDoor(from, m.id, m.a); break;
        case 'ddmg': this.doorDamage(m.id, +m.dmg || 0); break;
        case 'drop': this.spawnItem(m.d); break;
        case 'rl': if (WEAPONS[m.k]) { this.remoteReload(e, m.k, m.r); this.broadcast({ t: 'rl', id: from, k: m.k, r: m.r }); } break;
      }
    } else {
      if (this.zm && this.zOnNet(m)) return;
      switch (m.t) {
        case 'snap': this.applySnap(m); break;
        case 'fx': if (m.from !== this.myId) this.showShotFx(m.from, m); break;
        case 'nade': if (m.by !== this.myId) this.spawnNadeProj(m, false); break;
        case 'glass': this.breakWindow(m.i, true, m.d ? new THREE.Vector3(...m.d) : null); break;
        case 'door': this.setDoor(m.id, m.o, m.b, m.by); break;
        case 'take': this.removeItem(m.id); this.applyTake(m.by, m.d); break;
        case 'item': this.addItem(m.it); break;
        case 'kill': this.onKill(m); break;
        case 'dmg': if (m.target === this.myId) this.onHurt(m); break;
        case 'leave': this.removeEntity(m.id); break;
        case 'end': if (this.zm && m.zw) this.zw.wave = m.zw; this.endGame(m.winner, m.team ?? null); break;
        case 'respawn': this.applyRespawn(m); break;
        case 'go': this.state = 'play'; this.countdown = 0; break;
        case 'rl': if (m.id !== this.myId && WEAPONS[m.k]) this.remoteReload(this.ents.get(m.id), m.k, m.r); break;
      }
    }
  }

  playerLeft(id) { // hôte
    const e = this.ents.get(id);
    if (!e) return;
    if (e.alive) { e.alive = false; this.hud.feed(`${e.name} a quitté la partie`); }
    this.removeEntity(id);
    this.broadcast({ t: 'leave', id });
  }

  applySnap(m) {
    const seen = this.zm ? new Set() : null;
    for (const s of m.e) {
      const [id, x, y, z, yaw, pitch, hp, alive, crouch, w, speed, ma, kills, og] = s;
      let e = this.ents.get(id);
      // zombies : créés à la volée quand ils apparaissent dans l'état envoyé par l'hôte
      if (!e && this.zm && s[18] > 0 && alive) {
        e = this.addEntity({ id, name: 'Zombie', color: 0x55603f, isBot: true, isZ: true, variant: s[18] - 1, x, z });
        e.riseT = s[20] / 100 * 1.3; e.yaw = e.tyaw = yaw;
      }
      if (!e) continue;
      if (seen) {
        seen.add(id);
        if (e.isZ) { if (kills !== e.atkN && e.atkN !== undefined) { e.char.recoil = 1; this.zSwipeFx(e); } e.atkN = kills; }
        else { e.down = !!s[16]; e.perks = s[19] || ''; e.maxHp = e.perks.includes('cu') ? 250 : 100; e.revP = s[20] || 0; e.bleedT = s[21] || 0;
          if (e === this.me && s[17] > (e.pts ?? s[17])) this.zStats.earned += s[17] - e.pts;
          e.pts = s[17]; }
      }
      if (!e.isZ) e.kills = kills;
      e.ar = s[15] || 0;
      if (id === this.myId) {
        if (this.zm) { if (e.down && !e.wasDown) { e.crouch = true; this.myRevive = null; } if (!e.down && e.wasDown) e.crouch = false; e.wasDown = e.down; }
        if (hp < e.hp - 0.5) { /* les dégâts sont signalés par 'dmg' */ }
        if (hp > e.hp + 1 && e.alive) { /* soin */ }
        e.hp = hp;
        if (e.alive && !alive) e.alive = false;
        continue;
      }
      e.tx = x; e.ty = y; e.tz = z; e.tyaw = yaw; e.pitch = pitch; e.hp = hp;
      e.alive = alive; e.crouch = crouch; e.speed = speed; e.moveAngle = ma; e.onGround = og;
      const wr = s[14] || 0;
      if (w !== e.weapon || wr !== e.wr) { e.weapon = w; e.wr = wr; e.char.setWeapon(w, wr); }
    }
    if (seen) {
      for (const e of [...this.ents.values()]) if (e.isZ && !seen.has(e.id)) this.removeEntity(e.id);
      if (m.zw) Object.assign(this.zw, { wave: m.zw[0], left: m.zw[1], instaT: m.zw[2], x2T: m.zw[3], breakT: m.zw[4] });
    }
    const z = m.z;
    Object.assign(this.zone, { cx: z[0], cz: z[1], r: z[2], left: z[3], shrinking: !!z[4], phase: z[5] });
    if (this.state === 'countdown' && m.st === 'play') this.state = 'play';
  }

  makeSnap() {
    const e = [];
    for (const x of this.ents.values()) {
      const r = [x.id, +x.x.toFixed(2), +x.y.toFixed(2), +x.z.toFixed(2), +x.yaw.toFixed(3), +x.pitch.toFixed(3), Math.round(x.hp), x.alive, x.crouch, x.weapon, +x.speed.toFixed(1), +x.moveAngle.toFixed(2), x.isZ ? x.atkN || 0 : x.kills, x.onGround, x.wr || 0, Math.round(x.ar || 0)];
      // zombies : à terre, points, type de zombie, atouts, réanimation (%) ou sortie de terre, secondes avant de succomber
      if (this.zm) r.push(x.down ? 1 : 0, Math.round(x.pts || 0), x.isZ ? (x.variant || 0) + 1 : 0, x.perks || '', x.isZ ? Math.round(Math.max(0, x.riseT || 0) / 1.3 * 100) : Math.round(100 * (x.revT || 0) / 4), Math.ceil(x.selfRev > 0 ? 0 : x.bleedT || 0));
      e.push(r);
    }
    const z = this.zone, W = this.zw;
    return { t: 'snap', e, z: [+z.cx.toFixed(2), +z.cz.toFixed(2), +z.r.toFixed(2), Math.ceil(z.left || 0), z.shrinking ? 1 : 0, z.phase], st: this.state, ...(W && this.zm ? { zw: [W.wave, W.left, Math.ceil(W.instaT), Math.ceil(W.x2T), Math.ceil(W.breakT)] } : {}) };
  }

  // ---------------------------------------------------------------- dégâts
  applyDamage(attackerId, targetId, dmg, head, weaponKey) { // hôte
    if (this.zm) return this.zApplyDamage(attackerId, targetId, dmg, head, weaponKey);
    const t = this.ents.get(targetId), a = this.ents.get(attackerId);
    if (!t || !t.alive || this.state !== 'play') return;
    if (a && !a.alive && attackerId !== targetId && !NADES[weaponKey]) return;
    if (this.teamMode && a && a !== t && a.team === t.team && weaponKey !== 'zone') return; // pas de tir ami
    if (t.spawnProt > 0 && a !== t) return;    // protection juste après une réapparition
    dmg = clamp(dmg, 0, 200);
    if (a && a.isBot && !t.isBot) dmg *= this.botD.dmg; // les bots font un peu moins mal aux humains (selon la difficulté)
    // le gilet pare-balles encaisse d'abord (la zone le traverse)
    if (weaponKey !== 'zone' && t.ar > 0) { const ab = Math.min(t.ar, dmg); t.ar -= ab; dmg -= ab; }
    t.hp -= dmg;
    const msg = { t: 'dmg', target: targetId, from: attackerId, dmg, ax: a?.x, az: a?.z };
    if (targetId === this.myId) this.onHurt(msg);
    else if (this.mode === 'host' && !t.isBot) this.net.send(targetId, msg);
    if (t.isBot && a && attackerId !== targetId) { t.brain.target = attackerId; t.brain.lastSeen = { x: a.x, z: a.z }; t.brain.reactT = Math.min(t.brain.reactT, 0.3); }
    if (t.hp <= 0) {
      t.hp = 0; t.alive = false;
      if (a && a !== t) a.kills++;
      const place = this.aliveCount() + 1;
      const attOf = (str) => str ? Object.fromEntries([...str].map(c => [{ s: 'sil', l: 'scope', m: 'mag' }[c], 1]).filter(([k]) => k)) : undefined;
      const keys = t.isBot || t === this.me ? t.inv.slots.filter(Boolean).map(s => [s.key, s.rar || 0, s.att]) : (t.invKeys || []).map(k => Array.isArray(k) ? [k[0], k[1] || 0, attOf(k[2])] : [k, 0]);
      const kmsg = { t: 'kill', killer: attackerId, victim: targetId, w: weaponKey, place, wr: a && a.weapon === weaponKey ? a.wr || 0 : 0, hs: head ? 1 : 0 };
      t.healT = 0;
      if (t.ar > 0) this.spawnItem({ kind: 'armor', rar: ARMOR_PTS.findIndex(p => p >= t.ar), ap: Math.round(t.ar), x: t.x + 0.6, z: t.z - 0.6 });
      t.ar = 0;
      this.broadcast(kmsg);
      this.onKill(kmsg);
      // butin
      keys.forEach(([k, rr, at], i) => this.spawnItem({ kind: 'weapon', weapon: k, rar: rr, att: at, x: t.x + (i ? 0.7 : -0.7), z: t.z + 0.3 }));
      this.spawnItem({ kind: 'med', x: t.x, z: t.z - 0.6 });
      const nd = t.isBot || t === this.me ? NADE_KEYS.map(k => t.inv.nades[k]) : (t.nadesR || []);
      NADE_KEYS.forEach((k, i) => { if (nd[i] > 0) this.spawnItem({ kind: 'nade', nade: k, n: nd[i], x: t.x + (i - 1) * 0.55, z: t.z + 0.9 }); });
      if (t.isBot || t === this.me) { t.inv.slots = [null, null]; for (const k of NADE_KEYS) t.inv.nades[k] = 0; }
      if (this.dm) t.respawnT = 3;
      this.checkEnd();
    }
  }

  onHurt(m) {
    if (m.dmg > 0) {
      sfx.hurt();
      this.hud.damage(m.ax !== undefined ? Math.atan2(m.ax - this.me.x, m.az - this.me.z) : null, this.me.yaw);
      if (m.ax !== undefined && m.from !== this.myId) {
        const me = this.me, dx = m.ax - me.x, dz = m.az - me.z;
        if (Math.hypot(dx, dz) > 1) this.hud.sound(Math.atan2(dx * Math.cos(me.yaw) - dz * Math.sin(me.yaw), -dx * Math.sin(me.yaw) - dz * Math.cos(me.yaw)), 'hurt', 1);
      }
      this.shake = Math.min(0.4, this.shake + 0.12);
    }
  }

  onKill(m) {
    const k = this.ents.get(m.killer), v = this.ents.get(m.victim);
    if (this.zm) {
      if (v) { v.alive = false; v.hp = 0; v.down = false; }
      if (v && !this.skipRender) { const [pan, d] = this.panAt(v.x, v.z); if (d < 30) sfx.fall((v.isZ ? 0.6 : 1) * (1 - d / 30), pan, d / 40); }
      if (v?.isZ) { if (m.killer === this.myId) this.kills++; return; }
      this.hud.feed(`<span style="color:#ff6b6b">💀 ${v?.name || '?'} a succombé</span>`);
      if (v === this.me) {
        this.stats.tEnd = 0;
        this.me.inv.slots = [null, null];
        this.syncWeaponVisual(this.me);
        this.spectate = null; this.myRevive = null;
        this.hud.centerMsg('Tu as succombé… Tu reviendras à la prochaine manche si tes alliés tiennent bon', 4000);
      }
      return;
    }
    const wn = m.w ? (WEAPONS[m.w]?.name || NADES[m.w]?.name || 'poings') : 'la zone';
    if (v) { v.alive = false; v.hp = 0; }
    if (m.killer === m.victim || !k) this.hud.feed(`💀 ${v?.name || '?'} a été éliminé par ${m.w === 'zone' ? 'la zone' : wn}`);
    else {
      const wc = WEAPONS[m.w] ? RARITIES[m.wr || 0].css : NADES[m.w] ? NADES[m.w].css : '#ddd';
      const col = (x) => `<b style="color:#${new THREE.Color(x.color).getHexString()}">${x.name}</b>`;
      this.hud.feed(`${col(k)} ${NADES[m.w] ? '💥' : WEAPONS[m.w]?.melee || !m.w ? '🔪' : '🔫'} ${v ? col(v) : '?'} <small style="color:${wc}">${wn}</small>${m.hs ? ' <span title="Tir à la tête">🎯</span>' : ''}`);
    }
    if (v && !this.skipRender) { const [pan, d] = this.panAt(v.x, v.z); if (d < 30) sfx.fall(1 - d / 30, pan, d / 40); }
    if (m.killer === this.myId && m.victim !== this.myId) { sfx.kill(); this.kills++; this.hud.centerMsg(`Éliminé : ${v?.name}`, 1500); }
    if (m.victim === this.myId) {
      if (!this.dm) this.stats.tEnd ||= performance.now();
      this.me.inv.slots = [null, null];
      this.syncWeaponVisual(this.me);
      this.myPlace = m.place;
      this.killerName = k && k !== v ? k.name : 'la zone';
      this.spectate = k && k !== v ? k.id : null;
      if (this.dm) { this.hud.centerMsg('Éliminé ! Réapparition dans 3 s…', 2800); return; }
      this.hud.centerMsg(`Tu es éliminé ! #${m.place}`, 3000);
      if (!this.teamMode) this.recordRound(false);
      const teamLeft = this.teamMode && [...this.ents.values()].some(e => e.alive && e.team === this.me.team);
      setTimeout(() => {
        if (this.running && this.state === 'play') this.hud.showDeath(this.myPlace, this.killerName, this.kills, this.mode, this.statLines(), teamLeft);
      }, 2600);
    }
  }

  checkEnd() { // hôte
    if (this.state !== 'play' || this.ents.size < 2 || this.dm || this.zm) return;
    const alive = [...this.ents.values()].filter(e => e.alive);
    if (this.teamMode) {
      const teams = new Set(alive.map(e => e.team));
      if (teams.size <= 1) {
        const w = alive[0]?.id ?? null, team = alive[0]?.team ?? null;
        this.broadcast({ t: 'end', winner: w, team });
        setTimeout(() => this.endGame(w, team), 50);
      }
      return;
    }
    if (alive.length <= 1) {
      const w = alive[0]?.id ?? null;
      this.broadcast({ t: 'end', winner: w });
      setTimeout(() => this.endGame(w), 50);
    }
  }

  endGame(winnerId, team = null) {
    if (this.state === 'end') return;
    this.state = 'end';
    const w = this.ents.get(winnerId);
    let win = winnerId === this.myId, title = null, text = null;
    if (this.teamMode) {
      win = team != null && team === this.me.team;
      const tn = team != null ? 'L\'équipe ' + TEAM_NAMES[team % TEAM_NAMES.length] : 'Personne';
      title = win ? '🏆 VICTOIRE D\'ÉQUIPE !' : 'Fin de la partie';
      text = win ? 'Ton équipe est la dernière en vie !' : `${tn} gagne la partie.`;
    } else if (this.zm) {
      win = false;
      const w = this.zw.wave, best = +(localStorage.getItem('mr_zbest') || 0);
      if (w > best) localStorage.setItem('mr_zbest', w);
      title = '🧟 PARTIE TERMINÉE';
      text = `${this.zSolo() ? 'Tu as' : 'Vous avez'} tenu jusqu'à la manche ${w}.${w > best && best ? ' Nouveau record !' : best ? ` Record : manche ${Math.max(best, w)}.` : ''} Zombies tués : ${this.kills}.`;
      this.hud.centerMsg('🧟 PARTIE TERMINÉE 🧟', 4000);
    } else if (this.dm) {
      // classement aux éliminations
      const kk = (e) => e === this.me ? Math.max(this.kills, e.kills || 0) : (e.kills || 0);
      for (const e of this.ents.values()) e.kills = kk(e);
      const rank = [...this.ents.values()].sort((a, b) => b.kills - a.kills);
      win = rank[0] === this.me || (rank[0] && rank[0].kills === this.me.kills && this.me.kills > 0);
      const place = rank.findIndex(e => e === this.me) + 1;
      title = win ? '🏆 TU GAGNES LE MATCH À MORT !' : 'Fin du match à mort';
      text = `Vainqueur : ${rank[0]?.name || '?'} (${rank[0]?.kills || 0} élim.). Ta place : #${place}. ` + rank.slice(0, 5).map((e, i) => `${i + 1}. ${e.name} ${e.kills}`).join(' · ');
    }
    this.stats.tEnd ||= performance.now();
    this.recordRound(win);
    setTimeout(() => {
      if (!this.running) return;
      if (win) sfx.kill();
      if (title) this.hud.showEnd(win, null, this.kills, this.mode, 0, this.statLines(), title, text);
      else if (win) this.hud.showEnd(true, null, this.kills, this.mode, 0, this.statLines());
      else this.hud.showEnd(false, w?.name, this.kills, this.mode, this.myPlace, this.statLines());
    }, 1200);
    if (win) this.hud.centerMsg(this.teamMode ? '🏆 VICTOIRE D\'ÉQUIPE ! 🏆' : this.dm ? '🏆 MEILLEUR SCORE ! 🏆' : '🏆 VICTOIRE ROYALE ! 🏆', 4000);
  }

  // match à mort : réapparition (hôte), loin des adversaires, avec une arme au hasard
  hostRespawn(e) {
    let best = null, bd = -1;
    for (const sp of this.map.spawns) {
      let d = 1e9;
      for (const o of this.ents.values()) if (o.alive && o !== e) d = Math.min(d, (o.x - sp.x) ** 2 + (o.z - sp.z) ** 2);
      d += Math.random() * 20;
      if (d > bd) { bd = d; best = sp; }
    }
    const roll = rollWeapon();
    const m = { t: 'respawn', id: e.id, x: best.x, z: best.z, w: [roll.weapon, Math.min(roll.rar, 1)] };
    this.broadcast(m);
    this.applyRespawn(m);
  }
  applyRespawn(m) {
    const e = this.ents.get(m.id);
    if (!e) return;
    Object.assign(e, { alive: true, hp: 100, ar: 0, healT: 0, respawnT: 0, spawnProt: 1.5, x: m.x, z: m.z, y: 0, tx: m.x, tz: m.z, ty: 0, vy: 0 });
    if (this.zm) Object.assign(e, { down: false, crouch: false, perks: '', maxHp: 100, revT: 0, selfRev: 0, wasDown: false });
    if (e.isBot) Object.assign(e.brain, { target: null, path: null, goal: null, lastSeen: null, reactT: 0.5 });
    if (e === this.me || (this.isHost && e.isBot)) {
      const w = wstats(m.w[0], m.w[1]);
      e.inv.slots = [{ key: m.w[0], rar: m.w[1], mag: w.mag, reserve: w.reserve }, null];
      e.inv.cur = 0; e.inv.reloadT = 0; e.inv.fireCd = 0.3;
      this.syncWeaponVisual(e);
    }
    if (e === this.me) { this.spectate = null; this.hud.centerMsg(this.zm ? 'De retour ! Rejoins tes alliés' : 'De retour au combat !', 1500); }
  }

  // ---------------------------------------------------------------- tir
  // e : tireur ; dir : direction de visée (Vector3 normalisé) ; origin : point de départ du rayon de visée
  fire(e, origin, dir, minT = 0) {
    const inv = e.inv;
    const slot = inv.slots[inv.cur];
    const w = slot ? wstats(slot.key, slot.rar, slot.att) : FIST;
    if (inv.fireCd > 0 || inv.reloadT > 0) return false;
    if (slot && slot.mag <= 0) {
      if (e === this.me) sfx.empty();
      this.startReload(e);
      inv.fireCd = 0.3;
      return false;
    }
    // zombies : atout Double détente (cadence + dégâts) et arme forgée (+60 %)
    const zk = this.zm ? (hasPerk(e, 'rafale') ? 1.35 : 1) * (slot?.pap ? 1.6 : 1) : 1;
    inv.fireCd = w.rate * (this.zm && hasPerk(e, 'rafale') ? 0.75 : 1);
    if (slot) slot.mag--;
    if (e === this.me) { this.shotN++; if (!w.melee) this.stats.shots++; }
    if (w.cycle && slot.mag > 0) e.cycleT = Math.min(0.32, w.rate * 0.3);
    e.char.recoil = 1;
    const isMe = e === this.me;
    if (isMe && this.vm) this.vm.fire();
    const chest = { x: e.x, y: e.y + (e.crouch ? 1.0 : 1.35), z: e.z };

    if (w.melee) {
      const sv = isMe ? 0.75 : this.volAt(e) * 0.8;
      if (!playFx(w.swing, sv * (slot ? 1 : 0.6))) slot ? playSwing(sv) : playShot('punch', sv);
      for (const t of this.ents.values()) {
        if (t === e || !t.alive || !this.isFoe(e, t)) continue;
        const dx = t.x - e.x, dz = t.z - e.z, d = Math.hypot(dx, dz);
        if (d > w.range) continue;
        const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw);
        if ((dx * fx + dz * fz) / (d || 1) < 0.5) continue;
        if (!playFx(w.hitSfx, isMe ? 0.9 : this.volAt(e))) playShot('punch', this.volAt(e));
        this.dealHit(e, t, w.dmg * zk, false, slot ? slot.key : null);
        break;
      }
      return true;
    }

    const spreadMul = (e.crouch ? 0.6 : 1) * (isMe && this.input.aim ? 0.5 : 1) * (e.speed > 3 ? 1.6 : 1);
    const muzzle = e.char.muzzleWorld(tmpV2).clone();
    let firstEnd = null;
    for (let p = 0; p < w.pellets; p++) {
      const d = dir.clone();
      const s = w.spread * spreadMul;
      d.x += (Math.random() - 0.5) * 2 * s; d.y += (Math.random() - 0.5) * 2 * s; d.z += (Math.random() - 0.5) * 2 * s;
      d.normalize();
      // 1) rayon de visée (depuis la caméra pour le joueur, depuis les yeux pour un bot)
      const wr = this.map.phys.raycast(origin.x, origin.y, origin.z, d.x, d.y, d.z, w.range);
      let bestT = wr.dist, hitEnt = null, head = false;
      for (const t of this.ents.values()) {
        if (t === e || !t.alive || (this.zm && !this.isFoe(e, t))) continue;  // zombies : les balles traversent les alliés
        const h = rayVsCharacter(origin.x, origin.y, origin.z, d.x, d.y, d.z, t, bestT);
        if (h && h.t > minT && h.t < bestT) { bestT = h.t; hitEnt = t; head = h.head; }
      }
      // les vitres sur le trajet se brisent (la balle continue)
      for (const win of this.map.windows) {
        if (win.broken) continue;
        const tw = rayAABB(origin, d, win);
        if (tw !== null && tw < bestT) this.breakWindow(win.id, false, d);
      }
      const end = { x: origin.x + d.x * bestT, y: origin.y + d.y * bestT, z: origin.z + d.z * bestT };
      // 2) le trajet depuis le torse jusqu'au point visé doit être libre (pas de tir à travers un mur collé au joueur)
      if (!this.map.phys.lineOfSight(chest.x, chest.y, chest.z, end.x - d.x * 0.15, end.y - d.y * 0.15, end.z - d.z * 0.15)) {
        const dd = Math.hypot(end.x - chest.x, end.y - chest.y, end.z - chest.z);
        const ux = (end.x - chest.x) / dd, uy = (end.y - chest.y) / dd, uz = (end.z - chest.z) / dd;
        const r2 = this.map.phys.raycast(chest.x, chest.y, chest.z, ux, uy, uz, dd);
        end.x = chest.x + ux * r2.dist; end.y = chest.y + uy * r2.dist; end.z = chest.z + uz * r2.dist;
        hitEnt = null; wr.box = r2.box;
      }
      // planches d'une porte barricadée touchées (par moi, ou par un bot de l'hôte)
      if (!hitEnt && wr.box?.door != null && (e === this.me || (this.isHost && e.isBot))) {
        const dr = this.map.doors[wr.box.door];
        if (dr && !dr.open && dr.barr > 0) this.hitDoor(dr.id, w.dmg * (w.pellets || 1) / (w.pellets || 1));
      }
      if (hitEnt) {
        const falloff = bestT > w.range * 0.5 ? 0.75 : 1;
        this.dealHit(e, hitEnt, w.dmg * (head ? 2 : 1) * falloff * zk, head, slot.key);
      }
      if (!firstEnd || p < 3) {
        const fxm = { t: 'fx', w: slot.key, sup: w.supAtt ? 1 : 0, s: [muzzle.x, muzzle.y, muzzle.z].map(v => +v.toFixed(2)), e: [end.x, end.y, end.z].map(v => +v.toFixed(2)), h: hitEnt ? 1 : 0, mt: hitEnt ? 'f' : this.bulletMat(wr.box, end.x, end.z) };
        this.showShotFx(e.id, fxm, p > 0, isMe && this.vm ? this.vm.muzzleWorld(new THREE.Vector3()) : null);
        if (p === 0 || w.pellets > 1) {
          if (this.mode === 'host') this.net.broadcast({ ...fxm, from: e.id });
          else if (this.mode === 'client' && isMe) this.net.send(fxm);
        }
        firstEnd = end;
      }
    }
    if (isMe) {
      this.recoilKick = (this.recoilKick || 0) + (w.pellets > 1 ? 0.05 : w.dmg > 50 ? 0.08 : 0.012);
      this.shake = Math.min(0.3, this.shake + (w.pellets > 1 || w.dmg > 50 ? 0.12 : 0.03));
    }
    if (slot.mag === 0) setTimeout(() => this.startReload(e), 200);
    return true;
  }

  // ennemi visé par le viseur (à portée et sans mur entre les deux), pour le tir automatique
  enemyUnderCrosshair(me, w) {
    const o = this.camera.position, d = this.camera.getWorldDirection(tmpV2);
    const range = w.melee ? w.range + 0.6 : w.range;
    let best = null, bestT = range;
    for (const t of this.ents.values()) {
      if (t === me || !t.alive || !this.isFoe(me, t)) continue;
      const h = rayVsCharacter(o.x, o.y, o.z, d.x, d.y, d.z, t, bestT);
      if (h && h.t < bestT) { bestT = h.t; best = t; }
    }
    if (!best || this.smokeBlocks(o.x, o.z, best.x, best.z)) return null;
    const wall = this.map.phys.raycast(o.x, o.y, o.z, d.x, d.y, d.z, bestT);
    return wall.dist < bestT - 0.05 ? null : best;
  }

  // ---------------------------------------------------------------- vitres
  breakWindow(i, fromNet, dir) {
    const win = this.map.windows[i];
    if (!win || win.broken) return;
    win.broken = true;
    win.box.solid = false; // on peut maintenant passer par la fenêtre
    const pos = this.map.glassMesh.geometry.attributes.position;
    for (let v = win.vStart; v < win.vStart + win.vCount; v++) pos.setXYZ(v, 0, -50, 0);
    pos.needsUpdate = true;
    // éclats de verre
    const cx = (win.x0 + win.x1) / 2, cy = (win.y0 + win.y1) / 2, cz = (win.z0 + win.z1) / 2;
    const alongX = win.x1 - win.x0 > win.z1 - win.z0, span = alongX ? win.x1 - win.x0 : win.z1 - win.z0;
    const push = dir ? dir.clone().setY(0).normalize() : new THREE.Vector3();
    const n = this.q.post ? 26 : 16;
    for (let k = 0; k < n; k++) {
      const sz = 0.08 + Math.random() * 0.2;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, sz, sz * (Math.random() - 0.3), 0, sz * (Math.random() - 0.5), sz, 0], 3));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xe6f4ff, emissive: 0x5a7a90, roughness: 0.05, metalness: 0.5, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
      const u = (Math.random() - 0.5) * span, h = (Math.random() - 0.5) * (win.y1 - win.y0);
      m.position.set(alongX ? cx + u : cx, cy + h, alongX ? cz : cz + u);
      m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      this.scene.add(m);
      const side = Math.random() < 0.5 ? -1 : 1;
      const vel = new THREE.Vector3(alongX ? (Math.random() - 0.5) * 1.5 : side * Math.random() * 1.2, Math.random() * 1.5, alongX ? side * Math.random() * 1.2 : (Math.random() - 0.5) * 1.5).addScaledVector(push, 2 + Math.random() * 2.5);
      this.fx.push({ obj: m, t: 0, life: 2.2 + Math.random(), kind: 'shard', vel, spin: new THREE.Vector3(Math.random() * 10, Math.random() * 10, Math.random() * 10) });
    }
    // morceaux restés coincés dans le cadre (bords dentelés)
    if (!this.glassTeethMat) this.glassTeethMat = new THREE.MeshStandardMaterial({ color: 0xbfe0f5, roughness: 0.05, metalness: 0.8, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false });
    const tp = [];
    const P = (u, v) => alongX ? [win.x0 + u, win.y0 + v, cz] : [cx, win.y0 + v, win.z0 + 0.02 + u];
    const H = win.y1 - win.y0;
    for (let k = 0; k < 7; k++) {
      const edge = k % 4, a = Math.random() * (edge < 2 ? span : H), w = 0.15 + Math.random() * 0.25, dpt = 0.12 + Math.random() * 0.3;
      if (edge === 0) tp.push(...P(a, 0), ...P(Math.min(span, a + w), 0), ...P(a + w * 0.4, dpt));            // bas
      else if (edge === 1) tp.push(...P(a, H), ...P(Math.min(span, a + w), H), ...P(a + w * 0.6, H - dpt));  // haut
      else if (edge === 2) tp.push(...P(0, a), ...P(0, Math.min(H, a + w)), ...P(dpt, a + w * 0.5));           // gauche
      else tp.push(...P(span, a), ...P(span, Math.min(H, a + w)), ...P(span - dpt, a + w * 0.5));              // droite
    }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3)); tg.computeVertexNormals();
    this.scene.add(new THREE.Mesh(tg, this.glassTeethMat));
    sfx.glass(clamp(1 - Math.hypot(cx - this.camera.position.x, cz - this.camera.position.z) / 50, 0.05, 1));
    if (!fromNet && this.net) {
      const msg = { t: 'glass', i, d: dir ? [+dir.x.toFixed(2), +dir.y.toFixed(2), +dir.z.toFixed(2)] : null };
      if (this.mode === 'host') this.broadcast(msg);
      else if (this.mode === 'client') this.net.send(msg);
    }
  }

  dealHit(attacker, target, dmg, head, wkey) {
    if (!this.isFoe(attacker, target) && attacker !== target) return;   // coéquipier : rien
    if (attacker === this.me && target !== this.me) {
      const S = this.stats;
      S.dmg += Math.min(dmg, target.hp + (target.ar || 0));
      if (wkey) S.wDmg[wkey] = (S.wDmg[wkey] || 0) + dmg;
      if (WEAPONS[wkey] && !WEAPONS[wkey].melee && this.lastHitShot !== this.shotN) { this.lastHitShot = this.shotN; S.hits++; }
      if (head) S.heads++;
    }
    if (attacker === this.me) {
      this.hud.hitmarker(head);
      head ? sfx.head() : sfx.hit();
    }
    this.bloodFx(target, head);
    if (this.isHost) this.applyDamage(attacker.id, target.id, dmg, head, wkey);
    else if (attacker === this.me) this.net.send({ t: 'hit', target: target.id, dmg, head, w: wkey });
  }

  startReload(e) {
    const inv = e.inv, slot = inv.slots[inv.cur];
    if (!slot || inv.reloadT > 0) return;
    const w = wstats(slot.key, slot.rar, slot.att);
    if (slot.mag >= w.mag || slot.reserve <= 0) return;
    inv.reloadT = inv.reloadDur = w.reload * (this.zm && hasPerk(e, 'vif') ? 0.5 : 1);
    e.cycleT = 0;
    // les autres joueurs entendent ce rechargement
    if (this.mode === 'host') this.net.broadcast({ t: 'rl', id: e.id, k: slot.key, r: slot.rar || 0 });
    else if (this.mode === 'client' && e === this.me) this.net.send({ t: 'rl', k: slot.key, r: slot.rar || 0 });
  }
  // rechargement d'un joueur distant : on rejoue seulement ses bruitages, au bon rythme
  remoteReload(e, k, r) {
    if (!e || e === this.me || (this.isHost && e.isBot)) return;
    const w = wstats(k, r);
    e.rrl = w.reloadSeq ? { seq: w.reloadSeq, dur: w.reload, t: 0 } : null;
    if (!w.reloadSeq) this.gearSound(e, ['reload/magin', 1]);
  }
  tickRemoteReload(e, dt) {
    const R = e.rrl;
    if (!R) return;
    if (!e.alive) { e.rrl = null; return; }
    const p0 = R.t / R.dur; R.t += dt; const p1 = Math.min(1, R.t / R.dur);
    for (const [t, snd] of R.seq) if (t > p0 && t <= p1) this.gearSound(e, snd);
    if (p1 >= 1) e.rrl = null;
  }
  // matière touchée par une balle (pour le bruit d'impact)
  bulletMat(box, x, z) {
    if (!box) return 0;
    if (box === 'ground') { const s = this.surfaceAt(x, z); return s === 'grass' || s === 'carpet' ? 'd' : s === 'wood' ? 'w' : 'c'; }
    if (box.mat) return box.mat;
    return box.maxY - box.minY >= 2.3 ? 'c' : 'w';
  }
  // position sonore d'un point : [pan gauche/droite, distance à la caméra]
  panAt(x, z) {
    const cam = this.camera.position, dx = x - cam.x, dz = z - cam.z, d = Math.hypot(dx, dz);
    const yaw = this.me?.alive ? this.me.yaw : (this.specYaw ?? this.me?.yaw ?? 0);
    return [d > 0.5 ? (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / d * 0.75 : 0, d];
  }
  // enregistre la partie dans le profil (une seule fois par manche)
  recordRound(win) {
    if (this.recorded) return;
    this.recorded = true;
    const S = this.stats, sec = ((S.tEnd || performance.now()) - (S.t0 || performance.now())) / 1000;
    const r = recordGame({ win, kills: this.kills, dmg: S.dmg, sec });
    this.unlocked = r.newly.map(x => x.name);
  }
  statLines() {
    if (this.zm) return this.zStatLines();
    const S = this.stats, fav = Object.entries(S.wDmg).sort((a, b) => b[1] - a[1])[0];
    const sec = Math.max(0, Math.round(((S.tEnd || performance.now()) - (S.t0 || performance.now())) / 1000));
    const fn = fav ? (WEAPONS[fav[0]]?.name || NADES[fav[0]]?.name || fav[0]) : '—';
    return [
      ['Éliminations', this.kills],
      ['Dégâts infligés', Math.round(S.dmg)],
      ['Précision', S.shots ? Math.round(100 * S.hits / S.shots) + ' %' : '—'],
      ['Tirs à la tête', S.heads],
      ['Temps de survie', `${Math.floor(sec / 60)} min ${String(sec % 60).padStart(2, '0')}`],
      ['Arme préférée', fn],
      ...(this.unlocked.length ? [['🎁 Débloqué', this.unlocked.join(', ')]] : []),
    ];
  }

  // avance le rechargement et joue les bruitages (chargeur, culasse, cartouches...) au bon moment
  tickReload(e, dt) {
    const inv = e.inv;
    if (e.cycleT > 0 && (e.cycleT -= dt) <= 0) {
      const s = inv.slots[inv.cur], W = s && WEAPONS[s.key];
      if (W?.cycle && inv.reloadT <= 0) this.gearSound(e, W.cycle);
    }
    if (inv.reloadT <= 0) return;
    const s = inv.slots[inv.cur], w = s && wstats(s.key, s.rar, s.att);
    const r0 = inv.reloadT;
    inv.reloadT -= dt;
    if (w?.reloadSeq) {
      const R = inv.reloadDur || w.reload, p0 = 1 - r0 / R, p1 = 1 - Math.max(0, inv.reloadT) / R;
      for (const [t, snd] of w.reloadSeq) if (t > p0 && t <= p1) this.gearSound(e, snd);
    }
    if (inv.reloadT <= 0) {
      inv.reloadT = 0;
      if (s) { const take = Math.min(w.mag - s.mag, s.reserve); s.mag += take; s.reserve -= take; }
      inv.reloadDur = 0;
    }
  }
  gearSound(e, snd) {
    if (this.skipRender) return;
    if (e === this.me) { if (!playFx(snd, 0.55)) sfx.reload(); return; }
    const cam = this.camera.position, dx = e.x - cam.x, dz = e.z - cam.z, d = Math.hypot(dx, dz);
    if (d > 25) return;
    const yaw = this.me.alive ? this.me.yaw : (this.specYaw ?? this.me.yaw);
    playFx(snd, 0.45 * (1 - d / 25) ** 1.5, d > 0.5 ? (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / d * 0.75 : 0, d / 40);
  }

  volAt(e) {
    const d = Math.hypot(e.x - this.camera.position.x, e.z - this.camera.position.z);
    return clamp(1 - d / 60, 0, 1);
  }

  // ---------------------------------------------------------------- effets visuels
  showShotFx(fromId, m, silent, localStart = null) {
    const e = this.ents.get(fromId);
    if (e && e !== this.me) e.char.recoil = 1;
    if (!silent) {
      const W = WEAPONS[m.w], quiet = W?.quiet || !!m.sup, q = quiet ? (W?.sfx?.[0] === 'supp22' || m.sup ? 0.6 : 0.35) : 1;
      let vol = e ? this.volAt(e) : 0.5, pan = 0, dist = 0;
      if (e && e !== this.me) {
        const cam = this.camera.position, dx = e.x - cam.x, dz = e.z - cam.z, d = Math.hypot(dx, dz);
        const yaw = this.me.alive ? this.me.yaw : (this.specYaw ?? this.me.yaw);
        pan = d > 0.5 ? (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / d * 0.75 : 0;
        dist = Math.min(1, d / 60);
        vol = Math.max(vol, 0.12 * (1 - d / 120));   // un tir s'entend de loin
      }
      if (e && e !== this.me) this.soundDir(e, 'shot', (W?.quiet || m.sup) ? 18 : 70);
      if (!playGun(W?.sfx, vol * q * (e === this.me ? 0.8 : 1), pan, quiet, dist)) playShot(W?.sound || 'pistol', vol * q);
      // pompe / culasse d'un joueur distant après son tir
      if (W?.cycle && e && e !== this.me && !(this.isHost && e.isBot)) setTimeout(() => this.running && this.gearSound(e, W.cycle), Math.min(320, W.rate * 300));
    }
    // bruit d'impact (mur, bois, métal, terre, corps)
    if (!this.skipRender && (m.h || m.mt)) {
      const [ip, idist] = this.panAt(m.e[0], m.e[2]);
      if (idist < 40) playImpact(m.h ? 'f' : m.mt, (1 - idist / 40) ** 1.3 * (silent ? 0.6 : 1), ip, idist / 50);
    }
    const s = localStart || new THREE.Vector3(...m.s), en = new THREE.Vector3(...m.e);
    // traçante (notre tir : elle démarre un peu devant le canon, sinon on voit un bâton planté au milieu de l'écran)
    const ts = localStart ? s.clone().lerp(en, Math.min(0.5, 1.4 / Math.max(0.01, s.distanceTo(en)))) : s;
    const len = ts.distanceTo(en);
    const geo = new THREE.CylinderGeometry(0.012, 0.012, len, 4, 1, true);
    geo.translate(0, len / 2, 0); geo.rotateX(Math.PI / 2);
    const tr = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    tr.position.copy(ts); tr.lookAt(en);
    this.scene.add(tr);
    this.fx.push({ obj: tr, t: 0, life: 0.08, kind: 'fade' });
    // flash
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.radialGlow(), color: 0xffc070, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    const vmMuzzle = localStart && this.vm?.weapon?.userData.muzzle;
    if (vmMuzzle) {
      // notre propre tir : petit éclair accroché au bout du canon (et non une boule flottant devant l'écran)
      const ws = vmMuzzle.getWorldScale(new THREE.Vector3()).x || 1;
      fl.scale.setScalar((0.07 + Math.random() * 0.03) / ws);
      fl.material.opacity = 0.75; fl.renderOrder = 10;
      vmMuzzle.add(fl);
    } else {
      fl.position.copy(s); fl.scale.setScalar(0.5 + Math.random() * 0.25);
      this.scene.add(fl);
    }
    this.fx.push({ obj: fl, t: 0, life: localStart ? 0.04 : 0.06, kind: 'fade' });
    // lueur discrète : seulement pour les tirs des autres (la nôtre éclairait le mur d'en face en blanc)
    if (!localStart && !silent) { this.flashLight.position.copy(s); this.flashLight.intensity = 1.6; this.flashT = 0.05; }
    // impact
    if (!m.h) {
      const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.radialGlow(), color: 0xcfc4b0, transparent: true, depthWrite: false }));
      // un peu devant la surface touchée : collée au mur, elle rayait la texture (scintillement)
      p.position.copy(en).addScaledVector(en.clone().sub(s).normalize(), -0.12); p.scale.setScalar(0.25);
      this.scene.add(p);
      this.fx.push({ obj: p, t: 0, life: 0.35, kind: 'puff' });
    }
  }

  bloodFx(t, head) {
    const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.radialGlow(), color: 0xc81010, transparent: true, depthWrite: false }));
    p.position.set(t.x, t.y + (head ? 1.62 : 1.1), t.z);
    p.scale.setScalar(head ? 0.5 : 0.4);
    this.scene.add(p);
    this.fx.push({ obj: p, t: 0, life: 0.3, kind: 'puff' });
  }

  // ---------------------------------------------------------------- grenades
  cycleNade(e) {
    const inv = e.inv, i0 = NADE_KEYS.indexOf(inv.nadeSel);
    for (let k = 1; k <= NADE_KEYS.length; k++) {
      const key = NADE_KEYS[(i0 + k) % NADE_KEYS.length];
      if (inv.nades[key] > 0) { inv.nadeSel = key; return; }
    }
  }
  playerThrow(me) {
    const inv = me.inv;
    if (inv.nadeCd > 0) return;
    if (!inv.nades[inv.nadeSel]) this.cycleNade(me);
    const k = inv.nadeSel;
    if (!inv.nades[k]) { if (me === this.me) this.hud.toast('Pas de grenade'); return; }
    const dir = this.camera.getWorldDirection(new THREE.Vector3());
    const eye = this.camera.position;
    let off = 0.5;
    const hit = this.map.phys.raycast(eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, off + 0.15);
    if (hit.dist < off + 0.15) off = Math.max(0, hit.dist - 0.15);
    const p = eye.clone().addScaledVector(dir, off); p.y -= 0.1;
    const v = dir.clone().multiplyScalar(15.5); v.y += 3.2;
    this.throwNade(me, k, p, v);
    if (this.vm) this.vm.swapT = 0.9;
  }
  botThrow(e, k, tx, tz) {
    const eye = new THREE.Vector3(e.x, e.y + EYE, e.z);
    const dx = tx - e.x, dz = tz - e.z, d = Math.hypot(dx, dz) || 1;
    const T = 0.55 + d / 17, G = 18;
    const v = new THREE.Vector3(dx / T, (0.1 - EYE + 0.5 * G * T * T) / T, dz / T);
    const p = eye.clone().add(new THREE.Vector3(dx / d * 0.45, 0, dz / d * 0.45));
    if (!this.map.phys.lineOfSight(eye.x, eye.y, eye.z, p.x, p.y, p.z)) return;
    e.yaw = Math.atan2(-dx, -dz);
    this.throwNade(e, k, p, v);
  }
  throwNade(e, k, p, v) {
    const inv = e.inv;
    if (!inv.nades[k]) return;
    inv.nades[k]--;
    inv.nadeCd = 0.8;
    const m = { t: 'nade', by: e.id, id: e.id + ':' + (this.nadeSeq++), k, p: [p.x, p.y, p.z].map(x => +x.toFixed(3)), v: [v.x, v.y, v.z].map(x => +x.toFixed(3)) };
    this.spawnNadeProj(m, true);
    if (this.isHost) this.broadcast(m); else this.net.send(m);
    const tv = e === this.me ? 0.6 : this.volAt(e) * 0.6;
    if (e === this.me) playFx(FX.pin, 0.45);
    if (!playFx(FX.throw, tv)) playSwing(tv);
  }
  spawnNadeProj(m, owner) {
    if (!NADES[m.k]) return;
    const mesh = nadeMesh(m.k);
    mesh.position.set(...m.p);
    if (!this.skipRender) this.scene.add(mesh);
    this.nadeProj.push({ id: m.id, k: m.k, by: m.by, owner, pos: new THREE.Vector3(...m.p), vel: new THREE.Vector3(...m.v), t: 0, mesh, spin: new THREE.Vector3(Math.random() * 12, Math.random() * 12, 0) });
  }
  updateNades(dt) {
    const phys = this.map.phys, G = 18;
    for (let i = this.nadeProj.length - 1; i >= 0; i--) {
      const n = this.nadeProj[i], N = NADES[n.k];
      n.t += dt;
      let boom = n.t >= N.fuse;
      const steps = Math.max(1, Math.ceil(n.vel.length() * dt / 0.25));
      const h = dt / steps;
      for (let s = 0; s < steps && !boom; s++) {
        n.vel.y -= G * h;
        const sp = n.vel.length();
        if (sp < 1e-4) continue;
        const len = sp * h;
        const dx = n.vel.x / sp, dy = n.vel.y / sp, dz = n.vel.z / sp;
        // vitres traversées : elles se brisent
        if (n.owner) for (const win of this.map.windows) {
          if (win.broken) continue;
          const tw = rayAABB(n.pos, tmpV3.set(dx, dy, dz), win);
          if (tw !== null && tw <= len + 0.08) this.breakWindow(win.id, false, tmpV3.clone());
        }
        const r = phys.raycast(n.pos.x, n.pos.y, n.pos.z, dx || 1e-6, dy || 1e-6, dz || 1e-6, len + 0.07);
        if (r.dist < len + 0.07) {
          if (N.impact && n.t > 0.04) { n.pos.addScaledVector(n.vel, Math.max(0, r.dist - 0.08) / sp); boom = true; break; }
          n.pos.addScaledVector(n.vel, Math.max(0, r.dist - 0.08) / sp);
          // normale de la face touchée
          const nrm = tmpV4.set(0, 1, 0);
          if (r.box && r.box !== 'ground') {
            const b = r.box, P = n.pos;
            const f = [[Math.abs(P.x - b.minX), -1, 0, 0], [Math.abs(P.x - b.maxX), 1, 0, 0], [Math.abs(P.y - b.minY), 0, -1, 0], [Math.abs(P.y - b.maxY), 0, 1, 0], [Math.abs(P.z - b.minZ), 0, 0, -1], [Math.abs(P.z - b.maxZ), 0, 0, 1]];
            f.sort((a, c) => a[0] - c[0]);
            nrm.set(f[0][1], f[0][2], f[0][3]);
          }
          const vn = n.vel.dot(nrm);
          n.vel.addScaledVector(nrm, -1.4 * vn).multiplyScalar(0.62);
          if (nrm.y > 0.5 && Math.abs(n.vel.y) < 1.2) { n.vel.y = 0; n.vel.x *= 0.9; n.vel.z *= 0.9; n.pos.y = Math.max(n.pos.y, (r.box === 'ground' ? 0 : r.box.maxY) + 0.07); }
          if (Math.abs(vn) > 2 && !this.skipRender && n.t > 0.1) { const bv = Math.min(1, Math.abs(vn) / 9) * 0.55 * this.volAtP(n.pos); if (!playFx(FX.bounce, bv)) playShot('punch', bv); }
          n.spin.multiplyScalar(0.6);
        } else n.pos.addScaledVector(n.vel, h);
        if (n.pos.y < 0.07) { n.pos.y = 0.07; if (n.vel.y < 0) n.vel.y = 0; n.vel.x *= 0.92; n.vel.z *= 0.92; if (N.impact && n.t > 0.04) boom = true; }
        // grenade à impact : explose au contact d'un joueur
        if (N.impact && n.t > 0.15) for (const t of this.ents.values()) {
          if (!t.alive || (t.id === n.by && n.t < 0.5)) continue;
          if (Math.hypot(t.x - n.pos.x, t.z - n.pos.z) < 0.45 && n.pos.y > t.y && n.pos.y < t.y + 1.8) { boom = true; break; }
        }
      }
      n.mesh.position.copy(n.pos);
      n.mesh.rotation.x += n.spin.x * dt; n.mesh.rotation.y += n.spin.y * dt;
      if (boom) {
        this.scene.remove(n.mesh);
        this.nadeProj.splice(i, 1);
        this.explodeNade(n);
      }
    }
    // fumées : durée de vie
    for (let i = this.smokes.length - 1; i >= 0; i--) { const sm = this.smokes[i]; sm.t += dt; if (sm.t > sm.life) this.smokes.splice(i, 1); }
  }
  volAtP(p) { return clamp(1 - Math.hypot(p.x - this.camera.position.x, p.z - this.camera.position.z) / 70, 0, 1); }
  smokeBlocks(ax, az, bx, bz) {
    for (const sm of this.smokes) {
      if (sm.t < 0.8 || sm.t > sm.life - 1.5) continue;
      const vx = bx - ax, vz = bz - az, L2 = vx * vx + vz * vz || 1;
      const u = clamp(((sm.x - ax) * vx + (sm.z - az) * vz) / L2, 0, 1);
      const px = ax + vx * u - sm.x, pz = az + vz * u - sm.z;
      if (px * px + pz * pz < sm.r * sm.r * 0.8) return true;
    }
    return false;
  }
  explodeNade(n) {
    const N = NADES[n.k], P = n.pos.clone();
    if (N.smoke) {
      this.smokes.push({ x: P.x, z: P.z, r: N.radius, t: 0, life: 15 });
      if (!this.skipRender) {
        playFx(FX.metal, 0.4 * this.volAtP(P));
        { const d = Math.hypot(P.x - this.camera.position.x, P.z - this.camera.position.z), yaw = this.me.alive ? this.me.yaw : (this.specYaw ?? this.me.yaw);
          const pan = d > 1 ? ((P.x - this.camera.position.x) * Math.cos(yaw) - (P.z - this.camera.position.z) * Math.sin(yaw)) / d * 0.6 : 0;
          if (!playFx(FX.smoke, 0.75 * this.volAtP(P), pan, Math.min(1, d / 70))) playHiss(this.volAtP(P), 3); }
        for (let i = 0; i < 22; i++) {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.smokePuff(), color: new THREE.Color(0xd8dde2).multiplyScalar(0.85 + Math.random() * 0.15), transparent: true, opacity: 0, depthWrite: false }));
          const a = Math.random() * Math.PI * 2, rr = Math.sqrt(Math.random()) * N.radius * 0.75;
          sp.userData.to = new THREE.Vector3(P.x + Math.cos(a) * rr, 0.6 + Math.random() * 2.2, P.z + Math.sin(a) * rr);
          sp.userData.size = 3.2 + Math.random() * 2.2;
          sp.userData.rot = (Math.random() - 0.5) * 0.4;
          sp.position.copy(P); sp.scale.setScalar(0.5);
          this.scene.add(sp);
          this.fx.push({ obj: sp, t: 0, life: 15 + Math.random() * 1.5, kind: 'smoke', from: P.clone() });
        }
      }
      return;
    }
    // explosion
    if (!this.skipRender) {
      { const d = P.distanceTo(this.camera.position), bv = clamp(1 - d / 110, 0.08, 1);
        const yaw = this.me.alive ? this.me.yaw : (this.specYaw ?? this.me.yaw), dx = P.x - this.camera.position.x, dz = P.z - this.camera.position.z, hd = Math.hypot(dx, dz);
        const pan = hd > 1 ? (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / hd * 0.6 : 0;
        if (!playFx(N.impact ? FX.impact : FX.frag, bv, pan, Math.min(1, d / 90))) playBoom(clamp(1 - d / 80, 0.05, 1)); }
      const fb = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.radialGlow(), color: 0xffa040, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      fb.position.copy(P).setY(P.y + 0.4); fb.scale.setScalar(1);
      this.scene.add(fb);
      this.fx.push({ obj: fb, t: 0, life: 0.45, kind: 'boom', size: N.radius * 1.1 });
      const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.radialGlow(), color: 0xfff1c0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      core.position.copy(fb.position); this.scene.add(core);
      this.fx.push({ obj: core, t: 0, life: 0.2, kind: 'boom', size: N.radius * 0.6 });
      for (let i = 0; i < 10; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.smokePuff(), color: 0x55504a, transparent: true, opacity: 0, depthWrite: false }));
        const a = Math.random() * Math.PI * 2, rr = Math.random() * N.radius * 0.4;
        sp.userData.to = new THREE.Vector3(P.x + Math.cos(a) * rr, 0.4 + Math.random() * 2, P.z + Math.sin(a) * rr);
        sp.userData.size = 1.6 + Math.random() * 1.6; sp.userData.rot = (Math.random() - 0.5);
        sp.position.copy(P); sp.scale.setScalar(0.4);
        this.scene.add(sp);
        this.fx.push({ obj: sp, t: 0, life: 2.2 + Math.random(), kind: 'smoke', from: P.clone(), fast: true });
      }
      for (let i = 0; i < 14; i++) {
        const sh = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffb347 : 0x3a3630, transparent: true }));
        sh.position.copy(P).setY(P.y + 0.2);
        this.scene.add(sh);
        const vel = new THREE.Vector3((Math.random() - 0.5) * 14, 3 + Math.random() * 8, (Math.random() - 0.5) * 14);
        this.fx.push({ obj: sh, t: 0, life: 1.2, kind: 'shard', vel, spin: new THREE.Vector3(Math.random() * 10, Math.random() * 10, 0) });
      }
      this.flashLight.position.copy(P).setY(P.y + 1); this.flashLight.intensity = 60; this.flashT = 0.15;
      const dMe = Math.hypot(this.me.x - P.x, this.me.z - P.z);
      if (this.me.alive && dMe < 20) this.shake = Math.max(this.shake || 0, 1.6 * (1 - dMe / 20));
    }
    if (!n.owner) return;
    // dégâts (calculés par la machine du lanceur)
    const thrower = this.ents.get(n.by);
    if (!thrower) return;
    for (const t of this.ents.values()) {
      if (!t.alive) continue;
      const d = Math.hypot(t.x - P.x, t.y + 0.9 - P.y, t.z - P.z);
      if (d > N.radius) continue;
      const seen = this.map.phys.lineOfSight(P.x, P.y + 0.25, P.z, t.x, t.y + 1.0, t.z) || this.map.phys.lineOfSight(P.x, P.y + 0.25, P.z, t.x, t.y + 1.6, t.z);
      if (!seen) continue;
      const dmg = N.dmg * Math.pow(1 - d / N.radius, 0.7) * (t === thrower ? 0.6 : 1);
      if (dmg > 3) this.dealHit(thrower, t, dmg, false, n.k);
    }
    for (const win of this.map.windows) {
      if (win.broken) continue;
      const cx = (win.x0 + win.x1) / 2, cy = (win.y0 + win.y1) / 2, cz = (win.z0 + win.z1) / 2;
      if (Math.hypot(cx - P.x, cy - P.y, cz - P.z) < N.radius * 0.9) this.breakWindow(win.id, false, new THREE.Vector3(cx - P.x, 0, cz - P.z).normalize());
    }
    // une explosion arrache les planches des portes barricadées
    if (N.dmg > 0) for (const dr of this.map.doors) if (!dr.open && dr.barr > 0 && Math.hypot(dr.x - P.x, dr.z - P.z) < N.radius) this.hitDoor(dr.id, N.dmg * 2);
  }

  // ---------------------------------------------------------------- portes et barricades
  nearestDoor(e, maxD = 1.7) {
    let best = null, bd = maxD * maxD;
    for (const dr of this.map.doors) {
      const d = (dr.x - e.x) ** 2 + (dr.z - e.z) ** 2;
      if (d < bd) { bd = d; best = dr; }
    }
    return best;
  }
  requestDoor(e, dr, a) {
    if (a === 'toggle' && dr.barr > 0) { if (e === this.me) this.hud.centerMsg('Porte barricadée : casse les planches pour passer', 1400); return; }
    if (a === 'barr' && dr.barr >= (this.zm ? 99 : 0.001)) return;
    if (a === 'barr' && dr.open) { if (e === this.me) this.hud.centerMsg('Ferme la porte (E) avant de la barricader', 1400); return; }
    if (performance.now() - (dr.reqT || 0) < 350) return;
    dr.reqT = performance.now();
    if (this.isHost) this.hostDoor(e.id, dr.id, a);
    else this.net.send({ t: 'door', id: dr.id, a });
  }
  hostDoor(entId, id, a) {
    const e = this.ents.get(entId), dr = this.map.doors[id];
    if (!e || !dr || !e.alive || (dr.x - e.x) ** 2 + (dr.z - e.z) ** 2 > 2.6 * 2.6) return;
    if (a === 'toggle') {
      if (dr.barr > 0) return;
      // on ne referme pas la porte sur quelqu'un qui est dans l'encadrement
      if (dr.open && [...this.ents.values()].some(o => o.alive && Math.abs(dr.axis === 'x' ? o.z - dr.c : o.x - dr.c) < 0.42 && (dr.axis === 'x' ? o.x : o.z) > dr.a - 0.1 && (dr.axis === 'x' ? o.x : o.z) < dr.b + 0.1)) return;
      this.sendDoor(dr.id, !dr.open, 0, entId);
    } else if (a === 'barr') {
      if (dr.open || dr.barr >= (this.zm ? 99 : 0.001)) return;
      // zombies : +10 points par planche reclouée (300 par manche au maximum)
      if (this.zm) { const add = Math.min((3 - Math.ceil(dr.barr / 34)) * 10, 300 - (e.barrPts || 0)); if (add > 0) { e.barrPts = (e.barrPts || 0) + add; this.zAddPts(e, add); } }
      this.sendDoor(dr.id, false, 100, entId);
    }
  }
  sendDoor(id, o, b, by) {
    const m = { t: 'door', id, o, b: Math.round(b), by };
    this.broadcast(m);
    this.setDoor(id, o, b, by);
  }
  // dégâts sur les planches : envoyés à l'hôte
  hitDoor(id, dmg) {
    if (this.isHost) this.doorDamage(id, dmg);
    else this.net.send({ t: 'ddmg', id, dmg: Math.round(dmg) });
  }
  doorDamage(id, dmg) { // hôte
    const dr = this.map.doors[id];
    if (!dr || dr.open || dr.barr <= 0 || !(dmg > 0)) return;
    const nb = Math.max(0, dr.barr - Math.min(dmg, 120));
    // on n'envoie l'état que quand une planche tombe
    if (Math.ceil(nb / 34) !== Math.ceil(dr.barr / 34) || nb <= 0) this.sendDoor(id, false, nb, null);
    else dr.barr = nb;
  }
  // applique l'état d'une porte (tout le monde)
  setDoor(id, open, barr, by) {
    const dr = this.map.doors[id];
    if (!dr) return;
    const wasOpen = dr.open, wasPlanks = Math.ceil(dr.barr / 34);
    dr.open = !!open; dr.barr = Math.max(0, barr || 0);
    if (wasOpen && !dr.open) dr.closedAt = performance.now();
    dr.openBox.solid = dr.openBox.bullet = dr.open;
    dr.closedBox.solid = dr.closedBox.bullet = !dr.open;
    const [pan, d] = this.panAt(dr.x, dr.z), v = Math.max(0, 1 - d / 22);
    if (wasOpen !== dr.open && v > 0) playImpact('w', v * (dr.open ? 0.35 : 0.6), pan, d / 30);
    const planks = Math.ceil(dr.barr / 34);
    if (planks !== wasPlanks) {
      if (planks > wasPlanks) { if (v > 0) { sfx.crate(v * 0.8, pan); setTimeout(() => this.running && playImpact('w', v * 0.6, pan, d / 30), 180); } if (by === this.myId) this.hud.toast('Porte barricadée 🪵'); }
      else if (v > 0) { playImpact('w', v, pan, d / 30); sfx.crate(v * 0.5, pan); }
      this.buildPlanks(dr, planks);
    }
    // les personnages coincés dans l'encadrement sont poussés dehors par la physique au prochain pas
  }
  buildPlanks(dr, n) {
    if (dr.plankG) { this.map.doorGroup.remove(dr.plankG); dr.plankG = null; }
    if (n <= 0) return;
    const g = new THREE.Group();
    this.plankMat ||= new THREE.MeshStandardMaterial({ color: 0x9a6a3c, roughness: 0.85 });
    this.nailMat ||= new THREE.MeshStandardMaterial({ color: 0x555a60, metalness: 0.8, roughness: 0.4 });
    const len = dr.b - dr.a + 0.35, ys = [0.55, 1.25, 1.85], tilt = [0.22, -0.18, 0.12];
    for (let i = 0; i < n; i++) for (const sd of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.18, 0.04), this.plankMat);
      m.castShadow = true;
      const off = sd * 0.1;
      if (dr.axis === 'x') { m.position.set((dr.a + dr.b) / 2, ys[i], dr.c + off); m.rotation.z = tilt[i]; }
      else { m.position.set(dr.c + off, ys[i], (dr.a + dr.b) / 2); m.rotation.y = Math.PI / 2; m.rotation.x = tilt[i]; }
      g.add(m);
    }
    dr.plankG = g;
    this.map.doorGroup.add(g);
  }
  updateDoors(dt) {
    for (const dr of this.map.doors) {
      const target = dr.open ? dr.openAng : 0;
      if (dr.ang === target) continue;
      const k = Math.min(1, dt * 9);
      dr.ang += (target - dr.ang) * k;
      if (Math.abs(target - dr.ang) < 0.01) dr.ang = target;
      dr.pivot.rotation.y = dr.ang;
    }
  }

  // ---------------------------------------------------------------- bruits de pas
  surfaceAt(x, z) {
    const h = this.map.house;
    if (x > h.x0 && x < h.x1 && z > h.z0 && z < h.z1) {
      const rm = this.map.rooms.find(r => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1);
      return rm?.step || 'wood';
    }
    // dalles et marches autour de la maison
    if (x > h.x0 - 1.6 && x < h.x1 + 1.6 && z > h.z0 - 1.6 && z < h.z1 + 1.6) return 'concrete';
    return 'grass';
  }
  footsteps(e, dt) {
    if (this.skipRender) return;
    const isMe = e === this.me;
    // atterrissage après un saut
    if (e.alive && e.onGround && e.wasAir) this.stepSound(e, 1.6);
    e.wasAir = !e.onGround;
    if (!e.alive || !e.onGround || e.speed < 0.8) { e.stepAcc = 0.55; return; }
    const stride = 0.9 + e.speed * 0.15;
    e.stepAcc = (e.stepAcc ?? 0.55) + e.speed * dt / stride;
    if (e.stepAcc >= 1) {
      e.stepAcc -= 1;
      this.stepSound(e, e.crouch ? 0.35 : e.speed > 5 ? 1.25 : 1);
      if (isMe) this.lastStep = performance.now();
    }
  }
  stepSound(e, k) {
    const s = this.surfaceAt(e.x, e.z);
    if (e === this.me) { playStep(s, 0.32 * k, 0); return; }
    const cam = this.camera.position, dx = e.x - cam.x, dz = e.z - cam.z, d = Math.hypot(dx, dz);
    if (d > 28) return;
    // direction gauche / droite par rapport au regard
    const yaw = this.me.alive ? this.me.yaw : (this.specYaw ?? this.me.yaw);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    const pan = d > 0.5 ? (dx * rx + dz * rz) / d * 0.8 : 0;
    playStep(s, 0.42 * k * (1 - d / 28) ** 1.6, pan);
    if (d < 16 && !e.crouch) this.soundDir(e, 'step', 16);
  }
  // flèche à l'écran vers un bruit (tir, pas)
  soundDir(e, kind, maxD) {
    const me = this.me;
    if (!me?.alive || this.skipRender || !this.isFoe(me, e)) return;
    const dx = e.x - me.x, dz = e.z - me.z, d = Math.hypot(dx, dz);
    if (d > maxD || d < 1.2) return;
    const now = performance.now();
    if (kind === 'step' && now - (e.sndT || 0) < 450) return;
    e.sndT = now;
    const rx = Math.cos(me.yaw), rz = -Math.sin(me.yaw), fx = -Math.sin(me.yaw), fz = -Math.cos(me.yaw);
    this.hud.sound(Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz), kind, 1 - d / maxD);
  }

  updateFx(dt) {
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const f = this.fx[i];
      f.t += dt;
      const k = f.t / f.life;
      if (k >= 1) {
        if (f.obj.parent) f.obj.parent.remove(f.obj);
        f.obj.geometry?.dispose?.(); f.obj.material?.dispose?.();
        this.fx.splice(i, 1);
        continue;
      }
      if (f.kind === 'shard') {
        f.vel.y -= 14 * dt;
        f.obj.position.addScaledVector(f.vel, dt);
        if (f.obj.position.y < 0.06) { f.obj.position.y = 0.06; f.vel.multiplyScalar(0.35); f.vel.y = Math.abs(f.vel.y) * 0.3; f.spin.multiplyScalar(0.3); }
        f.obj.rotation.x += f.spin.x * dt; f.obj.rotation.y += f.spin.y * dt; f.obj.rotation.z += f.spin.z * dt;
        f.obj.material.opacity = k > 0.7 ? (1 - k) / 0.3 * 0.85 : 0.85;
        continue;
      }
      if (f.kind === 'boom') { f.obj.scale.setScalar(f.size * (0.3 + 0.7 * Math.sqrt(k))); f.obj.material.opacity = 1 - k; continue; }
      if (f.kind === 'smoke') {
        const u = f.obj.userData, grow = Math.min(1, f.t / (f.fast ? 0.6 : 2.2)), e2 = 1 - (1 - grow) ** 3;
        f.obj.position.lerpVectors(f.from, u.to, e2);
        f.obj.position.y += f.t * (f.fast ? 0.5 : 0.04);
        f.obj.scale.setScalar(0.4 + u.size * e2);
        f.obj.material.rotation += u.rot * dt;
        const fadeIn = Math.min(1, f.t / 0.4), fadeOut = Math.min(1, (f.life - f.t) / (f.fast ? 1.5 : 3));
        f.obj.material.opacity = (f.fast ? 0.55 : 0.92) * fadeIn * fadeOut;
        continue;
      }
      f.obj.material.opacity = (1 - k) * (f.kind === 'puff' ? 0.8 : 1);
      if (f.kind === 'puff') f.obj.scale.multiplyScalar(1 + dt * 3);
    }
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) this.flashLight.intensity = 0; }
  }

  // ---------------------------------------------------------------- jour et nuit
  setupSkyNight(scene, span) {
    const n = 900, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = Math.random(), v = Math.random() * 0.9 + 0.1;     // hémisphère haut (hasard local : ne touche pas au tirage partagé)
      const th = u * Math.PI * 2, y = v, rr = Math.sqrt(1 - y * y);
      pos.set([Math.cos(th) * rr * 900, y * 900, Math.sin(th) * rr * 900], i * 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    this.stars.renderOrder = -1; this.stars.frustumCulled = false;
    scene.add(this.stars);
    this.moonDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 42), THREE.MathUtils.degToRad(-140));
    this.moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.radialGlow(), color: 0xdfe8ff, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    this.moon.scale.setScalar(38); this.moon.position.copy(this.moonDir).multiplyScalar(850);
    scene.add(this.moon);
    // lampe torche du joueur (éteinte de jour)
    if (this.torch) this.camera.remove(this.torch, this.torch.target);
    this.torch = new THREE.SpotLight(0xfff1d6, 0, 30, 0.5, 0.55, 1.6);
    this.torch.position.set(0.15, -0.1, 0);
    this.torch.target.position.set(0, -0.6, -6);
    this.camera.add(this.torch, this.torch.target);
    this.span = span;
  }

  // t : 0 = plein jour, 0,5 = coucher de soleil, 1 = nuit
  applyTime(t) {
    if (!this.sun) return;
    const k3 = (a, b, c) => t < 0.5 ? a + (b - a) * t * 2 : b + (c - b) * (t - 0.5) * 2;
    const c3 = (a, b, c, out) => t < 0.5 ? out.setHex(a).lerp(tmpC.setHex(b), t * 2) : out.setHex(b).lerp(tmpC.setHex(c), (t - 0.5) * 2);
    const night = THREE.MathUtils.smoothstep(t, 0.6, 1);
    // soleil qui descend, puis la lune prend le relais
    const sunEl = t <= 0.5 ? 38 - 33 * t * 2 : 5 - 17 * Math.min(1, (t - 0.5) / 0.3);   // 38° → 5° (coucher) → -12° (nuit)
    const dir = tmpV.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - sunEl), THREE.MathUtils.degToRad(35));
    this.sky.material.uniforms.sunPosition.value.copy(dir);
    this.sky.material.uniforms.skyGain.value = k3(0.32, 0.34, 0.6);
    if (t > 0.62) dir.copy(this.moonDir);
    this.sun.position.copy(dir).multiplyScalar(80);
    c3(0xfff0d8, 0xff7a3c, 0xa9bfff, this.sun.color);
    this.sun.intensity = t > 0.62 ? 0.45 * night : k3(2.3, 1.8, 0.5) * (1 - THREE.MathUtils.smoothstep(t, 0.5, 0.62));
    c3(0xd8e6ff, 0xff9f6e, 0x5a6c99, this.hemi.color);
    c3(0x6b5a45, 0x5c4034, 0x2a2630, this.hemi.groundColor);
    this.hemi.intensity = k3(0.75, 0.55, 0.42);
    c3(0xc6d5e2, 0xe39468, 0x0c1526, this.scene.fog.color);
    this.scene.environmentIntensity = k3(0.5, 0.28, 0.07);
    this.stars.material.opacity = night;
    this.moon.material.opacity = night * 0.95;
    this.torch.intensity = night * 14;
    this.isNight = night > 0.5;
  }

  // ---------------------------------------------------------------- boucle
  update(dt) {
    if (!this.running) return;
    dt = Math.min(dt, 0.05);
    const inp = this.input;

    if (this.state === 'countdown') {
      this.countdown -= dt;
      this.hud.centerMsg(this.countdown > 0.5 ? `La partie commence dans ${Math.ceil(this.countdown - 0.5)}…` : 'GO !', 600);
      if (this.isHost && this.countdown <= 0) { this.state = 'play'; this.broadcast({ t: 'go' }); }
    }
    // cycle : la partie commence de jour et se termine de nuit (≈ 5 min)
    if (this.tod === 'cycle' && this.state === 'play' && this.dayT < 1) { this.dayT = Math.min(1, this.dayT + dt / 300); this.applyTime(this.dayT); }

    // --- joueur local
    const me = this.me;
    const look = inp.readLook();
    if (me.alive) {
      const cs = this.curStats(me);
      const zoomK = (this.input.aim && cs?.scope ? cs.zoom : this.input.aim ? 0.7 : 1) * (this.input.aim ? this.input.sensAim : 1);
      me.yaw -= look.dx * zoomK;
      me.pitch = clamp(me.pitch - look.dy * zoomK, -1.25, 1.2);
      if (this.recoilKick) { me.pitch = Math.min(1.2, me.pitch + this.recoilKick); this.recoilKick = 0; }
      this.updateLocal(me, dt);
    } else {
      // spectateur : le doigt / la souris fait tourner la caméra
      this.specYaw = (this.specYaw ?? me.yaw) - look.dx;
      this.specPitch = clamp((this.specPitch ?? -0.3) - look.dy, -1.2, 0.6);
      if (inp.consume('swap') || inp.consume('jump') || inp.consume('slot1')) this.nextSpectate(1);
      if (inp.consume('reload') || inp.consume('slot0')) this.nextSpectate(-1);
    }

    if (this.state === 'play' && !this.stats.t0) this.stats.t0 = performance.now();
    for (const e of this.ents.values()) if (e.spawnProt > 0) e.spawnProt -= dt;
    // --- hôte : bots, zone, envoi de l'état
    if (this.isHost) {
      if (this.state === 'play') {
        for (const e of [...this.ents.values()]) if (e.isBot && e.alive) this.updateBot(e, dt);
        this.updateZone(dt);
        if (this.zm && this.state === 'play') this.zUpdate(dt);
        if (this.dm) {
          for (const e of this.ents.values()) if (!e.alive && e.respawnT > 0 && (e.respawnT -= dt) <= 0) this.hostRespawn(e);
          this.dmLeft -= dt;
          if (this.dmLeft <= 0) {
            const top = [...this.ents.values()].sort((a, b) => b.kills - a.kills)[0];
            this.broadcast({ t: 'end', winner: top?.id ?? null });
            this.endGame(top?.id ?? null);
          }
        }
      }
      for (const e of this.ents.values()) {
        if (e.isBot || e === me) continue;
        // joueurs distants : on lisse leur position
        e.x += (e.tx - e.x) * Math.min(1, dt * 15); e.y += (e.ty - e.y) * Math.min(1, dt * 15); e.z += (e.tz - e.z) * Math.min(1, dt * 15);
        e.yaw = angleLerp(e.yaw, e.tyaw, Math.min(1, dt * 15));
      }
      if (this.mode === 'host') {
        this.snapT -= dt;
        if (this.snapT <= 0) { this.snapT = SNAP_RATE; this.net.broadcast(this.makeSnap()); }
      }
    } else {
      for (const e of this.ents.values()) {
        if (e === me) continue;
        e.x += (e.tx - e.x) * Math.min(1, dt * 12); e.y += (e.ty - e.y) * Math.min(1, dt * 12); e.z += (e.tz - e.z) * Math.min(1, dt * 12);
        e.yaw = angleLerp(e.yaw, e.tyaw, Math.min(1, dt * 12));
      }
      this.sendT -= dt;
      if (this.sendT <= 0 && me.alive) {
        this.sendT = SEND_RATE;
        this.net.send({ t: 'st', x: +me.x.toFixed(2), y: +me.y.toFixed(2), z: +me.z.toFixed(2), yaw: +me.yaw.toFixed(3), pitch: +me.pitch.toFixed(3), c: me.crouch, w: me.weapon, s: +me.speed.toFixed(1), ma: +me.moveAngle.toFixed(2), g: me.onGround, wr: me.wr || 0, nd: NADE_KEYS.map(k => me.inv.nades[k]), inv: me.inv.slots.filter(Boolean).map(s => [s.key, s.rar || 0, s.att ? (s.att.sil ? 's' : '') + (s.att.scope ? 'l' : '') + (s.att.mag ? 'm' : '') : '']), ...(this.zm ? { rv: this.myRevive, wp: me.inv.slots[me.inv.cur]?.pap ? 1 : 0 } : {}) });
      }
    }

    // --- visuels des personnages
    if (this.zm) this.zTick(dt);
    for (const e of this.ents.values()) {
      e.char.root.position.set(e.x, e.y, e.z);
      e.char.root.rotation.y = e.yaw;
      if (this.zm) this.zVisual(e, dt);
      this.footsteps(e, dt);
      this.tickRemoteReload(e, dt);
      e.char.update(dt, { speed: e.speed, pitch: e.pitch, crouch: e.crouch, onGround: e.onGround, dead: !e.alive, moveAngle: e.moveAngle, fists: !e.weapon });
      if (e.tag) e.tag.visible = e.alive;
      if (e === me) e.char.root.visible = !me.alive; // à la 1re personne on ne voit pas son propre corps
    }
    if (this.vm) {
      const inv = me.inv, slot = inv.slots[inv.cur];
      this.vm.setWeapon(me.weapon, me.wr || 0);
      const scopedIn = this.input.aim && this.curStats(me)?.scope && this.vm.ads > 0.85;
      this.vm.update(dt, {
        aim: this.input.aim, speed: me.speed, onGround: me.onGround, crouch: me.crouch, sprint: this.input.sprint,
        reload: inv.reloadT > 0 && slot ? 1 - inv.reloadT / (inv.reloadDur || wstats(slot.key, slot.rar, slot.att).reload) : -1,
        yaw: me.yaw, pitch: me.pitch, visible: me.alive && !scopedIn,
      });
    }

    // --- objets : rotation
    const time = performance.now() / 1000;
    WIND.value = time;
    for (const it of this.items.values()) {
      const s = it.mesh.userData.spin;
      if (s) { s.rotation.y = time * 1.5; s.position.y = Math.sin(time * 2 + it.id) * 0.05; }
      const gl = it.mesh.userData.glow;
      if (gl) { gl[0].material.opacity = 0.35 + Math.sin(time * 3 + it.id) * 0.15; gl[1].material.opacity = 0.07 + Math.sin(time * 3 + it.id) * 0.03; }
    }
    if (this.openCrates) for (let i = this.openCrates.length - 1; i >= 0; i--) {
      const c = this.openCrates[i];
      c.t = Math.min(1, c.t + dt * 2.2);
      const k = 1 - (1 - c.t) ** 3;
      c.mesh.userData.lid.rotation.x = 1.95 * k - Math.sin(c.t * Math.PI) * 0.12;
      if (c.t >= 1) this.openCrates.splice(i, 1);
    }

    // --- zone
    const z = this.zone;
    this.zoneMesh.position.x = z.cx; this.zoneMesh.position.z = z.cz;
    this.zoneMesh.scale.set(z.r, 1, z.r);
    this.zoneMesh.material.opacity = 0.14 + Math.sin(time * 3) * 0.04;

    this.updateNades(dt);
    this.updateFx(dt);
    this.updateDoors(dt);
    this.updateCamera(dt);
    this.hud.update(this, dt);
    if (!this.skipRender) {
      if (this.composer) this.composer.render(dt);
      else this.renderer.render(this.scene, this.camera);
    }
  }

  updateLocal(me, dt) {
    const inp = this.input;
    const inv = me.inv;
    inv.fireCd = Math.max(0, inv.fireCd - dt);
    const canAct = this.state === 'play';

    if (inp.consume('crouch') && !me.down) me.crouch = !me.crouch;
    if (me.down) me.crouch = true;
    if (inp.consume('swap')) this.swapWeapon(me, 1 - inv.cur);
    if (inp.consume('slot0')) this.swapWeapon(me, 0);
    if (inp.consume('slot1')) this.swapWeapon(me, 1);
    if (inp.consume('reload')) this.startReload(me);

    // rechargement
    this.tickReload(me, dt);

    // déplacement
    let mx = inp.move.x, my = inp.move.y;
    if (!canAct || this.myRevive) { mx = 0; my = 0; }
    const len = Math.hypot(mx, my);
    let spd = me.crouch ? 2.4 : inp.aim ? 3.2 : (inp.sprint && my > 0.3 && !inp.fire) ? 6.6 : 5.0;
    if (this.zm) { if (me.down) spd = 0.6; else if (hasPerk(me, 'sprint')) spd *= 1.18; }
    const fx = -Math.sin(me.yaw), fz = -Math.cos(me.yaw), rx = Math.cos(me.yaw), rz = -Math.sin(me.yaw);
    const vx = (fx * my + rx * mx) * spd, vz = (fz * my + rz * mx) * spd;
    if (inp.consume('jump') && me.onGround && canAct && !me.down) { me.vy = 7.2; me.onGround = false; if (me.crouch) me.crouch = false; }
    const ox = me.x, oz = me.z;
    this.map.phys.move(me, vx * dt, vz * dt, dt);
    me.speed = Math.hypot(me.x - ox, me.z - oz) / dt;
    me.moveAngle = len > 0.1 ? Math.atan2(mx, my) : 0;

    // tir (manuel, ou automatique quand le viseur est sur un ennemi)
    const curSlot = inv.slots[inv.cur];
    const curW = curSlot ? wstats(curSlot.key, curSlot.rar, curSlot.att) : FIST;
    this.autoLock = inp.autoFire && canAct && me.alive ? this.enemyUnderCrosshair(me, curW) : null;
    const autoShoot = !!this.autoLock && inv.reloadT <= 0;
    if ((inp.fire || autoShoot) && canAct) {
      const slot = inv.slots[inv.cur];
      const w = slot ? wstats(slot.key, slot.rar, slot.att) : FIST;
      if (w.auto || !this.fireLatch || autoShoot) {
        const dir = new THREE.Vector3();
        this.camera.getWorldDirection(dir);
        const camToMe = this.camera.position.distanceTo(tmpV.set(me.x, me.y + EYE, me.z));
        this.fire(me, this.camera.position, dir, camToMe * 0.8);
      }
      this.fireLatch = inp.fire;
    } else this.fireLatch = false;

    // grenades
    if (inp.consume('nadeSel')) this.cycleNade(me);
    if (inp.consume('nade') && canAct) this.playerThrow(me);
    inv.nadeCd = Math.max(0, inv.nadeCd - dt);

    // zombies : réanimer un allié à terre (E), acheter aux stations (E)
    if (this.zm) {
      let da = null;
      if (!me.down) for (const o of this.ents.values()) if (o !== me && !o.isZ && o.alive && o.down && (o.x - me.x) ** 2 + (o.z - me.z) ** 2 < 1.6 * 1.6) da = o;
      this.nearDown = da;
      if (this.myRevive) { const o = this.ents.get(this.myRevive); if (!o || !o.down || !o.alive || me.down || (o.x - me.x) ** 2 + (o.z - me.z) ** 2 > 2.1 * 2.1 || inp.fire) this.myRevive = null; }
      if (da && canAct && inp.consume('pick')) { this.myRevive = this.myRevive === da.id ? null : da.id; }
      let st = null, bd = 1.9 * 1.9;
      if (!me.down && !da) for (const it of this.items.values()) { if (it.kind !== 'zst') continue; const dd = (it.x - me.x) ** 2 + (it.z - me.z) ** 2; if (dd < bd) { bd = dd; st = it; } }
      this.nearItem = st;
      if (st && canAct && inp.consume('pick')) this.requestPickup(me, st);
      const nd = canAct && !me.down && !da ? this.nearestDoor(me) : null;
      this.nearDoor = st ? null : nd;
      if (inp.consume('pick') && this.nearDoor) this.requestDoor(me, this.nearDoor, 'toggle');
      if (inp.consume('barr') && nd) this.requestDoor(me, nd, 'barr');
      return;
    }
    // objets proches
    const near = this.nearestItem(me);
    this.nearItem = near;
    if (near && canAct) {
      const slotEmpty = inv.slots.some(s => !s);
      const auto = (near.kind === 'crate' && (slotEmpty || inv.slots.every(sl => !sl || WEAPONS[sl.key].type === 'pistol'))) || (near.kind === 'weapon' && slotEmpty && !inv.slots.some(s => s && s.key === near.weapon)) || (near.kind === 'nade' && inv.nades[near.nade] < NADES[near.nade].max) || near.kind === 'ammo' && inv.slots.some(s => s && !WEAPONS[s.key].melee) || (HEALS[near.kind] && me.hp < 100) || (near.kind === 'armor' && (near.ap ?? ARMOR_PTS[near.rar || 0]) > (me.ar || 0)) || (near.kind === 'att' && this.attSlot(me, near.att) >= 0);
      if (auto && (near.x - me.x) ** 2 + (near.z - me.z) ** 2 < (near.kind === 'crate' ? 1.25 * 1.25 : 1.1)) this.requestPickup(me, near);
      else if (inp.consume('pick')) this.requestPickup(me, near);
    }
    // portes : E pour ouvrir / fermer, V pour barricader
    const nd = canAct ? this.nearestDoor(me) : null;
    this.nearDoor = near ? null : nd;
    if (inp.consume('pick') && this.nearDoor) this.requestDoor(me, this.nearDoor, 'toggle');
    if (inp.consume('barr') && nd) this.requestDoor(me, nd, 'barr');

    // zone : dégâts appliqués par l'hôte
  }

  swapWeapon(e, idx) {
    if (idx === e.inv.cur) return;
    e.inv.cur = idx;
    e.inv.reloadT = 0; e.cycleT = 0;
    e.inv.fireCd = Math.max(e.inv.fireCd, 0.25);
    this.syncWeaponVisual(e);
  }

  nextSpectate(dir = 1) {
    let alive = [...this.ents.values()].filter(e => e.alive && e !== this.me && !e.isZ);
    // en équipes, on regarde d'abord ses coéquipiers
    if (this.teamMode) { const mates = alive.filter(e => e.team === this.me.team); if (mates.length) alive = mates; }
    if (!alive.length) return;
    const i = alive.findIndex(e => e.id === this.spectate);
    this.spectate = alive[((i < 0 ? (dir > 0 ? -1 : 0) : i) + dir + alive.length) % alive.length].id;
  }

  updateCamera(dt) {
    const me = this.me;
    let target = me, yaw = me.yaw, pitch = me.pitch;
    if (!me.alive) {
      const s = this.ents.get(this.spectate);
      if (s && s.alive) target = s; else if (this.state === 'play') { this.nextSpectate(); }
      yaw = this.specYaw ?? me.yaw; pitch = this.specPitch ?? -0.3;
    }
    const cst = this.curStats(me);
    const scoped = this.input.aim && me.alive && !!cst?.scope;
    const aiming = this.input.aim && me.alive;
    const wantFov = scoped ? cst.fov : aiming ? 55 : 72;
    this.camera.fov += (wantFov - this.camera.fov) * Math.min(1, dt * 14);
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();

    if (me.alive) {
      this.eyeH += ((me.down ? 0.72 : me.crouch ? 1.12 : EYE) - this.eyeH) * Math.min(1, dt * 12);
      this.camera.position.set(me.x, me.y + this.eyeH, me.z);
      this.camera.rotation.set(pitch, yaw, 0, 'YXZ');
      if (this.shake > 0) {
        this.camera.rotation.x += (Math.random() - 0.5) * this.shake * 0.05;
        this.camera.rotation.y += (Math.random() - 0.5) * this.shake * 0.05;
        this.shake = Math.max(0, this.shake - dt * 1.5);
      }
      return;
    }
    const pivot = tmpV.set(target.x, target.y + (target.crouch ? 1.15 : EYE), target.z);
    const wantDist = scoped ? 0 : aiming ? 1.5 : (me.alive ? 2.6 : 4);
    const side = scoped ? 0 : 0.55;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const back = new THREE.Vector3(Math.sin(yaw) * cp, -sp, Math.cos(yaw) * cp);
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const shoulder = pivot.clone().addScaledVector(right, side);
    if (scoped) shoulder.y += 0.05;
    // évite que la caméra traverse les murs
    let dist = wantDist;
    if (dist > 0) {
      const r1 = this.map.phys.raycast(pivot.x, pivot.y, pivot.z, right.x || 1e-6, 1e-6, right.z || 1e-6, side + 0.2);
      if (r1.dist < side + 0.2) shoulder.copy(pivot).addScaledVector(right, Math.max(0, r1.dist - 0.25));
      const r2 = this.map.phys.raycast(shoulder.x, shoulder.y, shoulder.z, back.x || 1e-6, back.y || 1e-6, back.z || 1e-6, wantDist + 0.3);
      dist = Math.max(0.3, Math.min(wantDist, r2.dist - 0.3));
    }
    this.camDist += (dist - this.camDist) * Math.min(1, dt * (dist < this.camDist ? 30 : 6));
    this.camera.position.copy(shoulder).addScaledVector(back, this.camDist);
    const lookAt = this.camera.position.clone().addScaledVector(back, -10);
    this.camera.lookAt(lookAt);
    if (this.shake > 0) {
      this.camera.rotation.x += (Math.random() - 0.5) * this.shake * 0.08;
      this.camera.rotation.y += (Math.random() - 0.5) * this.shake * 0.08;
      this.shake = Math.max(0, this.shake - dt * 1.5);
    }
  }

  // ---------------------------------------------------------------- zone
  updateZone(dt) {
    const z = this.zone;
    if (this.dm) { this.healTick(dt); z.left = Math.max(0, this.dmLeft); z.shrinking = false; return; }
    if (this.zm) { this.healTick(dt); z.left = 0; z.shrinking = false; return; }
    const ph = z.phases[z.phase];
    z.t += dt;
    if (ph) {
      const [wait, shrink, frac] = ph;
      if (!z.to) {
        // prochaine zone : un cercle à l'intérieur de l'actuelle, qui se rapproche du centre final
        const r = z.startR * frac;
        const k = (z.phase + 1) / z.phases.length;
        z.to = { cx: z.from.cx + (z.final.x - z.from.cx) * k, cz: z.from.cz + (z.final.z - z.from.cz) * k, r };
      }
      if (z.t < wait) { z.shrinking = false; z.left = wait - z.t; }
      else if (z.t < wait + shrink) {
        z.shrinking = true; z.left = wait + shrink - z.t;
        const k = (z.t - wait) / shrink;
        z.cx = z.from.cx + (z.to.cx - z.from.cx) * k;
        z.cz = z.from.cz + (z.to.cz - z.from.cz) * k;
        z.r = z.from.r + (z.to.r - z.from.r) * k;
      } else {
        z.cx = z.to.cx; z.cz = z.to.cz; z.r = z.to.r;
        z.from = { ...z.to }; z.to = null; z.phase++; z.t = 0;
      }
    } else { z.shrinking = false; z.left = 0; }
    this.healTick(dt);
    // dégâts hors zone (plus bas)
    this.zoneDamage(dt);
  }
  // soin progressif (grosse trousse)
  healTick(dt) {
    for (const e of this.ents.values()) {
      if (!(e.healT > 0)) continue;
      if (!e.alive) { e.healT = 0; continue; }
      const k = Math.min(dt, e.healT); e.healT -= k;
      e.hp = Math.min(100, e.hp + e.healRate * k);
    }
  }
  zoneDamage(dt) {
    const z = this.zone;
    const dps = [2, 4, 7, 10, 15][Math.min(4, z.phase)];
    this.zoneTick = (this.zoneTick || 0) - dt;
    if (this.zoneTick <= 0) {
      this.zoneTick = 0.5;
      for (const e of this.ents.values()) {
        if (!e.alive) continue;
        if (Math.hypot(e.x - z.cx, e.z - z.cz) > z.r) this.applyDamage(e.id, e.id, dps * 0.5, false, 'zone');
      }
    }
  }

  // ---------------------------------------------------------------- bots (sur l'hôte)
  updateBot(e, dt) {
    if (e.isZ) return this.updateZombie(e, dt);
    if (e.down) { e.speed = 0; e.crouch = true; return; }
    const B = e.brain, inv = e.inv;
    inv.fireCd = Math.max(0, inv.fireCd - dt);
    // portes : un bot ouvre une porte fermée, et défonce les planches d'une porte barricadée
    const dr = this.map.doors.length ? this.nearestDoor(e, 1.25) : null;
    if (dr && !dr.open) {
      if (dr.barr > 0) { e.barrT = (e.barrT || 0) - dt; if (e.barrT <= 0) { e.barrT = 0.7; e.char.recoil = 1; this.doorDamage(dr.id, 18); } }
      else if (performance.now() - (dr.closedAt || 0) > 1500) this.hostDoor(e.id, dr.id, 'toggle');
    }
    this.tickReload(e, dt);
    const slot = inv.slots[inv.cur];
    const armed = !!slot;
    if (armed && slot.mag === 0 && slot.reserve === 0) {
      // arme vide : changer d'arme si possible
      const other = inv.slots[1 - inv.cur];
      if (other && (other.mag > 0 || other.reserve > 0)) this.swapWeapon(e, 1 - inv.cur);
    }

    // perception
    B.scanT -= dt;
    if (B.scanT <= 0) {
      B.scanT = 0.25;
      let best = null, bd = this.botD.sight;
      for (const t of this.ents.values()) {
        if (t === e || !t.alive || !this.isFoe(e, t)) continue;
        const d = Math.hypot(t.x - e.x, t.z - e.z);
        if (d >= bd) continue;
        // champ de vision (sauf très proche)
        const ang = Math.abs(angleDiff(e.yaw, Math.atan2(-(t.x - e.x), -(t.z - e.z))));
        if (d > 5 && ang > 1.4 && B.target !== t.id) continue;
        if (!this.map.phys.lineOfSight(e.x, e.y + EYE, e.z, t.x, t.y + 1.2, t.z)) continue;
        if (this.smokeBlocks(e.x, e.z, t.x, t.z)) continue;
        best = t; bd = d;
      }
      if (best) {
        if (B.target !== best.id) { B.reactT = this.botD.react + Math.random() * this.botD.reactR; B.aimErr = this.botD.aim; }
        B.target = best.id; B.seeT = 0;
      } else {
        B.seeT += 0.25;
        if (B.seeT > 2.5) B.target = null;
      }
    }
    const tgt = B.target ? this.ents.get(B.target) : null;
    const tgtVisible = tgt && tgt.alive && B.seeT === 0;
    if (tgt && !tgt.alive) B.target = null;

    // objectif de déplacement
    const z = this.zone;
    const zoneD = Math.hypot(e.x - z.cx, e.z - z.cz);
    let goal = this.zm ? this.zBotGoal(e, B) : null, wantFace = null, strafe = 0;
    const needWeapon = !armed || (slot.mag === 0 && slot.reserve === 0);
    if (zoneD > z.r - 2 || (z.to && Math.hypot(e.x - z.to.cx, e.z - z.to.cz) > z.to.r - 1 && z.left < 12)) {
      const tz = z.to && z.left < 12 ? z.to : z;
      goal = { x: tz.cx, z: tz.cz };
    }
    if (tgtVisible) {
      const d = Math.hypot(tgt.x - e.x, tgt.z - e.z);
      wantFace = tgt;
      B.reactT -= dt;
      if (!needWeapon) {
        const w = wstats(slot.key, slot.rar, slot.att);
        const ideal = w.melee ? 1.0 : w.pellets > 1 ? 4 : w.scope ? 18 : 9;
        if (!goal && d > ideal * 1.6 && !this.zm) goal = { x: tgt.x, z: tgt.z };
        // zombies : on recule quand un zombie est trop près
        if (this.zm && d < 3.2 && !B.revive) goal = { x: e.x - (tgt.x - e.x) / d * 3, z: e.z - (tgt.z - e.z) / d * 3 };
        B.strafeT -= dt;
        if (B.strafeT <= 0) { B.strafeT = 0.6 + Math.random() * 1.2; B.strafe = Math.random() < 0.5 ? -1 : 1; if (Math.random() < 0.15) e.crouch = !e.crouch; }
        strafe = B.strafe;
        // grenade : sur une cible visible à moyenne distance
        B.nadeCd -= dt;
        if (B.nadeCd <= 0 && B.reactT <= 0 && d > 6 && d < 22) {
          B.nadeCd = 7 + Math.random() * 9;
          const k = inv.nades.frag ? 'frag' : inv.nades.impact ? 'impact' : null;
          if (k && Math.random() < this.botD.nade) this.botThrow(e, k, tgt.x + (Math.random() - 0.5) * 1.5, tgt.z + (Math.random() - 0.5) * 1.5);
        }
        // fumigène pour fuir quand il est blessé
        B.smokeCd -= dt;
        if (e.hp < 40 && inv.nades.smoke && B.smokeCd <= 0) { B.smokeCd = 12; this.botThrow(e, 'smoke', e.x + (tgt.x - e.x) * 0.25, e.z + (tgt.z - e.z) * 0.25); }
        if (B.reactT <= 0) {
          if (slot.mag === 0) this.startReload(e);
          else {
            const eye = new THREE.Vector3(e.x, e.y + (e.crouch ? 1.15 : EYE), e.z);
            const aimY = tgt.y + (tgt.crouch ? 0.8 : 1.15);
            const dir = new THREE.Vector3(tgt.x - eye.x, aimY - eye.y, tgt.z - eye.z).normalize();
            const yawErr = Math.abs(angleDiff(e.yaw, Math.atan2(-dir.x, -dir.z)));
            B.aimErr = Math.max(this.botD.aimMin, B.aimErr - dt * this.botD.aimGain);
            const err = B.aimErr + (d > 20 ? 0.01 : 0);
            dir.x += (Math.random() - 0.5) * 2 * err; dir.y += (Math.random() - 0.5) * err; dir.z += (Math.random() - 0.5) * 2 * err;
            dir.normalize();
            if (yawErr < 0.25 && d < w.range) {
              const pause = w.auto ? 0 : Math.random() * 0.25;
              if (!B.burstT || B.burstT <= 0) {
                if (this.fire(e, eye, dir, 0.4) && pause) inv.fireCd += pause;
                if (w.auto && Math.random() < 0.08) B.burstT = 0.3 + Math.random() * 0.4;
              }
            }
          }
        }
        if (B.burstT > 0) B.burstT -= dt;
      } else {
        // sans arme : poings si proche, sinon chercher une arme
        if (d < 1.7 && B.reactT <= 0) this.fire(e, null, null);
        else if (!goal && d < 6 && !this.zm) goal = { x: tgt.x, z: tgt.z };
      }
    } else if (tgt && B.lastSeen && !this.zm) {
      if (!goal) goal = B.lastSeen;
    }
    if (tgtVisible) B.lastSeen = { x: tgt.x, z: tgt.z };

    if (!goal && !this.zm) {
      // chercher un objet utile
      let best = null, bd = needWeapon ? 40 : 14;
      for (const it of this.items.values()) {
        const worst = inv.slots.some(s => !s) ? 0 : Math.min(...inv.slots.map(s => wscore(s.key, s.rar)));
        const useful = (it.kind === 'crate' && (needWeapon || inv.slots.some(s => !s) || worst < wscore('rifle', 1))) || (it.kind === 'weapon' && (needWeapon || (inv.slots.some(s => !s) && !inv.slots.some(s => s && s.key === it.weapon && (s.rar || 0) >= (it.rar || 0))) || wscore(it.weapon, it.rar || 0) > worst * 1.25)) || (HEALS[it.kind] && e.hp < (it.kind === 'bandage' ? 85 : 70)) || (it.kind === 'armor' && (it.ap ?? ARMOR_PTS[it.rar || 0]) > (e.ar || 0)) || (it.kind === 'ammo' && armed && !WEAPONS[slot.key].melee && slot.reserve < wstats(slot.key, slot.rar, slot.att).mag) || (it.kind === 'nade' && inv.nades[it.nade] < 2) || (it.kind === 'att' && this.attSlot(e, it.att) >= 0);
        if (!useful) continue;
        const d = Math.hypot((it.ax ?? it.x) - e.x, (it.az ?? it.z) - e.z);
        if (d < bd && Math.hypot(it.x - z.cx, it.z - z.cz) < z.r) { bd = d; best = it; }
      }
      if (best) {
        goal = { x: best.ax ?? best.x, z: best.az ?? best.z, item: best.id };
        const dc = Math.hypot(best.x - e.x, best.z - e.z);
        if (bd < 1.0 || (best.kind === 'crate' && dc < 1.6)) this.hostPickup(e.id, best.id);
      }
    }
    if (!goal && !this.zm) {
      if (!B.goal || Math.hypot(B.goal.x - e.x, B.goal.z - e.z) < 1.5 || B.goalT <= 0) {
        // errance vers un point aléatoire à l'intérieur de la zone
        for (let k = 0; k < 10; k++) {
          const p = this.map.randomFreePoint();
          if (Math.hypot(p.x - z.cx, p.z - z.cz) < z.r * 0.8) { B.goal = p; break; }
        }
        B.goalT = 12;
      }
      B.goalT -= dt;
      goal = B.goal;
    }

    // chemin
    let mvx = 0, mvz = 0;
    if (goal) {
      B.pathT -= dt;
      const gkey = Math.round(goal.x) + ',' + Math.round(goal.z);
      if (!B.path || B.pathT <= 0 || B.pathKey !== gkey) {
        B.path = this.map.nav.findPath(e.x, e.z, goal.x, goal.z, 20000);
        B.pathT = 1.2 + Math.random() * 0.5;
        B.pathKey = gkey;
      }
      if (B.path && B.path.length) {
        const wp = B.path[0];
        const dx = wp.x - e.x, dz = wp.z - e.z, d = Math.hypot(dx, dz);
        if (d < 0.45) B.path.shift();
        else { mvx = dx / d; mvz = dz / d; }
      } else {
        // pas de chemin, ou fin du chemin avant l'objectif : aller tout droit
        const dx = goal.x - e.x, dz = goal.z - e.z, d = Math.hypot(dx, dz) || 1;
        if (!B.path || (goal.item && d > 0.3)) { mvx = dx / d; mvz = dz / d; }
      }
    }
    // face au déplacement ou à la cible
    if (wantFace) {
      const want = Math.atan2(-(wantFace.x - e.x), -(wantFace.z - e.z));
      e.yaw = angleLerp(e.yaw, want, Math.min(1, dt * 7));
      const eyeY = e.y + EYE, ty = wantFace.y + 1.15;
      const want2 = Math.atan2(ty - eyeY, Math.hypot(wantFace.x - e.x, wantFace.z - e.z));
      e.pitch += (want2 - e.pitch) * Math.min(1, dt * 6);
      if (strafe) { const rx = Math.cos(e.yaw), rz = -Math.sin(e.yaw); mvx = mvx * 0.6 + rx * strafe * 0.7; mvz = mvz * 0.6 + rz * strafe * 0.7; }
    } else if (mvx || mvz) {
      e.yaw = angleLerp(e.yaw, Math.atan2(-mvx, -mvz), Math.min(1, dt * 8));
      e.pitch *= 0.9;
      if (e.crouch && Math.random() < 0.02) e.crouch = false;
    }
    const ml = Math.hypot(mvx, mvz);
    if (ml > 1) { mvx /= ml; mvz /= ml; }
    const spd = e.crouch ? 2.3 : tgtVisible ? 3.6 : 4.8;
    const ox = e.x, oz = e.z;
    this.map.phys.move(e, mvx * spd * dt, mvz * spd * dt, dt);
    e.speed = Math.hypot(e.x - ox, e.z - oz) / dt;
    // angle de déplacement relatif (pour l'animation)
    e.moveAngle = ml > 0.1 ? angleDiff(e.yaw, Math.atan2(-mvx, -mvz)) * -1 : 0;
    // coincé ?
    B.stuckT += dt;
    if (B.stuckT > 1.5) {
      if (Math.hypot(e.x - B.lx, e.z - B.lz) < 0.4 && ml > 0.1) { B.path = null; B.goal = null; if (e.onGround && Math.random() < 0.5) e.vy = 6.5; }
      B.stuckT = 0; B.lx = e.x; B.lz = e.z;
    }
  }
}

// mode zombies : méthodes dans zombies.js
Object.assign(Game.prototype, ZombieMixin);
