/* معرض أعمال محمد فرج — خدمة العمل بدون إنترنت */
var CACHE = 'mf-portfolio-v1';

var ASSETS = [
  './',
  'index.html',
  'styles.css',
  'app.js',
  'fonts.css',
  'manifest.webmanifest',
  'fonts/tajawal-800-arabic.woff2',
  'fonts/tajawal-700-arabic.woff2',
  'fonts/tajawal-500-arabic.woff2',
  'fonts/ibm-plex-sans-arabic-400-arabic.woff2',
  'fonts/ibm-plex-sans-arabic-500-arabic.woff2',
  'fonts/ibm-plex-sans-arabic-600-arabic.woff2',
  'fonts/tajawal-800-latin.woff2',
  'fonts/ibm-plex-sans-arabic-400-latin.woff2',
  'img/aseel-desktop.webp',
  'img/rizq-desktop.webp',
  'img/raddy-desktop.webp',
  'img/brand-desktop.webp',
  'img/ui-desktop.webp',
  'img/aseel-mobile.webp',
  'img/rizq-mobile.webp',
  'img/raddy-mobile.webp',
  'img/brand-mobile.webp',
  'img/ui-mobile.webp',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/icon-180.png',
  'icons/favicon-64.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(ASSETS).catch(function () {});
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match('index.html');
      });
    })
  );
});
