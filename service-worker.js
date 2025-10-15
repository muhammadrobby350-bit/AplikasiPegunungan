const CACHE_NAME = 'gunung-app-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/halaman2.html',
    '/about.html',
    '/style.css',
    'https://source.unsplash.com/1200x600/?mountain'  // Cache gambar placeholder
    // Tambahkan URL gambar lain jika diperlukan
];

self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request)
            .then(function(response) {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});