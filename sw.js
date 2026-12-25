/* Keeps a copy of the site on the phone, so the numbers open without internet.
   With internet, the newest version is always used. */
const BOX = "globeaid-5";
const FILES = ["./", "config.js", "hospitals-1.txt", "hospitals-2.txt", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(BOX).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("globeaid-") && x !== BOX).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const home = new URL(self.registration.scope).pathname;
  const page = e.request.mode === "navigate" && (u.pathname === home || u.pathname === home + "index.html"); // other pages, like /work/, look after themselves
  if (!page && !FILES.some(f => u.pathname.endsWith("/" + f))) return;
  const key = page ? "./" : e.request;
  const net = fetch(e.request).then(async r => {
    if (r.ok) await (await caches.open(BOX)).put(key, r.clone());
    return r;
  });
  e.respondWith((async () => {
    const old = await caches.match(key);
    if (!old) return net;
    // on a slow or dead connection, open the saved copy after 4 seconds
    return Promise.race([net.catch(() => old), new Promise(ok => setTimeout(() => ok(old), 4000))]);
  })());
  e.waitUntil(net.catch(() => {}));
});
