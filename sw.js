/* The web app's helper. It keeps all files on the phone (opens without internet) and shows the alerts.
 * The version and the list of files are filled in by vite.config.ts. */
const C = 'tpl-1798478453390', F = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png","./assets/baloo-bhai-2-gujarati-600-normal-BD4-NUsm.woff2","./assets/baloo-bhai-2-gujarati-800-normal-DQsMP5lA.woff2","./assets/baloo-bhai-2-latin-600-normal-Bzz5Gs7O.woff2","./assets/baloo-bhai-2-latin-800-normal-Bv8Z-nm7.woff2","./assets/index-BLThXtgm.css","./assets/index-l6tkV0b2.js","./assets/logo-DjrrkRcK.webp","./assets/noto-sans-gujarati-gujarati-500-normal-BZ2uYm4B.woff2","./assets/noto-sans-gujarati-gujarati-700-normal-6XGloY5Z.woff2","./assets/nunito-latin-600-normal-CR9XP-76.woff2","./assets/nunito-latin-800-normal-LYciruku.woff2"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('tpl-') && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => { const u = new URL(e.request.url); if (e.request.method === 'GET' && u.origin === location.origin && u.href.startsWith(self.registration.scope)) e.respondWith(caches.open(C).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request))); });
/* One notification per match: the older one is taken away, so the newest score is always the only one. */
self.addEventListener('push', (e) => e.waitUntil((async () => {
  let d = {}; try { d = e.data.json(); } catch { /* shown as a plain message below */ }
  const tag = d.tag || 'tpl'; try { (await self.registration.getNotifications({ tag })).forEach((n) => n.close()); } catch { /* not supported */ }
  await self.registration.showNotification(d.title || 'TPL', { body: d.body || '', tag, renotify: !!d.loud, silent: !d.loud, icon: './icon-192.png', badge: './icon-192.png', lang: d.lang || 'en', data: { id: d.id || '' } });
})()));
self.addEventListener('notificationclick', (e) => { e.notification.close(); const id = (e.notification.data || {}).id || ''; e.waitUntil((async () => {
  const l = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }), c = l.find((x) => x.url.startsWith(self.registration.scope));
  if (c) { c.postMessage({ open: id }); return c.focus(); } return self.clients.openWindow(`./${id ? `?m=${encodeURIComponent(id)}` : ''}`);
})()); });
