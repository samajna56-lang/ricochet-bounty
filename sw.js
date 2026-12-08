const CACHE_NAME = 'ricochet-bounty-v1';
const ASSETS = [
  '/ricochet-bounty/',
  '/ricochet-bounty/index.html',
  '/ricochet-bounty/manifest.json',
  '/ricochet-bounty/icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
