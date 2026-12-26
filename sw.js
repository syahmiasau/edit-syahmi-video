// Simpan salinan laman supaya editor boleh dibuka tanpa internet.
// Halaman dan fail editor sentiasa cuba versi terbaru dahulu, salinan digunakan hanya bila tiada sambungan.
const NAMA = 'edit-syahmi-video-v2';
const ASAS = ['./', 'index.html', 'editor.enc', 'mediabunny.min.js', 'mediabunny-aac-encoder.min.js', 'manifest.webmanifest', 'ikon/ikon.svg', 'ikon/ikon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(NAMA).then(c => c.addAll(ASAS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const fon = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !fon)) return;
  const simpan = r => { if (r.ok) { const s = r.clone(); e.waitUntil(caches.open(NAMA).then(c => c.put(e.request, s))); } return r; };
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/editor.enc')) {
    const minta = e.request.mode === 'navigate' ? fetch(e.request) : fetch(u.href, { cache: 'no-cache' });
    e.respondWith(minta.then(simpan).catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
  } else {
    e.respondWith(caches.match(e.request).then(ada => {
      const baru = fetch(e.request).then(simpan);
      if (!ada) return baru;
      baru.catch(() => {});
      return ada;
    }));
  }
});
