// Primero la red, y sin conexión la última versión guardada. El prefijo lv- evita tocar la caché de otras apps del mismo dominio.
const C='lv-1041593c96';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icono-192.png','icono-512.png','icono-180.png'].map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lv-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const k=r.mode==='navigate'&&!r.url.includes('.pdf')?'./':r;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,y)))}return x}).catch(()=>caches.open(C).then(c=>c.match(k)).then(x=>x||Response.error())))});
