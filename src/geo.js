// Outils de géométrie : fusion de formes colorées en un seul maillage (peu d'appels de dessin = fluide sur téléphone)
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();

export class ColorBuilder {
  constructor() { this.parts = []; }
  // geo : géométrie (sera clonée) ; color : nombre hex ; pos [x,y,z] ; rot [x,y,z] ; scale [x,y,z] ou nombre
  add(geo, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1) {
    const g = geo.index ? geo.clone() : geo.clone();
    _e.set(rot[0], rot[1], rot[2]);
    _q.setFromEuler(_e);
    if (typeof scale === 'number') _s.set(scale, scale, scale); else _s.set(scale[0], scale[1], scale[2]);
    _p.set(pos[0], pos[1], pos[2]);
    _m.compose(_p, _q, _s);
    g.applyMatrix4(_m);
    const c = new THREE.Color(color);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    const ng = g.index ? g : g;
    this.parts.push(ng.index ? ng : indexed(ng));
    return this;
  }
  box(w, h, d, color, pos, rot, bevel = 0) {
    return this.add(bevel ? roundedBox(w, h, d, bevel) : new THREE.BoxGeometry(w, h, d), color, pos, rot);
  }
  cyl(rt, rb, h, color, pos, rot, seg = 12) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), color, pos, rot); }
  sphere(r, color, pos, scale = 1, seg = 14) { return this.add(new THREE.SphereGeometry(r, seg, Math.max(6, seg * 0.7 | 0)), color, pos, [0, 0, 0], scale); }
  capsule(r, len, color, pos, rot, scale = 1) { return this.add(new THREE.CapsuleGeometry(r, len, 4, 10), color, pos, rot, scale); }
  // ajoute une géométrie déjà colorée (sortie d'un autre ColorBuilder) avec rotation Y + translation
  addBuilt(geo, pos = [0, 0, 0], rotY = 0, scale = 1) {
    const g = geo.clone();
    _e.set(0, rotY, 0); _q.setFromEuler(_e);
    _s.set(scale, scale, scale); _p.set(pos[0], pos[1], pos[2]);
    _m.compose(_p, _q, _s);
    g.applyMatrix4(_m);
    this.parts.push(g);
    return this;
  }
  build() {
    if (!this.parts.length) return new THREE.BufferGeometry();
    const g = mergeGeometries(this.parts, false);
    this.parts.forEach(p => p.dispose());
    this.parts = [];
    g.computeBoundingSphere();
    return g;
  }
}

function indexed(g) {
  const n = g.attributes.position.count;
  const idx = [];
  for (let i = 0; i < n; i++) idx.push(i);
  g.setIndex(idx);
  return g;
}

// Boîte aux arêtes arrondies (look moderne)
const rbCache = new Map();
export function roundedBox(w, h, d, r, seg = 2) {
  const k = [w, h, d, r].map(v => v.toFixed(3)).join('_');
  if (rbCache.has(k)) return rbCache.get(k);
  r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
  const g = new THREE.BoxGeometry(w, h, d, seg * 2 + 1, seg * 2 + 1, seg * 2 + 1);
  const p = g.attributes.position, v = new THREE.Vector3(), inner = new THREE.Vector3();
  const hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    inner.set(Math.max(-hw, Math.min(hw, v.x)), Math.max(-hh, Math.min(hh, v.y)), Math.max(-hd, Math.min(hd, v.z)));
    v.sub(inner).normalize().multiplyScalar(r).add(inner);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  rbCache.set(k, g);
  return g;
}

// Toit à deux pans (pignon) : le faîtage suit l'axe X si alongX, sinon l'axe Z
export function gableRoof(w, d, h, overhang, alongX, tile = 2) {
  const W = w / 2 + overhang, D = d / 2 + overhang;
  const pos = [], uv = [], idx = [];
  const quad = (a, b, c, dd, uvs) => {
    const base = pos.length / 3;
    pos.push(...a, ...b, ...c, ...dd);
    uv.push(...uvs);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  if (alongX) {
    const slope = Math.hypot(D, h);
    quad([-W, 0, D], [W, 0, D], [W, h, 0], [-W, h, 0], [0, 0, 2 * W / tile, 0, 2 * W / tile, slope / tile, 0, slope / tile]);
    quad([W, 0, -D], [-W, 0, -D], [-W, h, 0], [W, h, 0], [0, 0, 2 * W / tile, 0, 2 * W / tile, slope / tile, 0, slope / tile]);
  } else {
    const slope = Math.hypot(W, h);
    quad([W, 0, D], [W, 0, -D], [0, h, -D], [0, h, D], [0, 0, 2 * D / tile, 0, 2 * D / tile, slope / tile, 0, slope / tile]);
    quad([-W, 0, -D], [-W, 0, D], [0, h, D], [0, h, -D], [0, 0, 2 * D / tile, 0, 2 * D / tile, slope / tile, 0, slope / tile]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Le dessous et les pignons d'un toit (même forme, géométrie séparée pour un autre matériau)
export function gableEnds(w, d, h, overhang, alongX) {
  const W = w / 2 + overhang, D = d / 2 + overhang;
  const pos = [];
  if (alongX) {
    const hh = h * (d / 2) / D;
    pos.push(-w / 2, 0, d / 2, -w / 2, hh, 0, -w / 2, 0, -d / 2);
    pos.push(w / 2, 0, -d / 2, w / 2, hh, 0, w / 2, 0, d / 2);
    // sous-face
    pos.push(-W, 0.015, -D, W, 0.015, -D, W, 0.015, D, -W, 0.015, -D, W, 0.015, D, -W, 0.015, D);
  } else {
    const hh = h * (w / 2) / W;
    pos.push(w / 2, 0, d / 2, 0, hh, d / 2, -w / 2, 0, d / 2);
    pos.push(-w / 2, 0, -d / 2, 0, hh, -d / 2, w / 2, 0, -d / 2);
    pos.push(-W, 0.015, -D, W, 0.015, -D, W, 0.015, D, -W, 0.015, -D, W, 0.015, D, -W, 0.015, D);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const n = pos.length / 3, uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { uv[i * 2] = (pos[i * 3] + pos[i * 3 + 2]) / 2.4; uv[i * 2 + 1] = pos[i * 3 + 1] / 2.4; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}
