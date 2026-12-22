// Modèles détaillés faits dans Blender (dossier blender/ du dépôt, exportés en .glb dans public/models/).
// Chaque sommet porte une couleur, un rôle (0 = couleur fixe, 1, 2, … = couleur choisie par le jeu)
// et une occlusion ambiante calculée par Blender (plus, sur certains modèles, l'usure des arêtes : _WEAR).
// Si un fichier manque ou ne charge pas,
// le jeu garde ses modèles construits en code.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const RAW = new Map();      // nom -> { pos, nor, col, role, ao, index }
export const MODELS = { ready: false, enabled: true };
const FILES = ['armes', 'persos', 'decor'];

function grab(geo, name, mw) {
  const a = geo.attributes;
  const n = a.position.count;
  const read = (attr, size) => {
    if (!attr) return null;
    const out = new Float32Array(n * size);
    for (let i = 0; i < n; i++) for (let k = 0; k < size; k++) out[i * size + k] = attr.getComponent(i, k);
    return out;
  };
  // les positions quantifiées sont replacées par la matrice du nœud
  const pos = read(a.position, 3), nor = read(a.normal, 3);
  const v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(mw);
  for (let i = 0; i < n; i++) {
    v.fromArray(pos, i * 3).applyMatrix4(mw).toArray(pos, i * 3);
    v.fromArray(nor, i * 3).applyMatrix3(nm).normalize().toArray(nor, i * 3);
  }
  RAW.set(name, {
    pos, nor, col: read(a._col || a.color, 3),
    role: read(a._role, 1), ao: read(a._ao, 1), wear: read(a._wear, 1),
    index: geo.index ? Uint32Array.from(geo.index.array) : null,
  });
  geo.dispose();
}

export async function loadModels(base = './models/') {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  await Promise.all(FILES.map(f => loader.loadAsync(base + f + '.glb').then(g => {
    g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => { if (o.isMesh) grab(o.geometry, o.name, o.matrixWorld); });
  }).catch(e => console.warn('modèles Blender indisponibles :', f, e))));
  MODELS.ready = RAW.size > 0;
  return MODELS.ready;
}

export const hasModel = (name) => MODELS.enabled && RAW.has(name);

const _c = new THREE.Color();
// Géométrie colorée prête à fusionner (mêmes attributs que ColorBuilder : position, normal, uv, color).
// roles : { 1: 0xrrggbb, 2: … } ; aoK : force de l'occlusion (0 = aucune, 1 = pleine)
export function modelGeo(name, roles = {}, aoK = 1) {
  const R = RAW.get(name);
  if (!R) return null;
  const n = R.pos.length / 3;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(R.pos.slice(), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(R.nor.slice(), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  const col = new Float32Array(n * 3);
  const rc = {};
  for (const k in roles) rc[k] = new THREE.Color(roles[k]);
  for (let i = 0; i < n; i++) {
    const r = R.role ? Math.round(R.role[i] * 16) : 0;
    let cr = R.col[i * 3], cg = R.col[i * 3 + 1], cb = R.col[i * 3 + 2];
    if (r && rc[r]) { cr = rc[r].r; cg = rc[r].g; cb = rc[r].b; }
    const ao = R.ao ? 1 - (1 - Math.min(1, R.ao[i] * 1.08)) * aoK : 1;
    // arêtes usées : éclaircies (en proportion de la couleur, plus un léger reflet)
    const w = R.wear ? R.wear[i] : 0, k = ao * (1 + w * 0.9), l = w * 0.05;
    col[i * 3] = Math.min(1, cr * k + l); col[i * 3 + 1] = Math.min(1, cg * k + l); col[i * 3 + 2] = Math.min(1, cb * k + l);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(new THREE.BufferAttribute(R.index ? R.index.slice() : Uint32Array.from({ length: n }, (_, i) => i), 1));
  g.computeBoundingSphere();
  return g;
}

// Même chose, transformée (redimensionnement non uniforme pour adapter un meuble à sa place)
export function modelGeoFit(name, roles, sx = 1, sy = 1, sz = 1, aoK = 1) {
  const g = modelGeo(name, roles, aoK);
  if (g && (sx !== 1 || sy !== 1 || sz !== 1)) {
    g.scale(sx, sy, sz);
  }
  return g;
}
