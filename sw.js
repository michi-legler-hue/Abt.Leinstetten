const C='fw-anwesenheit-v10';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fw-anwesenheit-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Erst Netz (3 Sekunden), sonst gespeicherte Fassung
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),k=e.request.mode==='navigate'?'./':e.request;
  const net=(e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok)c.put(k,r.clone());return r});net.catch(()=>{});
  const old=await c.match(k);if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())});
