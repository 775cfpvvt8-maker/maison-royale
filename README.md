# Maison Royale 🏠🔫

Battle royale 3D gratuit qui se joue dans le navigateur, sur téléphone comme sur ordinateur.

- **6 cartes** : petite, moyenne ou grande maison, école, supermarché et manoir (générées au hasard à chaque partie)
- **Modes** : battle royale, équipes, match à mort, **zombies (coop)**
- **Mode zombies** : tous les joueurs (et les bots) ensemble contre des vagues de zombies de plus en plus nombreuses et résistantes
  - des **points** à chaque touche et chaque élimination (bonus au corps à corps et à la tête), dépensés dans la maison
  - **armes au mur** (mitraillette, fusil à pompe, fusil d'assaut, DMR, mitrailleuse ; munitions à moitié prix) et **boîte mystère** (950 pts, arme au hasard)
  - **la Forge** (5000 pts) : améliore l'arme en main (+60 % de dégâts, réserve doublée)
  - **5 boissons-bonus** (4 max) : Cuirasse (250 PV), Main leste (recharge 2× plus vite), Double détente (tir plus rapide et plus fort), Second souffle (réanimation 2× plus vite, auto-réanimation en solo), Jambes de feu (course plus rapide)
  - **à terre / réanimation** : un joueur à terre a 30 s pour être relevé par un allié (maintenir E) ; tout le monde à terre = partie terminée
  - **bonus** lâchés par les zombies : munitions max, mort instantanée, points ×2, bombe, menuisier (répare toutes les barricades)
  - **barricades** : reconstruire les planches rapporte des points ; les zombies cassent portes et fenêtres
  - meilleure manche enregistrée sur l'appareil
- **Armes aléatoires** : pistolet, mitraillette, fusil à pompe, fusil d'assaut, sniper + soins et munitions
- **1 à 10 joueurs** en ligne avec un code de partie (connexion directe entre joueurs, sans serveur payant)
- **Bots** activables d'un bouton pour jouer seul
- **Zone** qui rétrécit pour forcer le combat
- **Accessoires d'armes** : silencieux, lunette, chargeur XL
- **Portes** à ouvrir / fermer et à **barricader** (les planches cassent sous les tirs)
- **Gilets pare-balles** (25 à 100 d'armure selon la rareté) et **soins** : bandage (+20), trousse (+50), grosse trousse (+100 en 6 s)
- **Vrais sons** (enregistrements CC0) : tirs, rechargements, pas selon le sol, impacts selon la matière, vitres, caisses
- **Musique** (CC0) : calme au menu, tendue quand la zone se resserre
- **Réglages** : volume général / musique / armes / pas, sensibilité souris / tactile / en visée
- **Statistiques** en fin de partie : éliminations, dégâts, précision, tirs à la tête, temps de survie, arme préférée

## Contrôles

**Téléphone** : joystick à gauche, glisser à droite pour viser, boutons TIR / RECHARGER / SAUT / VISER / ARME / ACCROUPI / RAMASSER.

**Ordinateur** : ZQSD ou WASD, souris pour viser, clic pour tirer, clic droit pour viser, R recharger, Espace sauter, E ramasser ou ouvrir une porte, V barricader, C s'accroupir, 1/2 ou molette pour changer d'arme, Maj pour courir.

## Développement

```bash
npm install
npm run dev     # serveur local
npm run build   # site final dans dist/
```
