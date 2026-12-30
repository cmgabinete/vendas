// Guarda a app no aparelho para abrir sem internet; com internet, atualiza-se para a vez seguinte.
const CACHE = "folha-app";
const FICHEIROS = ["./", "manifest.json", "icone-180.png", "icone-512.png", "pdf-lib.min.js", "pdf.min.js", "pdf.worker.min.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEIROS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const chave = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardado = await c.match(chave);
    const rede = fetch(e.request, { cache: "no-cache" }).then(async r => { if (r.ok) await c.put(chave, r.clone()); return r; });
    if (!guardado) return rede;
    e.waitUntil(rede.catch(() => {}));
    return guardado;
  }));
});
