// Mellomlager for illustrasjoner og bilder: hentes fra telefonen etter første visning.
const LAGER = 'familieappen-bilder-v1';
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !/\.(jpg|jpeg|png|webp)$/i.test(u.pathname)) return;
  e.respondWith(caches.open(LAGER).then((c) => c.match(e.request).then((t) => t || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
});
