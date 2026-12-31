// Nätet först, så att nya versioner syns direkt. Cachen används offline.
const PREFIX = 'krigaren-', CACHE = PREFIX + 'v23';
const FILES = ['./', 'manifest.webmanifest', 'vendor/three.min.js', 'vendor/peerjs.min.js', 'icons/abilities.webp', 'icons/items_alla.webp', 'icons/items_hax.webp', 'icons/items_pala.webp', 'icons/portratt.webp', 'icons/karta.webp', 'icons/platser.webp', 'icons/lindby.webp', 'icons/torn.webp', 'icons/hala.webp', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Andra spel kan dela domän: rensa bara våra egna gamla cachar.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, own = q.url.startsWith(self.registration.scope), font = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(q.url);
  if (q.method !== 'GET' || !(own || font)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(q, own ? { cache: 'no-cache' } : {});
      if (r.ok || r.type === 'opaque') e.waitUntil(c.put(q, r.clone()));
      return r;
    } catch (err) {
      const r = await c.match(q, { ignoreSearch: own }) || (q.mode === 'navigate' && await c.match('./'));
      if (r) return r;
      throw err;
    }
  })());
});
