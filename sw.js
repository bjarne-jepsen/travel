const CACHE = "porto-field-notes-4a7f3d3692";
const SAVED_CACHE = "porto-field-notes-saved-v1";
const SHELL = [
  "/",
  "/index.html",
  "/about/",
  "/manifest.webmanifest",
  "/favicon.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/assets/app.js",
  "/assets/app.css",
  "/assets/vendor-ogl-1.0.11.js",
  "/assets/porto-depth.js",
  "/images/responsive/porto-ribeira-960.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((key) => key.startsWith("porto-field-notes-") && key !== CACHE && key !== SAVED_CACHE)
    .map((key) => caches.delete(key)))));
  self.clients.claim();
});

async function syncSavedPlaces(entries) {
  const cache = await caches.open(SAVED_CACHE);
  const versionUrl = new URL("/__porto_saved_cache_version__", self.location.origin).href;
  const cachedVersion = await cache.match(versionUrl);
  const refresh = (await cachedVersion?.text()) !== CACHE;
  const assets = new Set(entries
    .flatMap((entry) => entry.assets)
    .map((asset) => new URL(asset, self.location.origin).href));
  const desired = new Set([...assets, versionUrl]);
  const existing = await cache.keys();
  await Promise.all(existing
    .filter((request) => !desired.has(request.url))
    .map((request) => cache.delete(request)));
  let refreshComplete = true;
  await Promise.all(Array.from(assets).map(async (url) => {
    if (!refresh && await cache.match(url)) return;
    try {
      const response = await fetch(url);
      if (response.ok) await cache.put(url, response);
      else refreshComplete = false;
    } catch {
      refreshComplete = false;
      // An optional image failure must not prevent the rest of the saved place from being cached.
    }
  }));
  if (!refresh || refreshComplete) {
    await cache.put(versionUrl, new Response(CACHE, { headers: { "content-type": "text/plain" } }));
  }
}

self.addEventListener("message", (event) => {
  if (event.data?.type !== "SYNC_SAVED_PLACES" || !Array.isArray(event.data.entries)) return;
  event.waitUntil(syncSavedPlaces(event.data.entries));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy));
      return response;
    }).catch(() => caches.match(request).then((cached) => cached || caches.match("/index.html"))));
    return;
  }
  event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {
    if (response.ok) caches.open(CACHE).then((cache) => cache.put(request, response.clone()));
    return response;
  })));
});
