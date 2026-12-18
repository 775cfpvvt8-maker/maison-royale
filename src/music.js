// Musique de fond (CC0, voir public/music/CREDITS.txt) : un morceau calme au menu,
// un morceau plus tendu quand la zone se resserre / en fin de partie. Fondus enchaînés.
const TRACKS = { menu: { src: 'music/menu.mp3', base: 0.45 }, combat: { src: 'music/combat.mp3', base: 0.28 } };
const els = {};
let want = null, vol = { master: 1, music: 0.6 }, unlocked = false, hidden = false, timer = 0;

function el(name) {
  if (!els[name]) {
    const a = new Audio(TRACKS[name].src);
    a.loop = true; a.preload = 'none'; a.volume = 0; a._lvl = 0;
    els[name] = a;
  }
  return els[name];
}
function tick() {
  let busy = false;
  for (const name of Object.keys(TRACKS)) {
    const on = want === name && !hidden && vol.music > 0 && vol.master > 0;
    if (!on && !els[name]) continue;
    const a = el(name);
    const target = on ? 1 : 0;
    a._lvl += Math.sign(target - a._lvl) * Math.min(Math.abs(target - a._lvl), 0.1);  // ~1,5 s de fondu
    a.volume = Math.max(0, Math.min(1, a._lvl * TRACKS[name].base * vol.music * vol.master));
    if (on && a.paused && unlocked) a.play().catch(() => {});
    if (!on && a._lvl <= 0 && !a.paused) a.pause();
    if (a._lvl !== target) busy = true;
  }
  if (!busy) { clearInterval(timer); timer = 0; }
}
const kick = () => { if (!timer) timer = setInterval(tick, 150); tick(); };

/** Choisit le morceau : 'menu', 'combat' ou null (silence). */
export function setMusic(name) { if (name !== want) { want = name; kick(); } }
export function setMusicVolumes(v) { Object.assign(vol, v); kick(); }
// les navigateurs bloquent la lecture avant un geste de l'utilisateur
const unlock = () => { unlocked = true; kick(); removeEventListener('pointerdown', unlock); removeEventListener('keydown', unlock); };
addEventListener('pointerdown', unlock); addEventListener('keydown', unlock);
document.addEventListener('visibilitychange', () => { hidden = document.hidden; kick(); });
