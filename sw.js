const APP_VERSION = "a698fd7fb4";
const MEDIA_VERSION = "366078624a";
const CACHE = "porto-field-notes-a698fd7fb4";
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
  const cachedMarker = await cache.match(versionUrl);
  let cachedVersions = {};
  try {
    cachedVersions = await cachedMarker?.json() || {};
  } catch {
    // Older workers stored a plain-text marker; treat it as stale once, then migrate it.
  }
  const refreshDocuments = cachedVersions.app !== APP_VERSION;
  const refreshImages = cachedVersions.media !== MEDIA_VERSION;
  const assets = new Set(entries
    .flatMap((entry) => entry.assets)
    .map((asset) => new URL(asset, self.location.origin).href));
  const desired = new Set([...assets, versionUrl]);
  const existing = await cache.keys();
  await Promise.all(existing
    .filter((request) => !desired.has(request.url))
    .map((request) => cache.delete(request)));
  let documentsComplete = true;
  let imagesComplete = true;
  await Promise.all(Array.from(assets).map(async (url) => {
    const isImage = new URL(url).pathname.startsWith("/images/");
    const shouldRefresh = isImage ? refreshImages : refreshDocuments;
    if (!shouldRefresh && await cache.match(url)) return;
    try {
      const response = await fetch(url);
      if (response.ok) await cache.put(url, response);
      else if (isImage) imagesComplete = false;
      else documentsComplete = false;
    } catch {
      if (isImage) imagesComplete = false;
      else documentsComplete = false;
      // An optional image failure must not prevent the rest of the saved place from being cached.
    }
  }));
  const nextVersions = {
    app: !refreshDocuments || documentsComplete ? APP_VERSION : cachedVersions.app,
    media: !refreshImages || imagesComplete ? MEDIA_VERSION : cachedVersions.media,
  };
  await cache.put(versionUrl, new Response(JSON.stringify(nextVersions), {
    headers: { "content-type": "application/json" },
  }));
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
