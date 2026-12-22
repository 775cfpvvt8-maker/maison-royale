#!/bin/sh
# Reconstruit tous les modèles Blender du jeu : public/models/*.glb (compressés) et blender/blend/*.blend.
# Il faut Blender en module Python (pip install bpy) ou lancer avec : BLENDER="blender -b --python" ./blender/construire.sh
# Usage : ./blender/construire.sh [armes|persos|decor]…
set -e
cd "$(dirname "$0")/.."
PY="${BLENDER_PY:-python3}"
for f in ${@:-armes persos decor}; do
  case $f in armes) s=weapons.py ;; persos) s=characters.py ;; decor) s=props.py ;; esac
  (cd blender && "$PY" "$s" -- ..)
  node blender/compresser.mjs "public/models/$f.glb" "public/models/$f.glb"
done
ls -la public/models
