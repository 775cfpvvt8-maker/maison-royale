// Interface en jeu (vie, munitions, minicarte, messages)
import { WEAPONS, RARITIES, NADES, NADE_KEYS, HEALS, ARMOR_PTS } from './weapons.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = $('hud');
    this.t = 0;
    this.mm = $('minimap');
    this.mctx = this.mm.getContext('2d');
  }

  reset(game) {
    this.el.classList.remove('hidden');
    $('feed').innerHTML = '';
    $('center-msg').textContent = '';
    $('scope').classList.remove('on');
    this.el.classList.remove('scoped');
    this.lastSlots = '';
  }

  hide() { this.el.classList.add('hidden'); }

  buildMinimap(map) {
    const b = map.bounds;
    const W = b.maxX - b.minX, D = b.maxZ - b.minZ;
    const size = 300;
    const s = size / Math.max(W, D);
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    const ox = (size - W * s) / 2, oz = (size - D * s) / 2;
    ctx.fillStyle = '#2f5a25'; ctx.fillRect(ox, oz, W * s, D * s);
    const h = map.house;
    ctx.fillStyle = '#8a7a63';
    ctx.fillRect(ox + (h.x0 - b.minX) * s, oz + (h.z0 - b.minZ) * s, (h.x1 - h.x0) * s, (h.z1 - h.z0) * s);
    ctx.fillStyle = '#e8e2d0';
    for (const w of map.wallsForMinimap) ctx.fillRect(ox + (w.minX - b.minX) * s, oz + (w.minZ - b.minZ) * s, Math.max(1, (w.maxX - w.minX) * s), Math.max(1, (w.maxZ - w.minZ) * s));
    this.mmBase = c;
    this.mmTf = { s, ox, oz, minX: b.minX, minZ: b.minZ, size };
  }

  w2m(x, z) {
    const t = this.mmTf;
    return [(t.ox + (x - t.minX) * t.s) / t.size * this.mm.width, (t.oz + (z - t.minZ) * t.s) / t.size * this.mm.height];
  }

  update(game, dt) {
    this.t -= dt;
    const me = game.me;
    const scoped = game.input.aim && me.alive && !!WEAPONS[me.weapon]?.scope;
    $('scope').classList.toggle('on', scoped);
    $('autoTag').classList.toggle('on', game.input.autoFire && me.alive);
    $('crosshair').classList.toggle('locked', !!game.autoLock);
    this.el.classList.toggle('scoped', scoped);
    if (this.t > 0) return;
    this.t = 0.1;

    // vie
    const hp = Math.max(0, Math.round(me.hp));
    $('hpBar').style.width = hp + '%';
    $('hpBar').classList.toggle('low', hp < 35);
    $('hpText').textContent = me.alive ? hp + ' PV' : 'Éliminé';
    // gilet pare-balles
    const ar = me.alive ? Math.max(0, Math.round(me.ar || 0)) : 0;
    $('arWrap').classList.toggle('on', ar > 0);
    $('arBar').style.width = ar + '%';
    $('arText').textContent = ar + ' armure';

    // armes
    const inv = me.inv;
    const sig = inv.slots.map(s => s?.key).join() + inv.cur;
    if (sig !== this.lastSlots) {
      this.lastSlots = sig;
      for (let i = 0; i < 2; i++) {
        const s = inv.slots[i];
        const el = $('slot' + i);
        el.textContent = s ? WEAPONS[s.key].name : 'Vide';
        el.style.color = s ? RARITIES[s.rar || 0].css : '#888';
        el.style.boxShadow = s ? 'inset 0 -4px 0 ' + RARITIES[s.rar || 0].css : '';
        el.classList.toggle('on', i === inv.cur);
      }
    }
    const s = inv.slots[inv.cur];
    const melee = s && WEAPONS[s.key].melee;
    $('ammoMag').textContent = s ? (melee ? '∞' : inv.reloadT > 0 ? '…' : s.mag) : '👊';
    $('ammoRes').textContent = s && !melee ? '/ ' + s.reserve : '';
    // grenades
    const nk = inv.nadeSel, N = NADES[nk], nc = inv.nades[nk], total = NADE_KEYS.reduce((a, k) => a + inv.nades[k], 0);
    const nsig = nk + nc + ':' + total;
    if (nsig !== this.lastNade) {
      this.lastNade = nsig;
      const box = $('nadeBox');
      box.classList.toggle('empty', total === 0);
      box.style.borderBottomColor = N.css; $('nadeIcon').style.color = N.css;
      $('nadeCount').textContent = nc; $('nadeName').textContent = N.name;
      $('tNadeN').textContent = nc; $('tNade').classList.toggle('empty', nc === 0);
      $('tNade').style.background = nc ? `color-mix(in srgb, ${N.css} 55%, transparent)` : '';
    }

    $('aliveCount').textContent = game.aliveCount();
    $('killCount').textContent = game.kills;

    // zone
    const z = game.zone;
    const outside = Math.hypot(me.x - z.cx, me.z - z.cz) > z.r;
    const zi = $('zoneInfo');
    const left = Math.ceil(z.left || 0);
    zi.textContent = game.state === 'countdown' ? '⏳ Préparation' : outside && me.alive ? '☠ HORS DE LA ZONE !' : z.shrinking ? `🟣 La zone rétrécit ${left}s` : left > 0 ? `🟣 Zone dans ${left}s` : '🟣 Zone finale';
    zi.classList.toggle('danger', outside && me.alive);

    // objet proche
    const it = game.nearItem;
    const hint = $('pickupHint'), tp = $('tPick');
    if (it && me.alive) {
      const crate = it.kind === 'crate';
      const label = crate ? "Caisse d'armes" : it.kind === 'weapon' ? `${WEAPONS[it.weapon].name} (${RARITIES[it.rar || 0].name})` : HEALS[it.kind] ? HEALS[it.kind].name : it.kind === 'armor' ? `Gilet pare-balles (${RARITIES[it.rar || 0].name}, ${it.ap ?? ARMOR_PTS[it.rar || 0]})` : 'Munitions';
      hint.style.display = game.input.touch ? 'none' : 'block';
      hint.textContent = crate ? `[E] Ouvrir : ${label}` : `[E] Ramasser : ${label}`;
      tp.textContent = (crate ? 'OUVRIR ' : 'RAMASSER ') + label.toUpperCase();
      tp.classList.add('show');
    } else { hint.style.display = 'none'; tp.classList.remove('show'); }

    this.drawMinimap(game);
  }

  drawMinimap(game) {
    const ctx = this.mctx, W = this.mm.width, H = this.mm.height;
    ctx.clearRect(0, 0, W, H);
    if (!this.mmBase) return;
    ctx.drawImage(this.mmBase, 0, 0, W, H);
    // zone
    const z = game.zone;
    const [zx, zz] = this.w2m(z.cx, z.cz);
    const zr = z.r * this.mmTf.s / this.mmTf.size * W;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(zx, zz, Math.max(0, zr), 0, Math.PI * 2, true);
    ctx.fillStyle = 'rgba(150,40,220,.35)'; ctx.fill('evenodd');
    ctx.beginPath(); ctx.arc(zx, zz, Math.max(0, zr), 0, Math.PI * 2);
    ctx.strokeStyle = '#d58bff'; ctx.lineWidth = 1.5; ctx.stroke();
    if (z.to) {
      const [tx, tz] = this.w2m(z.to.cx, z.to.cz);
      ctx.beginPath(); ctx.arc(tx, tz, z.to.r * this.mmTf.s / this.mmTf.size * W, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.restore();
    // caisses d'armes non ouvertes
    ctx.fillStyle = '#ffc23a'; ctx.strokeStyle = '#3a2a00'; ctx.lineWidth = 1;
    for (const it of game.items.values()) {
      if (it.kind !== 'crate') continue;
      const [cx, cz] = this.w2m(it.x, it.z);
      ctx.fillRect(cx - 2.5, cz - 2.5, 5, 5); ctx.strokeRect(cx - 2.5, cz - 2.5, 5, 5);
    }
    // moi
    const me = game.me;
    const [mx, mz] = this.w2m(me.x, me.z);
    ctx.save();
    ctx.translate(mx, mz);
    ctx.rotate(-me.yaw);
    ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(5, 5); ctx.lineTo(0, 2); ctx.lineTo(-5, 5); ctx.closePath();
    ctx.fillStyle = me.alive ? '#ffd34d' : '#777'; ctx.fill();
    ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }

  feed(html) {
    const d = document.createElement('div');
    d.innerHTML = html;
    const f = $('feed');
    f.prepend(d);
    while (f.children.length > 5) f.lastChild.remove();
    setTimeout(() => d.remove(), 5200);
  }
  toast(text) { this.feed(`<span style="color:#9fe3a6">${text}</span>`); }

  centerMsg(text, ms = 1500) {
    const el = $('center-msg');
    el.textContent = text;
    clearTimeout(this.cmT);
    this.cmT = setTimeout(() => { el.textContent = ''; }, ms);
  }

  hitmarker(head) {
    const el = $('hitmarker');
    el.classList.toggle('head', !!head);
    el.classList.add('show');
    clearTimeout(this.hmT);
    this.hmT = setTimeout(() => el.classList.remove('show'), 90);
  }

  damage() {
    const el = $('damageFlash');
    el.style.transition = 'none';
    el.style.opacity = '0.8';
    requestAnimationFrame(() => { el.style.transition = 'opacity .5s'; el.style.opacity = '0'; });
  }

  showDeath(place, killer, kills, mode, stats) {
    this.onEndScreen?.({ title: `Éliminé · #${place}`, text: `Éliminé par ${killer}. Tu regardes la suite de la partie.`, stats, canResume: true, mode });
  }
  showEnd(win, winnerName, kills, mode, place, stats) {
    this.onEndScreen?.({
      title: win ? '🏆 VICTOIRE ROYALE !' : 'Fin de la partie',
      text: win ? 'Tu es le dernier survivant !' : `Vainqueur : ${winnerName || 'personne'}.${place ? ' Ta place : #' + place + '.' : ''}`,
      stats: stats || [['Éliminations', kills]],
      canResume: false, mode,
    });
  }
}
