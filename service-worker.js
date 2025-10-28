const CACHE_NAME = 'galvapno-prototype-v2';
const URLS = ['./', './index.html', './styles.css', './script.js', './manifest.json',
              './icons/icon-192.png', './icons/icon-512.png', './assets/logo.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(URLS)));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
