// Door Quest — funciona offline depois da primeira abertura.
// Para forçar todos a baixarem uma versão nova, mude o número abaixo.
const VERSION = 'doorquest-v14';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'vendor/three.min.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
const keep = (req, res) => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return res; };
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // A página do jogo: tenta a internet primeiro (pega atualizações), senão usa a cópia salva.
    if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
      e.respondWith(fetch(req).then(r => keep(req, r)).catch(() => caches.match(req).then(m => m || caches.match('index.html'))));
      return;
    }
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => keep(req, r))));
    return;
  }
  // Fontes do Google: guarda na primeira vez para funcionar offline.
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => keep(req, r))));
  }
});
