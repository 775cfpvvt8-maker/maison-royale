// Mobilier et objets détaillés (modèles construits en code). Repère local : posé au sol (y=0),
// centré, le dos vers +Z et la face avant vers -Z. Chaque fonction renvoie une géométrie colorée.
import * as THREE from 'three';
import { ColorBuilder, roundedBox } from './geo.js';
import { hasModel, modelGeoFit } from './models.js';

const C = () => new ColorBuilder();
const rb = (b, w, h, d, col, x, y, z, r = 0.03, rot) => b.add(roundedBox(w, h, d, r), col, [x, y, z], rot);
const dk = (c, k = 0.7) => new THREE.Color(c).multiplyScalar(k).getHex();

export const PAL = {
  oak: 0xb3834f, walnut: 0x6b4a2e, white: 0xf1f0ec, black: 0x1b1c1f, steel: 0xb9bec4, gold: 0xc8a24a,
  concrete: 0x9a9b9d, glassDark: 0x22313f, felt: 0x1f6b45, cream: 0xf3ead7,
};

function sofa_(w, d, color, accent) {
  const b = C();
  const legs = PAL.black;
  rb(b, w, 0.22, d, dk(color, 0.85), 0, 0.2, 0, 0.05);             // base
  const n = w > 1.8 ? 3 : 2, cw = (w - 0.36) / n;
  for (let i = 0; i < n; i++) rb(b, cw - 0.02, 0.14, d - 0.3, color, -w / 2 + 0.18 + cw * (i + 0.5), 0.38, -0.08, 0.05); // assises
  for (let i = 0; i < n; i++) rb(b, cw - 0.02, 0.42, 0.2, color, -w / 2 + 0.18 + cw * (i + 0.5), 0.6, d / 2 - 0.16, 0.07, [-0.12, 0, 0]); // dossiers
  rb(b, 0.18, 0.52, d, dk(color, 0.9), -w / 2 + 0.09, 0.36, 0, 0.06);  // accoudoirs
  rb(b, 0.18, 0.52, d, dk(color, 0.9), w / 2 - 0.09, 0.36, 0, 0.06);
  for (const x of [-w / 2 + 0.1, w / 2 - 0.1]) for (const z of [-d / 2 + 0.1, d / 2 - 0.1]) b.cyl(0.02, 0.015, 0.1, legs, [x, 0.05, z]);
  rb(b, 0.36, 0.34, 0.12, accent, -w / 2 + 0.4, 0.6, d / 2 - 0.32, 0.06, [-0.3, 0.3, 0]);  // coussins déco
  rb(b, 0.36, 0.34, 0.12, accent, w / 2 - 0.4, 0.6, d / 2 - 0.32, 0.06, [-0.3, -0.3, 0]);
  return b.build();
}

function coffeeTable_(w, d) {
  const b = C();
  rb(b, w, 0.05, d, PAL.oak, 0, 0.4, 0, 0.02);
  rb(b, w - 0.1, 0.03, d - 0.1, PAL.walnut, 0, 0.12, 0, 0.01);
  for (const x of [-w / 2 + 0.06, w / 2 - 0.06]) for (const z of [-d / 2 + 0.06, d / 2 - 0.06]) b.box(0.035, 0.38, 0.035, PAL.black, [x, 0.2, z]);
  // objets posés
  rb(b, 0.22, 0.04, 0.16, 0xc0392b, -w / 4, 0.445, 0.05, 0.005); rb(b, 0.2, 0.03, 0.15, 0x2c3e50, -w / 4, 0.48, 0.05, 0.005);
  b.cyl(0.035, 0.03, 0.09, PAL.white, [w / 4, 0.47, -0.05], [0, 0, 0], 12);
  b.sphere(0.06, 0x3e8e41, [w / 4 - 0.15, 0.48, 0.08], [1, 0.8, 1], 8);
  return b.build();
}

function tvUnit_(w, d) {
  const b = C();
  rb(b, w, 0.42, d, PAL.walnut, 0, 0.27, 0, 0.02);
  for (let i = 0; i < 3; i++) rb(b, w / 3 - 0.03, 0.34, 0.02, PAL.oak, -w / 3 + i * w / 3, 0.27, -d / 2 - 0.005, 0.005);
  for (const x of [-w / 2 + 0.08, w / 2 - 0.08]) b.box(0.03, 0.06, d - 0.1, PAL.black, [x, 0.03, 0]);
  // téléviseur
  const tw = Math.min(w - 0.1, 1.5), th = tw * 0.56;
  rb(b, tw, th, 0.04, PAL.black, 0, 0.52 + th / 2 + 0.06, 0.04, 0.01);
  b.box(tw - 0.04, th - 0.04, 0.005, 0x0f2238, [0, 0.52 + th / 2 + 0.06, 0.018]);
  b.box(0.3, 0.02, 0.16, PAL.black, [0, 0.49, 0.03]); b.box(0.05, 0.08, 0.03, PAL.black, [0, 0.53, 0.05]);
  b.box(0.4, 0.07, 0.08, 0x2a2a2a, [0, 0.52, -0.08]); // barre de son
  return b.build();
}

function bookshelf_(w, d, rnd) {
  const b = C();
  const h = 1.95, wood = PAL.oak;
  rb(b, 0.03, h, d, wood, -w / 2 + 0.015, h / 2, 0, 0.005); rb(b, 0.03, h, d, wood, w / 2 - 0.015, h / 2, 0, 0.005);
  b.box(w, h, 0.02, dk(wood, 0.8), [0, h / 2, d / 2 - 0.01]);
  const cols = [0xc0392b, 0x2980b9, 0x27ae60, 0xf39c12, 0x8e44ad, 0xecf0f1, 0x2c3e50, 0xd35400];
  for (let k = 0; k < 5; k++) {
    const y = 0.02 + k * 0.47;
    b.box(w - 0.04, 0.025, d, wood, [0, y, 0]);
    if (k === 4) break;
    let x = -w / 2 + 0.05;
    while (x < w / 2 - 0.1) {
      if (rnd() < 0.12) { // vase / objet déco
        b.cyl(0.04, 0.05, 0.18, cols[Math.floor(rnd() * cols.length)], [x + 0.06, y + 0.1, 0], [0, 0, 0], 10); x += 0.16; continue;
      }
      const bw = 0.03 + rnd() * 0.04, bh = 0.24 + rnd() * 0.14;
      b.box(bw, bh, d * 0.8, cols[Math.floor(rnd() * cols.length)], [x + bw / 2, y + 0.0125 + bh / 2, 0], [0, 0, rnd() < 0.08 ? 0.25 : 0]);
      x += bw + 0.005;
    }
  }
  return b.build();
}

function bed_(w, d, color, rnd) {
  const b = C();
  rb(b, w + 0.08, 0.28, d + 0.04, PAL.walnut, 0, 0.18, 0, 0.03);
  rb(b, w, 0.22, d - 0.06, PAL.white, 0, 0.42, -0.02, 0.06);                 // matelas
  rb(b, w + 0.04, 0.12, d * 0.62, color, 0, 0.52, -d * 0.18, 0.05);          // couette
  rb(b, w + 0.06, 0.06, d * 0.2, dk(color, 0.8), 0, 0.555, -d * 0.42, 0.03);  // plaid
  for (const x of w > 1.2 ? [-w / 4, w / 4] : [0]) rb(b, w > 1.2 ? w / 2 - 0.12 : w - 0.2, 0.14, 0.34, PAL.cream, x, 0.6, d / 2 - 0.32, 0.06, [-0.25, 0, 0]);
  rb(b, w + 0.12, 1.0, 0.1, dk(color, 0.55), 0, 0.65, d / 2 + 0.02, 0.04);    // tête de lit capitonnée
  for (let i = 0; i < 4; i++) b.box(0.01, 0.75, 0.01, dk(color, 0.4), [-w / 2 + (i + 1) * w / 5, 0.7, d / 2 - 0.035]);
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) b.box(0.05, 0.08, 0.05, PAL.black, [x, 0.04, z]);
  return b.build();
}

function nightstand_() {
  const b = C();
  rb(b, 0.45, 0.5, 0.4, PAL.oak, 0, 0.3, 0, 0.02);
  rb(b, 0.4, 0.18, 0.02, PAL.walnut, 0, 0.42, -0.2, 0.005); b.box(0.1, 0.015, 0.02, PAL.gold, [0, 0.42, -0.215]);
  for (const x of [-0.18, 0.18]) for (const z of [-0.15, 0.15]) b.box(0.025, 0.05, 0.025, PAL.black, [x, 0.025, z]);
  // lampe de chevet
  b.cyl(0.07, 0.08, 0.04, PAL.gold, [0, 0.57, 0.05]); b.cyl(0.01, 0.01, 0.25, PAL.gold, [0, 0.7, 0.05]);
  b.cyl(0.08, 0.12, 0.16, PAL.cream, [0, 0.87, 0.05], [0, 0, 0], 16);
  return b.build();
}

function wardrobe_(w, d) {
  const b = C();
  rb(b, w, 2.05, d, PAL.white, 0, 1.06, 0, 0.02);
  b.box(0.008, 1.95, 0.01, 0xcfcfcf, [0, 1.06, -d / 2 - 0.003]);
  for (const x of [-0.05, 0.05]) b.box(0.02, 0.5, 0.025, PAL.black, [x, 1.1, -d / 2 - 0.02]);
  b.box(w, 0.04, d, PAL.black, [0, 0.02, 0]);
  return b.build();
}

function kitchenRun_(w, d, rnd) {
  const b = C();
  const front = [0x2f3b45, 0xe9e5dc, 0x55664a][Math.floor(rnd() * 3)];
  rb(b, w, 0.82, d - 0.04, front, 0, 0.47, 0.02, 0.01);
  b.box(w, 0.08, d - 0.1, PAL.black, [0, 0.04, 0.05]);                         // socle
  const n = Math.max(2, Math.round(w / 0.6));
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (i + 0.5) * w / n;
    b.box(w / n - 0.012, 0.7, 0.01, dk(front, 0.92), [x, 0.47, -d / 2 + 0.015]);
    b.box(w / n * 0.5, 0.015, 0.025, PAL.steel, [x, 0.79, -d / 2 + 0.0]);      // poignées
  }
  rb(b, w + 0.02, 0.04, d + 0.02, 0x2b2b2e, 0, 0.9, 0, 0.008);                  // plan de travail
  // évier + robinet
  const sx = -w / 4;
  b.box(0.5, 0.01, 0.38, PAL.steel, [sx, 0.921, -0.02]);
  b.box(0.44, 0.012, 0.32, 0x6b7076, [sx, 0.925, -0.02]);
  b.cyl(0.015, 0.015, 0.3, PAL.steel, [sx, 1.07, 0.16]); b.cyl(0.012, 0.012, 0.18, PAL.steel, [sx, 1.21, 0.08], [Math.PI / 2, 0, 0]);
  // plaque de cuisson
  const cx = w / 4;
  b.box(0.58, 0.01, 0.5, 0x111214, [cx, 0.925, -0.02]);
  for (const [ox, oz] of [[-0.14, -0.12], [0.14, -0.12], [-0.14, 0.1], [0.14, 0.1]]) b.add(new THREE.TorusGeometry(0.07, 0.006, 4, 18), 0x553333, [cx + ox, 0.932, -0.02 + oz], [Math.PI / 2, 0, 0]);
  // meubles hauts + hotte (contre le mur)
  rb(b, w, 0.7, 0.35, front, 0, 1.85, d / 2 - 0.175, 0.01);
  for (let i = 0; i < n; i++) b.box(w / n * 0.4, 0.015, 0.02, PAL.steel, [-w / 2 + (i + 0.5) * w / n, 1.53, d / 2 - 0.36]);
  b.box(0.6, 0.1, 0.45, PAL.steel, [cx, 1.45, d / 2 - 0.25]);
  b.box(0.25, 0.4, 0.2, PAL.steel, [cx, 1.7, d / 2 - 0.1]);
  // objets
  b.cyl(0.08, 0.07, 0.14, 0xb03a2e, [w / 2 - 0.25, 0.99, 0.05], [0, 0, 0], 14);
  b.cyl(0.05, 0.05, 0.2, PAL.steel, [w / 2 - 0.45, 1.02, 0.12], [0, 0, 0], 10);
  return b.build();
}

function fridge_(w, d) {
  const b = C();
  rb(b, w, 1.9, d, PAL.steel, 0, 0.95, 0, 0.03);
  b.box(w - 0.02, 0.008, 0.01, 0x6b7076, [0, 1.25, -d / 2 - 0.002]);
  b.box(0.025, 0.45, 0.04, 0x2b2b2b, [-w / 2 + 0.07, 1.55, -d / 2 - 0.03]);
  b.box(0.025, 0.6, 0.04, 0x2b2b2b, [-w / 2 + 0.07, 0.8, -d / 2 - 0.03]);
  b.box(0.12, 0.18, 0.005, 0x1b2733, [w / 4, 1.45, -d / 2 - 0.004]); // écran
  return b.build();
}

function diningTable_(w, d) {
  const b = C();
  rb(b, w, 0.05, d, PAL.oak, 0, 0.74, 0, 0.02);
  for (const x of [-w / 2 + 0.12, w / 2 - 0.12]) { b.box(0.05, 0.7, 0.05, PAL.black, [x, 0.36, -d / 2 + 0.12]); b.box(0.05, 0.7, 0.05, PAL.black, [x, 0.36, d / 2 - 0.12]); b.box(0.04, 0.04, d - 0.24, PAL.black, [x, 0.05, 0]); }
  b.cyl(0.1, 0.07, 0.12, PAL.white, [0, 0.83, 0], [0, 0, 0], 14); b.sphere(0.09, 0x6ab04c, [0, 0.95, 0], [1, 0.7, 1], 8);
  for (const x of [-w / 4, w / 4]) { b.cyl(0.12, 0.12, 0.012, PAL.white, [x, 0.772, -d / 4], [0, 0, 0], 16); b.cyl(0.12, 0.12, 0.012, PAL.white, [x, 0.772, d / 4], [0, 0, 0], 16); }
  return b.build();
}

function chair_(color = PAL.oak) {
  const b = C();
  rb(b, 0.44, 0.05, 0.44, color, 0, 0.46, 0, 0.02);
  rb(b, 0.42, 0.36, 0.04, color, 0, 0.72, 0.2, 0.02, [-0.1, 0, 0]);
  for (const x of [-0.19, 0.19]) for (const z of [-0.19, 0.19]) b.box(0.03, 0.45, 0.03, PAL.black, [x, 0.22, z]);
  return b.build();
}

function bathtub_(w, d) {
  const b = C();
  rb(b, w, 0.58, d, PAL.white, 0, 0.29, 0, 0.08);
  rb(b, w - 0.16, 0.04, d - 0.16, 0x9ac7d8, 0, 0.5, 0, 0.06); // eau
  b.cyl(0.015, 0.015, 0.25, PAL.steel, [w / 2 - 0.12, 0.7, d / 2 - 0.05]);
  b.cyl(0.012, 0.012, 0.15, PAL.steel, [w / 2 - 0.12, 0.82, d / 2 - 0.12], [Math.PI / 2, 0, 0]);
  return b.build();
}

function toilet_() {
  const b = C();
  b.cyl(0.14, 0.12, 0.38, PAL.white, [0, 0.19, -0.05], [0, 0, 0], 16);
  b.cyl(0.2, 0.18, 0.06, PAL.white, [0, 0.41, -0.08], [0, 0, 0], 18);
  b.add(new THREE.TorusGeometry(0.15, 0.025, 6, 18), PAL.white, [0, 0.45, -0.08], [Math.PI / 2, 0, 0]);
  rb(b, 0.42, 0.4, 0.18, PAL.white, 0, 0.62, 0.17, 0.04);
  b.box(0.06, 0.02, 0.04, PAL.steel, [0, 0.83, 0.17]);
  return b.build();
}

function vanity_(w) {
  const b = C();
  rb(b, w, 0.55, 0.46, PAL.walnut, 0, 0.55, 0, 0.02);
  rb(b, w + 0.02, 0.05, 0.48, PAL.white, 0, 0.85, 0, 0.01);
  b.cyl(0.18, 0.14, 0.1, PAL.white, [0, 0.92, -0.02], [0, 0, 0], 18);
  b.cyl(0.012, 0.012, 0.2, PAL.steel, [0, 1.0, 0.15]); b.cyl(0.01, 0.01, 0.1, PAL.steel, [0, 1.1, 0.1], [Math.PI / 2, 0, 0]);
  rb(b, w * 0.8, 0.8, 0.03, 0xc9dbe3, 0, 1.65, 0.22, 0.015);  // miroir
  rb(b, w * 0.82, 0.82, 0.02, PAL.black, 0, 1.65, 0.235, 0.01);
  return b.build();
}

function desk_(w, d, rnd) {
  const b = C();
  rb(b, w, 0.04, d, PAL.white, 0, 0.74, 0, 0.01);
  for (const x of [-w / 2 + 0.05, w / 2 - 0.05]) { b.box(0.04, 0.72, d - 0.1, PAL.black, [x, 0.36, 0]); }
  // écrans
  const two = w > 1.3;
  for (const x of two ? [-0.28, 0.28] : [0]) {
    rb(b, 0.55, 0.33, 0.03, PAL.black, x, 1.06, d / 2 - 0.2, 0.01, [0, x ? -Math.sign(x) * 0.25 : 0, 0]);
    b.box(0.51, 0.29, 0.005, 0x1b3a5c, [x, 1.06, d / 2 - 0.218]);
    b.box(0.04, 0.16, 0.04, PAL.black, [x, 0.84, d / 2 - 0.18]);
  }
  b.box(0.42, 0.02, 0.14, 0x2b2b2b, [0, 0.77, -0.05]);       // clavier
  rb(b, 0.06, 0.025, 0.1, 0x2b2b2b, 0.3, 0.775, -0.05, 0.01);  // souris
  rb(b, 0.2, 0.42, 0.42, 0x15161a, -w / 2 + 0.2, 0.24, 0.0, 0.02); // tour PC
  b.box(0.01, 0.3, 0.005, 0x00e5ff, [-w / 2 + 0.31, 0.26, -0.211]);
  return b.build();
}

function officeChair_(color) {
  const b = C();
  rb(b, 0.5, 0.08, 0.48, color, 0, 0.5, 0, 0.03);
  rb(b, 0.46, 0.6, 0.08, color, 0, 0.88, 0.24, 0.04, [-0.12, 0, 0]);
  b.cyl(0.025, 0.025, 0.35, PAL.black, [0, 0.3, 0]);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; b.box(0.03, 0.03, 0.3, PAL.black, [Math.sin(a) * 0.15, 0.06, Math.cos(a) * 0.15], [0, a, 0]); b.sphere(0.03, PAL.black, [Math.sin(a) * 0.3, 0.03, Math.cos(a) * 0.3], 1, 6); }
  for (const x of [-0.27, 0.27]) b.box(0.04, 0.2, 0.3, PAL.black, [x, 0.62, 0.02]);
  return b.build();
}

function poolTable_(w, d) {
  const b = C();
  rb(b, w, 0.18, d, PAL.walnut, 0, 0.72, 0, 0.04);
  b.box(w - 0.2, 0.02, d - 0.2, PAL.felt, [0, 0.815, 0]);
  for (const x of [-w / 2 + 0.15, w / 2 - 0.15]) for (const z of [-d / 2 + 0.15, d / 2 - 0.15]) b.cyl(0.07, 0.09, 0.64, PAL.walnut, [x, 0.32, z], [0, 0, 0], 10);
  const cols = [0xffffff, 0xf1c40f, 0x2980b9, 0xc0392b, 0x8e44ad, 0xe67e22, 0x27ae60, 0x111111];
  cols.forEach((c, i) => b.sphere(0.03, c, [-0.2 + (i % 4) * 0.07, 0.85, -0.1 + Math.floor(i / 4) * 0.07], 1, 8));
  b.cyl(0.008, 0.012, 1.4, 0xd2a86c, [0.2, 0.84, 0.25], [0, 0.4, Math.PI / 2], 6);
  return b.build();
}

function arcade_(color) {
  const b = C();
  rb(b, 0.7, 1.8, 0.75, PAL.black, 0, 0.9, 0, 0.03);
  rb(b, 0.72, 0.14, 0.4, color, 0, 1.7, -0.18, 0.02);
  b.box(0.56, 0.45, 0.02, 0x0b2a4a, [0, 1.3, -0.3], [0.2, 0, 0]);
  rb(b, 0.66, 0.06, 0.3, 0x2b2b2b, 0, 0.98, -0.38, 0.01);
  for (let i = 0; i < 4; i++) b.cyl(0.025, 0.025, 0.02, [0xe74c3c, 0xf1c40f, 0x2ecc71, 0x3498db][i], [0.02 + i * 0.07, 1.02, -0.4], [0, 0, 0], 8);
  b.sphere(0.03, 0xe74c3c, [-0.18, 1.06, -0.4], 1, 8);
  b.box(0.69, 0.5, 0.01, color, [0, 0.45, -0.376]);
  return b.build();
}

function crate_(s) {
  const b = C();
  const wood = 0xa47a48, dark = 0x6e4f2c;
  b.box(s, s, s, wood, [0, s / 2, 0]);
  for (const sgn of [-1, 1]) for (const ax of ['x', 'z']) {
    const p = ax === 'x' ? [sgn * (s / 2 + 0.005), s / 2, 0] : [0, s / 2, sgn * (s / 2 + 0.005)];
    const thin = ax === 'x' ? [0.012, s, 0.09] : [0.09, s, 0.012];
    // cadre + diagonale
    b.box(...(ax === 'x' ? [0.014, 0.09, s] : [s, 0.09, 0.014]), dark, [p[0], s - 0.045, p[2]]);
    b.box(...(ax === 'x' ? [0.014, 0.09, s] : [s, 0.09, 0.014]), dark, [p[0], 0.045, p[2]]);
    b.box(...thin, dark, [p[0] + (ax === 'x' ? 0 : -s / 2 + 0.045), s / 2, p[2] + (ax === 'x' ? -s / 2 + 0.045 : 0)]);
    b.box(...thin, dark, [p[0] + (ax === 'x' ? 0 : s / 2 - 0.045), s / 2, p[2] + (ax === 'x' ? s / 2 - 0.045 : 0)]);
    b.box(...(ax === 'x' ? [0.012, s * 1.3, 0.08] : [0.08, s * 1.3, 0.012]), dark, [p[0], s / 2, p[2]], ax === 'x' ? [0.78, 0, 0] : [0, 0, 0.78]);
  }
  b.box(s - 0.02, 0.012, s - 0.02, dark, [0, s + 0.004, 0]);
  return b.build();
}

function barrel_(color = 0x2e6da4) {
  const b = C();
  b.cyl(0.3, 0.3, 0.9, color, [0, 0.45, 0], [0, 0, 0], 18);
  for (const y of [0.15, 0.45, 0.75]) b.add(new THREE.TorusGeometry(0.302, 0.015, 4, 20), dk(color, 0.6), [0, y, 0], [Math.PI / 2, 0, 0]);
  b.cyl(0.27, 0.27, 0.01, dk(color, 0.8), [0, 0.905, 0], [0, 0, 0], 18);
  return b.build();
}

function plant_(rnd, big = false) {
  const b = C();
  const pot = [0xb5563a, PAL.white, 0x2b2b2b, 0xc9b79c][Math.floor(rnd() * 4)];
  const h = big ? 0.5 : 0.36;
  b.cyl(0.2, 0.15, h, pot, [0, h / 2, 0], [0, 0, 0], 16);
  b.cyl(0.18, 0.18, 0.02, 0x3b2a1a, [0, h - 0.01, 0], [0, 0, 0], 14);
  const n = big ? 12 : 8;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + rnd(), l = 0.35 + rnd() * (big ? 0.6 : 0.3);
    b.add(new THREE.ConeGeometry(0.06, l, 4), [0x3e8e41, 0x2f7d32, 0x4caf50][i % 3], [Math.sin(a) * 0.08, h + l / 2 - 0.05, Math.cos(a) * 0.08], [Math.cos(a) * 0.4, 0, -Math.sin(a) * 0.4], [1, 1, 0.35]);
  }
  return b.build();
}

function floorLamp_() {
  const b = C();
  b.cyl(0.16, 0.18, 0.03, PAL.black, [0, 0.015, 0], [0, 0, 0], 16);
  b.cyl(0.012, 0.012, 1.5, PAL.black, [0, 0.77, 0]);
  b.cyl(0.14, 0.22, 0.3, PAL.cream, [0, 1.6, 0], [0, 0, 0], 18);
  return b.build();
}

export function rugBorder() { return null; }

// --------------------------------------------------------------- extérieur
function car_(color) {
  const b = C();
  const glass = 0x1d2a36, tire = 0x141414, rim = 0xc9ced4, chrome = 0xd8dde2;
  rb(b, 1.8, 0.6, 4.3, color, 0, 0.62, 0, 0.18);                     // carrosserie
  rb(b, 1.62, 0.55, 2.2, color, 0, 1.15, 0.2, 0.2);                  // habitacle
  b.box(1.5, 0.42, 0.02, glass, [0, 1.13, -0.91], [-0.55, 0, 0]);    // pare-brise
  b.box(1.5, 0.4, 0.02, glass, [0, 1.13, 1.31], [0.6, 0, 0]);        // lunette arrière
  for (const x of [-0.815, 0.815]) b.box(0.02, 0.36, 1.9, glass, [x, 1.16, 0.2]); // vitres latérales
  for (const x of [-0.8, 0.8]) for (const z of [-1.35, 1.35]) {
    b.cyl(0.34, 0.34, 0.24, tire, [x * 1.0, 0.34, z], [0, 0, Math.PI / 2], 18);
    b.cyl(0.2, 0.2, 0.25, rim, [x * 1.0, 0.34, z], [0, 0, Math.PI / 2], 10);
  }
  for (const x of [-0.6, 0.6]) { b.box(0.38, 0.12, 0.03, 0xfff6d5, [x, 0.75, -2.15]); b.box(0.36, 0.1, 0.03, 0xd62424, [x, 0.78, 2.15]); }
  b.box(0.9, 0.18, 0.03, 0x1b1b1b, [0, 0.55, -2.16]);                // calandre
  b.box(0.5, 0.12, 0.02, 0xf0f0f0, [0, 0.45, 2.17]);                 // plaque
  b.box(1.82, 0.12, 4.32, 0x1b1b1b, [0, 0.33, 0]);                   // bas de caisse
  for (const x of [-0.95, 0.95]) b.box(0.12, 0.08, 0.16, color, [x, 1.0, -0.75]); // rétros
  b.box(1.4, 0.02, 0.02, chrome, [0, 0.95, -2.16]);
  return b.build();
}

// ---------------------------------------------------------------- arbres réalistes
// Chaque arbre = tronc + branches (géométrie colorée) et feuillage en "cartes" de feuilles texturées
// (transparence alphaTest), avec des normales arrondies pour un éclairage doux, et du vent (shader).
export const WIND = { value: 0 };
const leafMats = new Map();
export function foliageMaterial(map) {
  if (leafMats.has(map)) return leafMats.get(map);
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: 0.45, side: THREE.DoubleSide, vertexColors: true, roughness: 0.85 });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = WIND;
    sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float wk = max(0.0, position.y - 1.2) * 0.035;
      float ph = position.x * 0.7 + position.z * 0.5;
      transformed.x += sin(uWind * 1.7 + ph) * wk + sin(uWind * 4.3 + ph * 3.0) * wk * 0.25;
      transformed.z += cos(uWind * 1.3 + ph) * wk * 0.7;`);
  };
  leafMats.set(map, m);
  return m;
}
let barkMat = null;
export function barkMaterial(tex) {
  if (!barkMat) {
    const map = tex.map.clone(); map.repeat.set(2, 3); map.needsUpdate = true;
    const nm = tex.normalMap ? tex.normalMap.clone() : null; if (nm) { nm.repeat.set(2, 3); nm.needsUpdate = true; }
    barkMat = new THREE.MeshStandardMaterial({ map, normalMap: nm, vertexColors: true, roughness: 0.95 });
  }
  return barkMat;
}

// branche conique entre deux points
function branch(b, p0, p1, r0, r1, color, seg = 7) {
  const d = new THREE.Vector3().subVectors(p1, p0), len = d.length();
  const g = new THREE.CylinderGeometry(r1, r0, len, seg, 1);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  const mid = p0.clone().add(p1).multiplyScalar(0.5);
  b.add(g, color, [mid.x, mid.y, mid.z], [e.x, e.y, e.z]);
}

// une grappe = 3 cartes croisées
function leafCard(L, center, size, tint, rnd) {
  for (let k = 0; k < 3; k++) {
    const g = new THREE.PlaneGeometry(size, size);
    L.add(g, tint, [center.x, center.y, center.z], [rnd() * Math.PI, rnd() * Math.PI, rnd() * Math.PI]);
  }
}

// normales orientées depuis le centre du houppier : feuillage éclairé comme un volume
function roundNormals(geo, cx, cy, cz, sy = 1) {
  const p = geo.attributes.position, n = geo.attributes.normal, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.set(p.getX(i) - cx, (p.getY(i) - cy) / sy, p.getZ(i) - cz).normalize();
    v.y = v.y * 0.8 + 0.25; v.normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  n.needsUpdate = true;
  return geo;
}

const BARK = 0xc9b8a4, BARK_D = 0x9c8a76; // teinte appliquée à la texture d'écorce
export function treeBroadParts(rnd, scale = 1) {
  const T = C(), L = C();
  const s = scale, trunkH = (2.3 + rnd() * 0.8) * s;
  const lean = new THREE.Vector3((rnd() - 0.5) * 0.3, 0, (rnd() - 0.5) * 0.3).multiplyScalar(s);
  const top = new THREE.Vector3(lean.x, trunkH, lean.z);
  branch(T, new THREE.Vector3(0, 0, 0), top, 0.26 * s, 0.15 * s, BARK, 10);
  for (let i = 0; i < 5; i++) { // racines apparentes
    const a = i / 5 * Math.PI * 2 + rnd() * 0.5;
    branch(T, new THREE.Vector3(Math.cos(a) * 0.45 * s, 0.02, Math.sin(a) * 0.45 * s), new THREE.Vector3(Math.cos(a) * 0.08 * s, 0.5 * s, Math.sin(a) * 0.08 * s), 0.06 * s, 0.12 * s, BARK_D, 6);
  }
  const crownC = new THREE.Vector3(lean.x, trunkH + 1.5 * s, lean.z);
  const tips = [];
  const nB = 5 + Math.floor(rnd() * 3);
  for (let i = 0; i < nB; i++) {
    const a = i / nB * Math.PI * 2 + rnd() * 0.6;
    const h0 = trunkH * (0.65 + rnd() * 0.35);
    const p0 = new THREE.Vector3(lean.x * h0 / trunkH, h0, lean.z * h0 / trunkH);
    const up = 0.6 + rnd() * 0.7, len = (1.4 + rnd() * 0.9) * s;
    const p1 = p0.clone().add(new THREE.Vector3(Math.cos(a) * len, up * len, Math.sin(a) * len));
    branch(T, p0, p1, 0.1 * s, 0.05 * s, BARK, 6);
    tips.push(p1);
    for (let j = 0; j < 2; j++) { // rameaux
      const a2 = a + (rnd() - 0.5) * 1.6, l2 = len * (0.45 + rnd() * 0.3);
      const q0 = p0.clone().lerp(p1, 0.5 + rnd() * 0.3);
      const q1 = q0.clone().add(new THREE.Vector3(Math.cos(a2) * l2, (0.3 + rnd() * 0.8) * l2, Math.sin(a2) * l2));
      branch(T, q0, q1, 0.045 * s, 0.02 * s, BARK, 5);
      tips.push(q1);
    }
  }
  tips.push(top.clone().add(new THREE.Vector3(0, 1.4 * s, 0)));
  branch(T, top, tips[tips.length - 1], 0.12 * s, 0.04 * s, BARK, 6);
  // feuillage : grappes au bout des branches + remplissage du houppier
  const greens = [0x9fc27a, 0x86b062, 0xb5cf86, 0x7fa65a, 0xa9c98a];
  for (const t of tips) {
    for (let k = 0; k < 3; k++) leafCard(L, t.clone().add(new THREE.Vector3((rnd() - 0.5) * 0.9, (rnd() - 0.3) * 0.7, (rnd() - 0.5) * 0.9).multiplyScalar(s)), (1.8 + rnd() * 0.7) * s, greens[Math.floor(rnd() * 5)], rnd);
  }
  for (let k = 0; k < 22; k++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 2.0 * s;
    leafCard(L, crownC.clone().add(new THREE.Vector3(Math.cos(a) * r, (rnd() - 0.4) * 1.7 * s, Math.sin(a) * r)), (1.9 + rnd() * 0.7) * s, greens[Math.floor(rnd() * 5)], rnd);
  }
  const leaves = roundNormals(L.build(), crownC.x, crownC.y, crownC.z, 0.8);
  return { trunk: T.build(), leaves };
}

export function treePineParts(rnd, scale = 1) {
  const T = C(), L = C();
  const s = scale, H = (6.5 + rnd() * 2) * s;
  branch(T, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, H, 0), 0.22 * s, 0.03 * s, 0xa08a78, 9);
  const greens = [0xa6c49a, 0x93b588, 0xb8d0a8];
  const layers = 13;
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const y = (1.3 + t * (H / s - 1.9)) * s;
    const len = (2.3 * (1 - t) + 0.45) * s;
    const n = 10 - Math.floor(t * 4);
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2 + rnd() * 0.5 + i;
      // carte allant du tronc vers l'extérieur, inclinée vers le bas
      const g = new THREE.PlaneGeometry(len, Math.max(0.6 * s, len * 0.75));
      g.translate(len / 2, 0, 0);
      g.rotateX(Math.PI / 2 * (0.25 + rnd() * 0.5));   // un peu de volume
      g.rotateZ(-(0.25 + rnd() * 0.2) - t * 0.1);       // les rameaux retombent
      g.rotateY(a);
      L.add(g, greens[Math.floor(rnd() * 3)], [0, y, 0]);
    }
  }
  // flèche au sommet
  const g = new THREE.PlaneGeometry(0.5 * s, 1.1 * s); g.rotateZ(Math.PI / 2);
  L.add(g, greens[0], [0, H - 0.2 * s, 0], [0, 0, Math.PI / 2]);
  L.add(g, greens[0], [0, H - 0.2 * s, 0], [0, Math.PI / 2, Math.PI / 2]);
  const leaves = roundNormals(L.build(), 0, H * 0.45, 0, 1.8);
  return { trunk: T.build(), leaves };
}

function bush_(rnd, s = 1, flowers = false) {
  const b = C();
  for (let i = 0; i < 4; i++) {
    const a = rnd() * 6.28, r = rnd() * 0.3 * s;
    b.add(new THREE.IcosahedronGeometry(0.45 * s, 1), [0x2f6f2a, 0x3b7f33][i % 2], [Math.cos(a) * r, 0.35 * s, Math.sin(a) * r], [rnd(), rnd(), 0], [1, 0.8, 1]);
  }
  if (flowers) for (let i = 0; i < 10; i++) {
    const a = rnd() * 6.28, r = 0.35 * s;
    b.sphere(0.05, [0xff6f91, 0xffd166, 0xffffff, 0xc77dff][i % 4], [Math.cos(a) * r, 0.4 * s + rnd() * 0.3 * s, Math.sin(a) * r], 1, 6);
  }
  return b.build();
}

function streetLamp_() {
  const b = C();
  b.cyl(0.1, 0.14, 0.4, 0x2b2e33, [0, 0.2, 0]);
  b.cyl(0.05, 0.06, 5.2, 0x2b2e33, [0, 2.8, 0], [0, 0, 0], 8);
  b.box(0.08, 0.08, 1.2, 0x2b2e33, [0, 5.35, -0.55]);
  rb(b, 0.3, 0.1, 0.55, 0x2b2e33, 0, 5.3, -1.1, 0.03);
  b.box(0.24, 0.02, 0.45, 0xfff1c4, [0, 5.24, -1.1]);
  return b.build();
}

function mailbox_() {
  const b = C();
  b.box(0.08, 1.0, 0.08, 0x3a3a3a, [0, 0.5, 0]);
  rb(b, 0.3, 0.26, 0.45, 0x2e5f8a, 0, 1.12, 0, 0.08);
  b.box(0.03, 0.14, 0.03, 0xd62424, [0.16, 1.2, 0.1]);
  return b.build();
}

function gardenSet_() {
  const b = C();
  b.cyl(0.55, 0.55, 0.04, PAL.white, [0, 0.72, 0], [0, 0, 0], 20);
  b.cyl(0.03, 0.03, 0.72, PAL.black, [0, 0.36, 0]);
  b.cyl(0.03, 0.03, 2.3, PAL.black, [0, 1.15, 0]);
  b.add(new THREE.ConeGeometry(1.4, 0.45, 10), 0xe76f51, [0, 2.3, 0]);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    rb(b, 0.42, 0.04, 0.42, PAL.white, Math.sin(a) * 0.85, 0.45, Math.cos(a) * 0.85, 0.02);
    rb(b, 0.42, 0.4, 0.04, PAL.white, Math.sin(a) * 1.05, 0.67, Math.cos(a) * 1.05, 0.02, [0, a, 0]);
  }
  return b.build();
}

function lounger_(color) {
  const b = C();
  rb(b, 0.65, 0.08, 1.4, PAL.white, 0, 0.32, 0.2, 0.03);
  rb(b, 0.6, 0.08, 0.6, color, 0, 0.55, -0.6, 0.03, [0.6, 0, 0]);
  rb(b, 0.6, 0.06, 1.3, color, 0, 0.38, 0.22, 0.03);
  for (const x of [-0.28, 0.28]) for (const z of [-0.4, 0.8]) b.box(0.04, 0.3, 0.04, PAL.white, [x, 0.15, z]);
  return b.build();
}

function bbq_() {
  const b = C();
  b.sphere(0.32, PAL.black, [0, 0.85, 0], [1, 0.6, 1], 14);
  b.cyl(0.33, 0.33, 0.04, 0x333333, [0, 0.85, 0], [0, 0, 0], 16);
  for (let i = 0; i < 3; i++) { const a = i / 3 * 6.28; b.box(0.03, 0.75, 0.03, 0x333333, [Math.sin(a) * 0.22, 0.38, Math.cos(a) * 0.22], [Math.cos(a) * 0.15, 0, -Math.sin(a) * 0.15]); }
  b.box(0.1, 0.03, 0.03, PAL.steel, [0, 1.06, 0]);
  return b.build();
}

function garageShelf_(w, rnd) {
  const b = C();
  for (const x of [-w / 2, w / 2]) for (const z of [-0.2, 0.2]) b.box(0.04, 1.9, 0.04, 0x7a7f86, [x, 0.95, z]);
  for (let k = 0; k < 4; k++) {
    const y = 0.15 + k * 0.55;
    b.box(w, 0.03, 0.45, 0x8a8f96, [0, y, 0]);
    if (k === 3) break;
    let x = -w / 2 + 0.05;
    while (x < w / 2 - 0.3) {
      const bw = 0.25 + rnd() * 0.2, bh = 0.18 + rnd() * 0.25;
      const c = [0xc9a26b, 0x8b5a2b, 0x2e6da4, 0xc0392b, 0x5d6d7e][Math.floor(rnd() * 5)];
      rb(b, bw, bh, 0.36, c, x + bw / 2, y + 0.015 + bh / 2, 0, 0.01);
      x += bw + 0.04;
    }
  }
  return b.build();
}

// Lampe de plafond moderne (suspension)
function pendant_(color = PAL.black) {
  const b = C();
  b.cyl(0.006, 0.006, 0.9, PAL.black, [0, -0.45, 0], [0, 0, 0], 4);
  b.cyl(0.05, 0.25, 0.22, color, [0, -1.0, 0], [0, 0, 0], 20);
  b.cyl(0.2, 0.2, 0.01, 0xfff3d1, [0, -1.11, 0], [0, 0, 0], 18);
  return b.build();
}

// ---------------------------------------------------------------- modèles Blender (blender/props.py)
// Si public/models/decor.glb est chargé, chaque meuble utilise le modèle détaillé, étiré à la taille voulue.
// Les fonctions qui tirent des nombres aléatoires les tirent quand même (même carte pour tous les joueurs).
const BL = (name, roles, sx = 1, sy = 1, sz = 1) => hasModel(name) ? modelGeoFit(name, roles, sx, sy, sz, 0.9) : null;
const drain = (g) => { g.dispose(); };
// mémorise le premier tirage pour choisir la variante sans tirer un nombre de plus
const rec = (rnd) => { const f = () => { const v = rnd(); if (f.first === undefined) f.first = v; return v; }; return f; };
// pièce de la maison ou de la carte (blender/maison.py), ou null si les modèles détaillés sont absents
export const piece = (name, roles = {}, sx = 1, sy = 1, sz = 1) => BL(name, roles, sx, sy, sz);
export function bush(rnd, s = 1, flowers = false) {
  const rr = rec(rnd), old = bush_(rr, s, flowers);
  const g = BL(rr.first < 0.5 ? 'p_bush0' : 'p_bush1', {}, s, s, s);
  if (!g) return old;
  drain(old);
  const f = flowers && BL('p_bushfl', {}, s, s, s);
  if (!f) return g;
  const b = C(); b.addBuilt(g); b.addBuilt(f); g.dispose(); f.dispose();
  return b.build();
}
export function streetLamp() { return BL('p_street') || streetLamp_(); }
export function mailbox() { return BL('p_mailbox') || mailbox_(); }
export function gardenSet() { return BL('p_garden') || gardenSet_(); }
export function lounger(color) { return BL('p_lounger', { 1: color }) || lounger_(color); }
export function bbq() { return BL('p_bbq') || bbq_(); }
export function garageShelf(w, rnd) {
  const old = garageShelf_(w, rnd), g = BL('p_gshelf', {}, w / 1.8);
  if (!g) return old;
  drain(old); return g;
}
export function pendant(color = PAL.black) { return BL('p_pendant', { 1: color }) || pendant_(color); }
export function sofa(w, d, color, accent) { return BL('p_sofa', { 1: color, 2: accent }, w / 2.3, 1, d / 0.95) || sofa_(w, d, color, accent); }
export function coffeeTable(w, d) { return BL('p_coffee', {}, w / 1.1, 1, d / 0.65) || coffeeTable_(w, d); }
export function tvUnit(w, d) { return BL('p_tv', {}, w / 1.9, 1, d / 0.45) || tvUnit_(w, d); }
export function bookshelf(w, d, rnd) {
  const rr = rec(rnd), old = bookshelf_(w, d, rr);
  const g = BL(rr.first < 0.5 ? 'p_shelf0' : 'p_shelf1', {}, w / 1.4, 1, d / 0.36);
  if (!g) return old;
  drain(old); return g;
}
export function bed(w, d, color, rnd) {
  const old = bed_(w, d, color, rnd);
  const g = BL('p_bed', { 1: color, 2: dk(color, 0.75) }, w / 1.6, 1, d / 2.05);
  if (!g) return old;
  drain(old); return g;
}
export function nightstand() { return BL('p_night') || nightstand_(); }
export function wardrobe(w, d) { return BL('p_wardrobe', {}, w / 1.4, 1, d / 0.62) || wardrobe_(w, d); }
export function kitchenRun(w, d, rnd) {
  const rr = rec(rnd), old = kitchenRun_(w, d, rr);
  const g = BL('p_kitchen', { 1: [0x2f3b45, 0xe9e5dc, 0x55664a][Math.floor(rr.first * 3)] }, w / 2.4, 1, d / 0.65);
  if (!g) return old;
  drain(old); return g;
}
export function fridge(w, d) { return BL('p_fridge', {}, w / 0.8, 1, d / 0.72) || fridge_(w, d); }
export function diningTable(w, d) { return BL('p_dining', {}, w / 1.8, 1, d / 0.95) || diningTable_(w, d); }
export function chair(color = PAL.oak) { return BL('p_chair', { 1: color }) || chair_(color); }
export function bathtub(w, d) { return BL('p_bath', {}, w / 1.75, 1, d / 0.82) || bathtub_(w, d); }
export function toilet() { return BL('p_toilet') || toilet_(); }
export function vanity(w) { return BL('p_vanity', {}, w / 0.9) || vanity_(w); }
export function desk(w, d, rnd) {
  const old = desk_(w, d, rnd);
  const g = BL('p_desk', {}, w / 1.5, 1, d / 0.72);
  if (!g) return old;
  drain(old); return g;
}
export function officeChair(color) { return BL('p_ochair', { 1: color }) || officeChair_(color); }
export function poolTable(w, d) { return BL('p_pool', {}, w / 2.5, 1, d / 1.4) || poolTable_(w, d); }
export function arcade(color) { return BL('p_arcade', { 1: color }) || arcade_(color); }
export function crate(s) { return BL('p_crate', {}, s, s, s) || crate_(s); }
export function barrel(color = 0x2e6da4) { return BL('p_barrel', { 1: color }) || barrel_(color); }
export function plant(rnd, big = false) {
  const rr = rec(rnd), old = plant_(rr, big);
  const pot = [0xb5563a, PAL.white, 0x2b2b2b, 0xc9b79c][Math.floor(rr.first * 4)];
  const g = BL(big ? 'p_plant_b' : 'p_plant_s', { 1: pot });
  if (!g) return old;
  drain(old); return g;
}
export function floorLamp() { return BL('p_lamp') || floorLamp_(); }
export function car(color) { return BL('p_car', { 1: color }) || car_(color); }
