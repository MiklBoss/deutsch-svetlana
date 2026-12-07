/* Service Worker für Deutschtraining · Klasse 6 (nur bei http/https registriert).
 * - Cache-Namen beginnen immer mit "deutsch-klasse6-"; andere Caches derselben Domain bleiben unberührt.
 * - VERSION wird von tools/stamp-sw.js aus den Dateiinhalten berechnet: Jede Änderung → neuer Cache.
 * - Kein skipWaiting/clients.claim: Die neue Version übernimmt erst beim nächsten Öffnen,
 *   damit kein offener Entwurf durch einen erzwungenen Neustart verloren geht. */
'use strict';
var VERSION = '1.0.0-cec22dddd5';
var PREFIX = 'deutsch-klasse6-';
var CACHE = PREFIX + VERSION;
var ASSETS = [
  './family-config.js', './family-learning.js', './family-adapter.js', './family-map.js', './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/check.js', './js/store.js', './js/app.js',
  './js/data/base.js', './js/data/lessons-01-03.js', './js/data/lessons-04-06.js', './js/data/lessons-07-09.js',
  './js/data/lessons-10-12.js', './js/data/texts.js', './js/data/writing-oral.js', './js/data/exams.js',
  './icons/favicon.svg', './icons/favicon-32.png', './icons/apple-touch-icon.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    // cache: 'reload' umgeht den HTTP-Cache, damit keine alte Datei in den neuen Cache gerät.
    return cache.addAll(ASSETS.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }));
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || url.pathname.indexOf(scope.pathname) !== 0) return; // fremde Pfade nicht anfassen
  event.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(req).then(function (hit) {
      return hit || cache.match(req, { ignoreSearch: true }); // Pfade mit ?v=… funktionieren offline
    }).then(function (hit) {
      if (hit) return hit;
      if (req.mode === 'navigate') return cache.match('./index.html').then(function (idx) { return idx || fetch(req); });
      return fetch(req);
    });
  }));
});
