// Menus, salon multijoueur et boucle principale
import * as THREE from 'three';
import { Game, QUALITY } from './game.js';
import { MAPS } from './map.js';
import { loadProfile, loadLook, saveLook, COLORS, HATS } from './profile.js';
import { setAnisotropy } from './textures.js';
import { Hud } from './hud.js';
import { Input } from './input.js';
import { HostNet, ClientNet, makeCode, MAX_PLAYERS } from './net.js';
import { initAudio, setGunSamples, setVolumes } from './audio.js';
import { setMusic, setMusicVolumes } from './music.js';
import { GUN_SAMPLES } from './weapons.js';
import { loadModels, MODELS } from './models.js';
setGunSamples(GUN_SAMPLES);
import { PLAYER_COLORS, botName, isTouchDevice, mulberry32 } from './util.js';

const $ = (id) => document.getElementById(id);
const canvas = $('game');
const touch = isTouchDevice();

const renderer = new THREE.WebGLRenderer({ canvas, antialias: !touch, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
setAnisotropy(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const input = new Input(canvas);
if (touch) input.setupTouch();
const hud = new Hud();
const game = new Game(renderer, hud, input);
let quality = localStorage.getItem('mr_quality');
if (!QUALITY[quality]) quality = touch ? 'moyen' : 'eleve';
function applyQuality() {
  game.q = QUALITY[quality];
  MODELS.enabled = quality !== 'bas';   // modèles Blender détaillés, sauf en qualité basse
  renderer.setPixelRatio(Math.min(devicePixelRatio, game.q.pixel));
  renderer.setSize(innerWidth, innerHeight);
  localStorage.setItem('mr_quality', quality);
  document.querySelectorAll('#qualSeg button').forEach(b => b.classList.toggle('on', b.dataset.v === quality));
}
applyQuality();
document.querySelectorAll('#qualSeg button').forEach(b => b.onclick = () => { quality = b.dataset.v; applyQuality(); });

// ------------------------------------------------ réglages du menu
const settings = {
  name: localStorage.getItem('mr_name') || '',
  map: localStorage.getItem('mr_map') || 'moyenne',
  bots: localStorage.getItem('mr_bots') !== '0',
  botCount: +(localStorage.getItem('mr_botCount') || 5),
  diff: localStorage.getItem('mr_diff') || 'normal',
  mode: localStorage.getItem('mr_mode') || 'br',
  teamSize: +(localStorage.getItem('mr_teamSize') || 2),
  tod: localStorage.getItem('mr_tod') || 'cycle',
};
if (!MAPS[settings.map]) settings.map = 'moyenne';
$('name').value = settings.name;

// ------------------------------------------------ réglages : volumes et sensibilités (sauvegardés)
const OPTS = [
  // id, clé localStorage, défaut, affichage, application
  ['volMaster', 'mr_volMaster', 100, v => v + ' %', v => { setVolumes({ master: v / 100 }); setMusicVolumes({ master: v / 100 }); }],
  ['volMusic', 'mr_volMusic', 60, v => v + ' %', v => setMusicVolumes({ music: v / 100 })],
  ['volGuns', 'mr_volGuns', 100, v => v + ' %', v => setVolumes({ guns: v / 100 })],
  ['volSteps', 'mr_volSteps', 100, v => v + ' %', v => setVolumes({ steps: v / 100 })],
  ['sens', 'mr_sens', 1, v => '×' + v.toFixed(1), v => { input.sens = v; }],
  ['sensTouch', 'mr_sensTouch', 1, v => '×' + v.toFixed(1), v => { input.sensTouch = v; }],
  ['sensAim', 'mr_sensAim', 1, v => '×' + v.toFixed(1), v => { input.sensAim = v; }],
];
for (const [id, key, def, fmt, apply] of OPTS) {
  const st = localStorage.getItem(key), v0 = st === null || isNaN(+st) ? def : +st;
  $(id).value = v0; $(id + 'V').textContent = fmt(v0); apply(v0);
  $(id).oninput = (e) => { const v = +e.target.value; $(id + 'V').textContent = fmt(v); apply(v); localStorage.setItem(key, v); };
}
// musique : calme au menu, tendue quand la zone se resserre / fin de partie, silence sinon
setInterval(() => {
  if (!game.running) return setMusic('menu');
  const z = game.zone;
  const tense = game.state === 'play' && z && (game.zm ? game.zw?.wave > 0 && !(game.zw.breakT > 0) : game.dm ? z.left > 0 && z.left < 60 : (z.shrinking || game.aliveCount() <= 3));
  setMusic(tense ? 'combat' : null);
}, 500);
let settingsFrom = 'menu';
const openSettings = (from) => { settingsFrom = from; show('settings'); };
$('btnSettings').onclick = () => openSettings('menu');
$('btnSettings2').onclick = () => openSettings('pause');
$('btnSettingsBack').onclick = () => show(settingsFrom);
$('btnTuto').onclick = () => { localStorage.removeItem('mr_tuto'); $('btnTuto').textContent = '✅ Le tutoriel sera rejoué à la prochaine partie'; };

function renderMenu() {
  document.querySelectorAll('#mapSeg button').forEach(b => b.classList.toggle('on', b.dataset.v === settings.map));
  document.querySelectorAll('#diffSeg button').forEach(b => b.classList.toggle('on', b.dataset.v === settings.diff));
  document.querySelectorAll('#todSeg button').forEach(b => b.classList.toggle('on', b.dataset.v === settings.tod));
  localStorage.setItem('mr_tod', settings.tod);
  document.querySelectorAll('#modeSeg button').forEach(b => b.classList.toggle('on', b.dataset.v === settings.mode));
  document.querySelectorAll('#teamSeg button').forEach(b => b.classList.toggle('on', +b.dataset.v === settings.teamSize));
  $('teamSeg').classList.toggle('hidden', settings.mode !== 'teams');
  $('zombieInfo').classList.toggle('hidden', settings.mode !== 'zombies');
  $('diffField').classList.toggle('off', !settings.bots);
  localStorage.setItem('mr_diff', settings.diff);
  localStorage.setItem('mr_mode', settings.mode);
  localStorage.setItem('mr_teamSize', settings.teamSize);
  $('botsOn').checked = settings.bots;
  $('botCount').textContent = settings.botCount;
  $('botStep').classList.toggle('off', !settings.bots);
  localStorage.setItem('mr_map', settings.map);
  localStorage.setItem('mr_bots', settings.bots ? '1' : '0');
  localStorage.setItem('mr_botCount', settings.botCount);
  if (net.kind === 'host') sendLobby();
}
document.querySelectorAll('#mapSeg button').forEach(b => b.onclick = () => { settings.map = b.dataset.v; renderMenu(); });
document.querySelectorAll('#diffSeg button').forEach(b => b.onclick = () => { settings.diff = b.dataset.v; renderMenu(); });
document.querySelectorAll('#todSeg button').forEach(b => b.onclick = () => { settings.tod = b.dataset.v; renderMenu(); });
document.querySelectorAll('#modeSeg button').forEach(b => b.onclick = () => { settings.mode = b.dataset.v; renderMenu(); });
document.querySelectorAll('#teamSeg button').forEach(b => b.onclick = () => { settings.teamSize = +b.dataset.v; renderMenu(); });
$('botsOn').onchange = (e) => { settings.bots = e.target.checked; renderMenu(); };
document.querySelectorAll('#botStep button').forEach(b => b.onclick = () => {
  settings.botCount = Math.max(1, Math.min(MAX_PLAYERS - 1, settings.botCount + +b.dataset.d));
  renderMenu();
});
$('name').oninput = (e) => { settings.name = e.target.value.trim(); localStorage.setItem('mr_name', settings.name); };
$('controlsHelp').innerHTML = touch
  ? 'Joystick à gauche pour bouger · glisse à droite pour viser · boutons TIR, RECHARGER, SAUT, VISER, ARME · TIR AUTO : tire tout seul quand le viseur est sur un ennemi · 💣 : lancer une grenade · ⇄ : changer de grenade · près d\'une porte : OUVRIR / BARRICADER'
  : 'ZQSD / WASD : bouger · Souris : viser · Clic : tirer · Clic droit : viser<br>T : tir automatique · G : grenade · B : changer de grenade · R : recharger · Espace : sauter · E : ramasser / ouvrir une porte · V : barricader · C : s\'accroupir · 1/2 ou molette : arme · Maj : courir · Échap : pause';

function myName() { return (settings.name || 'Joueur').slice(0, 14); }

function show(screen) {
  if (screen === 'menu') renderProfile();
  for (const id of ['menu', 'join', 'lobby', 'pause', 'settings', 'custom']) $(id).classList.toggle('hidden', id !== screen);
}
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => { leaveNet(); show('menu'); });

// ------------------------------------------------ réseau
let net = { kind: 'none' };
let lobbyPlayers = []; // [{id,name,color}]

function leaveNet() {
  if (net.obj) net.obj.close();
  net = { kind: 'none' };
  lobbyPlayers = [];
}

function buildPlayers(humans, seed) {
  const r = mulberry32(seed);
  const players = humans.map((p, i) => ({ ...p, color: p.color >= 0 ? p.color : PLAYER_COLORS[i % PLAYER_COLORS.length], hat: p.hat ?? -1, isBot: false }));
  if (settings.bots) {
    const n = Math.min(settings.botCount, MAX_PLAYERS - players.length);
    for (let i = 0; i < n; i++) {
      const idx = players.length;
      players.push({ id: 'bot' + i, name: botName(i, r), color: PLAYER_COLORS[idx % PLAYER_COLORS.length], isBot: true });
    }
  }
  return players;
}

// options de la manche : mode de jeu, taille des équipes, difficulté des bots
const roundOpts = () => ({ game: settings.mode, teamSize: settings.teamSize, diff: settings.diff, tod: settings.tod });

// modèles 3D détaillés faits dans Blender (public/models/*.glb), chargés dès l'ouverture du menu
const modelsP = loadModels('./models/').catch(e => console.warn('modèles 3D', e));
const waitModels = () => MODELS.ready || !MODELS.enabled ? Promise.resolve() : Promise.race([modelsP, new Promise(r => setTimeout(r, 8000))]);

async function startGame(opts) {
  initAudio();
  if (!touch) canvas.requestPointerLock?.();
  if (!MODELS.ready && MODELS.enabled) { const b = $('btnSolo'); b && (b.disabled = true); await waitModels(); b && (b.disabled = false); }
  show(null);
  $('menu').classList.add('hidden');
  game.start(opts);
  checkOrientation();
}

// --- solo
$('btnSolo').onclick = () => {
  leaveNet();
  const seed = (Math.random() * 1e9) | 0;
  const players = buildPlayers([{ id: 'me', name: myName(), ...loadLook() }], seed);
  startGame({ mode: 'solo', mapKey: settings.map, seed, players, myId: 'me', ...roundOpts() });
};

// --- héberger
$('btnHost').onclick = async () => {
  leaveNet();
  show('lobby');
  $('lobbyCode').textContent = '…';
  $('lobbyInfo').textContent = 'Création de la partie…';
  $('btnStart').disabled = true;
  const host = new HostNet();
  net = { kind: 'host', obj: host };
  lobbyPlayers = [{ id: 'host', name: myName(), ...loadLook() }];
  host.onJoin = () => { };
  host.onLeave = (id) => {
    lobbyPlayers = lobbyPlayers.filter(p => p.id !== id);
    if (game.running) game.playerLeft(id);
    sendLobby();
  };
  host.onMessage = (id, m) => {
    if (m.t === 'hello') {
      if (!lobbyPlayers.some(p => p.id === id)) lobbyPlayers.push({ id, name: String(m.name || 'Joueur').slice(0, 14), color: COLORS.some(x => x.c === m.color) ? m.color : -1, hat: HATS.some(x => x.id === m.hat) ? m.hat : -1 });
      sendLobby();
      return;
    }
    game.onNet(id, m);
  };
  try {
    let code;
    for (let k = 0; k < 3; k++) {
      try { code = await host.start(makeCode()); break; }
      catch (e) { if (e.type !== 'unavailable-id' || k === 2) throw e; }
    }
    $('lobbyCode').textContent = code;
    $('btnStart').disabled = false;
    sendLobby();
  } catch (e) {
    $('lobbyInfo').textContent = 'Erreur : ' + (e.message || e.type || e) + ' (le mode JOUER avec les bots fonctionne hors-ligne)';
  }
};

function sendLobby() {
  if (net.kind !== 'host') return;
  const msg = { t: 'lobby', players: lobbyPlayers, map: settings.map, mode: settings.mode, teamSize: settings.teamSize, diff: settings.diff, bots: settings.bots ? Math.min(settings.botCount, MAX_PLAYERS - lobbyPlayers.length) : 0 };
  net.obj.broadcast(msg);
  renderLobby(msg, true);
}

let joinVia = null;
function renderLobby(msg, isHost) {
  const ul = $('lobbyList');
  ul.innerHTML = '';
  msg.players.forEach((p, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<i style="background:#${(p.color >= 0 ? p.color : PLAYER_COLORS[i % 10]).toString(16).padStart(6, '0')}"></i>${escapeHtml(p.name)}${i === 0 ? ' 👑' : ''}`;
    ul.appendChild(li);
  });
  const mapLabel = MAPS[msg.map]?.label || msg.map;
  const modeLabel = { br: 'Battle royale', teams: `Équipes de ${msg.teamSize || 2}`, dm: 'Match à mort', zombies: '🧟 Zombies (tous ensemble)' }[msg.mode || 'br'];
  $('lobbyInfo').textContent = `${msg.players.length}/${MAX_PLAYERS} joueurs · ${modeLabel} · ${mapLabel} · ${msg.bots ? msg.bots + ' bots (' + (msg.diff || 'normal') + ')' : 'sans bots'}` + (isHost ? ' (change la carte et les bots dans le menu avant de créer)' : ' · En attente de l\'hôte…' + (joinVia === 'relais' ? ' (connexion par relais)' : ''));
  $('btnStart').classList.toggle('hidden', !isHost);
}

$('btnStart').onclick = () => hostStartRound();

function hostStartRound() {
  if (net.kind !== 'host') return;
  const seed = (Math.random() * 1e9) | 0;
  const players = buildPlayers(lobbyPlayers, seed);
  net.obj.locked = true;
  const ro = roundOpts();
  for (const p of lobbyPlayers) if (p.id !== 'host') net.obj.send(p.id, { t: 'start', seed, map: settings.map, players, you: p.id, ro });
  startGame({ mode: 'host', mapKey: settings.map, seed, players, myId: 'host', net: net.obj, ...ro });
}

$('btnCopy').onclick = async () => {
  const url = location.origin + location.pathname + '?code=' + $('lobbyCode').textContent;
  try { await navigator.clipboard.writeText(url); $('btnCopy').textContent = 'Lien copié ✓'; }
  catch (e) { prompt('Copie ce lien :', url); }
  setTimeout(() => { $('btnCopy').textContent = 'Copier le lien'; }, 2000);
};

// --- rejoindre
$('btnJoin').onclick = () => { leaveNet(); show('join'); $('joinStatus').textContent = ''; };
$('btnJoinGo').onclick = async () => {
  const code = $('joinCode').value.trim().toUpperCase();
  if (code.length < 4) { $('joinStatus').textContent = 'Entre le code donné par ton ami.'; return; }
  $('joinStatus').textContent = 'Connexion…';
  leaveNet();
  const client = new ClientNet();
  net = { kind: 'client', obj: client };
  client.onMessage = (m) => {
    if (m.t === 'lobby') { show('lobby'); $('lobbyCode').textContent = code; renderLobby(m, false); return; }
    if (m.t === 'full') { $('joinStatus').textContent = m.reason; show('join'); return; }
    if (m.t === 'start') {
      settings.lastMap = m.map;
      startGame({ mode: 'client', mapKey: m.map, seed: m.seed, players: m.players, myId: m.you, net: client, ...(m.ro || {}) });
      return;
    }
    game.onNet('host', m);
  };
  client.onClose = () => {
    if (net.obj !== client) return;
    game.stop(); hud.hide();
    leaveNet();
    show('join');
    $('joinStatus').textContent = 'La connexion avec l\'hôte a été perdue.';
    document.exitPointerLock?.();
  };
  try {
    await client.connect(code);
    client.send({ t: 'hello', name: myName(), ...loadLook() });
    $('joinStatus').textContent = 'Connecté ! En attente…';
    joinVia = client.via;
  } catch (e) {
    $('joinStatus').textContent = e.message || 'Connexion impossible.';
    leaveNet();
  }
};

// lien d'invitation ?code=XXXXX
const urlCode = new URLSearchParams(location.search).get('code');
if (urlCode) { show('join'); $('joinCode').value = urlCode.toUpperCase(); }

// ------------------------------------------------ pause / fin
let paused = false;
function openPause(info) {
  paused = !info && game.mode === 'solo';
  show('pause');
  $('pauseTitle').textContent = info?.title || 'Pause';
  $('pauseText').textContent = info?.text || '';
  // statistiques de la partie (écran de fin / d'élimination)
  const dl = $('pauseStats'); dl.innerHTML = '';
  for (const [k, v] of info?.stats || []) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = v; dl.append(dt, dd);
  }
  $('btnResume').classList.toggle('hidden', info ? !info.canResume : false);
  $('btnResume').textContent = info?.canResume ? 'Regarder la partie' : 'Reprendre';
  const mode = game.mode;
  $('btnRestart').classList.toggle('hidden', mode === 'client');
  $('btnRestart').textContent = mode === 'host' ? 'Nouvelle partie (tout le monde)' : 'Rejouer';
  document.exitPointerLock?.();
  input.reset();
}
hud.onEndScreen = (info) => openPause(info);
$('btnPause').onclick = () => openPause();
$('btnResume').onclick = () => {
  paused = false;
  $('pause').classList.add('hidden');
  if (!touch) canvas.requestPointerLock?.();
};
$('btnRestart').onclick = () => {
  paused = false;
  $('pause').classList.add('hidden');
  if (game.mode === 'host') hostStartRound();
  else $('btnSolo').onclick();
};
$('btnQuit').onclick = () => {
  paused = false;
  game.stop(); hud.hide();
  leaveNet();
  show('menu');
};
document.addEventListener('pointerlockchange', () => {
  if (!document.pointerLockElement && game.running && $('pause').classList.contains('hidden') && !touch) openPause();
});
addEventListener('keydown', (e) => {
  if (e.code === 'Escape' && game.running && touch) openPause();
});

// ------------------------------------------------ orientation / taille
function checkOrientation() {
  const portrait = touch && innerHeight > innerWidth && game.running;
  $('rotate').classList.toggle('hidden', !portrait);
}
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  game.resize();
  checkOrientation();
});
$('rotate').onclick = () => { document.documentElement.requestFullscreen?.().catch(() => {}); screen.orientation?.lock?.('landscape').catch(() => {}); };

// ------------------------------------------------ boucle
let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  const dt = (now - last) / 1000;
  last = now;
  if (game.running && !paused) game.update(dt);
  else if (!game.running) renderMenuBackground(dt);
}
requestAnimationFrame(loop);

// décor animé derrière le menu
let menuScene = null, menuCam = null, menuT = 0, menuCharClass = null;
// le personnage du milieu porte ta tenue
function refreshMenuChar() {
  if (!menuScene || !menuCharClass) return;
  const old = menuScene.children.find(o => o.userData.mine);
  const pos = old ? old.position.clone() : new THREE.Vector3(0, 0, -0.6);
  if (old) { menuScene.remove(old); old.userData.ch.dispose?.(); }
  const L = loadLook();
  const ch = new menuCharClass(L.color >= 0 ? L.color : 0x3d8bff, 0.41, L.hat);
  ch.setWeapon('shotgun');
  ch.root.position.copy(pos); ch.root.userData.ch = ch; ch.root.userData.mine = true;
  menuScene.add(ch.root);
}
function renderMenuBackground(dt) {
  if (!menuScene) {
    menuScene = new THREE.Scene();
    menuScene.background = new THREE.Color(0x14161f);
    menuCam = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
    menuScene.add(new THREE.HemisphereLight(0xffffff, 0x333344, 1.5));
    const dl = new THREE.DirectionalLight(0xffc890, 2.5); dl.position.set(3, 5, 4); menuScene.add(dl);
    Promise.all([import('./character.js'), modelsP]).then(([{ Character }]) => {
      const cols = [0xff6b35, 0x3d8bff, 0x2ecc71];
      const keys = ['rifle', 'shotgun', 'sniper'];
      menuCharClass = Character;
      cols.forEach((c, i) => {
        const L = loadLook();
        const ch = i === 1 ? new Character(L.color >= 0 ? L.color : c, i * 0.31 + 0.1, L.hat) : new Character(c, i * 0.31 + 0.1);
        ch.setWeapon(keys[i]);
        ch.root.position.set((i - 1) * 1.4, 0, -i % 2 * 0.6);
        ch.root.rotation.y = (1 - i) * 0.4;
        menuScene.add(ch.root);
        ch.root.userData.ch = ch;
        if (i === 1) ch.root.userData.mine = true;
      });
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.MeshStandardMaterial({ color: 0x2a2f45 }));
    floor.rotation.x = -Math.PI / 2; menuScene.add(floor);
  }
  menuT += dt;
  menuCam.aspect = innerWidth / innerHeight; menuCam.updateProjectionMatrix();
  menuCam.position.set(Math.sin(menuT * 0.2) * 5, 1.8, Math.cos(menuT * 0.2) * 5);
  menuCam.lookAt(0, 1.1, 0);
  menuScene.traverse(o => { if (o.userData.ch) o.userData.ch.update(dt, { speed: 0, pitch: Math.sin(menuT + o.position.x) * 0.15, onGround: true }); });
  renderer.render(menuScene, menuCam);
}

function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

// ------------------------------------------------ profil et personnalisation
function renderProfile() {
  const p = loadProfile();
  $('profileBox').innerHTML = p.games ? `<span>🏆 <b>${p.wins}</b> victoire${p.wins > 1 ? 's' : ''}</span><span>💀 <b>${p.kills}</b> élim.</span><span>🎮 <b>${p.games}</b> partie${p.games > 1 ? 's' : ''}</span><span>⭐ record <b>${p.best}</b></span>` : '';
}
function renderCustom() {
  const wins = loadProfile().wins, look = loadLook();
  $('customInfo').textContent = `${wins} victoire${wins > 1 ? 's' : ''} : gagne des parties pour débloquer d'autres couleurs et couvre-chefs.`;
  const cg = $('colorGrid'); cg.innerHTML = '';
  const auto = document.createElement('button');
  auto.className = 'sw auto' + (look.color < 0 ? ' on' : ''); auto.textContent = 'Auto'; auto.title = 'Couleur attribuée automatiquement';
  auto.onclick = () => { saveLook({ ...loadLook(), color: -1 }); renderCustom(); refreshMenuChar(); };
  cg.appendChild(auto);
  for (const c of COLORS) {
    const b = document.createElement('button'), locked = c.wins > wins;
    b.className = 'sw' + (c.c === look.color ? ' on' : '') + (locked ? ' locked' : '');
    b.style.background = '#' + c.c.toString(16).padStart(6, '0');
    b.title = locked ? `${c.name} : ${c.wins} victoire${c.wins > 1 ? 's' : ''}` : c.name;
    if (locked) b.innerHTML = `<small>🔒${c.wins}</small>`;
    b.onclick = () => { if (locked) return; saveLook({ ...loadLook(), color: c.c }); renderCustom(); refreshMenuChar(); };
    cg.appendChild(b);
  }
  const hg = $('hatGrid'); hg.innerHTML = '';
  for (const h of HATS) {
    const b = document.createElement('button'), locked = h.wins > wins;
    b.className = (h.id === look.hat ? 'on' : '') + (locked ? ' locked' : '');
    b.textContent = locked ? `🔒 ${h.name} (${h.wins} vict.)` : h.name;
    b.onclick = () => { if (locked) return; saveLook({ ...loadLook(), hat: h.id }); renderCustom(); refreshMenuChar(); };
    hg.appendChild(b);
  }
}
$('btnCustom').onclick = () => { renderCustom(); show('custom'); };
$('btnCustomBack').onclick = () => show('menu');

renderMenu();
renderProfile();
// pour les tests automatisés
window.__game = game;

// ------------------------------------------------ jeu installable (PWA)
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; $('btnInstall').classList.remove('hidden'); });
window.addEventListener('appinstalled', () => { $('btnInstall').classList.add('hidden'); });
$('btnInstall').onclick = async () => {
  if (!installEvt) return;
  installEvt.prompt();
  await installEvt.userChoice.catch(() => {});
  installEvt = null; $('btnInstall').classList.add('hidden');
};
