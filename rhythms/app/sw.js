// Epiphany House app: works offline. Change VERSION whenever you upload new app files.
const VERSION = '2026-12-09.2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'wordmark.png',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/fraunces-300.woff2', 'fonts/fraunces-400.woff2', 'fonts/fraunces-300-italic.woff2', 'fonts/fraunces-400-italic.woff2',
  'fonts/space-grotesk-400.woff2', 'fonts/space-grotesk-500.woff2', 'fonts/space-grotesk-600.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;                    // calendar links etc. go straight out
  // The page and the timetable: try the network first so changes show at once, fall back to the saved copy offline.
  if (req.mode === 'navigate' || url.pathname.endsWith('/rhythm.json')) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {   // always check the server; the host sets long cache times
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req.mode === 'navigate' ? 'index.html' : req, copy)); }
      return res;
    }).catch(() => caches.match(req.mode === 'navigate' ? 'index.html' : req)));
    return;
  }
  if (!url.pathname.startsWith('/app/') || url.pathname.startsWith('/app/push/')) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));  // fonts, icons, logo
});
