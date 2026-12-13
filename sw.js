// Mellomlager for illustrasjoner: viser lagret versjon med en gang og henter ny i bakgrunnen.
const LAGER = 'familieappen-bilder-v3';
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== LAGER).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !/\.(jpg|jpeg|png|webp)$/i.test(u.pathname)) return;
  e.respondWith(caches.open(LAGER).then((c) => c.match(e.request).then((t) => {
    const ny = fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => t);
    return t || ny;
  })));
});
