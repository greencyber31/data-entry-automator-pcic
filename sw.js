const CACHE_NAME = 'pcic-app-v1';
const ASSETS = [
    './',
    './html_powerInsuranceApplication_v1.1.2.html',
    './scripts/dexie.js',
    './scripts/papaparse.min.js',
    './scripts/signature_pad.umd.min.js',
    './scripts/jspdf.umd.min.js',
    './scripts/jspdf.plugin.autotable.min.js',
    './scripts/pdf-lib.min.js',
    './farm_selector_functions.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            return cachedResponse || fetch(event.request);
        })
    );
});
