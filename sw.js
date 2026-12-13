// Service worker: makes the site installable and usable offline.
// Code (HTML/JS/CSS) is network-first, so updates arrive immediately when online.
// Big static files (engine, puzzles, pieces, icons) are cache-first.
// Requests to other sites (chess.com, Supabase) are never cached.
const VERSION = 'oc-v10';
const PRECACHE = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'vendor/chess.js', 'vendor/stockfish/stockfish.js', 'vendor/stockfish/stockfish.wasm',
  'data/puzzles.json', 'data/evals.json', 'assets/icons/icon-192.png', 'assets/avatar.svg',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(PRECACHE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// evals.json may be improved later, so it is fetched fresh like the code (cache only when offline)
const isStatic = url => /\/(vendor|assets|data)\//.test(url.pathname) && !url.pathname.endsWith('/evals.json');

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.includes('/api/')) return;
  if (isStatic(url)) {
    // cache-first
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  } else {
    // network-first, fall back to cache when offline
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
  }
});
