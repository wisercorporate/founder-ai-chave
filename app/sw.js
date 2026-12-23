// Founder AI: guarda a casca do app para abrir rápido e sem internet. Os dados nunca passam por aqui.
const VERSAO = "fai-app-4";
const CASCA = ["./", "index.html", "manifest.webmanifest", "fontes/geist.woff2", "fontes/geist-mono.woff2",
  "icones/icone.svg", "icones/icone-180.png", "icones/icone-192.png", "icones/icone-512.png"];
self.addEventListener("install", (ev) => { ev.waitUntil(caches.open(VERSAO).then((c) => c.addAll(CASCA)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (ev) => {
  ev.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (ev) => {
  const req = ev.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.endsWith("/novidades.json")) return;   // novidades: sempre da rede; o app guarda a última cópia   // o servidor de dados vai direto à rede
  // a página: rede primeiro (versão nova chega logo), cópia guardada se estiver sem internet
  if (req.mode === "navigate" || url.pathname.endsWith("/index.html")) {
    ev.respondWith(fetch(req).then((r) => { const c = r.clone(); caches.open(VERSAO).then((k) => k.put("index.html", c)); return r; })
      .catch(() => caches.match("index.html")));
    return;
  }
  ev.respondWith(caches.match(req).then((r) => r || fetch(req).then((n) => {
    if (n.ok) { const c = n.clone(); caches.open(VERSAO).then((k) => k.put(req, c)); }
    return n;
  })));
});
