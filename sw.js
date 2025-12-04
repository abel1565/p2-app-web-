const CACHE_NAME = 'math-pwa-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './help.html'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => response || fetch(event.request))
    );
});

self.addEventListener('push', (event) => {
    const options = {
        body: event.data ? event.data.text() : '¡Es hora de practicar matemáticas!',
        icon: 'https://cdn-icons-png.flaticon.com/512/3771/3771518.png',
        badge: 'https://cdn-icons-png.flaticon.com/512/3771/3771518.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        }
    };

    event.waitUntil(
        self.registration.showNotification('Math Master', options)
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow('./index.html')
    );
});
