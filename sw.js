/* PICU Pathways service worker — offline app shell (Phase 1 + Phase 2 content) */
const CACHE = "picu-pathways-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./calc.js",
  "./content/p-respiratory.js",
  "./content/p-cardiovascular.js",
  "./content/p-neurology.js",
  "./content/p-renal-endocrine.js",
  "./content/p-infect-trauma-gi.js",
  "./content/p-heme-tox-support.js",
  "./content/d-vaso-sedation.js",
  "./content/d-misc.js",
  "./content/s-clinical.js",
  "./content/s-criteria.js",
  "./content/s-severity.js",
  "./content/c-lib-a.js",
  "./content/c-lib-b.js",
  "./content/c-lib-c.js",
  "./content/p2-cardio-resp.js",
  "./content/p2-neuro-endo.js",
  "./content/p2-infect-heme-gi.js",
  "./content/p2-tox-trauma-support.js",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(event.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
