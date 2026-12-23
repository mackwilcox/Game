const CACHE_PREFIX='fret-lab-pages:'+self.registration.scope+':';
const CACHE=CACHE_PREFIX+'v23';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);if(req.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).then(res=>res.ok?res:caches.open(CACHE).then(cache=>cache.match(ASSETS[1]).then(cached=>cached||res))).catch(()=>caches.open(CACHE).then(cache=>cache.match(ASSETS[1]))));return;}
 if(ASSETS.includes(url.href))event.respondWith(caches.open(CACHE).then(cache=>cache.match(req).then(res=>res||fetch(req))));
});