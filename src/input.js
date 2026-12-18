// Contrôles : clavier + souris (ordinateur) et joystick + boutons (téléphone)
export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.move = { x: 0, y: 0 };      // x : droite, y : avant
    this.look = { dx: 0, dy: 0 };    // accumulé depuis la dernière lecture
    this.fire = false;
    this.aim = false;
    this.pressed = new Set();        // actions ponctuelles : jump, reload, swap, pick, crouch, slot0, slot1
    this.sens = 1;       // souris
    this.sensTouch = 1;  // écran tactile
    this.sensAim = 1;    // multiplicateur en visée / lunette
    this.enabled = false;
    this.touch = false;
    this.autoFire = localStorage.getItem('mr_auto') === '1'; // tir automatique quand le viseur est sur un ennemi
    this.onAutoChange = null;
    this._bindKeyboard();
  }

  setAuto(v) {
    this.autoFire = v;
    localStorage.setItem('mr_auto', v ? '1' : '0');
    document.getElementById('tAuto')?.classList.toggle('on', v);
    this.onAutoChange?.(v);
  }

  consume(action) { const h = this.pressed.has(action); this.pressed.delete(action); return h; }
  readLook() { const l = { ...this.look }; this.look.dx = 0; this.look.dy = 0; return l; }

  _bindKeyboard() {
    const codeMap = { Space: 'jump', KeyR: 'reload', KeyE: 'pick', KeyF: 'pick', KeyQ: 'swap', Digit1: 'slot0', Digit2: 'slot1', KeyC: 'crouch', ControlLeft: 'crouch', KeyG: 'nade', KeyB: 'nadeSel', KeyV: 'barr' };
    addEventListener('keydown', (e) => {
      if (!this.enabled || e.target.tagName === 'INPUT') return;
      if (e.code === 'Tab') e.preventDefault();
      this.keys.add(e.code);
      if (codeMap[e.code] && !e.repeat) this.pressed.add(codeMap[e.code]);
      if (e.code === 'KeyT' && !e.repeat) this.setAuto(!this.autoFire);
      this._kbMove();
    });
    addEventListener('keyup', (e) => { this.keys.delete(e.code); this._kbMove(); });
    document.getElementById('nadeBox')?.addEventListener('click', () => this.pressed.add('nadeSel'));
    addEventListener('blur', () => { this.keys.clear(); this.fire = false; this._kbMove(); });

    this.canvas.addEventListener('mousedown', (e) => {
      if (!this.enabled || this.touch) return;
      if (document.pointerLockElement !== this.canvas) { this.canvas.requestPointerLock?.(); return; }
      if (e.button === 0) this.fire = true;
      if (e.button === 2) this.aim = true;
    });
    addEventListener('mouseup', (e) => { if (e.button === 0) this.fire = false; if (e.button === 2) this.aim = false; });
    addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => {
      if (!this.enabled || document.pointerLockElement !== this.canvas) return;
      this.look.dx += e.movementX * 0.0022 * this.sens;
      this.look.dy += e.movementY * 0.0022 * this.sens;
    });
    addEventListener('wheel', (e) => { if (this.enabled) this.pressed.add('swap'); }, { passive: true });
  }

  _kbMove() {
    if (this.touch && this.joyActive) return;
    const k = this.keys;
    // e.code = position physique : ZQSD (AZERTY) et WASD (QWERTY) donnent les mêmes codes
    this.move.x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    this.move.y = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    this.sprint = k.has('ShiftLeft') || k.has('ShiftRight');
    const len = Math.hypot(this.move.x, this.move.y);
    if (len > 1) { this.move.x /= len; this.move.y /= len; }
  }

  // ---------- tactile
  setupTouch() {
    this.touch = true;
    document.body.classList.add('touch');
    document.getElementById('touch').classList.remove('hidden');
    const joyZone = document.getElementById('joyZone');
    const base = document.getElementById('joyBase');
    const knob = document.getElementById('joyKnob');
    const R = 55;
    let joyId = null, cx = 0, cy = 0;
    const baseHome = () => { base.style.left = ''; base.style.top = ''; base.style.bottom = ''; };

    joyZone.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (joyId !== null) return;
      const t = e.changedTouches[0];
      joyId = t.identifier;
      cx = t.clientX; cy = t.clientY;
      base.style.left = (cx - 65) + 'px'; base.style.top = (cy - 65) + 'px'; base.style.bottom = 'auto';
      this.joyActive = true;
    }, { passive: false });
    const joyMove = (e) => {
      for (const t of e.changedTouches) if (t.identifier === joyId) {
        let dx = t.clientX - cx, dy = t.clientY - cy;
        const d = Math.hypot(dx, dy);
        if (d > R) { dx *= R / d; dy *= R / d; }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        this.move.x = dx / R; this.move.y = -dy / R;
        this.sprint = d > R * 0.95;
      }
    };
    const joyEnd = (e) => {
      for (const t of e.changedTouches) if (t.identifier === joyId) {
        joyId = null; this.joyActive = false;
        knob.style.transform = ''; this.move.x = 0; this.move.y = 0; this.sprint = false;
        baseHome();
      }
    };
    joyZone.addEventListener('touchmove', joyMove, { passive: false });
    joyZone.addEventListener('touchend', joyEnd);
    joyZone.addEventListener('touchcancel', joyEnd);

    // regard : glisser n'importe où sur la moitié droite (et aussi sur le bouton TIR)
    const lookTouches = new Map();
    const lookStart = (e, el) => {
      for (const t of e.changedTouches) lookTouches.set(t.identifier, { x: t.clientX, y: t.clientY, el });
    };
    const lookMove = (e) => {
      for (const t of e.changedTouches) {
        const l = lookTouches.get(t.identifier);
        if (!l) continue;
        this.look.dx += (t.clientX - l.x) * 0.0055 * this.sensTouch;
        this.look.dy += (t.clientY - l.y) * 0.0055 * this.sensTouch;
        l.x = t.clientX; l.y = t.clientY;
      }
    };
    const lookEnd = (e) => { for (const t of e.changedTouches) lookTouches.delete(t.identifier); };
    this.canvas.addEventListener('touchstart', (e) => { e.preventDefault(); lookStart(e); }, { passive: false });
    addEventListener('touchmove', (e) => { lookMove(e); }, { passive: false });
    addEventListener('touchend', lookEnd);
    addEventListener('touchcancel', lookEnd);

    const hold = (id, onDown, onUp, alsoLook) => {
      const el = document.getElementById(id);
      el.addEventListener('touchstart', (e) => {
        e.preventDefault(); e.stopPropagation();
        el.classList.add('held'); onDown();
        if (alsoLook) lookStart(e, el);
      }, { passive: false });
      const up = (e) => { el.classList.remove('held'); onUp && onUp(); lookEnd(e); };
      el.addEventListener('touchend', up);
      el.addEventListener('touchcancel', up);
    };
    let fireCount = 0;
    hold('tFire', () => { fireCount++; this.fire = true; }, () => { fireCount = Math.max(0, fireCount - 1); this.fire = fireCount > 0; }, true);
    hold('tFire2', () => { fireCount++; this.fire = true; }, () => { fireCount = Math.max(0, fireCount - 1); this.fire = fireCount > 0; }, false);
    hold('tReload', () => this.pressed.add('reload'));
    hold('tJump', () => this.pressed.add('jump'), null, true);
    hold('tSwap', () => this.pressed.add('swap'));
    hold('tPick', () => this.pressed.add('pick'));
    hold('tBarr', () => this.pressed.add('barr'));
    hold('tCrouch', () => this.pressed.add('crouch'));
    hold('tAim', () => { this.aimToggle = !this.aimToggle; this.aim = this.aimToggle; });
    hold('tAuto', () => this.setAuto(!this.autoFire));
    hold('tNade', () => this.pressed.add('nade'));
    hold('tNadeSel', () => this.pressed.add('nadeSel'));
    document.getElementById('tAuto').classList.toggle('on', this.autoFire);
  }

  reset() {
    this.fire = false; this.aim = false; this.aimToggle = false;
    this.move.x = this.move.y = 0; this.look.dx = this.look.dy = 0;
    this.pressed.clear(); this.keys.clear();
  }
}
