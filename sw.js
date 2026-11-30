// Guarda o app e os leitores de PDF/Excel no aparelho, para abrir sem internet.
// Nenhuma fatura passa por aqui: os arquivos são lidos na página e nunca são enviados.
const VERSAO = 'planmyhand-202611301258';
const ARQUIVOS = ["./","./index.html","./marcas.js","./manifest.webmanifest","./icone-180.png","./icone-192.png","./icone-512.png","./icone-maskable-512.png","./lib/pdf.js/3.11.174/pdf.min.js","./lib/pdf.js/3.11.174/pdf.worker.min.js","./lib/xlsx/0.18.5/xlsx.full.min.js"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// página: rede primeiro (pega a versão nova), sem rede usa a guardada; o resto: guardado primeiro
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(VERSAO).then(c => c.put('./index.html', cp)); return r; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
