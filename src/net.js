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

const PEER_OPTS = {
  debug: 0,
  config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] },
  ...(window.__PEER_OPTS || {}), // utilisé pour les tests locaux
};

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
      this.peer.on('open', () => { clearTimeout(to); resolve(code); });
      this.peer.on('error', (e) => { clearTimeout(to); reject(e); });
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
      const to = setTimeout(() => reject(new Error('Impossible de rejoindre : code incorrect ou partie introuvable.')), 15000);
      this.peer.on('error', (e) => {
        clearTimeout(to);
        reject(e.type === 'peer-unavailable' ? new Error('Aucune partie avec ce code.') : e);
      });
      this.peer.on('open', () => {
        this.conn = this.peer.connect(PREFIX + code.toUpperCase(), { reliable: true, serialization: 'json' });
        this.conn.on('open', () => { clearTimeout(to); this.id = this.peer.id; resolve(); });
        this.conn.on('data', (d) => this.onMessage(d));
        this.conn.on('close', () => this.onClose());
        this.conn.on('error', () => this.onClose());
      });
    });
  }
  send(msg) { if (this.conn && this.conn.open) this.conn.send(msg); }
  close() { try { this.peer?.destroy(); } catch (e) { /* rien */ } }
}
