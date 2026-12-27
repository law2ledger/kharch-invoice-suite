/* Kharch + Invoice Suite — offline service worker (network-first for HTML) */
const CACHE = 'kharch-suite-v1.8';
const ASSETS = [
  './',
  './index.html',
  './kharch-invoice-suite.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isHtml(req, url){
  return req.mode === 'navigate' || url.pathname.endsWith('/') ||
         url.pathname.endsWith('.html') || url.pathname.endsWith('.webmanifest');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts — cache karke offline bhi chalayein
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req)))
    );
    return;
  }
  if (url.origin !== self.location.origin) return;   // baaki cross-origin — network only

  if (isHtml(req, url)) {
    // network first — app khud ko update kar leta hai; offline par cache se chalta hai
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true })
        .then((hit) => hit || caches.match('./kharch-invoice-suite.html')))
    );
    return;
  }

  // icons etc. — cache first
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./kharch-invoice-suite.html'));
    })
  );
});
