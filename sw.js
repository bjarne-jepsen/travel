const CACHE = "porto-field-notes-v11";
const SHELL = [
  "/",
  "/about",
  "/manifest.webmanifest",
  "/favicon.png",
  "/assets/vendor-ogl-1.0.11.js",
  "/assets/porto-depth.js",
  "/images/porto-ribeira.webp",
  "/images/sao-bento-tiles.webp",
  "/images/foz-lighthouse.webp",
  "/images/casa-da-musica.webp",
  "/images/palacio-cristal.webp",
  "/images/bolhao.webp",
  "/images/neighborhood-cedofeita.jpg",
  "/images/neighborhood-bonfim.jpg",
  "/images/royal-cocktail-club.webp",
  "/images/aduela-editorial.webp",
  "/images/capela-incomum-editorial.webp",
  "/images/torto-editorial.webp",
  "/images/curioso-editorial.webp",
  "/images/espaco-porto-cruz-editorial.webp",
  "/images/prova-editorial.webp",
  "/images/mind-the-glass-editorial.webp",
  "/images/sala-de-prova-editorial.webp",
  "/images/fiasco-editorial.webp",
  "/images/casa-guedes.webp",
  "/images/combi-coffee.webp",
  "/images/cafe-majestic.webp",
  "/images/perola-do-bolhao.webp",
  "/images/matosinhos-market.webp",
  "/images/taylors-cellars.webp",
  "/images/grahams-lodge.webp",
  "/images/porto-cathedral.webp",
  "/images/clerigos-tower.webp",
  "/images/livraria-lello.webp",
  "/images/palacio-da-bolsa.webp",
  "/images/serralves.webp",
  "/images/carmo-church.webp",
  "/images/capela-das-almas.webp",
  "/images/serra-do-pilar.webp",
  "/images/jardim-do-morro.webp",
  "/images/matosinhos-beach.webp",
  "/images/estadio-dragao.webp",
  "/images/ribeira-quays.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("/"))),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        }),
    ),
  );
});
