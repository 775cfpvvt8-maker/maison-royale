// Profil du joueur (sauvegardé sur l'appareil) et personnalisation débloquable
const KEY = 'mr_profile';
const DEF = { games: 0, wins: 0, kills: 0, best: 0, dmg: 0, time: 0 };

export function loadProfile() {
  try { return { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) { return { ...DEF }; }
}
export function saveProfile(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* stockage plein ou bloqué */ } }

// résultat d'une partie : { win, kills, dmg, sec }
export function recordGame(r) {
  const p = loadProfile();
  const before = unlockedCount(p.wins);
  p.games++; if (r.win) p.wins++;
  p.kills += r.kills || 0; p.best = Math.max(p.best, r.kills || 0);
  p.dmg += Math.round(r.dmg || 0); p.time += Math.round(r.sec || 0);
  saveProfile(p);
  // nouveaux objets débloqués par cette victoire
  const newly = [...COLORS, ...HATS].filter(x => x.wins > 0 && x.wins === p.wins && r.win);
  return { p, newly, before };
}
const unlockedCount = (w) => [...COLORS, ...HATS].filter(x => x.wins <= w).length;

// couleurs du gilet (les 10 premières sont celles par défaut)
export const COLORS = [
  { c: 0xff6b35, name: 'Orange', wins: 0 }, { c: 0x3d8bff, name: 'Bleu', wins: 0 }, { c: 0x2ecc71, name: 'Vert', wins: 0 },
  { c: 0xf1c40f, name: 'Jaune', wins: 0 }, { c: 0xe84393, name: 'Rose', wins: 0 }, { c: 0x9b59b6, name: 'Violet', wins: 0 },
  { c: 0x1abc9c, name: 'Turquoise', wins: 0 }, { c: 0xe74c3c, name: 'Rouge', wins: 0 }, { c: 0x95a5a6, name: 'Gris', wins: 0 },
  { c: 0x34495e, name: 'Marine', wins: 0 },
  { c: 0x4b5320, name: 'Camouflage', wins: 2 }, { c: 0x111317, name: 'Noir', wins: 4 },
  { c: 0xf5f5f5, name: 'Blanc neige', wins: 7 }, { c: 0xd4af37, name: 'Or', wins: 12 },
];
// couvre-chefs (index utilisé par character.js ; -1 = au hasard)
export const HATS = [
  { id: -1, name: 'Au hasard', wins: 0 },
  { id: 0, name: 'Cheveux courts', wins: 0 }, { id: 1, name: 'Casquette', wins: 0 }, { id: 2, name: 'Bonnet', wins: 0 },
  { id: 5, name: 'Queue de cheval', wins: 0 }, { id: 3, name: 'Casque tactique', wins: 1 }, { id: 4, name: 'Crête', wins: 3 },
  { id: 6, name: 'Béret', wins: 5 }, { id: 7, name: 'Bandana', wins: 8 }, { id: 8, name: 'Couronne', wins: 15 },
];

export function loadLook() {
  const w = loadProfile().wins;
  let color = +(localStorage.getItem('mr_color') ?? -1), hat = +(localStorage.getItem('mr_hat') ?? -1);
  if (!COLORS.some(x => x.c === color && x.wins <= w)) color = -1;
  if (!HATS.some(x => x.id === hat && x.wins <= w)) hat = -1;
  return { color, hat };
}
export function saveLook(l) { localStorage.setItem('mr_color', l.color); localStorage.setItem('mr_hat', l.hat); }
