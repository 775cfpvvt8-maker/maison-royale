// Sons WebAudio : tirs = vrais enregistrements (CC0), le reste est synthétisé
let ctx = null, master = null, noiseBuf = null, busGun = null, busStep = null;
// réglages de volume (0..1) : général, armes, pas — sauvegardés par main.js
const VOL = { master: 1, guns: 1, steps: 1 };
export function setVolumes(v) { Object.assign(VOL, v); applyVolumes(); }
export const getVolumes = () => ({ ...VOL });
function applyVolumes() {
  if (!ctx) return;
  master.gain.value = 0.5 * VOL.master;
  busGun.gain.value = VOL.guns;
  busStep.gain.value = VOL.steps;
}

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
    busGun = ctx.createGain(); busGun.connect(master);
    busStep = ctx.createGain(); busStep.connect(master);
    applyVolumes();
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    loadSamples();
  } catch (e) { ctx = null; }
}

// ---- vrais sons d'armes (chargés une fois, décodés en mémoire)
const samples = {};
let sampleNames = [], voices = 0;
// sons d'interface / objets / impacts / pas (toujours chargés)
const EXTRA = ['ui/hit', 'ui/head', 'ui/glass1', 'ui/glass2', 'ui/crate', 'ui/latch', 'ui/weapon', 'ui/dry', 'ui/fall',
  'ui/bandage', 'ui/zip', 'ui/armor', 'impact/conc1', 'impact/conc2', 'impact/wood2', 'impact/dirt1', 'impact/dirt2',
  'impact/ric1', 'impact/ric2', 'impact/flesh2', 'impact/flesh3',
  ...['wood', 'carpet', 'concrete', 'grass'].flatMap(s => [0, 1, 2, 3, 4].map(i => `steps/${s}${i}`))];
export function setGunSamples(names) { sampleNames = [...new Set([...names, ...EXTRA])]; if (ctx) loadSamples(); }
function loadSamples() {
  for (const n of sampleNames) {
    if (samples[n] !== undefined) continue;
    samples[n] = null;
    fetch(`sfx/${n.includes('/') ? n : 'guns/' + n}.mp3`).then(r => r.ok ? r.arrayBuffer() : Promise.reject())
      .then(b => new Promise((ok, ko) => ctx.decodeAudioData(b, ok, ko)))
      .then(buf => { samples[n] = buf; }).catch(() => { delete samples[n]; });
  }
}
// bruitage enregistré (corps à corps, grenades) : même moteur que les tirs
export const playFx = (sfx, vol = 1, pan = 0, dist = 0) => playGun(sfx, vol, pan, false, dist);
// sfx = [fichier, hauteur] ; dist = 0 (sur soi) .. 1 (loin) ; renvoie false si pas encore chargé
export function playGun(sfx, vol = 1, pan = 0, quiet = false, dist = 0) {
  if (!ctx || vol < 0.02 || !sfx) return false;
  const buf = samples[sfx[0]];
  if (!buf) return false;
  if (voices > 28) return true;               // évite la saturation en plein combat
  const t = ctx.currentTime;
  const src = ctx.createBufferSource(); src.buffer = buf;
  src.playbackRate.value = sfx[1] * (0.96 + Math.random() * 0.08);
  let node = src;
  // la distance (et un silencieux) étouffe les aigus
  const cut = (quiet && sfx[0] !== 'supp22' ? 2200 : 18000) * (1 - 0.8 * dist);
  if (cut < 17000) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = Math.max(500, cut); node.connect(f); node = f; }
  const g = ctx.createGain(); g.gain.value = vol * 0.95; node.connect(g); node = g;
  if (pan && ctx.createStereoPanner) { const sp = ctx.createStereoPanner(); sp.pan.value = Math.max(-1, Math.min(1, pan)); node.connect(sp); node = sp; }
  const n0 = sfx[0];
  node.connect(n0.startsWith('steps/') ? busStep : (!n0.includes('/') || n0.startsWith('reload/')) ? busGun : master);
  voices++; src.onended = () => voices--;
  src.start(t);
  return true;
}

const PROFILES = {
  pistol:  { dur: 0.16, freq: 1800, q: 0.8, vol: 0.55, thump: 140 },
  smg:     { dur: 0.09, freq: 2400, q: 0.9, vol: 0.4, thump: 180 },
  rifle:   { dur: 0.14, freq: 1500, q: 0.7, vol: 0.55, thump: 110 },
  shotgun: { dur: 0.32, freq: 900, q: 0.6, vol: 0.8, thump: 70 },
  sniper:  { dur: 0.5, freq: 700, q: 0.5, vol: 0.9, thump: 55 },
  punch:   { dur: 0.08, freq: 400, q: 1, vol: 0.4, thump: 90 },
};

// vol : atténuation selon la distance (0..1)
export function playShot(kind, vol = 1) {
  if (!ctx || vol < 0.02) return;
  const p = PROFILES[kind] || PROFILES.pistol;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  f.type = 'lowpass'; f.frequency.setValueAtTime(p.freq * 3, t); f.frequency.exponentialRampToValueAtTime(p.freq * 0.3, t + p.dur);
  f.Q.value = p.q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(p.vol * vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + p.dur);
  src.connect(f); f.connect(g); g.connect(busGun);
  src.start(t, Math.random() * 0.5, p.dur + 0.05);
  // "boum" grave
  const o = ctx.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(p.thump * 2, t);
  o.frequency.exponentialRampToValueAtTime(p.thump * 0.5, t + p.dur);
  const og = ctx.createGain();
  og.gain.setValueAtTime(p.vol * vol * 0.8, t);
  og.gain.exponentialRampToValueAtTime(0.001, t + p.dur);
  o.connect(og); og.connect(busGun);
  o.start(t); o.stop(t + p.dur + 0.05);
}

// verre brisé : craquement aigu + tintements des éclats
export function playGlass(vol = 1) {
  if (!ctx || vol < 0.02) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  f.type = 'highpass'; f.frequency.value = 2500;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.55 * vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t, Math.random() * 0.5, 0.4);
  for (let i = 0; i < 9; i++) {
    const tt = t + 0.04 + Math.random() * 0.7;
    const o = ctx.createOscillator();
    o.type = 'sine'; o.frequency.value = 3000 + Math.random() * 4500;
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.setValueAtTime(0.07 * vol, tt);
    og.gain.exponentialRampToValueAtTime(0.0001, tt + 0.12);
    o.connect(og); og.connect(master);
    o.start(t); o.stop(tt + 0.15);
  }
}

export function playBeep(freq = 600, dur = 0.08, vol = 0.25, type = 'square') {
  if (!ctx) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  o.type = type; o.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.02);
}


// explosion : souffle filtré + grondement grave
export function playBoom(vol = 1) {
  if (!ctx || vol < 0.02) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(2400, t); f.frequency.exponentialRampToValueAtTime(180, t + 0.9);
  const g = ctx.createGain(); g.gain.setValueAtTime(1.1 * vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
  src.connect(f); f.connect(g); g.connect(master); src.start(t, 0, 1.2);
  const o = ctx.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(28, t + 0.8);
  const og = ctx.createGain(); og.gain.setValueAtTime(1.0 * vol, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
  o.connect(og); og.connect(master); o.start(t); o.stop(t + 1);
}
// fumigène : sifflement continu
export function playHiss(vol = 1, dur = 2.5) {
  if (!ctx || vol < 0.02) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 3200; f.Q.value = 0.7;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25 * vol, t + 0.1); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f); f.connect(g); g.connect(master); src.start(t); src.stop(t + dur + 0.1);
}
// coup d'arme blanche : "whoosh"
export function playSwing(vol = 1) {
  if (!ctx || vol < 0.02) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource(); src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2200, t + 0.12); f.frequency.exponentialRampToValueAtTime(700, t + 0.22);
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35 * vol, t + 0.08); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
  src.connect(f); f.connect(g); g.connect(master); src.start(t, Math.random() * 0.5, 0.3);
}


// bruit de pas selon le sol ; pan : -1 (gauche) .. 1 (droite)
const STEP_SND = {
  wood:     { f: 650,  q: 0.9, dur: 0.09, thump: 110, tv: 0.7, nv: 0.55 },
  tile:     { f: 2600, q: 1.4, dur: 0.05, thump: 170, tv: 0.35, nv: 0.5 },
  concrete: { f: 1500, q: 0.8, dur: 0.07, thump: 130, tv: 0.45, nv: 0.55 },
  carpet:   { f: 380,  q: 0.6, dur: 0.07, thump: 90,  tv: 0.35, nv: 0.3 },
  grass:    { f: 2800, q: 0.45, dur: 0.14, thump: 0,  tv: 0,   nv: 0.6 },
};
// vrais pas enregistrés (Kenney, CC0) : 5 variantes par sol, le carrelage = béton plus aigu
const STEP_REAL = { wood: ['wood', 1, 0.8], carpet: ['carpet', 1, 0.75], concrete: ['concrete', 1, 0.7], tile: ['concrete', 1.18, 0.6], grass: ['grass', 1, 0.55] };
let lastStep = -1;
export function playStep(surface = 'grass', vol = 0.3, pan = 0, dist = 0) {
  if (!ctx || vol < 0.01) return;
  const r = STEP_REAL[surface] || STEP_REAL.grass;
  let i = Math.floor(Math.random() * 5); if (i === lastStep) i = (i + 1) % 5; lastStep = i;
  if (playGun(['steps/' + r[0] + i, r[1]], vol * r[2] * 2.2, pan, false, dist)) return;
  const p = STEP_SND[surface] || STEP_SND.grass;
  const t = ctx.currentTime, rv = 0.85 + Math.random() * 0.3;
  let out = busStep;
  if (pan && ctx.createStereoPanner) { const sp = ctx.createStereoPanner(); sp.pan.value = Math.max(-1, Math.min(1, pan)); sp.connect(busStep); out = sp; }
  const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.playbackRate.value = rv;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = p.f * rv; f.Q.value = p.q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(p.nv * vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + p.dur * rv);
  src.connect(f); f.connect(g); g.connect(out);
  src.start(t, Math.random() * 0.8, p.dur + 0.05);
  if (surface === 'grass') {   // deuxième froissement
    const s2 = ctx.createBufferSource(); s2.buffer = noiseBuf;
    const f2 = ctx.createBiquadFilter(); f2.type = 'highpass'; f2.frequency.value = 3500;
    const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.0001, t + 0.03); g2.gain.exponentialRampToValueAtTime(0.3 * vol, t + 0.05); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    s2.connect(f2); f2.connect(g2); g2.connect(out); s2.start(t, Math.random() * 0.8, 0.2);
  }
  if (p.thump) {
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(p.thump * rv, t); o.frequency.exponentialRampToValueAtTime(p.thump * 0.5, t + 0.06);
    const og = ctx.createGain(); og.gain.setValueAtTime(p.tv * vol, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(og); og.connect(out); o.start(t); o.stop(t + 0.09);
  }
}

const pick = a => a[Math.floor(Math.random() * a.length)];
// impact de balle selon la matière : 'c' béton/pierre, 'w' bois, 'm' métal, 'd' terre/herbe, 'f' chair
const IMPACTS = { c: ['impact/conc1', 'impact/conc2'], w: ['fx/wood', 'impact/wood2'], m: ['fx/metal1', 'fx/metal2'],
  d: ['impact/dirt1', 'impact/dirt2'], f: ['fx/flesh', 'impact/flesh2', 'impact/flesh3'] };
export function playImpact(mat = 'c', vol = 1, pan = 0, dist = 0) {
  if (vol < 0.03) return;
  const k = mat === 'f' ? 0.55 : mat === 'd' ? 0.45 : 0.4;
  playGun([pick(IMPACTS[mat] || IMPACTS.c), 1], vol * k, pan, false, dist);
  if ((mat === 'c' || mat === 'm') && Math.random() < 0.18) playGun([pick(['impact/ric1', 'impact/ric2']), 1], vol * 0.3, pan, false, dist);
}

export const sfx = {
  hit: () => playFx(['ui/hit', 1.1], 0.45) || playBeep(1200, 0.05, 0.15, 'triangle'),
  head: () => { playFx(['ui/hit', 1.35], 0.5) || playBeep(1600, 0.06, 0.2, 'triangle'); playFx(['ui/head', 1], 0.55); },
  pickup: () => { playBeep(660, 0.06, 0.2, 'sine'); setTimeout(() => playBeep(990, 0.08, 0.2, 'sine'), 60); },
  weapon: () => playFx(['ui/weapon', 1], 0.6) || sfx.pickup(),
  ammo: () => playFx(['reload/magin', 1.15], 0.5) || sfx.pickup(),
  bandage: () => playFx(['ui/bandage', 1], 0.6) || sfx.heal(),
  medkit: () => playFx(['ui/zip', 1], 0.6) || sfx.heal(),
  armor: () => playFx(['ui/armor', 0.9], 0.65) || sfx.pickup(),
  fall: (v = 1, pan = 0, dist = 0) => playFx(['ui/fall', 1], 0.6 * v, pan, dist),
  reload: () => { playBeep(300, 0.05, 0.2); setTimeout(() => playBeep(450, 0.05, 0.2), 120); },
  empty: () => playFx(['ui/dry', 1], 0.5) || playBeep(200, 0.04, 0.15),
  hurt: () => playBeep(140, 0.15, 0.3, 'sawtooth'),
  kill: () => { playBeep(500, 0.08, 0.25, 'sine'); setTimeout(() => playBeep(750, 0.08, 0.25, 'sine'), 90); setTimeout(() => playBeep(1000, 0.12, 0.25, 'sine'), 180); },
  heal: () => { playBeep(520, 0.1, 0.2, 'sine'); setTimeout(() => playBeep(780, 0.15, 0.2, 'sine'), 100); },
  step: (v) => playShot('punch', 0.08 * v),
  glass: (v = 1, pan = 0) => playFx([Math.random() < 0.5 ? 'ui/glass1' : 'ui/glass2', 1], 0.75 * v, pan, 1 - v) || playGlass(v),
  rare: (r = 2) => { const n = r >= 3 ? [523, 659, 784, 1047, 1319] : [587, 740, 880, 1175]; n.forEach((f, i) => setTimeout(() => playBeep(f, 0.11, 0.22, 'triangle'), i * 75)); },
  crate: (v = 1, pan = 0) => {
    if (v < 0.03) return;
    if (playFx(['ui/latch', 1], 0.6 * v, pan, 1 - v)) { setTimeout(() => playFx(['ui/crate', 1], 0.75 * v, pan, 1 - v), 160); return; }
    playShot('punch', 0.5 * v); setTimeout(() => playBeep(240, 0.09, 0.18 * v, 'square'), 40); setTimeout(() => playBeep(360, 0.07, 0.12 * v, 'triangle'), 140);
  },
};

// ---- mode zombies (sons synthétisés)
// gémissement rauque : voix grave en dents de scie, deux formants, souffle et gargouillis
export function playGroan(vol = 1, pan = 0, pitch = 1, dur = 1.1) {
  if (!ctx || vol < 0.02) return;
  const t = ctx.currentTime;
  const f0 = (68 + Math.random() * 38) * pitch;
  const o = ctx.createOscillator(); o.type = 'sawtooth';
  o.frequency.setValueAtTime(f0 * 1.18, t); o.frequency.linearRampToValueAtTime(f0, t + dur * 0.35); o.frequency.linearRampToValueAtTime(f0 * 0.78, t + dur);
  const lfo = ctx.createOscillator(); lfo.frequency.value = 5 + Math.random() * 6;
  const lg = ctx.createGain(); lg.gain.value = f0 * 0.07; lfo.connect(lg); lg.connect(o.frequency);
  const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 420 + Math.random() * 180; f1.Q.value = 4;
  const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 850 + Math.random() * 350; f2.Q.value = 6;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.7 * vol, t + 0.12);
  g.gain.setValueAtTime(0.7 * vol, t + dur * 0.55); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g);
  const n = ctx.createBufferSource(); n.buffer = noiseBuf;
  const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 650; nf.Q.value = 1.1;
  const ng = ctx.createGain(); ng.gain.setValueAtTime(0.0001, t); ng.gain.exponentialRampToValueAtTime(0.3 * vol, t + 0.1); ng.gain.exponentialRampToValueAtTime(0.001, t + dur);
  n.connect(nf); nf.connect(ng);
  const out = ctx.createGain(); out.gain.value = 0.65;
  const am = ctx.createOscillator(); am.frequency.value = 8 + Math.random() * 9;
  const amg = ctx.createGain(); amg.gain.value = 0.35; am.connect(amg); amg.connect(out.gain);
  g.connect(out); ng.connect(out);
  let node = out;
  if (pan && ctx.createStereoPanner) { const sp = ctx.createStereoPanner(); sp.pan.value = Math.max(-1, Math.min(1, pan)); node.connect(sp); node = sp; }
  node.connect(master);
  for (const s of [o, lfo, am]) { s.start(t); s.stop(t + dur + 0.05); }
  n.start(t, Math.random() * 0.5, dur + 0.05);
}
// petites mélodies : début / fin de manche, achat, bonus
export function playJingle(kind, vol = 1, pan = 0) {
  if (!ctx || vol < 0.02) return;
  const t0 = ctx.currentTime;
  const out = ctx.createGain(); out.gain.value = vol;
  let node = out;
  if (pan && ctx.createStereoPanner) { const sp = ctx.createStereoPanner(); sp.pan.value = Math.max(-1, Math.min(1, pan)); node.connect(sp); node = sp; }
  node.connect(master);
  const tone = (f, at, dur, type = 'triangle', v = 0.25) => {
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
    const g = ctx.createGain(); const t = t0 + at;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.03); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
  };
  if (kind === 'start') {        // grave et inquiétant
    tone(55, 0, 2.6, 'sawtooth', 0.12); tone(82.4, 0, 2.6, 'sine', 0.2);
    [220, 207.7, 196, 164.8].forEach((f, i) => tone(f, i * 0.42, 0.9, 'triangle', 0.2));
    tone(110, 1.7, 1.4, 'square', 0.06);
  } else if (kind === 'end') {   // soulagement
    [196, 246.9, 293.7, 392].forEach((f, i) => tone(f, i * 0.2, 1.1, 'triangle', 0.18));
    tone(98, 0, 1.6, 'sine', 0.18);
  } else if (kind === 'buy') {   // tiroir-caisse
    tone(1318, 0, 0.12, 'square', 0.1); tone(1760, 0.07, 0.4, 'triangle', 0.2); tone(2637, 0.1, 0.5, 'sine', 0.1);
  } else if (kind === 'pow') {   // bonus
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.07, 0.25, 'triangle', 0.18));
  }
}
