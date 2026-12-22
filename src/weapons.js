// Définition des armes + modèles 3D procéduraux
import * as THREE from 'three';

// ------------------------------------------------------------------ raretés
// Commune < Rare < Légendaire < Mythique : chaque palier améliore toutes les caractéristiques
export const RARITIES = [
  { name: 'Commune',    color: 0xa4abb3, css: '#b8bfc7', dmg: 1.0,  rate: 1.0,  spread: 1.0,  reload: 1.0,  mag: 1.0,  range: 1.0 },
  { name: 'Rare',       color: 0x2f86ff, css: '#4d9bff', dmg: 1.12, rate: 0.94, spread: 0.85, reload: 0.92, mag: 1.1,  range: 1.06 },
  { name: 'Légendaire', color: 0xffa51f, css: '#ffb23d', dmg: 1.25, rate: 0.88, spread: 0.7,  reload: 0.83, mag: 1.22, range: 1.12 },
  { name: 'Mythique',   color: 0xff2d75, css: '#ff4d8d', dmg: 1.4,  rate: 0.82, spread: 0.5,  reload: 0.72, mag: 1.4,  range: 1.2 },
];
export const RARITY_ODDS = [0.55, 0.28, 0.13, 0.04];
// gilet pare-balles : points d'armure selon la rareté (absorbe les dégâts avant les PV)
export const ARMOR_PTS = [25, 50, 75, 100];
// soins : bandage (petit, immédiat), trousse (+50), grosse trousse (+100 en 6 s)
export const HEALS = {
  bandage: { name: 'Bandage', hp: 20, color: 0xf5f0e6 },
  med:     { name: 'Trousse de soin', hp: 50, color: 0xff4d4d },
  bigmed:  { name: 'Grosse trousse', hp: 100, over: 6, color: 0xff2e63 },
};

// ------------------------------------------------------------------ catalogue
// type : comportement de base ; model : silhouette 3D utilisée ; body : teinte de la carcasse ; len : longueur relative
const BASE = {
  pistol:  { model: 'pistol',  dmg: 20, rate: 0.28,  mag: 12, reserve: 48,  spread: 0.012, range: 70,  reload: 1.2, auto: false, pellets: 1, sound: 'pistol' },
  smg:     { model: 'smg',     dmg: 12, rate: 0.075, mag: 30, reserve: 90,  spread: 0.04,  range: 45,  reload: 1.7, auto: true,  pellets: 1, sound: 'smg' },
  shotgun: { model: 'shotgun', dmg: 13, rate: 0.85,  mag: 6,  reserve: 24,  spread: 0.09,  range: 22,  reload: 2.3, auto: false, pellets: 8, sound: 'shotgun' },
  rifle:   { model: 'rifle',   dmg: 17, rate: 0.115, mag: 30, reserve: 90,  spread: 0.022, range: 90,  reload: 2.0, auto: true,  pellets: 1, sound: 'rifle' },
  lmg:     { model: 'rifle',   dmg: 16, rate: 0.09,  mag: 75, reserve: 150, spread: 0.04,  range: 85,  reload: 3.6, auto: true,  pellets: 1, sound: 'rifle', drum: true, bipod: true },
  melee:   { model: 'melee',   dmg: 30, rate: 0.5,   mag: Infinity, reserve: 0, spread: 0, range: 2.1, reload: 0, auto: true, pellets: 1, sound: 'punch', melee: true },
  sniper:  { model: 'sniper',  dmg: 85, rate: 1.3,   mag: 5,  reserve: 15,  spread: 0.002, range: 160, reload: 2.6, auto: false, pellets: 1, sound: 'sniper', scope: true, zoom: 0.3, fov: 18 },
};
const BLACK = 0x1c1e21, DESERT = 0xb39467, OLIVE = 0x4a5530, WHITE = 0xd9dde1, WOOD = 0x6b4226, STEEL = 0x8a9099, NAVY = 0x283a57, RED = 0x7a1f22;
const DEFS = [
  // pistolets
  ['pistol',    'Pistolet',              'pistol',  {}],
  ['compact',   'Compact 9mm',           'pistol',  { dmg: 16, rate: 0.2, mag: 15, reserve: 60, body: BLACK, len: 0.85 }],
  ['deagle',    'Aigle du désert',       'pistol',  { dmg: 42, rate: 0.5, mag: 7, reserve: 28, spread: 0.016, sound: 'sniper', body: DESERT, len: 1.3 }],
  ['revolver',  'Revolver',              'pistol',  { dmg: 48, rate: 0.62, mag: 6, reserve: 24, reload: 2.1, body: STEEL, len: 1.35, cyl: true }],
  ['silencer',  'Pistolet silencieux',   'pistol',  { dmg: 22, rate: 0.3, quiet: true, body: BLACK, sup: true }],
  ['machpistol','Pistolet mitrailleur',  'pistol',  { dmg: 10, rate: 0.065, mag: 20, reserve: 80, spread: 0.04, range: 50, auto: true, sound: 'smg', body: NAVY }],
  ['blaster',   'Blaster',               'pistol',  { dmg: 27, rate: 0.3, mag: 10, reserve: 40, spread: 0.004, range: 90, body: WHITE, len: 1.1 }],
  // mitraillettes
  ['smg',       'Mitraillette',          'smg',     {}],
  ['uzi',       'Micro-Uzi',             'smg',     { dmg: 10, rate: 0.055, mag: 32, reserve: 96, spread: 0.05, range: 35, body: BLACK, len: 0.8 }],
  ['vector',    'Vecteur',               'smg',     { dmg: 9, rate: 0.05, mag: 25, reserve: 100, spread: 0.034, range: 40, body: WHITE }],
  ['p90',       'P-90 Bullpup',          'smg',     { dmg: 12, rate: 0.065, mag: 50, reserve: 100, reload: 2.2, body: OLIVE, len: 0.95 }],
  ['tacsmg',    'SMG tactique',          'smg',     { dmg: 13, rate: 0.08, spread: 0.028, range: 55, quiet: true, body: BLACK, sup: true }],
  ['heavysmg',  'Mitraillette lourde',   'smg',     { dmg: 16, rate: 0.1, mag: 35, reserve: 105, body: RED, len: 1.25 }],
  // fusils à pompe
  ['shotgun',   'Fusil à pompe',         'shotgun', {}],
  ['doublebarrel','Double canon',        'shotgun', { dmg: 16, rate: 0.35, mag: 2, reserve: 20, reload: 2.0, pellets: 9, spread: 0.11, body: WOOD, len: 0.9 }],
  ['tacshotgun','Pompe tactique',        'shotgun', { dmg: 12, rate: 0.6, mag: 8, reserve: 32, spread: 0.075, body: BLACK }],
  ['autoshotgun','Fusil automatique',    'shotgun', { dmg: 10, rate: 0.25, mag: 10, reserve: 30, auto: true, spread: 0.1, body: OLIVE, drum: true }],
  ['sawedoff',  'Canon scié',            'shotgun', { dmg: 15, rate: 0.75, mag: 4, reserve: 24, pellets: 10, spread: 0.14, range: 14, body: WOOD, len: 0.7 }],
  ['slug',      'Fusil à balle unique',  'shotgun', { dmg: 62, pellets: 1, spread: 0.01, range: 60, rate: 0.9, body: NAVY, len: 1.1 }],
  // fusils d'assaut
  ['rifle',     "Fusil d'assaut",        'rifle',   {}],
  ['ak',        'AK Tempête',            'rifle',   { dmg: 20, rate: 0.13, spread: 0.03, body: WOOD }],
  ['m4',        'Carabine M4',           'rifle',   { dmg: 16, rate: 0.1, spread: 0.018, body: BLACK, len: 0.92 }],
  ['burst',     'Fusil de précision auto','rifle',  { dmg: 19, rate: 0.16, spread: 0.014, body: DESERT }],
  ['stealthar', 'Fusil furtif',          'rifle',   { dmg: 17, spread: 0.02, quiet: true, body: BLACK, sup: true }],
  ['bullpup',   'Fusil bullpup',         'rifle',   { dmg: 18, rate: 0.105, mag: 35, reserve: 105, body: OLIVE, len: 0.88 }],
  ['battle',    'Fusil de combat',       'rifle',   { dmg: 24, rate: 0.17, mag: 20, reserve: 80, range: 110, body: STEEL, len: 1.15 }],
  ['marksman',  'Fusil lourd à lunette', 'rifle',   { dmg: 30, rate: 0.26, mag: 20, reserve: 60, auto: false, spread: 0.008, range: 125, body: NAVY, len: 1.1, scope: true, zoom: 0.5, fov: 34 }],
  // mitrailleuses
  ['lmg',       'Mitrailleuse',          'lmg',     {}],
  ['minigun',   'Minigun',               'lmg',     { dmg: 9, rate: 0.05, mag: 120, reserve: 240, reload: 4.5, spread: 0.075, body: 0x3a3a3a, len: 1.05 }],
  ['lightmg',   'Mitrailleuse légère',   'lmg',     { dmg: 18, rate: 0.11, mag: 50, reserve: 100, reload: 3.0, body: DESERT, bipod: false }],
  // tireurs d'élite
  ['sniper',    'Sniper',                'sniper',  {}],
  ['heavysniper','Sniper lourd',         'sniper',  { dmg: 120, rate: 1.8, mag: 4, reserve: 12, reload: 3.2, body: BLACK, len: 1.15 }],
  ['dmr',       'Fusil de précision',    'sniper',  { dmg: 45, rate: 0.4, mag: 10, reserve: 30, reload: 2.2, spread: 0.004, range: 130, body: OLIVE, len: 0.85, zoom: 0.45, fov: 28 }],
  ['semisniper','Sniper semi-auto',      'sniper',  { dmg: 60, rate: 0.65, mag: 8, reserve: 24, reload: 2.5, body: STEEL }],
  ['silentsniper','Sniper silencieux',   'sniper',  { dmg: 75, quiet: true, body: DESERT, sup: true }],
  ['hunting',   'Fusil de chasse',       'sniper',  { dmg: 65, rate: 1.0, mag: 5, reserve: 20, body: WOOD, len: 0.95, zoom: 0.4, fov: 26 }],
  // corps à corps (pas de munitions ; maintenir le tir pour frapper en continu)
  ['knife',     'Couteau',               'melee',   { dmg: 30, rate: 0.32, range: 1.9, shape: 'knife' }],
  ['bat',       'Batte de baseball',     'melee',   { dmg: 42, rate: 0.6, range: 2.3, shape: 'bat' }],
  ['machete',   'Machette',              'melee',   { dmg: 46, rate: 0.5, range: 2.3, shape: 'machete' }],
  ['katana',    'Katana',                'melee',   { dmg: 55, rate: 0.52, range: 2.7, shape: 'katana' }],
  ['axe',       'Hache',                 'melee',   { dmg: 66, rate: 0.8, range: 2.3, shape: 'axe' }],
  ['hammer',    'Marteau de guerre',     'melee',   { dmg: 82, rate: 1.05, range: 2.4, shape: 'hammer' }],
  ['pan',       'Poêle',                 'melee',   { dmg: 38, rate: 0.55, range: 2.0, shape: 'pan' }],
  ['crowbar',   'Pied-de-biche',         'melee',   { dmg: 40, rate: 0.48, range: 2.1, shape: 'crowbar' }],
  ['railgun',   'Railgun',               'sniper',  { dmg: 150, rate: 2.2, mag: 3, reserve: 9, reload: 3.5, spread: 0, range: 200, body: WHITE, len: 1.1 }],
];
export const WEAPONS = {};
for (const [key, name, type, o] of DEFS) WEAPONS[key] = { ...BASE[type], type, name, ...o };
export const FIST = { name: 'Poings', dmg: 18, rate: 0.45, mag: Infinity, range: 1.9, melee: true, spread: 0 };
// vrais enregistrements (Free Firearm Sound Library, CC0) : [fichier, hauteur]
const GUN_SFX = {
  pistol: ['ppq', 1], compact: ['bersa', 1.05], deagle: ['m1911', 0.85], revolver: ['sw642', 0.95],
  silencer: ['supp22', 1], machpistol: ['ruger22', 1.05], blaster: ['ar15', 1.3],
  smg: ['m45', 1], uzi: ['ppsh', 1.1], vector: ['m45', 1.12], p90: ['ppsh', 1.04], tacsmg: ['supp22', 0.85], heavysmg: ['ppsh', 0.9],
  shotgun: ['mossberg', 1], doublebarrel: ['cd', 0.95], tacshotgun: ['nova', 1], autoshotgun: ['nova', 1.08], sawedoff: ['cd', 0.88], slug: ['model12', 0.92],
  rifle: ['ar15', 1], ak: ['ak47', 1], m4: ['ar15', 1.06], burst: ['sks', 1.1], stealthar: ['supp22', 0.7], bullpup: ['ar15', 0.97], battle: ['sks', 0.95], marksman: ['marlin', 1],
  lmg: ['ak47', 0.92], minigun: ['m45', 0.9], lightmg: ['ak47', 1.05],
  sniper: ['tikka', 1], heavysniper: ['mosin', 0.85], dmr: ['arisaka', 1.05], semisniper: ['m1894', 1], silentsniper: ['savage', 1], hunting: ['m1917', 1], railgun: ['mosin', 0.7],
};
for (const k in GUN_SFX) if (WEAPONS[k]) WEAPONS[k].sfx = GUN_SFX[k];
// corps à corps : [souffle du coup, impact] (enregistrements CC0, freesound.org / Ben Burnes)
const MELEE_SFX = {
  knife:   [['fx/kswing', 1.1], ['fx/kflesh', 1.1]],
  machete: [['fx/slash', 0.95], ['fx/kflesh', 0.95]],
  katana:  [['fx/swish1', 1.05], ['fx/kflesh', 1]],
  axe:     [['fx/swish2', 0.85], ['fx/flesh', 0.85]],
  bat:     [['fx/swish3', 0.85], ['fx/wood', 1]],
  hammer:  [['fx/swish3', 0.72], ['fx/khit', 0.75]],
  pan:     [['fx/swish2', 1], ['fx/pan', 1]],
  crowbar: [['fx/swish1', 0.9], ['fx/metal1', 0.95]],
};
for (const k in MELEE_SFX) if (WEAPONS[k]) [WEAPONS[k].swing, WEAPONS[k].hitSfx] = MELEE_SFX[k];
FIST.swing = ['fx/kswing', 0.75]; FIST.hitSfx = ['fx/khit', 1];
export const FX = { frag: ['fx/frag', 1], impact: ['fx/boom2', 1.05], throw: ['fx/throw', 1], pin: ['fx/pin', 1], bounce: ['fx/bounce', 1], metal: ['fx/metal2', 1], smoke: ['fx/smoke', 1] };
// rechargement : séquence de bruitages réels (CC0, freesound.org) répartis sur la durée du rechargement
const R = (n, r = 1) => ['reload/' + n, r];
const RELOAD_SEQ = {
  mag:    [[0.06, 'magout'], [0.55, 'magin'], [0.86, 'slide']],
  bolt:   [[0.06, 'magout'], [0.5, 'magin'], [0.78, 'bolt']],
  tube:   [[0.08, 'shellin'], [0.28, 'shellin'], [0.48, 'shellin'], [0.68, 'shellin'], [0.88, 'pump']],
  breakb: [[0.03, 'bopen'], [0.38, 'shellin'], [0.6, 'shellin'], [0.85, 'bclose']],
  cyl:    [[0.03, 'bopen'], [0.18, 'shell'], [0.5, 'shellin'], [0.66, 'shellin'], [0.86, 'bclose']],
};
const RL_KIND = { revolver: 'cyl', doublebarrel: 'breakb', sawedoff: 'breakb', shotgun: 'tube', tacshotgun: 'tube', slug: 'tube',
  sniper: 'bolt', heavysniper: 'bolt', hunting: 'bolt', silentsniper: 'bolt' };
const RL_PITCH = { pistol: 1.15, smg: 1.06, shotgun: 1, rifle: 1, lmg: 0.88, sniper: 0.95 };
// armes à culasse / à pompe : bruit de réarmement après chaque tir
const CYCLE = { sniper: R('bolt', 1.05), heavysniper: R('bolt', 0.9), hunting: R('bolt', 1.25), silentsniper: R('bolt', 1.05), shotgun: R('pump'), tacshotgun: R('pump', 1.08), slug: R('pump', 0.95) };
for (const k in WEAPONS) {
  const W = WEAPONS[k]; if (W.melee) continue;
  const pr = RL_PITCH[W.type] || 1;
  W.reloadSeq = RELOAD_SEQ[RL_KIND[k] || 'mag'].map(([t, n]) => [t, R(n, n === 'bolt' || n === 'pump' ? 1 : pr)]);
  if (CYCLE[k]) W.cycle = CYCLE[k];
}
const RL_SAMPLES = ['magout', 'magin', 'slide', 'bolt', 'pump', 'shellin', 'shell', 'bopen', 'bclose'].map(n => 'reload/' + n);
export const GUN_SAMPLES = [...RL_SAMPLES, ...new Set([...Object.values(GUN_SFX), ...Object.values(MELEE_SFX).flat(), FIST.swing, FIST.hitSfx, ...Object.values(FX)].map(v => v[0]))];
export const WEAPON_KEYS = Object.keys(WEAPONS);

// ------------------------------------------------------------------ accessoires (trouvés dans les caisses)
export const ATTS = {
  sil:   { name: 'Silencieux', icon: '🔇', color: 0x8d96a8, css: '#b9c2d3', desc: 'tirs discrets' },
  scope: { name: 'Lunette', icon: '🔭', color: 0x4da6ff, css: '#6fb6ff', desc: 'zoom ×2,5 en visant' },
  mag:   { name: 'Chargeur XL', icon: '🧰', color: 0xffb02e, css: '#ffc23a', desc: '+50 % de balles' },
};
export const ATT_KEYS = Object.keys(ATTS);
// cet accessoire va-t-il sur cette arme ?
export function attOk(key, a) {
  const W = WEAPONS[key];
  if (!W || W.melee || !ATTS[a]) return false;
  if (a === 'sil') return !W.quiet && W.type !== 'shotgun';
  if (a === 'scope') return !W.scope && W.type !== 'shotgun' && W.type !== 'pistol';
  return true;
}
export const rollAtt = () => ATT_KEYS[Math.floor(Math.random() * ATT_KEYS.length)];

// caractéristiques réelles d'une arme selon sa rareté (et ses accessoires)
const statCache = new Map();
export function wstats(key, rar = 0, att = null) {
  const ak = att ? (att.sil ? 's' : '') + (att.scope ? 'l' : '') + (att.mag ? 'm' : '') : '';
  const ck = key + ':' + rar + ':' + ak;
  let st = statCache.get(ck);
  if (st) return st;
  const b = WEAPONS[key], R = RARITIES[rar] || RARITIES[0];
  st = {
    ...b, rar,
    dmg: b.dmg * R.dmg, rate: b.rate * R.rate, spread: b.spread * R.spread, reload: b.reload * R.reload, range: b.range * R.range,
    mag: Math.max(b.mag, Math.round(b.mag * R.mag)), reserve: Math.max(b.reserve, Math.round(b.reserve * R.mag)),
  };
  if (ak) {
    if (att.sil && attOk(key, 'sil')) { st.quiet = true; st.supAtt = true; st.dmg *= 0.92; st.range *= 0.9; }
    if (att.scope && attOk(key, 'scope')) { st.scope = true; st.zoom = 0.45; st.fov = 30; st.spread *= 0.8; st.scopeAtt = true; }
    if (att.mag && attOk(key, 'mag')) { st.mag = Math.round(st.mag * 1.5); st.reload *= 1.1; }
  }
  statCache.set(ck, st);
  return st;
}
// puissance approximative (pour les bots)
export function wscore(key, rar = 0) {
  const w = wstats(key, rar);
  if (w.melee) return Math.sqrt(w.dmg / w.rate) * 1.3;
  return Math.sqrt(w.dmg * w.pellets / w.rate) * Math.pow(w.range, 0.3);
}

// vrai hasard (indépendant de la carte) : crypto si disponible
function rand() {
  if (globalThis.crypto?.getRandomValues) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; }
  return Math.random();
}
export function rollRarity() {
  let x = rand();
  for (let i = 0; i < RARITY_ODDS.length; i++) { if (x < RARITY_ODDS[i]) return i; x -= RARITY_ODDS[i]; }
  return 0;
}
export function rollWeapon() {
  return { weapon: WEAPON_KEYS[Math.floor(rand() * WEAPON_KEYS.length)], rar: rollRarity() };
}
// ------------------------------------------------------------------ grenades
export const NADES = {
  frag:   { name: 'Grenade',          color: 0x5f7a3a, css: '#9ccc65', fuse: 2.6, dmg: 115, radius: 5.5, max: 6 },
  impact: { name: 'Grenade à impact', color: 0xff6a2b, css: '#ff8a50', fuse: 6, impact: true, dmg: 85, radius: 4.2, max: 6 },
  smoke:  { name: 'Fumigène',         color: 0x9aa3ad, css: '#cfd8dc', fuse: 1.6, smoke: true, dmg: 0, radius: 5.5, max: 6 },
};
export const NADE_KEYS = Object.keys(NADES);
export function rollNade() { const x = rand(); return x < 0.5 ? 'frag' : x < 0.75 ? 'impact' : 'smoke'; }
const nadeGeoCache = {};
export function nadeGeo(type) {
  if (nadeGeoCache[type]) return nadeGeoCache[type];
  if (hasModel('n_' + type)) { const g = modelGeo('n_' + type, {}, 0.8); g.userData.shared = true; return (nadeGeoCache[type] = g); }
  const b = new ColorBuilder();
  const N = NADES[type], dark = 0x2a2d30, steel = 0x9aa0a8;
  if (type === 'frag') {
    b.sphere(0.06, N.color, [0, 0, 0], 1.15, 12);
    for (let i = 0; i < 3; i++) b.cyl(0.062 - Math.abs(i - 1) * 0.014, 0.062 - Math.abs(i - 1) * 0.014, 0.006, 0x3e5224, [0, -0.03 + i * 0.03, 0], [0, 0, 0], 12);
  } else {
    b.cyl(0.045, 0.045, 0.13, N.color, [0, 0, 0], [0, 0, 0], 12);
    b.cyl(0.046, 0.046, 0.025, type === 'smoke' ? 0xffffff : 0xffd54a, [0, 0.02, 0], [0, 0, 0], 12);
  }
  b.cyl(0.022, 0.025, 0.035, steel, [0, 0.075, 0], [0, 0, 0], 10);                       // tête
  b.box(0.018, 0.012, 0.09, dark, [0, 0.075, 0.04], [0.5, 0, 0]);                        // cuillère
  b.add(new THREE.TorusGeometry(0.018, 0.004, 5, 12), steel, [0.03, 0.09, 0], [0, Math.PI / 2, 0]); // goupille
  const g = b.build(); g.userData.shared = true;
  return (nadeGeoCache[type] = g);
}
export function nadeMesh(type) {
  const m = new THREE.Mesh(nadeGeo(type), wMatGet());
  m.castShadow = true;
  return m;
}

export function randomWeaponKey(r) { return WEAPON_KEYS[Math.floor(r() * WEAPON_KEYS.length)]; }

// ------------------------------------------------------------------ modèles 3D détaillés
// Le canon pointe vers -Z, la poignée est à l'origine. Un seul maillage par arme (couleurs par sommet).
import { ColorBuilder, roundedBox } from './geo.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { hasModel, modelGeo, MODELS } from './models.js';

let wMat = null;
const wMatGet = () => wMat || (wMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.55 }));
const geoCache = {};
const MUZZLE_Z = { melee: -0.45, pistol: -0.25, smg: -0.44, shotgun: -0.7, rifle: -0.74, sniper: -1.04 };

const BARREL_Y = { melee: 0.0, pistol: 0.075, smg: 0.055, shotgun: 0.085, rifle: 0.07, sniper: 0.07 };
const MAG_POS = { pistol: [0, -0.03, 0.0], smg: [0, -0.07, -0.13], shotgun: [0, -0.03, -0.12], rifle: [0, -0.09, -0.17], sniper: [0, -0.04, -0.1] };
export const muzzleZ = (key) => { const W = WEAPONS[key]; return (MUZZLE_Z[W.model] ?? -0.3) * (W.len || 1) - (W.sup ? 0.13 : 0); };

// bandes de rareté (plus nombreuses quand la rareté monte)
function rarityBands(x, W, model, acc, L) {
  const RX = [Math.PI / 2, 0, 0], by = BARREL_Y[model];
  if (model === 'melee') for (let i = 0; i <= W.rar; i++) x.cyl(0.023, 0.023, 0.012, acc, [0, 0, 0.1 - i * 0.03], RX, 10);
  else for (let i = 0; i <= W.rar; i++) x.box(0.066 + (model === 'pistol' ? -0.016 : 0), 0.012, 0.014, acc, [0, by + (model === 'pistol' ? 0.0 : -0.01), -0.05 * L - i * 0.03]);
}

// modèle Blender (blender/weapons.py) : rôle 1 = teinte de la carcasse, rôle 2 = couleur de rareté
function blenderWeaponGeo(key, rar) {
  const W = WEAPONS[key];
  const acc = (RARITIES[rar] || RARITIES[0]).color;
  const base = modelGeo('w_' + key, { 1: W.body ?? 0x34383e, 2: acc }, 0.85);
  if (W.model !== 'melee') return base;   // armes à feu : la rareté colore déjà la poignée, le chargeur ou la lunette
  const x = new ColorBuilder();
  rarityBands(x, { rar }, W.model, acc, W.len || 1);
  const extra = x.build();
  const geo = mergeGeometries([base, extra]) || base;
  base.dispose(); extra.dispose();
  return geo;
}

function buildWeaponGeo(key, rar = 0) {
  const W = WEAPONS[key];
  const model = W.model;
  if (hasModel('w_' + key)) { const g = blenderWeaponGeo(key, rar); g.userData.shared = true; return g; }
  const b = new ColorBuilder();
  const dark = 0x1f2226, mid = W.body ?? 0x34383e, steel = 0x7d838c, acc = (RARITIES[rar] || RARITIES[0]).color, wood = W.body === 0x6b4226 ? 0x5a3520 : 0x6b4226, rub = 0x141414, red = 0xff3030;
  const RX = [Math.PI / 2, 0, 0];
  const rb = (w, h, d, c, pos, rot, r = 0.008) => b.add(roundedBox(w, h, d, r), c, pos, rot);
  switch (model) {
    case 'melee': {
      // poignée à l'origine, lame / tête vers -z
      const grip = (len, c = rub) => { b.cyl(0.018, 0.018, len, c, [0, 0, 0.04 - len / 2 + 0.06], RX, 8); for (let i = 0; i < 4; i++) b.cyl(0.02, 0.02, 0.008, dark, [0, 0, 0.08 - i * 0.03], RX, 8); };
      const bladeM = 0xc9ced4, edge = 0xeef2f6;
      switch (W.shape) {
        case 'knife':
          grip(0.13); b.box(0.06, 0.016, 0.02, steel, [0, 0, -0.03]);
          b.box(0.008, 0.035, 0.2, bladeM, [0, 0.005, -0.14]); b.box(0.009, 0.008, 0.2, edge, [0, -0.012, -0.14]);
          b.box(0.008, 0.02, 0.04, bladeM, [0, -0.002, -0.255], [0.5, 0, 0]);
          break;
        case 'machete':
          grip(0.14, wood); b.box(0.05, 0.02, 0.02, steel, [0, 0, -0.035]);
          b.box(0.008, 0.06, 0.4, bladeM, [0, 0.012, -0.24]); b.box(0.009, 0.01, 0.4, edge, [0, -0.02, -0.24]);
          b.box(0.008, 0.07, 0.06, bladeM, [0, 0.018, -0.44], [0.3, 0, 0]);
          break;
        case 'katana':
          grip(0.24, 0x1b1b2a); for (let i = 0; i < 6; i++) b.box(0.042, 0.042, 0.008, 0xe9e1c8, [0, 0, 0.12 - i * 0.04], [0, 0, 0.785]);
          b.cyl(0.045, 0.045, 0.012, 0xc9a43a, [0, 0, -0.09], RX, 12);
          b.box(0.008, 0.03, 0.62, bladeM, [0, 0.008, -0.41]); b.box(0.009, 0.007, 0.62, edge, [0, -0.01, -0.41]);
          b.box(0.008, 0.028, 0.05, bladeM, [0, 0.0, -0.73], [0.4, 0, 0]);
          break;
        case 'bat':
          b.cyl(0.02, 0.022, 0.2, rub, [0, 0, 0.0], RX, 10); b.cyl(0.028, 0.028, 0.02, wood, [0, 0, 0.1], RX, 10);
          b.cyl(0.022, 0.042, 0.3, wood, [0, 0, -0.25], RX, 12); b.cyl(0.042, 0.042, 0.18, wood, [0, 0, -0.49], RX, 12);
          b.sphere(0.042, wood, [0, 0, -0.58], 1, 10);
          break;
        case 'axe':
          b.cyl(0.02, 0.022, 0.6, wood, [0, 0, -0.2], RX, 10); grip(0.12);
          b.box(0.02, 0.06, 0.06, dark, [0, 0, -0.46]);
          b.box(0.014, 0.17, 0.09, steel, [0, 0.07, -0.46]); b.box(0.016, 0.02, 0.11, edge, [0, 0.16, -0.46]);
          break;
        case 'hammer':
          b.cyl(0.022, 0.024, 0.62, dark, [0, 0, -0.22], RX, 10); grip(0.14);
          b.add(roundedBox(0.09, 0.09, 0.18, 0.01), steel, [0, 0.0, -0.53], [0, 0, 0]);
          b.box(0.1, 0.1, 0.02, dark, [0, 0, -0.45]); b.box(0.1, 0.1, 0.02, dark, [0, 0, -0.61]);
          break;
        case 'pan':
          grip(0.16, rub); b.cyl(0.012, 0.012, 0.14, steel, [0, 0, -0.08], RX, 8);
          b.cyl(0.13, 0.11, 0.035, 0x2a2a2a, [0, 0, -0.27], [0, 0, 0], 20); b.cyl(0.115, 0.115, 0.005, 0x4a4a4a, [0, 0.016, -0.27], [0, 0, 0], 20);
          break;
        case 'crowbar':
          b.cyl(0.014, 0.014, 0.55, 0xb3262a, [0, 0, -0.18], RX, 8);
          b.cyl(0.014, 0.014, 0.1, 0xb3262a, [0, 0.04, -0.47], [0.9, 0, 0], 8); b.box(0.03, 0.006, 0.03, steel, [0, 0.08, -0.5]);
          b.cyl(0.014, 0.014, 0.08, 0xb3262a, [0, -0.03, 0.12], [-0.6, 0, 0], 8);
          break;
      }
      break;
    }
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
  const base = b.build();
  const L = W.len || 1;
  if (L !== 1) base.scale(1, 1, L);
  // accessoires propres à chaque arme
  const x = new ColorBuilder();
  const by = BARREL_Y[model], mz = (MUZZLE_Z[model] ?? -0.3) * L;
  if (W.sup) { x.cyl(0.024, 0.024, 0.15, rub, [0, by, mz - 0.07], RX, 12); x.cyl(0.025, 0.025, 0.01, acc, [0, by, mz - 0.01], RX, 12); }
  if (W.cyl) { x.cyl(0.032, 0.032, 0.05, steel, [0, 0.06, -0.035], RX, 6); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; x.cyl(0.006, 0.006, 0.052, dark, [Math.cos(a) * 0.022, 0.06 + Math.sin(a) * 0.022, -0.035], RX, 5); } }
  if (W.drum) { const mp = MAG_POS[model]; x.cyl(0.075, 0.075, 0.07, dark, [mp[0], mp[1] - 0.02, mp[2] * L], [0, 0, Math.PI / 2], 16); x.cyl(0.05, 0.05, 0.075, acc, [mp[0], mp[1] - 0.02, mp[2] * L], [0, 0, Math.PI / 2], 16); }
  if (W.bipod) for (const sx of [-0.035, 0.035]) x.box(0.01, 0.16, 0.01, dark, [sx, by - 0.09, mz * 0.78], [0.35, 0, sx * 6]);
  if (W.scope && model === 'rifle') { x.cyl(0.026, 0.026, 0.22, dark, [0, 0.175, -0.12], RX, 12); x.cyl(0.032, 0.026, 0.05, dark, [0, 0.175, -0.25], RX, 12); x.cyl(0.03, 0.03, 0.004, 0x4fa3ff, [0, 0.175, -0.276], RX, 12); }
  // marquage de rareté : bandes colorées sur la carcasse (plus nombreuses quand la rareté monte)
  if (model === 'melee') for (let i = 0; i <= rar; i++) x.cyl(0.023, 0.023, 0.012, acc, [0, 0, 0.1 - i * 0.03], RX, 10);
  else for (let i = 0; i <= rar; i++) x.box(0.066 + (model === 'pistol' ? -0.016 : 0), 0.012, 0.014, acc, [0, by + (model === 'pistol' ? 0.0 : -0.01), -0.05 * L - i * 0.03]);
  const extra = x.build();
  const geo = mergeGeometries([base, extra]) || base;
  base.dispose(); extra.dispose();
  geo.userData.shared = true;
  return geo;
}

export function weaponModel(key, rar = 0) {
  if (!WEAPONS[key]) key = 'pistol';
  const ck = key + ':' + rar + (MODELS.enabled ? ':b' : '');
  if (!geoCache[ck]) geoCache[ck] = buildWeaponGeo(key, rar);
  const m = new THREE.Mesh(geoCache[ck], wMatGet());
  m.castShadow = true;
  const g = new THREE.Group();
  g.add(m);
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.07, muzzleZ(key));
  g.add(muzzle);
  g.userData.muzzle = muzzle;
  return g;
}

let pickGeo = null;
function pickupGeos() {
  if (pickGeo) return pickGeo;
  if (hasModel('i_med')) {   // objets modélisés dans Blender (blender/props.py)
    pickGeo = { med: modelGeo('i_med'), ammo: modelGeo('i_ammo'), bandage: modelGeo('i_bandage'), bigmed: modelGeo('i_bigmed'), armor: modelGeo('i_armor') };
    for (const k in pickGeo) pickGeo[k].userData.shared = true;
    return pickGeo;
  }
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
  const band = new ColorBuilder();                                   // rouleau de bandage
  band.cyl(0.075, 0.075, 0.12, 0xf5f0e6, [-0.07, 0.11, 0], [0, 0, Math.PI / 2], 14);
  band.cyl(0.03, 0.03, 0.122, 0xd8d0c0, [-0.07, 0.11, 0], [0, 0, Math.PI / 2], 8);
  band.box(0.16, 0.012, 0.11, 0xf5f0e6, [0.06, 0.04, 0]);
  band.box(0.04, 0.013, 0.012, 0xe53935, [0.08, 0.047, 0]); band.box(0.012, 0.013, 0.04, 0xe53935, [0.08, 0.047, 0]);
  const big = new ColorBuilder();                                    // grosse trousse (sac rouge)
  big.add(roundedBox(0.56, 0.3, 0.32, 0.07), 0xc62828, [0, 0.27, 0]);
  big.box(0.16, 0.05, 0.33, 0xffffff, [0, 0.29, 0]); big.box(0.05, 0.16, 0.33, 0xffffff, [0, 0.29, 0]);
  big.box(0.58, 0.03, 0.04, 0x222222, [0, 0.4, 0]);                  // fermeture éclair
  for (const x of [-0.12, 0.12]) big.box(0.03, 0.12, 0.03, 0x222222, [x, 0.47, 0]);
  big.box(0.27, 0.03, 0.03, 0x222222, [0, 0.53, 0]);
  const vest = new ColorBuilder();                                   // gilet pare-balles
  vest.add(roundedBox(0.44, 0.5, 0.16, 0.06), 0x3b4231, [0, 0.36, 0]);
  vest.box(0.3, 0.3, 0.02, 0x2c3224, [0, 0.34, -0.085]);              // plaque avant
  for (const x of [-0.14, 0.14]) vest.box(0.1, 0.16, 0.12, 0x3b4231, [x, 0.66, 0]);   // épaules
  vest.box(0.24, 0.12, 0.18, 0x15171a, [0, 0.66, 0]);                 // col
  for (let i = 0; i < 3; i++) vest.box(0.34, 0.025, 0.02, 0x262a20, [0, 0.2 + i * 0.08, -0.098]);
  pickGeo = { med: med.build(), ammo: ammo.build(), bandage: band.build(), bigmed: big.build(), armor: vest.build() };
  for (const k in pickGeo) pickGeo[k].userData.shared = true;
  return pickGeo;
}

// Objets au sol (armes, soins, munitions) avec halo coloré
// ---------------------------------------------------------------- caisse d'armes (2 armes dedans)
let crateGeo = null;
function crateGeos() {
  if (crateGeo) return crateGeo;
  if (hasModel('i_wcrate')) {
    crateGeo = { body: modelGeo('i_wcrate'), lid: modelGeo('i_wcrate_lid') };
    crateGeo.body.userData.shared = crateGeo.lid.userData.shared = true;
    return crateGeo;
  }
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
    const w = weaponModel(item.weapon, item.rar || 0);
    w.rotation.y = Math.PI / 2;
    w.scale.setScalar(1.5);
    w.position.y = 0.35;
    g.add(w);
    color = (RARITIES[item.rar || 0] || RARITIES[0]).color;
  } else if (item.kind === 'nade') {
    const holder = new THREE.Group();
    for (let i = 0; i < Math.min(3, item.n || 1); i++) { const m = nadeMesh(item.nade); m.scale.setScalar(1.8); m.position.set((i - 0.5) * 0.16, 0.2, (i % 2) * 0.08); holder.add(m); }
    g.add(holder);
    color = NADES[item.nade]?.color ?? 0x88aa55;
  } else if (item.kind === 'att') {
    const A = ATTS[item.att] || ATTS.sil;
    color = A.color;
    const holder = new THREE.Group(), dark = new THREE.MeshStandardMaterial({ color: 0x23262c, roughness: 0.5, metalness: 0.7 });
    const acc = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35, roughness: 0.4, metalness: 0.5 });
    if (item.att === 'sil') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 16), dark); m.rotation.z = Math.PI / 2; holder.add(m);
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 16), acc); r.rotation.z = Math.PI / 2; r.position.x = 0.15; holder.add(r);
    } else if (item.att === 'scope') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.34, 16), dark); m.rotation.z = Math.PI / 2; holder.add(m);
      for (const x of [-0.17, 0.17]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.08, 16), dark); l.rotation.z = Math.PI / 2; l.position.x = x; holder.add(l);
        const gl = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), acc); gl.position.x = x + Math.sign(x) * 0.041; gl.rotation.y = Math.sign(x) * Math.PI / 2; holder.add(gl); }
      const mt = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.05), dark); mt.position.y = -0.06; holder.add(mt);
    } else {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.05), dark); m.rotation.z = 0.18; holder.add(m);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.06, 0.055), acc); b.position.y = -0.15; b.rotation.z = 0.18; holder.add(b);
    }
    holder.position.y = 0.28; holder.scale.setScalar(1.3);
    holder.traverse(o => { if (o.isMesh) o.castShadow = true; });
    g.add(holder);
  } else if (item.kind === 'armor') {
    const holder = new THREE.Group();
    const m = new THREE.Mesh(pickupGeos().armor, wMatGet()); m.castShadow = true; holder.add(m);
    color = (RARITIES[item.rar || 0] || RARITIES[0]).color;
    // bande de couleur de la rareté sur la plaque
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.01), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.5 }));
    band.position.set(0, 0.42, -0.1); holder.add(band);
    holder.scale.setScalar(0.9);
    g.add(holder);
  } else {
    const m = new THREE.Mesh(pickupGeos()[HEALS[item.kind] ? item.kind : 'ammo'], wMatGet());
    m.castShadow = true;
    if (item.kind === 'bandage') m.scale.setScalar(1.7);
    g.add(m);
    color = HEALS[item.kind] ? HEALS[item.kind].color : 0xd4af37;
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
  if (item.kind === 'weapon' || item.kind === 'armor') {
    const rr = item.rar || 0;
    beam.scale.y = 1 + rr * 0.6; beam.position.y = 0.8 * beam.scale.y;
    beam.material.opacity = 0.12 + rr * 0.05; ring.material.opacity = 0.55 + rr * 0.1;
  }
  g.add(beam);
  g.userData.spin = g.children[0];
  return g;
}
