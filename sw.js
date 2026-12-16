// PDGO service worker -- makes the site installable. NETWORK FIRST: a new
// index.html on GitHub is always used when online; the cached copy is only a
// fallback when offline, so an update is never hidden behind an old version.
// Videos (and any ranged request) go straight to the network, untouched:
// video players ask for byte ranges, which must not pass through the cache.
const CACHE='pdgo-v2';
self.addEventListener('install', e=>{ self.skipWaiting(); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;
  if(r.headers.has('range') || /\.(mp4|webm|mov)$/i.test(u.pathname)) return;
  e.respondWith(fetch(r).then(res=>{ if(res.ok && res.status===200){ const c=res.clone(); caches.open(CACHE).then(k=>k.put(r,c)).catch(()=>{}); } return res; })
    .catch(()=>caches.match(r).then(m=>m||caches.match('./'))));
});
