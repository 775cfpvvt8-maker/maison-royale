// Multijoueur pair-à-pair (WebRTC via PeerJS) : aucun serveur de jeu à payer.
// L'hôte (celui qui crée la partie) fait tourner la partie ; les autres s'y connectent avec un code.
import { Peer } from 'peerjs';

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

export class HostNet {
  constructor() {
    this.conns = new Map(); // peerId -> conn
    this.onMessage = () => {};
    this.onJoin = () => {};
    this.onLeave = () => {};
  }
  start(code) {
    return new Promise((resolve, reject) => {
      this.code = code;
      this.peer = new Peer(PREFIX + code, PEER_OPTS);
      const to = setTimeout(() => reject(new Error('Délai dépassé : vérifie ta connexion Internet.')), 12000);
      keepSignaling(this.peer);
      this.peer.on('open', () => { clearTimeout(to); resolve(code); });
      this.peer.on('error', (e) => {
        clearTimeout(to);
        // erreurs passagères après l'ouverture : on ne casse pas le salon
        if (this.peer.open || ['network', 'server-error', 'socket-error', 'socket-closed', 'disconnected'].includes(e.type) && this.code && this.started) return;
        reject(e);
      });
      this.peer.on('open', () => { this.started = true; });
      this.peer.on('connection', (conn) => {
        conn.on('open', () => {
          if (this.conns.size >= MAX_PLAYERS - 1 || this.locked) {
            conn.send({ t: 'full', reason: this.locked ? 'La partie a déjà commencé.' : 'La partie est complète (10 joueurs).' });
            setTimeout(() => conn.close(), 300);
            return;
          }
          this.conns.set(conn.peer, conn);
          this.onJoin(conn.peer);
        });
        conn.on('data', (d) => this.onMessage(conn.peer, d));
        const bye = () => { if (this.conns.delete(conn.peer)) this.onLeave(conn.peer); };
        conn.on('close', bye);
        conn.on('error', bye);
      });
    });
  }
  send(id, msg) { const c = this.conns.get(id); if (c && c.open) c.send(msg); }
  broadcast(msg, except) { for (const [id, c] of this.conns) if (id !== except && c.open) c.send(msg); }
  close() { try { this.peer?.destroy(); } catch (e) { /* rien */ } this.conns.clear(); }
}

export class ClientNet {
  constructor() {
    this.onMessage = () => {};
    this.onClose = () => {};
  }
  connect(code) {
    return new Promise((resolve, reject) => {
      this.peer = new Peer(PEER_OPTS);
      keepSignaling(this.peer);
      let done = false, found = false;
      const fail = (e) => { if (done) return; done = true; clearTimeout(to); reject(e); };
      const to = setTimeout(() => fail(new Error(found
        ? 'La partie existe mais la connexion n\'arrive pas à passer (réseau très filtré : Wi-Fi d\'école/travail…). Essayez un autre réseau, par ex. le partage de connexion 4G.'
        : 'Impossible de rejoindre : vérifie le code, et que l\'hôte garde le jeu ouvert à l\'écran.')), 25000);
      this.peer.on('error', (e) => {
        if (e.type === 'peer-unavailable') fail(new Error('Aucune partie avec ce code. Vérifie le code, et que l\'hôte a toujours le salon ouvert (le jeu au premier plan).'));
        else if (!this.peer.open || !found) fail(new Error('Erreur réseau (' + (e.type || e.message) + '). Réessaie dans quelques secondes.'));
      });
      this.peer.on('open', () => {
        if (this.conn) return;   // reconnexion au serveur : la connexion de jeu existe déjà
        this.conn = this.peer.connect(PREFIX + code.toUpperCase(), { reliable: true, serialization: 'json' });
        // l'hôte a été trouvé : on attend que la liaison directe ou relayée s'établisse
        this.conn.on('iceStateChanged', (st) => { if (st === 'checking' || st === 'connected') found = true; });
        setTimeout(() => { found = found || !!this.conn?.peerConnection; }, 3000);
        this.conn.on('open', () => { if (done) return; done = true; clearTimeout(to); this.id = this.peer.id; resolve(); });
        this.conn.on('data', (d) => this.onMessage(d));
        this.conn.on('close', () => this.onClose());
        this.conn.on('error', () => this.onClose());
      });
    });
  }
  send(msg) { if (this.conn && this.conn.open) this.conn.send(msg); }
  close() { try { this.peer?.destroy(); } catch (e) { /* rien */ } }
}
