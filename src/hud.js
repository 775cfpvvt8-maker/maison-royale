// Interface en jeu (vie, munitions, minicarte, messages)
import { WEAPONS, RARITIES, NADES, NADE_KEYS, HEALS, ARMOR_PTS, ATTS, ATT_KEYS } from './weapons.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = $('hud');
    this.t = 0;
    this.mm = $('minimap');
    this.mctx = this.mm.getContext('2d');
    const spec = (d) => (ev) => { ev.preventDefault(); ev.stopPropagation(); this.game?.nextSpectate(d); };
    $('specPrev').addEventListener('pointerdown', spec(-1));
    $('specNext').addEventListener('pointerdown', spec(1));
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
    const scoped = game.input.aim && me.alive && !!game.curStats(me)?.scope;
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
    const sig = inv.slots.map(s => s ? s.key + JSON.stringify(s.att || '') : '').join() + inv.cur;
    if (sig !== this.lastSlots) {
      this.lastSlots = sig;
      for (let i = 0; i < 2; i++) {
        const s = inv.slots[i];
        const el = $('slot' + i);
        el.textContent = s ? WEAPONS[s.key].name + (s.att ? ' ' + ATT_KEYS.filter(a => s.att[a]).map(a => ATTS[a].icon).join('') : '') : 'Vide';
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

    if (game.teamMode) {
      const teams = new Set([...game.ents.values()].filter(e => e.alive).map(e => e.team));
      const mates = [...game.ents.values()].filter(e => e.alive && e.team === me.team).length;
      $('aliveCount').textContent = `${game.aliveCount()} · ${teams.size} équipes · toi+${Math.max(0, mates - (me.alive ? 1 : 0))}`;
    } else $('aliveCount').textContent = game.aliveCount();
    $('killCount').textContent = game.kills;
    // barre spectateur
    this.game = game;
    const sp = !me.alive && game.state === 'play' && game.ents.get(game.spectate);
    $('specBar').classList.toggle('hidden', !sp);
    if (sp) $('specName').textContent = sp.name + (game.teamMode && sp.team === me.team ? ' 🤝' : '');

    // zone
    const z = game.zone;
    const outside = Math.hypot(me.x - z.cx, me.z - z.cz) > z.r;
    const zi = $('zoneInfo');
    const left = Math.ceil(z.left || 0);
    if (game.dm) {
      const top = [...game.ents.values()].reduce((b, e) => (e.kills || 0) > (b?.kills || 0) ? e : b, null);
      zi.textContent = game.state === 'countdown' ? '⏳ Préparation' : `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}${top && top.kills ? ' · 👑 ' + top.name + ' ' + top.kills : ''}`;
      zi.classList.remove('danger');
    } else
    zi.textContent = game.state === 'countdown' ? '⏳ Préparation' : outside && me.alive ? '☠ HORS DE LA ZONE !' : z.shrinking ? `🟣 La zone rétrécit ${left}s` : left > 0 ? `🟣 Zone dans ${left}s` : '🟣 Zone finale';
    zi.classList.toggle('danger', outside && me.alive);

    // objet proche
    const it = game.nearItem;
    const hint = $('pickupHint'), tp = $('tPick');
    if (it && me.alive) {
      const crate = it.kind === 'crate';
      const label = crate ? "Caisse d'armes" : it.kind === 'att' ? `${ATTS[it.att].icon} ${ATTS[it.att].name} (${ATTS[it.att].desc})` : it.kind === 'weapon' ? `${WEAPONS[it.weapon].name} (${RARITIES[it.rar || 0].name})${it.att ? ' ' + ATT_KEYS.filter(a => it.att[a]).map(a => ATTS[a].icon).join('') : ''}` : HEALS[it.kind] ? HEALS[it.kind].name : it.kind === 'armor' ? `Gilet pare-balles (${RARITIES[it.rar || 0].name}, ${it.ap ?? ARMOR_PTS[it.rar || 0]})` : 'Munitions';
      hint.style.display = game.input.touch ? 'none' : 'block';
      hint.textContent = crate ? `[E] Ouvrir : ${label}` : `[E] Ramasser : ${label}`;
      tp.textContent = (crate ? 'OUVRIR ' : 'RAMASSER ') + label.toUpperCase();
      tp.classList.add('show');
    } else if (game.nearDoor && me.alive) {
      const dr = game.nearDoor;
      hint.style.display = game.input.touch ? 'none' : 'block';
      hint.textContent = dr.barr > 0 ? `Porte barricadée 🪵 (${Math.ceil(dr.barr)} PV) : tire ou frappe dessus pour la casser` : dr.open ? '[E] Fermer la porte' : '[E] Ouvrir la porte · [V] Barricader 🪵';
      tp.textContent = dr.barr > 0 ? 'BARRICADÉE 🪵' : dr.open ? 'FERMER LA PORTE' : 'OUVRIR LA PORTE';
      tp.classList.add('show');
    } else { hint.style.display = 'none'; tp.classList.remove('show'); }
    $('tBarr').classList.toggle('show', !!(game.nearDoor && me.alive && !game.nearDoor.open && !(game.nearDoor.barr > 0)));

    this.drawMinimap(game);
    this.tutoTick(game, dt);
  }

  // tutoriel de la première partie : conseils pas à pas
  tutoStart(game) {
    this.tutoI = localStorage.getItem('mr_tuto') ? -1 : 0;
    this.tutoT = 0;
    const box = $('tuto');
    box.classList.toggle('hidden', this.tutoI < 0);
    $('tutoSkip').onpointerdown = (ev) => { ev.preventDefault(); ev.stopPropagation(); this.tutoEnd(); };
    if (this.tutoI === 0) { this.tutoX = game.me.x; this.tutoZ = game.me.z; this.tutoShots = game.stats.shots; }
  }
  tutoEnd() { this.tutoI = -1; localStorage.setItem('mr_tuto', '1'); $('tuto').classList.add('hidden'); }
  tutoTick(game, dt) {
    if (!(this.tutoI >= 0)) return;
    const me = game.me, touch = game.input.touch;
    if (!me.alive && game.state === 'play') return this.tutoEnd();
    const steps = [
      { t: touch ? '🕹️ Déplace-toi avec le joystick à gauche, regarde en glissant le doigt à droite.' : '🕹️ Déplace-toi avec ZQSD (ou WASD / flèches), regarde avec la souris. Espace = sauter, C = s\'accroupir.',
        ok: () => game.state === 'play' && Math.hypot(me.x - this.tutoX, me.z - this.tutoZ) > 4 },
      { t: touch ? '📦 Trouve une arme : ouvre une caisse jaune (carrés jaunes sur la minicarte) avec le bouton OUVRIR.' : '📦 Trouve une arme : ouvre une caisse jaune (carrés jaunes sur la minicarte) avec E.',
        ok: () => me.inv?.slots?.some(s => s && !WEAPONS[s.key]?.melee) },
      { t: touch ? '🎯 Vise avec VISER, tire avec TIR. RECHARGER quand le chargeur est vide.' : '🎯 Clic droit pour viser, clic gauche pour tirer, R pour recharger. Molette ou 1/2 pour changer d\'arme.',
        ok: () => game.stats.shots > this.tutoShots },
      { t: '❤️ Ramasse soins (rouge/blanc) et gilets pare-balles (bleu). ' + (touch ? '💣 pour lancer une grenade.' : 'G pour lancer une grenade, B pour en changer.'), dur: 9 },
      { t: '🟣 Reste dans la zone violette : dehors, tu perds de la vie. Bonne chance ! 👑', dur: 7 },
    ];
    const st = steps[this.tutoI];
    if (!st) return this.tutoEnd();
    $('tutoText').textContent = st.t; $('tutoN').textContent = `${this.tutoI + 1}/${steps.length}`;
    this.tutoT += dt;
    if (st.ok ? st.ok() && this.tutoT > 1.5 : this.tutoT > st.dur) {
      this.tutoI++; this.tutoT = 0; this.tutoShots = game.stats.shots;
      if (this.tutoI < steps.length) { const b = $('tuto'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
    }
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
    // coéquipiers
    const me = game.me;
    if (game.teamMode) for (const e of game.ents.values()) {
      if (e === me || !e.alive || e.team !== me.team) continue;
      const [ex, ez] = this.w2m(e.x, e.z);
      ctx.beginPath(); ctx.arc(ex, ez, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#4dc3ff'; ctx.fill(); ctx.strokeStyle = '#000'; ctx.stroke();
    }
    // moi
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

  // flèche de bruit autour du viseur : a = angle (0 = devant, + = droite)
  sound(a, kind, k) {
    const ring = $('sndRing');
    let el = this.sndPool?.find(x => !x._busy);
    this.sndPool ||= [];
    if (!el) { if (this.sndPool.length >= 10) el = this.sndPool.shift(); else el = document.createElement('i'); ring.appendChild(el); }
    else this.sndPool.splice(this.sndPool.indexOf(el), 1);
    this.sndPool.push(el);
    el._busy = true; el.className = kind;
    el.style.transition = 'none';
    el.style.transform = `rotate(${a}rad)`;
    el.style.opacity = String(0.35 + 0.65 * Math.max(0, Math.min(1, k)));
    clearTimeout(el._t);
    requestAnimationFrame(() => { el.style.transition = ''; el.style.opacity = '0'; });
    el._t = setTimeout(() => { el._busy = false; }, kind === 'step' ? 600 : 1000);
  }
  damage() {
    const el = $('damageFlash');
    el.style.transition = 'none';
    el.style.opacity = '0.8';
    requestAnimationFrame(() => { el.style.transition = 'opacity .5s'; el.style.opacity = '0'; });
  }

  showDeath(place, killer, kills, mode, stats, teamLeft = false) {
    this.onEndScreen?.({ title: teamLeft ? 'Éliminé' : `Éliminé · #${place}`, text: `Éliminé par ${killer}. ${teamLeft ? 'Ton équipe se bat encore : regarde-la !' : 'Tu regardes la suite de la partie.'}`, stats, canResume: true, mode });
  }
  showEnd(win, winnerName, kills, mode, place, stats, title = null, text = null) {
    this.onEndScreen?.({
      title: title || (win ? '🏆 VICTOIRE ROYALE !' : 'Fin de la partie'),
      text: text || (win ? 'Tu es le dernier survivant !' : `Vainqueur : ${winnerName || 'personne'}.${place ? ' Ta place : #' + place + '.' : ''}`),
      stats: stats || [['Éliminations', kills]],
      canResume: false, mode,
    });
  }
}
