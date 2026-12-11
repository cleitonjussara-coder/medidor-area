// Medidor de área: funciona offline. App e bibliotecas ficam guardados na instalação;
// os pedaços do mapa de satélite ficam guardados conforme você os abre com internet.
const V='medidor-v6', TILES='medidor-tiles-v2', MAX_TILES=20000;
const CORE=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png',
 'leaflet/leaflet.css',
 'leaflet/leaflet.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
let puts=0;async function trim(){if(++puts%200)return;const c=await caches.open(TILES),ks=await c.keys();for(let i=0;i<ks.length-MAX_TILES;i++)await c.delete(ks[i])}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const tile=/arcgisonline\.com|tile\.openstreetmap\.org/.test(u.hostname);
  if(tile){e.respondWith(caches.open(TILES).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;
    try{const r=await fetch(e.request);if(r.ok){c.put(e.request,r.clone());trim()}return r}catch(err){return new Response('',{status:504})}}));return}
  if(u.hostname.includes('fonts.g')){e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;try{const r=await fetch(e.request);c.put(e.request,r.clone());return r}catch(err){return new Response('',{status:504})}}));return}
  // app: rede primeiro (para receber atualizações), cache quando estiver sem internet
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.origin===location.origin){const cl=r.clone();caches.open(V).then(c=>c.put(e.request,cl))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
});
