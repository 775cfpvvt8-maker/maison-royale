// Textures procédurales (tout est dessiné dans des canvas, aucun fichier à télécharger).
// Chaque texture peut avoir une "normal map" calculée à partir de son relief pour un rendu moderne.
import * as THREE from 'three';

const cache = new Map();
let anisotropy = 4;
export function setAnisotropy(a) { anisotropy = a; }

function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d', { willReadFrequently: true }), w, h);
  return c;
}

function toTexture(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = anisotropy;
  return t;
}

// Normal map à partir de la luminosité (ou d'un canvas de relief dédié)
function normalFrom(src, strength = 2) {
  const w = src.width, h = src.height;
  const d = src.getContext('2d').getImageData(0, 0, w, h).data;
  const hgt = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) hgt[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
  const out = document.createElement('canvas');
  out.width = w; out.height = h;
  const octx = out.getContext('2d');
  const img = octx.createImageData(w, h);
  const o = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const l = hgt[y * w + ((x - 1 + w) % w)], r = hgt[y * w + ((x + 1) % w)];
    const u = hgt[((y - 1 + h) % h) * w + x], dn = hgt[((y + 1) % h) * w + x];
    let nx = (l - r) * strength, ny = (dn - u) * strength, nz = 1;
    const len = Math.hypot(nx, ny, nz);
    const i = (y * w + x) * 4;
    o[i] = (nx / len * 0.5 + 0.5) * 255;
    o[i + 1] = (ny / len * 0.5 + 0.5) * 255;
    o[i + 2] = (nz / len * 0.5 + 0.5) * 255;
    o[i + 3] = 255;
  }
  octx.putImageData(img, 0, 0);
  return out;
}

// Renvoie {map, normalMap?}
function tex(key, w, h, draw, opts = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(w, h, draw);
  const res = { map: toTexture(c) };
  if (opts.normal) {
    const hc = opts.height ? makeCanvas(w, h, opts.height) : c;
    res.normalMap = toTexture(normalFrom(hc, opts.normal), false);
  }
  cache.set(key, res);
  return res;
}

function noise(ctx, w, h, amount, alpha = 0.08, size = 2) {
  for (let i = 0; i < amount; i++) {
    const v = Math.random() < 0.5 ? 0 : 255;
    ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * alpha})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, size, size);
  }
}

// ---------------------------------------------------------------- sols
export function woodFloor(tone = 0) {
  const base = [[176, 128, 82], [140, 98, 62], [200, 170, 130]][tone];
  return tex('wood' + tone, 512, 512, (ctx, w, h) => {
    const planks = 8, ph = h / planks;
    for (let i = 0; i < planks; i++) {
      const off = Math.random() * w;
      for (let k = -2; k < 3; k++) {
        const v = (Math.random() - 0.5) * 30;
        ctx.fillStyle = `rgb(${base[0] + v},${base[1] + v * 0.8},${base[2] + v * 0.6})`;
        const x0 = off + k * w * 0.55;
        ctx.fillRect(x0, i * ph, w * 0.55, ph);
        for (let g = 0; g < 22; g++) {
          ctx.strokeStyle = `rgba(60,30,10,${0.04 + Math.random() * 0.09})`;
          ctx.lineWidth = 0.6 + Math.random() * 1.6;
          ctx.beginPath();
          const y = i * ph + Math.random() * ph;
          ctx.moveTo(x0, y);
          ctx.bezierCurveTo(x0 + 90, y + Math.random() * 5 - 2.5, x0 + 180, y + Math.random() * 5 - 2.5, x0 + w * 0.55, y);
          ctx.stroke();
        }
        if (Math.random() < 0.3) { ctx.fillStyle = 'rgba(70,35,10,.35)'; ctx.beginPath(); ctx.ellipse(x0 + Math.random() * w * 0.5, i * ph + ph / 2, 7, 3, 0, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = 'rgba(30,15,5,.75)';
        ctx.fillRect(x0, i * ph, 2, ph);
      }
      ctx.fillStyle = 'rgba(30,15,5,.8)';
      ctx.fillRect(0, i * ph, w, 2);
    }
    noise(ctx, w, h, 2500, 0.05);
  }, { normal: 3 });
}

export function tileFloor(dark = false) {
  return tex('tile' + dark, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = dark ? '#3c3f44' : '#cfd2d6'; ctx.fillRect(0, 0, w, h);
    const n = 2, s = w / n;
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
      const g = dark ? 70 + Math.random() * 12 : 228 + Math.random() * 14;
      ctx.fillStyle = `rgb(${g},${g},${g + 3})`;
      ctx.fillRect(x * s + 2, y * s + 2, s - 4, s - 4);
      // veinage marbre
      ctx.strokeStyle = dark ? 'rgba(255,255,255,.06)' : 'rgba(120,120,130,.12)';
      for (let v = 0; v < 3; v++) {
        ctx.beginPath(); ctx.moveTo(x * s + Math.random() * s, y * s);
        ctx.bezierCurveTo(x * s + Math.random() * s, y * s + s / 3, x * s + Math.random() * s, y * s + s * 2 / 3, x * s + Math.random() * s, y * s + s);
        ctx.stroke();
      }
    }
    noise(ctx, w, h, 800, 0.04);
  }, { normal: 4 });
}

export function carpet(color) {
  return tex('carpet' + color, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 12000, 0.14, 1.5);
  }, { normal: 1.5 });
}

export function concrete(shade = '#8d8f93') {
  return tex('concrete' + shade, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = shade; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 9000, 0.12);
    for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`; ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 5 + Math.random() * 25, 0, 7); ctx.fill(); }
  }, { normal: 1.5 });
}

export function paving() {
  return tex('paving', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6f6c66'; ctx.fillRect(0, 0, w, h);
    const s = 64;
    for (let y = 0; y < h / s; y++) for (let x = 0; x < w / s; x++) {
      const g = 165 + Math.random() * 30;
      ctx.fillStyle = `rgb(${g},${g - 4},${g - 12})`;
      ctx.fillRect(x * s + 2, y * s + 2, s - 4, s - 4);
    }
    noise(ctx, w, h, 4000, 0.1);
  }, { normal: 3 });
}

export function asphalt() {
  return tex('asphalt', 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#3b3d40'; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 40000, 0.18, 1.5);
    for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(20,20,20,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); let x = Math.random() * w, y = Math.random() * h; ctx.moveTo(x, y); for (let k = 0; k < 6; k++) { x += Math.random() * 40 - 20; y += Math.random() * 40 - 20; ctx.lineTo(x, y); } ctx.stroke(); }
  }, { normal: 2 });
}

// ---------------------------------------------------------------- murs
export function plaster(color) {
  return tex('plaster' + color, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 6000, 0.04, 2);
  }, { normal: 0.8 });
}

export function woodPanel(color = '#8a5a34') {
  return tex('panel' + color, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    const n = 8, s = w / n;
    for (let i = 0; i < n; i++) {
      { const v = Math.random() < 0.5 ? 0 : 255; ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * 0.08})`; }
      ctx.fillRect(i * s, 0, s, h);
      ctx.fillStyle = 'rgba(20,10,0,.55)'; ctx.fillRect(i * s, 0, 2, h);
      for (let g = 0; g < 10; g++) { ctx.strokeStyle = `rgba(40,20,5,${Math.random() * 0.12})`; ctx.beginPath(); const x = i * s + Math.random() * s; ctx.moveTo(x, 0); ctx.lineTo(x + Math.random() * 4 - 2, h); ctx.stroke(); }
    }
  }, { normal: 3 });
}

export function brick() {
  const bh = 32, bw = 64;
  return tex('brick', 512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b9b2a6'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h / bh; y++) for (let x = -1; x < w / bw + 1; x++) {
      const r = 140 + Math.random() * 45;
      ctx.fillStyle = `rgb(${r},${r * 0.48},${r * 0.38})`;
      ctx.fillRect(x * bw + (y % 2) * bw / 2 + 2, y * bh + 2, bw - 4, bh - 4);
    }
    noise(ctx, w, h, 6000, 0.12);
  }, {
    normal: 5, height: (ctx, w, h) => {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h / bh; y++) for (let x = -1; x < w / bw + 1; x++) {
        ctx.fillStyle = `rgb(${200 + Math.random() * 40},0,0)`;
        ctx.fillStyle = '#ccc';
        ctx.fillRect(x * bw + (y % 2) * bw / 2 + 3, y * bh + 3, bw - 6, bh - 6);
      }
      noise(ctx, w, h, 6000, 0.25);
    },
  });
}

export function stone() {
  return tex('stone', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5e5a55'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      const g = 120 + Math.random() * 60;
      ctx.fillStyle = `rgb(${g},${g - 5},${g - 12})`;
      ctx.beginPath();
      const x = Math.random() * w, y = Math.random() * h, r = 14 + Math.random() * 18;
      ctx.ellipse(x, y, r, r * 0.65, Math.random(), 0, Math.PI * 2); ctx.fill();
    }
    noise(ctx, w, h, 4000, 0.15);
  }, { normal: 6 });
}

export function siding(color) {
  return tex('siding' + color, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    const n = 8, s = h / n;
    for (let i = 0; i < n; i++) {
      const gr = ctx.createLinearGradient(0, i * s, 0, (i + 1) * s);
      gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(0.85, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.35)');
      ctx.fillStyle = gr; ctx.fillRect(0, i * s, w, s);
    }
    noise(ctx, w, h, 2000, 0.04);
  }, { normal: 4 });
}

export function roofTiles(color = '#4a4f57') {
  return tex('roof' + color, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 6, rh = h / rows, cw = w / cols;
    for (let y = 0; y < rows; y++) for (let x = -1; x <= cols; x++) {
      const v = (Math.random() - 0.5) * 22;
      const c = new THREE.Color(color);
      ctx.fillStyle = `rgb(${c.r * 255 + v},${c.g * 255 + v},${c.b * 255 + v})`;
      const x0 = x * cw + (y % 2) * cw / 2;
      ctx.fillRect(x0 + 1, y * rh, cw - 2, rh - 1);
      const g = ctx.createLinearGradient(0, y * rh, 0, (y + 1) * rh);
      g.addColorStop(0, 'rgba(0,0,0,.35)'); g.addColorStop(0.3, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(255,255,255,.08)');
      ctx.fillStyle = g; ctx.fillRect(x0 + 1, y * rh, cw - 2, rh - 1);
    }
    noise(ctx, w, h, 3000, 0.08);
  }, { normal: 5 });
}

// ---------------------------------------------------------------- nature
export function grass() {
  return tex('grass', 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#4c8433'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '90,140,40' : '50,100,30'},.25)`; ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 20 + Math.random() * 60, 0, 7); ctx.fill(); }
    for (let i = 0; i < 22000; i++) {
      const g = 90 + Math.random() * 100;
      ctx.fillStyle = `rgba(${g * 0.45},${g},${g * 0.28},.5)`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 2 + Math.random() * 4);
    }
  }, { normal: 1.2 });
}

export function dirt() {
  return tex('dirt', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6b5035'; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 12000, 0.2, 2);
  }, { normal: 2 });
}

export function bark() {
  return tex('bark', 128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5a3d26'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { ctx.strokeStyle = `rgba(20,10,5,${0.2 + Math.random() * 0.4})`; ctx.lineWidth = 1 + Math.random() * 3; ctx.beginPath(); const x = Math.random() * w; ctx.moveTo(x, 0); for (let y = 0; y < h; y += 20) ctx.lineTo(x + Math.random() * 8 - 4, y); ctx.stroke(); }
  }, { normal: 5 });
}

export function leaves(color = '#3d7a32') {
  return tex('leaves' + color, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    const c = new THREE.Color(color);
    for (let i = 0; i < 900; i++) {
      const v = (Math.random() - 0.5) * 80;
      ctx.fillStyle = `rgb(${c.r * 255 + v * 0.6},${c.g * 255 + v},${c.b * 255 + v * 0.4})`;
      ctx.beginPath(); ctx.ellipse(Math.random() * w, Math.random() * h, 3 + Math.random() * 4, 2, Math.random() * 3, 0, 7); ctx.fill();
    }
  }, { normal: 3 });
}

// ---------------------------------------------------------------- tissus / objets
export function fabric(color) {
  return tex('fab' + color, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(0,0,0,.09)';
    for (let i = 0; i < w; i += 3) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke(); }
    for (let i = 0; i < h; i += 3) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke(); }
    noise(ctx, w, h, 800, 0.06);
  }, { normal: 1.5 });
}

export function rug(c1, c2) {
  return tex('rug' + c1 + c2, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = c1; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = c2; ctx.lineWidth = 10; ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.lineWidth = 4; ctx.strokeRect(38, 38, w - 76, h - 76);
    ctx.fillStyle = c2;
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(25, -20); ctx.lineTo(0, 0); ctx.lineTo(-25, -20); ctx.closePath(); ctx.fill(); ctx.restore(); }
    noise(ctx, w, h, 8000, 0.12, 1.5);
  }, { normal: 1.5 });
}

// Tableaux abstraits modernes
export function painting(seed) {
  return tex('paint' + seed, 128, 128, (ctx, w, h) => {
    const pal = [['#e76f51', '#f4a261', '#2a9d8f', '#264653', '#e9c46a'], ['#ffbe0b', '#fb5607', '#ff006e', '#8338ec', '#3a86ff'], ['#606c38', '#283618', '#fefae0', '#dda15e', '#bc6c25']][seed % 3];
    ctx.fillStyle = pal[2]; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = pal[(i + seed) % pal.length];
      if (i % 2) { ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 0, 7); ctx.fill(); }
      else ctx.fillRect(Math.random() * w * 0.7, Math.random() * h * 0.7, 20 + Math.random() * 50, 20 + Math.random() * 50);
    }
  });
}

export function radialGlow() {
  return tex('glow', 64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.3, 'rgba(255,220,150,.8)');
    g.addColorStop(1, 'rgba(255,150,50,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }).map;
}

export function cloudSprite() {
  return tex('cloud', 128, 64, (ctx, w, h) => {
    for (let i = 0; i < 14; i++) {
      const x = 20 + Math.random() * (w - 40), y = 25 + Math.random() * 20, r = 12 + Math.random() * 16;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
  }).map;
}

// Brin d'herbe (texture alpha) pour les touffes
export function grassBlade() {
  return tex('blade', 64, 64, (ctx, w, h) => {
    for (let i = 0; i < 9; i++) {
      const x = 8 + Math.random() * 48;
      ctx.strokeStyle = `rgb(${60 + Math.random() * 40},${120 + Math.random() * 60},${40 + Math.random() * 20})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x + Math.random() * 10 - 5, h * 0.5, x + Math.random() * 16 - 8, 4 + Math.random() * 20); ctx.stroke();
    }
  }).map;
}

// Grappe de feuilles (fond transparent) pour les arbres feuillus
export function leafCluster() {
  return tex('leafCluster', 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // petites branches
    ctx.strokeStyle = 'rgba(70,50,30,0.9)'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath(); ctx.moveTo(w / 2, h / 2);
      const a = Math.random() * Math.PI * 2;
      ctx.lineTo(w / 2 + Math.cos(a) * 90, h / 2 + Math.sin(a) * 90); ctx.stroke();
    }
    for (let i = 0; i < 260; i++) {
      // répartition en disque, plus dense au centre
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 112;
      const x = w / 2 + Math.cos(a) * r, y = h / 2 + Math.sin(a) * r;
      const g = 110 + Math.random() * 80, lum = 0.75 + Math.random() * 0.4;
      ctx.fillStyle = `rgb(${(50 + Math.random() * 40) * lum},${g * lum},${(30 + Math.random() * 25) * lum})`;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.random() * Math.PI * 2);
      const L = 9 + Math.random() * 7;
      ctx.beginPath(); ctx.moveTo(-L, 0); ctx.quadraticCurveTo(0, -L * 0.55, L, 0); ctx.quadraticCurveTo(0, L * 0.55, -L, 0); ctx.fill();
      ctx.strokeStyle = 'rgba(30,60,20,.5)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(L, 0); ctx.stroke();
      ctx.restore();
    }
  }).map;
}

// Rameau d'aiguilles de sapin (fond transparent), le rameau va de gauche (tronc) à droite (pointe)
export function pineFrond() {
  return tex('pineFrond', 256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const cy = h / 2;
    for (let k = 0; k < 5; k++) {
      // rameau principal + rameaux secondaires
      const y0 = cy + (k - 2) * 14 * (k ? 1 : 0), x0 = k ? 30 + k * 25 : 0, x1 = k ? x0 + 90 : w - 4;
      const ang = k ? (k % 2 ? -0.35 : 0.35) : 0;
      ctx.save(); ctx.translate(x0, k ? cy : y0); ctx.rotate(ang);
      const len = x1 - x0;
      ctx.strokeStyle = 'rgb(80,55,35)'; ctx.lineWidth = k ? 1.5 : 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, 0); ctx.stroke();
      for (let x = 4; x < len; x += 2.2) {
        const t = 1 - x / len, nl = (k ? 12 : 20) * (0.45 + t * 0.7);
        for (const s of [-1, 1]) {
          const g = 70 + Math.random() * 50;
          ctx.strokeStyle = `rgb(${25 + Math.random() * 20},${g},${35 + Math.random() * 20})`;
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + nl * 0.5, s * nl); ctx.stroke();
        }
      }
      ctx.restore();
    }
  }).map;
}

// bouffée de fumée douce (fumigène, explosions)
export function smokePuff() {
  return tex('smokePuff', 128, 128, (ctx, w, h) => {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, rr = Math.random() * 26;
      const x = w / 2 + Math.cos(a) * rr, y = h / 2 + Math.sin(a) * rr, r = 18 + Math.random() * 22;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const v = 200 + Math.floor(Math.random() * 55);
      g.addColorStop(0, `rgba(${v},${v},${v},.35)`);
      g.addColorStop(1, `rgba(${v},${v},${v},0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
  }).map;
}
