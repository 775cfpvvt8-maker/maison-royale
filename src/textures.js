// Textures procédurales (aucun fichier externe : tout est dessiné dans des canvas)
import * as THREE from 'three';

const cache = new Map();

function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  return c;
}

function tex(key, w, h, draw, repeat = [1, 1]) {
  if (cache.has(key)) return cache.get(key);
  const t = new THREE.CanvasTexture(makeCanvas(w, h, draw));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  cache.set(key, t);
  return t;
}

function noise(ctx, w, h, amount, alpha = 0.08) {
  for (let i = 0; i < amount; i++) {
    const v = Math.random() < 0.5 ? 0 : 255;
    ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * alpha})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
}

export function woodFloor() {
  return tex('wood', 512, 512, (ctx, w, h) => {
    const planks = 6, ph = h / planks;
    for (let i = 0; i < planks; i++) {
      const off = (i % 2) * w * 0.5 + Math.random() * 80;
      for (let k = -1; k < 3; k++) {
        const base = 120 + Math.random() * 40;
        ctx.fillStyle = `rgb(${base + 40},${base - 5},${base - 55})`;
        ctx.fillRect(off + k * w * 0.6, i * ph, w * 0.6, ph);
        // veines
        for (let v = 0; v < 18; v++) {
          ctx.strokeStyle = `rgba(70,35,10,${0.05 + Math.random() * 0.1})`;
          ctx.lineWidth = 1 + Math.random() * 2;
          ctx.beginPath();
          const y = i * ph + Math.random() * ph;
          ctx.moveTo(off + k * w * 0.6, y);
          ctx.bezierCurveTo(off + k * w * 0.6 + 100, y + Math.random() * 6 - 3, off + k * w * 0.6 + 200, y + Math.random() * 6 - 3, off + k * w * 0.6 + w * 0.6, y);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(40,20,5,.6)';
        ctx.fillRect(off + k * w * 0.6, i * ph, 2, ph);
      }
      ctx.fillStyle = 'rgba(40,20,5,.7)';
      ctx.fillRect(0, i * ph, w, 2);
    }
    noise(ctx, w, h, 3000);
  });
}

export function tileFloor() {
  return tex('tile', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#c9ccd1'; ctx.fillRect(0, 0, w, h);
    const n = 4, s = w / n;
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
      const g = 225 + Math.random() * 20;
      ctx.fillStyle = (x + y) % 2 ? `rgb(${g},${g},${g})` : `rgb(${g - 150},${g - 145},${g - 135})`;
      ctx.fillRect(x * s + 2, y * s + 2, s - 4, s - 4);
    }
    noise(ctx, w, h, 1500, 0.05);
  });
}

export function carpet(color) {
  return tex('carpet' + color, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 9000, 0.12);
  });
}

export function wallpaper(base, stripe) {
  return tex('wp' + base + stripe, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = stripe;
    for (let x = 0; x < w; x += 32) ctx.fillRect(x, 0, 10, h);
    // petits motifs
    ctx.fillStyle = 'rgba(255,255,255,.12)';
    for (let x = 16; x < w; x += 32) for (let y = 0; y < h; y += 32) {
      ctx.beginPath(); ctx.arc(x + 5, y + 16, 3, 0, Math.PI * 2); ctx.fill();
    }
    noise(ctx, w, h, 2000, 0.05);
  });
}

export function brick() {
  return tex('brick', 512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b9b2a6'; ctx.fillRect(0, 0, w, h);
    const bh = 32, bw = 64;
    for (let y = 0; y < h / bh; y++) {
      for (let x = -1; x < w / bw + 1; x++) {
        const r = 150 + Math.random() * 40;
        ctx.fillStyle = `rgb(${r},${r * 0.45},${r * 0.35})`;
        ctx.fillRect(x * bw + (y % 2) * bw / 2 + 2, y * bh + 2, bw - 4, bh - 4);
      }
    }
    noise(ctx, w, h, 5000, 0.12);
  });
}

export function grass() {
  return tex('grass', 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#4f8a35'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 14000; i++) {
      const g = 90 + Math.random() * 90;
      ctx.fillStyle = `rgba(${g * 0.45},${g},${g * 0.3},.55)`;
      const x = Math.random() * w, y = Math.random() * h;
      ctx.fillRect(x, y, 1.5, 3 + Math.random() * 4);
    }
  });
}

export function concrete() {
  return tex('concrete', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#8d8f93'; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 9000, 0.15);
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, w, h);
  });
}

export function fabric(color) {
  return tex('fab' + color, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(0,0,0,.08)';
    for (let i = 0; i < w; i += 4) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke(); }
    for (let i = 0; i < h; i += 4) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke(); }
    noise(ctx, w, h, 800, 0.08);
  });
}

export function radialGlow() {
  return tex('glow', 64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.3, 'rgba(255,220,150,.8)');
    g.addColorStop(1, 'rgba(255,150,50,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
}

export function skyTexture() {
  const c = makeCanvas(16, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2c5a9e');
    g.addColorStop(0.45, '#7fb2e5');
    g.addColorStop(0.62, '#f5d7a8');
    g.addColorStop(1, '#8aa0b5');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.mapping = THREE.EquirectangularReflectionMapping;
  return t;
}
