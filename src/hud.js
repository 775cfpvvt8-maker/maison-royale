// Interface en jeu (vie, munitions, minicarte, messages)
import { WEAPONS, RARITIES, NADES, NADE_KEYS, HEALS, ARMOR_PTS, ATTS, ATT_KEYS } from './weapons.js';
import { PERKS, PERK_KEYS, POWERUPS, stationInfo, hasPerk } from './zombies.js';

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
    // mode zombies : numéro de manche, points de chacun, atouts
    const zm = !!game?.zm;
    $('zHud').classList.toggle('hidden', !zm);
    document.body.classList.toggle('zmode', zm);
    $('aliveCount').parentElement.style.display = zm ? 'none' : '';
    $('zPts').innerHTML = ''; this.zRows = null; this.zLastPts = null; this.zSig = '';
  }
  zWavePulse() { const w = $('zWave'); w.classList.remove('pulse'); void w.offsetWidth; w.classList.add('pulse'); }
  zFlash() {
    const el = $('zFlash');
    el.style.transition = 'none'; el.style.opacity = '0.9';
    requestAnimationFrame(() => { el.style.transition = 'opacity 1.4s'; el.style.opacity = '0'; });
  }
  zUpdate(game) {
    const me = game.me, W = game.zw;
    const wv = $('zWave');
    const wt = W.wave > 0 ? String(W.wave) : '';
    if (wv.textContent !== wt) wv.textContent = wt;
    wv.classList.toggle('brk', W.breakT > 0);
    // points : moi d'abord, puis les alliés
    const allies = [...game.ents.values()].filter(e => !e.isZ).sort((a, b) => (b === me) - (a === me) || (b.pts || 0) - (a.pts || 0));
    const box = $('zPts');
    const sig = allies.map(e => e.id).join();
    if (sig !== this.zSig) {
      this.zSig = sig; box.innerHTML = ''; this.zRows = {};
      for (const e of allies) {
        const d = document.createElement('div');
        d.style.borderLeftColor = '#' + (e.color >>> 0).toString(16).padStart(6, '0');
        d.innerHTML = '<span></span><b></b>';
        d.firstChild.textContent = e === me ? 'Toi' : e.name;
        box.appendChild(d); this.zRows[e.id] = d;
      }
    }
    for (const e of allies) {
      const d = this.zRows[e.id]; if (!d) continue;
      d.className = (e === me ? 'me ' : '') + (!e.alive ? 'dead' : e.down ? 'down' : '');
      const p = Math.round(e.pts || 0);
      if (d.lastChild.textContent !== String(p)) d.lastChild.textContent = p;
      if (e === me) {
        if (this.zLastPts != null && p > this.zLastPts) {
          const pop = document.createElement('span'); pop.className = 'pop'; pop.textContent = '+' + (p - this.zLastPts);
          d.appendChild(pop); setTimeout(() => pop.remove(), 1000);
        }
        this.zLastPts = p;
      }
    }
    // atouts
    const ps = me.perks || '';
    if (ps !== this.zPerkSig) {
      this.zPerkSig = ps;
      $('zPerks').innerHTML = PERK_KEYS.filter(k => hasPerk(me, k)).map(k => `<i title="${PERKS[k].name}" style="border-color:${PERKS[k].css}">${PERKS[k].icon}</i>`).join('');
    }
    // bonus en cours
    const pw = [];
    if (W.instaT > 0) pw.push(`<span style="color:#ff6b6b">${POWERUPS.insta.icon} ${Math.ceil(W.instaT)}</span>`);
    if (W.x2T > 0) pw.push(`<span style="color:#ffd34d">×2 ${Math.ceil(W.x2T)}</span>`);
    const pws = pw.join('');
    if (pws !== this.zPowSig) { this.zPowSig = pws; $('zPow').innerHTML = pws; }
    // à terre
    $('zDown').classList.toggle('hidden', !(me.alive && me.down));
    if (me.alive && me.down) $('zDownT').textContent = me.revP > 0 ? 'Un allié te réanime…' : (game.zSolo() ? 'Second souffle te relève…' : `Tu succombes dans ${Math.ceil(me.bleedT || 0)} s · un allié peut te réanimer`);
    // réanimation en cours (moi qui réanime, ou moi qu'on réanime)
    const tgt = game.myRevive ? game.ents.get(game.myRevive) : (me.down && me.revP > 0 ? me : null);
    $('zRev').classList.toggle('hidden', !tgt);
    if (tgt) {
      $('zRevName').textContent = tgt === me ? 'Réanimation…' : `Réanimation de ${tgt.name}…`;
      const pr = game.isHost ? 100 * (tgt.revT || 0) / 4 : tgt.revP || 0;
      $('zRevBar').style.width = Math.min(100, pr) + '%';
    }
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
    const hp = Math.max(0, Math.round(me.hp)), mhp = me.maxHp || 100;
    $('hpBar').style.width = Math.min(100, 100 * hp / mhp) + '%';
    $('hpBar').classList.toggle('low', hp < 0.35 * mhp);
    $('hpText').textContent = me.down ? 'À TERRE' : me.alive ? hp + ' PV' : game.zm ? 'Mort' : 'Éliminé';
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

    if (game.zm) { /* compteur de joueurs caché : voir zUpdate */ }
    else if (game.teamMode) {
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
    if (game.zm) {
      const W = game.zw;
      zi.textContent = game.state === 'countdown' || !W.wave ? '⏳ Préparez-vous…' : W.breakT > 0 ? `☕ Manche ${W.wave + 1} dans ${Math.ceil(W.breakT)} s` : `🧟 ${W.left} zombie${W.left > 1 ? 's' : ''} restant${W.left > 1 ? 's' : ''}`;
      zi.classList.remove('danger');
      this.zUpdate(game);
    } else if (game.dm) {
      const top = [...game.ents.values()].reduce((b, e) => (e.kills || 0) > (b?.kills || 0) ? e : b, null);
      zi.textContent = game.state === 'countdown' ? '⏳ Préparation' : `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}${top && top.kills ? ' · 👑 ' + top.name + ' ' + top.kills : ''}`;
      zi.classList.remove('danger');
    } else
    zi.textContent = game.state === 'countdown' ? '⏳ Préparation' : outside && me.alive ? '☠ HORS DE LA ZONE !' : z.shrinking ? `🟣 La zone rétrécit ${left}s` : left > 0 ? `🟣 Zone dans ${left}s` : '🟣 Zone finale';
    if (!game.zm) zi.classList.toggle('danger', outside && me.alive);

    // objet proche
    const it = game.nearItem;
    const hint = $('pickupHint'), tp = $('tPick');
    if (game.zm && game.nearDown && me.alive) {
      const o = game.nearDown, on = game.myRevive === o.id;
      hint.style.display = game.input.touch ? 'none' : 'block';
      hint.textContent = on ? `Réanimation de ${o.name}… reste près de lui (E pour arrêter)` : `[E] Réanimer ${o.name}`;
      tp.textContent = on ? 'RÉANIMATION…' : 'RÉANIMER ' + o.name.toUpperCase();
      tp.classList.add('show');
    } else if (it && me.alive && it.kind === 'zst') {
      const info = stationInfo(it.st, game.zSolo());
      const own = info.key && me.inv.slots.some(s => s && s.key === info.key);
      const owned = info.perk && hasPerk(me, info.perk);
      const cost = own ? info.ammo : info.cost, pts = me.pts || 0;
      const what = own ? `Munitions ${info.name}` : `${info.icon} ${info.name}${info.desc ? ' (' + info.desc + ')' : ''}`;
      hint.style.display = game.input.touch ? 'none' : 'block';
      hint.innerHTML = owned ? `${info.icon} ${info.name} : déjà acheté ✓` : `[E] ${what} — <b style="color:${pts >= cost ? '#9fe3a6' : '#ff8080'}">${cost} pts</b>`;
      tp.textContent = owned ? 'DÉJÀ ACHETÉ' : `ACHETER ${cost}`;
      tp.classList.add('show');
    } else if (it && me.alive) {
      const crate = it.kind === 'crate';
      const label = crate ? "Caisse d'armes" : it.kind === 'att' ? `${ATTS[it.att].icon} ${ATTS[it.att].name} (${ATTS[it.att].desc})` : it.kind === 'weapon' ? `${WEAPONS[it.weapon].name} (${RARITIES[it.rar || 0].name})${it.att ? ' ' + ATT_KEYS.filter(a => it.att[a]).map(a => ATTS[a].icon).join('') : ''}` : HEALS[it.kind] ? HEALS[it.kind].name : it.kind === 'armor' ? `Gilet pare-balles (${RARITIES[it.rar || 0].name}, ${it.ap ?? ARMOR_PTS[it.rar || 0]})` : 'Munitions';
      hint.style.display = game.input.touch ? 'none' : 'block';
      hint.textContent = crate ? `[E] Ouvrir : ${label}` : `[E] Ramasser : ${label}`;
      tp.textContent = (crate ? 'OUVRIR ' : 'RAMASSER ') + label.toUpperCase();
      tp.classList.add('show');
    } else if (game.nearDoor && me.alive) {
      const dr = game.nearDoor;
      hint.style.display = game.input.touch ? 'none' : 'block';
      const fix = game.zm && dr.barr > 0 && dr.barr < 99;
      hint.textContent = fix ? `Barricade abîmée 🪵 : [V] Reclouer les planches (+10 pts / planche)` : dr.barr > 0 ? `Porte barricadée 🪵 (${Math.ceil(dr.barr)} PV) : ${game.zm ? 'les zombies doivent arracher les planches' : 'tire ou frappe dessus pour la casser'}` : dr.open ? '[E] Fermer la porte' : `[E] Ouvrir la porte · [V] Barricader 🪵${game.zm ? ' (+points)' : ''}`;
      tp.textContent = dr.barr > 0 ? 'BARRICADÉE 🪵' : dr.open ? 'FERMER LA PORTE' : 'OUVRIR LA PORTE';
      tp.classList.add('show');
    } else { hint.style.display = 'none'; tp.classList.remove('show'); }
    $('tBarr').classList.toggle('show', !!(game.nearDoor && me.alive && !me.down && !game.nearDoor.open && !(game.nearDoor.barr >= (game.zm ? 99 : 0.001))));

    this.drawMinimap(game);
    this.tutoTick(game, dt);
  }

  // tutoriel de la première partie : conseils pas à pas
  tutoStart(game) {
    this.tutoI = localStorage.getItem('mr_tuto') || game.zm ? -1 : 0;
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
    // zombies : stations, alliés, zombies proches (radar)
    const me = game.me;
    if (game.zm) {
      for (const it of game.items.values()) {
        if (it.kind !== 'zst') continue;
        const [cx, cz] = this.w2m(it.x, it.z), info = stationInfo(it.st);
        ctx.fillStyle = info.css; ctx.fillRect(cx - 2.5, cz - 2.5, 5, 5); ctx.strokeStyle = '#000'; ctx.strokeRect(cx - 2.5, cz - 2.5, 5, 5);
      }
      const blink = (performance.now() / 300 | 0) % 2;
      for (const e of game.ents.values()) {
        if (e === me || !e.alive) continue;
        if (e.isZ) { if ((e.x - me.x) ** 2 + (e.z - me.z) ** 2 > 28 * 28 || e.riseT > 0.6) continue; }
        const [ex, ez] = this.w2m(e.x, e.z);
        ctx.beginPath(); ctx.arc(ex, ez, e.isZ ? 2.2 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = e.isZ ? '#ff3b3b' : e.down ? (blink ? '#ff6b6b' : '#fff') : '#4dc3ff'; ctx.fill();
        if (!e.isZ) { ctx.strokeStyle = '#000'; ctx.stroke(); }
      }
    }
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
