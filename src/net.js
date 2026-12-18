// Multijoueur pair-à-pair (WebRTC via PeerJS) : aucun serveur de jeu à payer.
// L'hôte (celui qui crée la partie) fait tourner la partie ; les autres s'y connectent avec un code.
import { Peer } from 'peerjs';
import { connectAll } from './relay.js';

const PREFIX = 'maisonroyale-v1-';
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const MAX_PLAYERS = 10;

export function makeCode() {
  let s = '';
  for (let i = 0; i < 5; i++) s += ALPHA[Math.floor(Math.random() * ALPHA.length)];
  return s;
}

// Serveurs ICE : STUN pour trouver l'adresse publique, et surtout des relais TURN
// pour quand une connexion directe est impossible (box, 4G, Wi-Fi d'école…).
// Sans relais, deux joueurs dans des maisons différentes ne se connectent souvent pas.
const ICE = [
  { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] },
  { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' },
  { urls: ['turn:openrelay.metered.ca:80', 'turn:openrelay.metered.ca:443', 'turn:openrelay.metered.ca:443?transport=tcp'], username: 'openrelayproject', credential: 'openrelayproject' },
];
const PEER_OPTS = {
  debug: 0,
  pingInterval: 4000,
  config: { iceServers: ICE },
  ...(window.__PEER_OPTS || {}), // utilisé pour les tests locaux
};

// si le lien avec le serveur de mise en relation saute (appli en arrière-plan, réseau qui change), on le rétablit
function keepSignaling(peer) {
  let tries = 0;
  peer.on('disconnected', () => {
    if (peer.destroyed || tries > 20) return;
    tries++;
    setTimeout(() => { if (!peer.destroyed && peer.disconnected) { try { peer.reconnect(); } catch (e) { /* rien */ } } }, 800 * Math.min(tries, 5));
  });
  peer.on('open', () => { tries = 0; });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !peer.destroyed && peer.disconnected) { try { peer.reconnect(); } catch (e) { /* rien */ } }
  });
}

const TOPIC = (code) => 'maisonroyale-v1/' + code;
const forceRelay = () => window.__FORCE_RELAY || localStorage.getItem('mr_relay') === '1';

// "connexion" d'un joueur passant par le relais : même interface qu'une connexion PeerJS
class RelayConn {
  constructor(host, cid, mq) { this.host = host; this.peer = 'r:' + cid; this.cid = cid; this.mq = mq; this.open = true; this.last = performance.now(); this.relay = true; }
  send(msg) { if (this.open && this.mq.open) this.mq.publish(TOPIC(this.host.code) + '/c/' + this.cid, JSON.stringify({ d: msg })); }
  ctl(o) { if (this.mq.open) this.mq.publish(TOPIC(this.host.code) + '/c/' + this.cid, JSON.stringify(o)); }
  close() { this.ctl({ bye: 1 }); this.open = false; }
}

export class HostNet {
  constructor() {
    this.conns = new Map(); // id -> conn (PeerJS ou relais)
    this.onMessage = () => {};
    this.onJoin = () => {};
    this.onLeave = () => {};
    this.relays = [];
  }
  canJoin() { return !(this.conns.size >= MAX_PLAYERS - 1 || this.locked); }
  fullReason() { return this.locked ? 'La partie a déjà commencé.' : 'La partie est complète (10 joueurs).'; }
  start(code) {
    this.code = code;
    // 1) relais (marche sur tous les réseaux)
    const relayP = this.startRelays();
    // 2) connexion directe PeerJS
    const peerP = new Promise((resolve, reject) => {
      this.peer = new Peer(PREFIX + code, PEER_OPTS);
      const to = setTimeout(() => reject(new Error('Délai dépassé : vérifie ta connexion Internet.')), 12000);
      keepSignaling(this.peer);
      this.peer.on('open', () => { clearTimeout(to); this.started = true; resolve(code); });
      this.peer.on('error', (e) => { clearTimeout(to); if (!this.started) reject(e); });
      this.peer.on('connection', (conn) => {
        conn.on('open', () => {
          if (!this.canJoin()) { conn.send({ t: 'full', reason: this.fullReason() }); setTimeout(() => conn.close(), 300); return; }
          this.conns.set(conn.peer, conn);
          this.onJoin(conn.peer);
        });
        conn.on('data', (d) => this.onMessage(conn.peer, d));
        const bye = () => { if (this.conns.get(conn.peer) === conn) { this.conns.delete(conn.peer); this.onLeave(conn.peer); } };
        conn.on('close', bye);
        conn.on('error', bye);
      });
    });
    return peerP.catch(async (e) => {
      // code déjà pris : on laisse l'appelant en tirer un autre
      if (e.type === 'unavailable-id') { this.close(); throw e; }
      const n = await relayP;
      if (n > 0) return code;      // pas de connexion directe, mais le relais marche
      throw e;
    });
  }
  async startRelays() {
    const list = await connectAll();
    if (this.closed) { list.forEach(m => m.close()); return 0; }
    this.relays = list;
    for (const mq of list) {
      mq.subscribe(TOPIC(this.code) + '/h');
      mq.onMessage = (_t, txt) => this.onRelay(mq, txt);
      mq.onClose = () => this.reconnectRelay(mq);
    }
    // battements de cœur : on détecte les joueurs partis
    clearInterval(this.beatIv);
    this.beatIv = setInterval(() => {
      const now = performance.now();
      for (const [id, c] of this.conns) {
        if (!c.relay) continue;
        if (now - c.last > 12000) { this.conns.delete(id); c.open = false; this.onLeave(id); }
        else c.ctl({ b: 1 });
      }
    }, 2000);
    return list.length;
  }
  reconnectRelay(mq) {
    if (this.closed) return;
    setTimeout(async () => {
      if (this.closed) return;
      try {
        await mq.connect();
        mq.subscribe(TOPIC(this.code) + '/h');
      } catch (e) { this.reconnectRelay(mq); }
    }, 1500);
  }
  onRelay(mq, txt) {
    let m; try { m = JSON.parse(txt); } catch (e) { return; }
    const cid = String(m.f || '').slice(0, 24);
    if (!cid) return;
    const id = 'r:' + cid;
    let c = this.conns.get(id);
    if (m.j) {   // demande pour rejoindre
      if (!c && !this.canJoin()) { mq.publish(TOPIC(this.code) + '/c/' + cid, JSON.stringify({ d: { t: 'full', reason: this.fullReason() } })); return; }
      if (!c) { c = new RelayConn(this, cid, mq); this.conns.set(id, c); this.onJoin(id); }
      mq.publish(TOPIC(this.code) + '/c/' + cid, JSON.stringify({ ok: 1 }));
      return;
    }
    if (!c) return;
    c.mq = mq;   // le joueur utilise ce relais-là
    c.last = performance.now();
    if (m.q) { this.conns.delete(id); c.open = false; this.onLeave(id); return; }
    if (m.d) this.onMessage(id, m.d);
  }
  send(id, msg) { const c = this.conns.get(id); if (c && c.open) c.send(msg); }
  broadcast(msg, except) {
    const viaRelay = new Set();
    for (const [id, c] of this.conns) {
      if (id === except || !c.open) continue;
      if (c.relay) viaRelay.add(c.mq); else c.send(msg);
    }
    // joueurs relayés : un seul message par relais, lu par tous
    if (viaRelay.size) {
      const txt = JSON.stringify(except ? { d: msg, x: except } : { d: msg });
      for (const mq of viaRelay) mq.publish(TOPIC(this.code) + '/all', txt);
    }
  }
  close() {
    this.closed = true;
    clearInterval(this.beatIv);
    for (const c of this.conns.values()) if (c.relay) c.close();
    try { this.peer?.destroy(); } catch (e) { /* rien */ }
    setTimeout(() => this.relays.forEach(m => m.close()), 200);
    this.conns.clear();
  }
}

export class ClientNet {
  constructor() {
    this.onMessage = () => {};
    this.onClose = () => {};
    this.via = null;   // 'direct' ou 'relais'
  }
  connect(code) {
    code = code.toUpperCase();
    this.code = code;
    return new Promise((resolve, reject) => {
      let done = false, relayReady = null, directFailed = forceRelay(), relayFailed = false, peerUnavailable = false;
      const finish = (via) => {
        if (done) return; done = true; clearTimeout(to); clearTimeout(waitDirect);
        this.via = via;
        if (via === 'direct') { this.dropRelays(); }
        else { try { this.peer?.destroy(); } catch (e) { /* rien */ } this.useRelay(relayReady); }
        resolve();
      };
      const fail = (msg) => { if (done) return; done = true; clearTimeout(to); clearTimeout(waitDirect); this.close(); reject(new Error(msg)); };
      const check = () => {
        if (done) return;
        if (relayReady && directFailed) finish('relais');
        else if (directFailed && relayFailed) fail(peerUnavailable
          ? 'Aucune partie avec ce code. Vérifie le code, et que l\'hôte a toujours le salon ouvert (le jeu au premier plan).'
          : 'Connexion impossible. Vérifiez tous les deux votre connexion Internet, puis réessayez.');
      };
      const to = setTimeout(() => fail('Impossible de rejoindre : vérifie le code, et que l\'hôte garde le jeu ouvert à l\'écran.'), 25000);
      // si la connexion directe tarde, on passe par le relais
      const waitDirect = setTimeout(() => { directFailed = true; check(); }, 7000);

      // --- relais (en parallèle)
      this.cid = Math.random().toString(36).slice(2, 12);
      connectAll().then((list) => {
        if (done) { list.forEach(m => m.close()); return; }
        this.relayList = list;
        if (!list.length) { relayFailed = true; check(); return; }
        let answered = 0;
        for (const mq of list) {
          mq.subscribe(TOPIC(code) + '/c/' + this.cid);
          mq.onMessage = (_t, txt) => {
            let m; try { m = JSON.parse(txt); } catch (e) { return; }
            if (this.relay) return;   // déjà choisi
            if (m.ok) { if (!relayReady) { relayReady = mq; check(); } }
            else if (m.d?.t === 'full' && !done) { this.onMessage(m.d); }
          };
          // demande pour rejoindre (on réessaie : le message peut partir avant l'abonnement)
          const ask = () => mq.publish(TOPIC(code) + '/h', JSON.stringify({ f: this.cid, j: 1 }));
          ask(); setTimeout(ask, 1200); setTimeout(ask, 3000);
        }
        // pas de réponse de l'hôte par le relais
        setTimeout(() => { if (!relayReady) { relayFailed = true; check(); } }, 9000);
        void answered;
      });

      // --- connexion directe (PeerJS)
      if (forceRelay()) return;
      this.peer = new Peer(PEER_OPTS);
      keepSignaling(this.peer);
      this.peer.on('error', (e) => {
        if (done) return;
        if (e.type === 'peer-unavailable') peerUnavailable = true;
        directFailed = true; check();
      });
      this.peer.on('open', () => {
        if (this.conn || done) return;
        this.conn = this.peer.connect(PREFIX + code, { reliable: true, serialization: 'json' });
        this.conn.on('iceStateChanged', (st) => { if (st === 'failed' || st === 'disconnected') { if (!done) { directFailed = true; check(); } } });
        this.conn.on('open', () => { if (done) { try { this.conn.close(); } catch (e) { /* rien */ } return; } this.id = this.peer.id; finish('direct'); });
        this.conn.on('data', (d) => { if (this.via === 'direct') this.onMessage(d); });
        this.conn.on('close', () => { if (this.via === 'direct') this.onClose(); });
        this.conn.on('error', () => { if (this.via === 'direct') this.onClose(); });
      });
    });
  }
  dropRelays() {
    for (const m of this.relayList || []) { if (m.open) m.publish(TOPIC(this.code) + '/h', JSON.stringify({ f: this.cid, q: 1 })); setTimeout(() => m.close(), 200); }
    this.relayList = [];
  }
  useRelay(mq) {
    this.relay = mq;
    this.id = 'r:' + this.cid;
    for (const m of this.relayList || []) if (m !== mq) m.close();
    const topic = TOPIC(this.code) + '/c/' + this.cid;
    mq.subscribe(TOPIC(this.code) + '/all');
    this.lastHost = performance.now();
    mq.onMessage = (_t, txt) => {
      let m; try { m = JSON.parse(txt); } catch (e) { return; }
      this.lastHost = performance.now();
      if (m.x && m.x === this.id) return;   // mon propre message renvoyé aux autres
      if (m.bye) { this.lost(); return; }
      if (m.d) this.onMessage(m.d);
    };
    mq.onClose = () => {
      // le relais a coupé : on se reconnecte au même
      setTimeout(async () => {
        if (this.closed) return;
        try { await mq.connect(); mq.subscribe(topic); mq.subscribe(TOPIC(this.code) + '/all'); this.ctl({ b: 1 }); } catch (e) { /* le battement de cœur s'en chargera */ }
      }, 1000);
    };
    this.beatIv = setInterval(() => {
      if (performance.now() - this.lastHost > 15000) { this.lost(); return; }
      this.ctl({ b: 1 });
    }, 2000);
  }
  lost() { if (this.closed) return; clearInterval(this.beatIv); this.onClose(); }
  ctl(o) { if (this.relay?.open) this.relay.publish(TOPIC(this.code) + '/h', JSON.stringify({ f: this.cid, ...o })); }
  send(msg) {
    if (this.via === 'relais') this.ctl({ d: msg });
    else if (this.conn && this.conn.open) this.conn.send(msg);
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    clearInterval(this.beatIv);
    if (this.relay) { this.ctl({ q: 1 }); const r = this.relay; setTimeout(() => r.close(), 200); }
    this.dropRelays();
    try { this.peer?.destroy(); } catch (e) { /* rien */ }
  }
}
