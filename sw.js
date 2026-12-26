/* Solo per il telefono: tiene una copia della pagina, per aprirla anche senza internet. Con la rete si usa sempre la versione più recente. */
const NOME = 'collezione-1', FILE = ['Collezione.html', 'collezione.webmanifest', 'icona-180.png', 'icona-192.png', 'icona-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NOME).then(c => c.addAll(FILE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('collezione-') && n !== NOME).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), f = FILE.find(n => u.pathname === new URL(n, self.registration.scope).pathname);
  if (e.request.method !== 'GET' || !f) return;
  e.respondWith((async () => {
    const c = await caches.open(NOME), copia = await c.match(f);
    const rete = fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(f, r.clone())); return r; });
    if (!copia) return rete;
    return Promise.race([rete.then(r => r.ok ? r : copia, () => copia), new Promise(ok => setTimeout(() => ok(copia), 4000))]);
  })());
});
