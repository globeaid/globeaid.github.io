/* GlobeAid Desk moved to its own address: this only clears the old copy of the app. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("gawork-")).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:"window"})).then(c=>c.forEach(x=>x.navigate(x.url)))));
