const C='shoplimit-v370';
const ASSETS=['./','./index.html','./scanner.html','./allergy.js?v=370','./smart.js?v=370','./receipt.js?v=370','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('shoplimit-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).catch(async()=>{const c=await caches.open(C);return (await c.match(new URL(r.url).pathname.endsWith('/scanner.html')?'./scanner.html':'./index.html'))||Response.error()}));return;}
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r);if(hit)return hit;return fetch(r);}));
});
