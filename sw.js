// ASCEND: install a complete versioned shell before activating; never force-reload open workouts.
const CACHE='ascendbeta-3.1-beta5-fluid-010-r1';
const PREVIOUS=['ascendbeta-3.1-beta5-fluid-010','ascendbeta-3.1-beta5-atlas-009','ascendbeta-3.1-beta5-matcha-008','ascendbeta-3.0-rc1-001','ascendbeta-3.1-beta5-material-007','ascendbeta-3.1-beta5-field-006','ascendbeta-3.1-beta5-preview-005','ascendbeta-3.1-beta5-preview-004','ascendbeta-3.1-beta5-preview-003','ascendbeta-3.1-beta5-preview-002','ascendbeta-3.1-beta5-preview-001','ascendbeta-3.1-beta4-preview-002','ascendbeta-3.1-beta4-preview-001','ascendbeta-3.1-beta3-preview-003','ascendbeta-3.1-beta3-preview-002','ascendbeta-3.1-beta3-preview-001','ascendbeta-3.1-beta2-002','ascendbeta-3.1-beta2-001','ascendbeta-3.1-beta1-001','ascendbeta-3.0-rc2-signature-final-02-001'];
const FILES=['./','./chrome-reflection-39.svg','./chrome-studio-40.webp','./index.html','./style.css?v=3.1-beta5-fluid-010-r1','./field.css?v=3.1-beta5-fluid-010-r1','./material.css?v=3.1-beta5-fluid-010-r1','./atlas.css?v=3.1-beta5-fluid-010-r1','./plan.js?v=3.1-beta5-fluid-010-r1','./guide-visuals.js?v=3.1-beta5-fluid-010-r1','./app.js?v=3.1-beta5-fluid-010-r1','./manifest.webmanifest','./icon-fluid-192.png','./icon-fluid-512.png','./icon-fluid-maskable-512.png','./apple-touch-icon-fluid-180.png','./favicon-fluid-48.png'];
const scoped=p=>new URL(p,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(FILES.map(url=>new Request(scoped(url),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 if(e.data?.type==='ASCEND_BUILD')e.ports[0]?.postMessage({build:CACHE});
});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  if(r.mode==='navigate')return await c.match(scoped('./index.html'))||fetch(r);
  const own=await c.match(r);if(own)return own;
  // Old controlled documents may still request their exact versioned assets.
  const u=new URL(r.url);
  if((u.searchParams.has('v')&&/\/(app\.js|guide-visuals\.js|plan\.js|style\.css|field\.css|material\.css|atlas\.css)$/.test(u.pathname))||/\/(icon-signature-(192|512|maskable-512)\.png|apple-touch-icon-signature\.png|favicon-signature-48\.png)$/.test(u.pathname)){
   const keys=await caches.keys();
   for(const name of PREVIOUS)if(keys.includes(name)){const hit=await (await caches.open(name)).match(r);if(hit)return hit;}
   return Response.error();
  }
  return fetch(r);
 })());
});
