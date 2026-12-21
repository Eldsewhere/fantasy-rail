const V="porto-rail-v1",CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","https://unpkg.com/leaflet@1.9.4/dist/leaflet.css","https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network first, cache as fallback: the page and map tiles stay available offline once seen
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;
 e.respondWith(fetch(e.request).then(r=>{if(r&&(r.ok||r.type=="opaque")){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode=="navigate"?caches.match("index.html"):Response.error()))))});
