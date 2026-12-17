// Guarda o Limpador neste aparelho para abrir sem internet. Só trata a página do Limpador e o ícone.
const C="limpador-v3",F=["limpador.html","limpador-180.png","limpador-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("limpador-")&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||!F.some(f=>u.pathname.endsWith("/"+f)))return;
 // Rede primeiro (para receber atualizações); sem rede, a cópia guardada.
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
