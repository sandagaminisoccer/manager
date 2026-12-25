/* Service Worker — Kontak Tim Sandaga. Naikkan VERSION setiap upload index.html baru. */
const VERSION='v23', CACHE='kontak-'+VERSION;
const FILES=['./','index.html','manifest.json','ikon.png','ikon-192.png','logo.png',
  'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js','https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('kontak-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const lib=u.pathname.includes('/firebasejs/')||u.hostname.startsWith('fonts.');
  if(u.origin!==location.origin&&!lib)return; // data Firebase tidak disimpan
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
