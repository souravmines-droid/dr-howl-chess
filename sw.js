const C="howl-v3",CORE=["./","index.html","manifest.json","icon-192.png"],SFF=["stockfish-19-lite-single.js","stockfish-19-lite-single.wasm"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE).catch(()=>{});for(const f of SFF)await c.add(f).catch(()=>{})}))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
