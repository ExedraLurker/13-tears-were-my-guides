const CACHE_NAME = 'exedra-offline-v1';
const OFFLINE_URL = 'offline.html';

// Save offline.html the first time someone visits your site
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.add(OFFLINE_URL))
    );
    self.skipWaiting();
});

// If the internet fails when loading a page, show offline.html instead!
self.addEventListener('fetch', (event) => {
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request).catch(() => caches.match(OFFLINE_URL))
        );
    }
});
