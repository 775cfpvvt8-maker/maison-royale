// Assemble des milliers de boîtes en quelques maillages (un par matériau) pour de bonnes performances sur téléphone.
import * as THREE from 'three';

export class MeshBuilder {
  constructor() {
    this.buckets = new Map(); // key -> {mat, tile, pos:[], nrm:[], uv:[], idx:[]}
  }

  define(key, material, tile = 1, opts = {}) {
    this.buckets.set(key, { mat: material, tile, pos: [], nrm: [], uv: [], idx: [], shadow: opts.shadow !== false, group: opts.group });
  }

  // mats : clé unique ou tableau [+x, -x, +y, -y, +z, -z]
  box(x0, y0, z0, x1, y1, z1, mats, rotY = 0, cx = 0, cz = 0) {
    const m = Array.isArray(mats) ? mats : [mats, mats, mats, mats, mats, mats];
    const faces = [
      // normale, 4 coins (ordre CCW vu de l'extérieur), axes uv
      [[1, 0, 0], [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], 'zy'],
      [[-1, 0, 0], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], 'zy'],
      [[0, 1, 0], [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], 'xz'],
      [[0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], 'xz'],
      [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], 'xy'],
      [[0, 0, -1], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], 'xy'],
    ];
    const c = Math.cos(rotY), s = Math.sin(rotY);
    faces.forEach(([n, corners, ax], fi) => {
      const key = m[fi];
      if (!key) return;
      const b = this.buckets.get(key);
      const base = b.pos.length / 3;
      for (const p of corners) {
        let px = p[0], pz = p[2];
        if (rotY) { const dx = px - cx, dz = pz - cz; px = cx + dx * c - dz * s; pz = cz + dx * s + dz * c; }
        b.pos.push(px, p[1], pz);
        let nx = n[0], nz = n[2];
        if (rotY) { const tx = nx * c - nz * s; nz = nx * s + nz * c; nx = tx; }
        b.nrm.push(nx, n[1], nz);
        const t = b.tile;
        if (ax === 'zy') b.uv.push(p[2] / t, p[1] / t);
        else if (ax === 'xz') b.uv.push(p[0] / t, p[2] / t);
        else b.uv.push(p[0] / t, p[1] / t);
      }
      b.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    });
  }

  build(parent, groups = {}) {
    for (const [, b] of this.buckets) {
      if (!b.pos.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nrm, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
      g.setIndex(b.idx);
      g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, b.mat);
      mesh.castShadow = b.shadow && !b.mat.transparent;
      mesh.receiveShadow = true;
      (b.group && groups[b.group] ? groups[b.group] : parent).add(mesh);
    }
  }
}
