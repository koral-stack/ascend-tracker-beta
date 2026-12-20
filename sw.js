// Versioned app shell; updates activate naturally after the old clients close.
const CACHE='ascendbeta-3.1-beta1-001';
const FILES=['./','./index.html','./style.css?v=3.1-beta1-001','./plan.js?v=3.1-beta1-001','./app.js?v=3.1-beta1-001','./manifest.webmanifest','./icon-signature-192.png','./icon-signature-512.png','./icon-signature-maskable-512.png','./apple-touch-icon-signature.png','./favicon-signature-48.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(FILES.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})))})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ascendbeta-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith((async()=>{const c=await caches.open(CACHE);if(e.request.mode==='navigate'){const shell=await c.match(new URL('./index.html',self.registration.scope));if(shell)return shell;return fetch(e.request)}return await c.match(e.request)||fetch(e.request)})())});
