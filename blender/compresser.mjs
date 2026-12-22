// Compresse un .glb exporté par Blender (quantification + EXT_meshopt_compression), sans retirer
// les couleurs de sommets ni les attributs _ROLE / _AO.
// npx node blender/compresser.mjs entrée.glb sortie.glb   (dépendances : @gltf-transform/*, meshoptimizer)
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { quantize, reorder, meshopt, dedup } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';

const [, , src, dst] = process.argv;
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(src);
// COLOR_0 sans matériau serait supprimé par la quantification : on le garde sous un nom générique
for (const mesh of doc.getRoot().listMeshes()) for (const prim of mesh.listPrimitives()) {
  const c = prim.getAttribute('COLOR_0');
  if (c) { prim.setAttribute('_COL', c); prim.setAttribute('COLOR_0', null); }
}
await doc.transform(dedup(), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeColor: 8, quantizeGeneric: 8 }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
await io.write(dst, doc);
