// Réseau d'abord (les mises à jour arrivent tout de suite), cache si hors ligne.
// Les notes (Supabase) ne sont jamais mises en cache.
const CACHE='zenith-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const CDN='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all([c.addAll(FILES),c.add(CDN).catch(()=>{})])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||(u.origin!==location.origin&&e.request.url!==CDN))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true})))});
