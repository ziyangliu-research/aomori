const version = '__VERSION__';
const files = /*__FILES__*/[];
const scope = self.registration.scope;
const prefix = 'aomori-offline:' + scope;
const cacheName = prefix + version;
const shell = new URL('index.html', scope).href;
const assets = new Set(files.map((file) => new URL(file, scope).href));

self.addEventListener('install', (event) => {
  const requests = [...assets].map((url) => new Request(url, { cache: 'reload' }));
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(requests);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  // Phones only offer to add calendar files that arrive straight from the server.
  if (new URL(request.url).pathname.endsWith('.ics')) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { signal: AbortSignal.timeout(3500) });
        if (response.status < 500) return response;
      } catch {
        // Fall back to the installed itinerary when the connection stalls.
      }
      const cache = await caches.open(cacheName);
      return cache.match(shell);
    })());
    return;
  }
  if (assets.has(request.url)) {
    event.respondWith(caches.open(cacheName).then(async (cache) => (await cache.match(request, { ignoreVary: true })) ?? fetch(request)));
  }
});
