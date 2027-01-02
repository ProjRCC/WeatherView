// wXIView V3.95 — cache the app shell only, never weather observations or radar.
const CACHE = 'wxiview-shell-v3.95';
const ROOT = new URL('./', self.registration.scope);
const ENTRY = new URL('index.html', ROOT).href;
const ASSETS = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','logo.svg'];
const SHELL = new Set(ASSETS.map(path => new URL(path, ROOT).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([...SHELL].map(url => new Request(url,{cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('wxiview-shell-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const navigation = request.mode === 'navigate' && url.origin === ROOT.origin && (url.pathname === ROOT.pathname || url.pathname === new URL(ENTRY).pathname);
  if (!navigation && !SHELL.has(url.href)) return;
  const key = navigation ? ENTRY : url.href;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request, {cache:'no-cache'});
      if (response.ok) await cache.put(key, response.clone());
      return response;
    } catch (error) {
      return await cache.match(key) || Response.error();
    }
  })());
});
