// PDGO service worker -- makes the site installable. NETWORK FIRST: a new
// index.html on GitHub is always used when online; the cached copy is only a
// fallback when offline, so an update is never hidden behind an old version.
const CACHE='pdgo-v1';
self.addEventListener('install', e=>{ self.skipWaiting(); });
self.addEventListener('activate', e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;
  e.respondWith(fetch(r).then(res=>{ const c=res.clone(); caches.open(CACHE).then(k=>k.put(r,c)).catch(()=>{}); return res; })
    .catch(()=>caches.match(r).then(m=>m||caches.match('./'))));
});
