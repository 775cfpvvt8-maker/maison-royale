# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Maison Royale is a free 3D browser battle royale for phones and computers. It is built with three.js, PeerJS and Vite, has no backend and no build-time assets: textures, models and most sounds are generated in code. The UI, comments, commit messages and the user are all in **French**, so write user-facing text and commit messages in French.

Game modes: battle royale, équipes, match à mort and **zombies**, a co-op wave mode inspired by the mechanics of round-based zombie modes. All names and assets are original. Don't copy names or assets from existing games.

## Commands

```bash
npm install
npm run dev      # Vite dev server
npm run build    # static site in dist/ (base: './', works from any sub-path)
npm run preview
```

There is no test suite, linter or type checker. Verify changes with `npx vite build`, plus headless Playwright scripts kept outside the repo:
- `main.js` exposes the game as `window.__game`.
- Pointer-lock pauses solo play in headless mode, so drive the game by hand: `G.skipRender = true; for (...) G.update(1/30)`.
- Use the menu's `localStorage` keys to preset the game: `mr_mode`, `mr_map`, `mr_bots`, `mr_botCount`, `mr_tod`, `mr_quality` (use `'bas'` under swiftshader), and `mr_tuto='1'` to skip the tutorial. Then click `#btnSolo`.

## Deployment

- The public site is GitHub Pages, served from the **`gh-pages` branch** (`https://775cfpvvt8-maker.github.io/maison-royale/`). Pushing to `main` does **not** update it.
- To deploy, build, then replace the contents of a `gh-pages` worktree with `dist/`, **keeping `.nojekyll` and `shots/`**. Commit and push `gh-pages`.
- `public/sw.js` serves pages network-first and caches `assets/`, `sfx/` and `icons/`. Players may need a reload or two to get a new build.
- `public/` also holds the static SEO pages (`cartes/`, `comment-jouer/`, `jouer-entre-amis/`, `en/`) with JSON-LD, plus `sitemap.xml`. Keep them in sync when gameplay changes.

## Architecture

**Entry and UI.** `index.html` holds the menu and all HUD DOM. `main.js` wires the menu, settings, lobby and music, then creates `Game`. `hud.js` updates the DOM every frame from game state. `input.js` unifies keyboard/mouse and touch controls into an `inp` object with `move`, `aim`, `fire` and `consume('pick')`-style one-shot actions.

**`game.js` (`class Game`).** The central, very large file. It owns the scene, the entities (`this.ents`, a Map of players, bots and zombies), the items (`this.items`), doors, grenades, shooting, damage, the camera and the main `update(dt)` loop.
- The local player is moved in `updateLocal`.
- Bots run in `updateBot`, where `e.brain` holds their state.
- Mode-specific behaviour branches on `this.zm` (zombies) and on the mode, inside shared methods such as `applyDamage`, `onKill`, `checkEnd` and `endGame`.

**Multiplayer is host-authoritative** (`net.js`, `relay.js`).
- The host runs all simulation: bots, AI, damage, pickups, doors.
- The host broadcasts snapshots (`makeSnap` / `applySnap`, ~15 Hz) as rows of indexed arrays. Indices 0–15 are shared. Indices 16–21 are zombie-mode extras: down, points, variant+1, perks, revive%, bleed time. For zombies, index 12 carries the attack counter.
- Clients send their own state (`st`) and requests (`hit`, `pick`, `door`, …). The host validates them in `host*` methods and replies or broadcasts (`take`, `door`, …), which everyone applies through `apply*` methods.
- When adding a feature, decide what the host owns and what is sent over the network, and handle it in `onNet`.
- Transport is PeerJS WebRTC with game codes prefixed `maisonroyale-v1-`. When WebRTC fails, `relay.js` falls back to public MQTT brokers over WebSocket, using a hand-written MQTT 3.1.1 client.

**Zombie mode (`zombies.js`).** Written as a mixin, `Object.assign(Game.prototype, ZombieMixin)` at the end of `game.js`, so its `z*` methods are called from hooks spread through `game.js`. It covers:
- waves (`zw`), points, stations (wall weapons, mystery box, upgrade forge, perk machines);
- downed, revive and bleed-out;
- power-ups and zombie AI (`updateZombie`).

Zombies are entities with `isZ: true, isBot: true`. Their shared-geometry `ZombieChar` models are created on clients straight from snapshots. Perks are stored as 2-letter codes; use `hasPerk`.

**World.**
- `map.js` builds a seeded, randomly generated house, school, supermarket or mansion from `MAPS` configs: rooms, walls with door and window openings, furniture, yard. It returns `{ phys, doors, windows, nav, items, spawns, … }`.
- Rendering performance on phones relies on merging. `builder.js` (`MeshBuilder`) merges thousands of boxes into one mesh per material, with per-face material arrays `[+x, -x, +y, -y, +z, -z]` where `null` means no face. `geo.js` (`ColorBuilder`) merges the vertex-coloured props from `props.js`. Avoid adding standalone meshes per object.
- Never create coplanar faces, for example a wall face under a door or window frame. They z-fight visibly on phones.
- `physics.js`: static AABB boxes in a spatial grid. Characters are circles (`PLAYER_RADIUS` 0.35). Boxes carry `solid` (blocks movement) and `bullet` (blocks shots) flags. Windows block movement but not bullets until broken. Doors toggle between an open box and a closed box.

**Modèles Blender (`blender/`).** Les armes, personnages, zombies, bras FPS, meubles et objets à ramasser détaillés sont modélisés en Python dans Blender (`weapons.py`, `characters.py`, `props.py`, `maison.py` pour la maison, le jardin, la rue, l'école, le supermarché et les stations zombies ; outils dans `lib.py`), avec occlusion ambiante cuite par sommet. `BLENDER_PY=<python avec bpy> ./blender/construire.sh [armes|persos|decor]` régénère `public/models/*.glb` (compressés meshopt) et les fichiers ouvrables `blender/blend/*.blend`. Sous Windows : `blender\construire.ps1 [armes persos decor]` (les trois en parallèle).
- `src/models.js` charge les GLB (`loadModels`, `hasModel`, `modelGeo(name, roles)`). Les sommets portent un rôle (`_ROLE`) remplacé par une couleur du jeu (peau, tenue, rareté…) ; `_WEAR` éclaircit les arêtes usées.
- Dans `map.js`, `pose(D, 'p_…', position, rotation, rôles)` ajoute une pièce de `maison.py` et renvoie `false` si le modèle manque (on garde alors la version en code). Jamais de tirage aléatoire ni de collision en plus.
- Chaque module garde son ancien modèle en code en secours : si le GLB manque ou en qualité `bas` (`MODELS.enabled = false`).
- Dans `props.js`, les versions Blender tirent exactement les mêmes nombres aléatoires que les anciennes, pour que la carte reste identique entre joueurs.

**Other modules.**
- `weapons.js`: weapons, rarities, attachments, grenades, heals.
- `viewmodel.js`: the first-person gun.
- `character.js`: player models.
- `textures.js`: procedural canvas textures and normal maps.
- `audio.js`: real CC0 samples from `public/sfx`, plus synthesized WebAudio sounds.
- `music.js`: the music.
- `profile.js`: stats and unlocks saved in `localStorage` (`mr_*` keys).
