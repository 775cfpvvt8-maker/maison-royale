// Collisions simples : boîtes alignées (AABB) pour le décor, cercles pour les personnages.
export const PLAYER_RADIUS = 0.35;
export const PLAYER_HEIGHT = 1.8;
export const STEP = 0.4;

export class Physics {
  constructor() {
    this.boxes = []; // {minX,minY,minZ,maxX,maxY,maxZ, solid:true, bullet:true}
    this.cell = 4;
    this.grid = new Map();
  }

  add(minX, minY, minZ, maxX, maxY, maxZ, opts = {}) {
    const b = { minX, minY, minZ, maxX, maxY, maxZ, bullet: opts.bullet !== false, solid: opts.solid !== false };
    this.boxes.push(b);
    return b;
  }

  build() {
    this.grid.clear();
    const c = this.cell;
    this.boxes.forEach((b, i) => {
      for (let x = Math.floor(b.minX / c); x <= Math.floor(b.maxX / c); x++)
        for (let z = Math.floor(b.minZ / c); z <= Math.floor(b.maxZ / c); z++) {
          const k = x * 10007 + z;
          let arr = this.grid.get(k);
          if (!arr) this.grid.set(k, arr = []);
          arr.push(i);
        }
    });
  }

  near(x, z, r) {
    const c = this.cell, out = new Set();
    for (let gx = Math.floor((x - r) / c); gx <= Math.floor((x + r) / c); gx++)
      for (let gz = Math.floor((z - r) / c); gz <= Math.floor((z + r) / c); gz++) {
        const arr = this.grid.get(gx * 10007 + gz);
        if (arr) for (const i of arr) out.add(i);
      }
    return [...out].map(i => this.boxes[i]);
  }

  // Déplace un personnage (pos: {x,y,z}, vy) avec glissement contre les murs
  move(ent, dx, dz, dt) {
    const r = PLAYER_RADIUS;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.2));
    for (let s = 0; s < steps; s++) {
      ent.x += dx / steps;
      ent.z += dz / steps;
      this.resolve(ent, r);
    }
    // vertical
    ent.vy -= 22 * dt;
    ent.y += ent.vy * dt;
    const g = this.groundAt(ent.x, ent.z, ent.y, r);
    if (ent.y <= g) { ent.y = g; ent.vy = 0; ent.onGround = true; } else ent.onGround = false;
    // plafond (dessous d'une table par ex.)
  }

  resolve(ent, r) {
    const h = ent.crouch ? 1.2 : PLAYER_HEIGHT;
    for (const b of this.near(ent.x, ent.z, r + 0.5)) {
      if (!b.solid) continue;
      if (b.maxY <= ent.y + STEP || b.minY >= ent.y + h) continue;
      const cx = Math.max(b.minX, Math.min(ent.x, b.maxX));
      const cz = Math.max(b.minZ, Math.min(ent.z, b.maxZ));
      let ddx = ent.x - cx, ddz = ent.z - cz;
      const d2 = ddx * ddx + ddz * ddz;
      if (d2 < r * r) {
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2), push = r - d;
          ent.x += (ddx / d) * push; ent.z += (ddz / d) * push;
        } else {
          // centre à l'intérieur : sortir par le côté le plus proche
          const opts = [[ent.x - b.minX + r, -1, 0], [b.maxX - ent.x + r, 1, 0], [ent.z - b.minZ + r, 0, -1], [b.maxZ - ent.z + r, 0, 1]];
          opts.sort((a, c) => a[0] - c[0]);
          ent.x += opts[0][1] * opts[0][0]; ent.z += opts[0][2] * opts[0][0];
        }
      }
    }
  }

  groundAt(x, z, y, r = PLAYER_RADIUS) {
    let g = 0;
    for (const b of this.near(x, z, r)) {
      if (!b.solid) continue;
      if (x + r * 0.7 < b.minX || x - r * 0.7 > b.maxX || z + r * 0.7 < b.minZ || z - r * 0.7 > b.maxZ) continue;
      if (b.maxY <= y + STEP && b.maxY > g) g = b.maxY;
    }
    return g;
  }

  // Lancer de rayon contre le décor : renvoie la distance du premier impact (ou maxD)
  raycast(ox, oy, oz, dx, dy, dz, maxD) {
    let best = maxD, hitBox = null;
    const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz;
    // parcours par cellules le long du rayon (grossier mais efficace)
    const visited = new Set();
    const c = this.cell;
    const n = Math.ceil(maxD / (c * 0.5)) + 1;
    for (let s = 0; s <= n; s++) {
      const t = Math.min(maxD, s * c * 0.5);
      if (t > best + c) break;
      const px = ox + dx * t, pz = oz + dz * t;
      for (let gx = Math.floor(px / c) - 1; gx <= Math.floor(px / c) + 1; gx++)
        for (let gz = Math.floor(pz / c) - 1; gz <= Math.floor(pz / c) + 1; gz++) {
          const k = gx * 10007 + gz;
          if (visited.has(k)) continue;
          visited.add(k);
          const arr = this.grid.get(k);
          if (!arr) continue;
          for (const i of arr) {
            const b = this.boxes[i];
            if (!b.bullet) continue;
            let t1 = (b.minX - ox) * ix, t2 = (b.maxX - ox) * ix;
            let tmin = Math.min(t1, t2), tmax = Math.max(t1, t2);
            t1 = (b.minY - oy) * iy; t2 = (b.maxY - oy) * iy;
            tmin = Math.max(tmin, Math.min(t1, t2)); tmax = Math.min(tmax, Math.max(t1, t2));
            t1 = (b.minZ - oz) * iz; t2 = (b.maxZ - oz) * iz;
            tmin = Math.max(tmin, Math.min(t1, t2)); tmax = Math.min(tmax, Math.max(t1, t2));
            if (tmax >= Math.max(tmin, 0) && tmin < best) {
              const tt = Math.max(tmin, 0);
              if (tt < best) { best = tt; hitBox = b; }
            }
          }
        }
    }
    // sol
    if (dy < 0) {
      const tg = -oy / dy;
      if (tg < best) { best = tg; hitBox = 'ground'; }
    }
    return { dist: best, box: hitBox };
  }

  lineOfSight(ax, ay, az, bx, by, bz) {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const d = Math.hypot(dx, dy, dz);
    if (d < 0.01) return true;
    return this.raycast(ax, ay, az, dx / d, dy / d, dz / d, d).dist >= d - 0.05;
  }
}

// Rayon contre un personnage (3 sphères : jambes, torse, tête). Renvoie {t, head} ou null.
export function rayVsCharacter(ox, oy, oz, dx, dy, dz, e, maxD) {
  const crouchK = e.crouch ? 0.7 : 1;
  const parts = [
    [0.5 * crouchK, 0.36, false],
    [1.08 * crouchK, 0.38, false],
    [1.62 * crouchK, 0.25, true],
  ];
  let best = null;
  for (const [h, r, head] of parts) {
    const cx = e.x - ox, cy = e.y + h - oy, cz = e.z - oz;
    const tca = cx * dx + cy * dy + cz * dz;
    if (tca < 0) continue;
    const d2 = cx * cx + cy * cy + cz * cz - tca * tca;
    if (d2 > r * r) continue;
    const t = tca - Math.sqrt(r * r - d2);
    if (t < maxD && (!best || t < best.t)) best = { t, head };
  }
  return best;
}
