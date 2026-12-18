// Service worker : rend le jeu installable et jouable même avec un réseau faible.
// Réseau d'abord (pour toujours avoir la dernière version), cache en secours.
const CACHE = 'maison-royale-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // musique lue en streaming (requêtes partielles) : on laisse le navigateur gérer
  if (req.headers.has('range') || /\/music\//.test(req.url)) return;
  const isAsset = /\/(assets|sfx|icons)\//.test(req.url);
  if (isAsset) {
    // fichiers versionnés ou sons : le cache suffit une fois téléchargés
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.status === 200) c.put(req, res.clone()).catch(() => {});
      return res;
    }));
    return;
  }
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); }
    return res;
  }).catch(() => caches.match(req).then((r) => r || caches.match('./'))));
});
