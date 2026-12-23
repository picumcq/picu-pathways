/* PICU Pathways has moved to ../sanad-picu/. This worker replaces the old offline copy on installed
   devices with the redirect page. An open page is left alone, so a running arrest timer is not lost. */
const CACHE = "picu-pathways-moved";
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.add(new Request("./index.html", { cache: "reload" }))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("picu-pathways-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).catch(() => caches.open(CACHE).then(c => c.match("./index.html"))));
});
