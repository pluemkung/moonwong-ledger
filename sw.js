const CACHE_NAME = 'lunar-ledger-v53';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=51',
  './app.js?v=51',
  './assets/bg/room-2d-dark.svg',
  './assets/bg/room-2d-light.svg',
  './assets/icons/makebykbank.png',
  './assets/icons/truewallet.jpg',
  './assets/icons/dime.png',
  './manifest.webmanifest',
  './icon.svg?v=43',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/favicon.ico',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-First: ดึงเวอร์ชันล่าสุดจากเน็ตก่อนเสมอ ถ้าไม่มีเน็ตค่อยดึงจากแคชออฟไลน์
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
