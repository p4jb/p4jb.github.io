/* P4JB Host 2.0 Update */
/* =========================================================
   P4JB v2.7 — OFFLINE SERVICE WORKER CACHE ENGINE
   ========================================================= */
const CACHE_NAME = "p4jb-ui-core-v2.7";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./support.html",
  "./changelog.html",
  "./p4jb-ui-core.css",
  "./p4jb-ui-core.js"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (cacheNames) {
      return Promise.all(
        cacheNames.map(function (name) {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cachedResponse) {
      return cachedResponse || fetch(event.request);
    })
  );
});
