// Relais de secours pour le multijoueur : quand la connexion directe (WebRTC) ne passe pas
// (4G/5G, box très filtrées…), les messages du jeu transitent par des serveurs MQTT publics
// et gratuits, via une simple WebSocket sécurisée, comme une page web normale.
// Client MQTT 3.1.1 minimal (QoS 0) écrit à la main : aucune dépendance.

export const BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://test.mosquitto.org:8081/mqtt',
];

const enc = new TextEncoder(), dec = new TextDecoder();

function str(s) { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; }
function varLen(n) { const o = []; do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; o.push(d); } while (n > 0); return o; }
function packet(type, body) { const b = body instanceof Uint8Array ? body : Uint8Array.from(body); const h = [type, ...varLen(b.length)]; const out = new Uint8Array(h.length + b.length); out.set(h); out.set(b, h.length); return out; }

export class MqttClient {
  constructor(url) {
    this.url = url;
    this.subs = new Set();
    this.onMessage = () => {};
    this.onClose = () => {};
    this.open = false;
    this.buf = new Uint8Array(0);
    this.pid = 1;
  }
  connect(timeout = 7000) {
    return new Promise((resolve, reject) => {
      let ws;
      try { ws = new WebSocket(this.url, 'mqtt'); } catch (e) { reject(e); return; }
      this.ws = ws;
      ws.binaryType = 'arraybuffer';
      const to = setTimeout(() => { reject(new Error('délai')); try { ws.close(); } catch (e) { /* rien */ } }, timeout);
      this.connOk = () => { clearTimeout(to); this.open = true; resolve(this); };
      ws.onopen = () => {
        const id = 'mr' + Math.random().toString(36).slice(2, 12);
        ws.send(packet(0x10, [...str('MQTT'), 4, 0x02, 0, 30, ...str(id)]));
      };
      ws.onmessage = (ev) => this.feed(new Uint8Array(ev.data));
      ws.onerror = () => { clearTimeout(to); reject(new Error('erreur')); };
      ws.onclose = () => {
        clearTimeout(to);
        const was = this.open; this.open = false;
        clearInterval(this.pingIv);
        if (was && !this.closed) this.onClose();
      };
      this.pingIv = setInterval(() => { if (this.open) this.ws.send(Uint8Array.of(0xC0, 0)); }, 20000);
    });
  }
  feed(chunk) {
    const b = new Uint8Array(this.buf.length + chunk.length); b.set(this.buf); b.set(chunk, this.buf.length);
    let i = 0;
    for (;;) {
      if (b.length - i < 2) break;
      let len = 0, mul = 1, j = i + 1, d;
      do { if (j >= b.length) { len = -1; break; } d = b[j++]; len += (d & 127) * mul; mul *= 128; } while (d & 128);
      if (len < 0 || j + len > b.length) break;
      this.handle(b[i], b.subarray(j, j + len));
      i = j + len;
    }
    this.buf = b.slice(i);
  }
  handle(h, body) {
    const type = h >> 4;
    if (type === 2) { if (body[1] === 0) this.connOk?.(); else this.ws.close(); }
    else if (type === 3) {
      const tl = (body[0] << 8) | body[1];
      const topic = dec.decode(body.subarray(2, 2 + tl));
      const qos = (h >> 1) & 3;
      const p = body.subarray(2 + tl + (qos ? 2 : 0));
      try { this.onMessage(topic, dec.decode(p)); } catch (e) { console.error(e); }
    }
  }
  subscribe(topic) {
    this.subs.add(topic);
    const id = this.pid++ & 0xffff || 1;
    this.ws.send(packet(0x82, [id >> 8, id & 255, ...str(topic), 0]));
  }
  publish(topic, text) {
    if (!this.open) return;
    const t = str(topic), p = enc.encode(text);
    const body = new Uint8Array(t.length + p.length); body.set(t); body.set(p, t.length);
    this.ws.send(packet(0x30, body));
  }
  close() { this.closed = true; this.open = false; clearInterval(this.pingIv); try { this.ws.send(Uint8Array.of(0xE0, 0)); this.ws.close(); } catch (e) { /* rien */ } }
}

// se connecte à tous les relais en parallèle ; renvoie ceux qui répondent
export async function connectAll(urls = window.__RELAYS || BROKERS) {
  const res = await Promise.allSettled(urls.map(u => new MqttClient(u).connect()));
  return res.filter(r => r.status === 'fulfilled').map(r => r.value);
}
