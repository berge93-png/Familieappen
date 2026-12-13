// Bilder: henter alltid nyeste fra nettet, og bruker lagret kopi bare uten nett.
const LAGER = 'familieappen-bilder-v4';
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== LAGER).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !/\.(jpg|jpeg|png|webp)$/i.test(u.pathname)) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r && r.ok) { const k = r.clone(); caches.open(LAGER).then((c) => c.put(e.request, k)); }
    return r;
  }).catch(() => caches.match(e.request).then((t) => t || Response.error())));
});
