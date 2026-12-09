/* Service worker — Aplikasi Invoice (mode offline untuk paket APK/PWA).
   Di dalam paket ZIP, file ini diletakkan sejajar dengan index.html. */
var CACHE = "aplikasi-invoice-v4";
var FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./assets/kop1.png",
  "./assets/kop-dinasti.png",
  "./assets/kop-nawa.png",
  "./assets/kop-dinaka.png",
  "./assets/stempel-cv-dinasti-nawa-karya.png",
  "./assets/stempel-dinasti.png",
  "./assets/stempel-nawa.png",
  "./assets/stempel-dinaka.png",
  "./assets/stempel-masterpiece.png",
  "./assets/vendor/html2canvas.min.js",
  "./assets/vendor/jspdf.umd.min.js"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(e.request).then(function (res) {
        if (res && res.ok && new URL(e.request.url).origin === self.location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
