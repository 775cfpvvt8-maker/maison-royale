// Petites fonctions utilitaires partagées
export function mulberry32(seed) {
  let a = seed >>> 0;
  const r = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.range = (a0, b0) => a0 + r() * (b0 - a0);
  r.int = (a0, b0) => Math.floor(a0 + r() * (b0 - a0 + 1));
  r.pick = (arr) => arr[Math.floor(r() * arr.length)];
  r.chance = (p) => r() < p;
  return r;
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
export function angleDiff(a, b) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export const PLAYER_COLORS = [
  0xff6b35, 0x3d8bff, 0x2ecc71, 0xf1c40f, 0xe84393,
  0x9b59b6, 0x1abc9c, 0xe74c3c, 0x95a5a6, 0x34495e,
];

const BOT_NAMES = ['Bobby', 'Zorg', 'Kiki', 'Mimi', 'Rocco', 'Nina', 'Taz', 'Lulu', 'Max', 'Gégé', 'Pixel', 'Bulle', 'Rex', 'Sushi'];
export function botName(i, r = Math.random) {
  return '🤖 ' + BOT_NAMES[Math.floor(r() * BOT_NAMES.length)] + (i + 1);
}

export function isTouchDevice() {
  return ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
}
