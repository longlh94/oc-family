/* Cất màn mở trang trên máy để mở là có ngay, kể cả lúc mất mạng. Không cất dữ liệu gia đình. */
const KHO = 'oc-vo-e17118753e', TEP = ["./", "vo.js", "vo.css", "html2canvas.js", "hinh-192.png", "fonts/dancing-script-latin-700-normal.woff2", "fonts/dancing-script-vietnamese-700-normal.woff2", "fonts/nunito-latin-wght-normal.woff2", "fonts/nunito-vietnamese-wght-normal.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(KHO).then(c => c.addAll(TEP.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ds => Promise.all(ds.filter(k => k.startsWith('oc-vo-') && k !== KHO).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  e.respondWith(caches.open(KHO).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
