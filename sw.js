/* Lets the installed game open and play offline: newest version first, saved copy when there is no connection. */
const CACHE = 'hoopiq-v2';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hoopiq-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

const keep = (req, res) => {
  if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
};

self.addEventListener('fetch', e => {
  const { request: req } = e;
  if (req.method !== 'GET') return;
  /* player photos and fonts never change, so a saved copy is used straight away */
  const fixed = /\/photos\/|fonts\.g(oogleapis|static)\.com/.test(req.url);
  e.respondWith(fixed
    ? caches.match(req).then(hit => hit || fetch(req).then(res => keep(req, res)))
    : fetch(req).then(res => keep(req, res)).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
