import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import sharp from "sharp";
import { guides } from "../data/guides.ts";
import { places } from "../data/places.ts";
import { validateResponsiveImages } from "./generate-responsive-images.mjs";

const root = process.cwd();
const canonicalOrigin = "https://porto.neonblack.dk";
const responsiveImageManifest = JSON.parse(
  fs.readFileSync(path.join(root, "data", "responsive-images.json"), "utf8"),
);

function socialImageFor(image) {
  if (!image) return "/og.png";
  const key = image.replace(/^\/+/, "").replace(/^images\//, "");
  const candidates = responsiveImageManifest.images?.[key]?.candidates || [];
  return candidates.at(-1)?.src || image;
}

const escapeHtml = (value = "") =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function pageShell({
  title,
  description,
  canonicalPath,
  prefix,
  markup,
  image = "/og.png",
  home = false,
  noIndex = false,
}) {
  const canonical = `${canonicalOrigin}${canonicalPath}`;
  const socialImage = image.startsWith("http") ? image : `${canonicalOrigin}${image}`;
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#164f6b" />
    <meta name="description" content="${escapeHtml(description)}" />
${noIndex ? '    <meta name="robots" content="noindex" />\n' : ""}\
    <link rel="canonical" href="${canonical}" />
    <link rel="manifest" href="${prefix}manifest.webmanifest" />
    <link rel="icon" type="image/png" href="${prefix}favicon.png" />
    <link rel="apple-touch-icon" href="${prefix}icons/apple-touch-icon.png" />
    <link rel="stylesheet" href="${prefix}assets/app.css" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Porto Field Notes" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${socialImage}" />
    <meta property="og:url" content="${canonical}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${socialImage}" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body>
    <div id="root">${markup}</div>
    <noscript>Porto Field Notes needs JavaScript for filtering and saved places; the field-note content remains available in each page.</noscript>
    <script defer src="${prefix}assets/app.js"></script>
${home ? `    <script defer src="${prefix}assets/vendor-ogl-1.0.11.js" data-porto-depth="framework"></script>\n    <script defer src="${prefix}assets/porto-depth.js" data-porto-depth="experience"></script>\n` : ""}\
  </body>
</html>
`;
}

async function generateIcons() {
  const output = path.join(root, "icons");
  fs.mkdirSync(output, { recursive: true });
  const background = { r: 242, g: 234, b: 219, alpha: 1 };
  for (const size of [192, 512]) {
    await sharp(path.join(root, "favicon.png"))
      .resize(size, size, { fit: "contain", background })
      .png()
      .toFile(path.join(output, `icon-${size}.png`));
  }
  await sharp(path.join(root, "favicon.png"))
    .resize(180, 180, { fit: "contain", background })
    .png()
    .toFile(path.join(output, "apple-touch-icon.png"));
}

function writeManifest() {
  const manifest = {
    name: "Porto Field Notes",
    short_name: "Porto Notes",
    description: "An independent Porto city companion for places, neighborhoods and practical routes.",
    start_url: "/",
    display: "standalone",
    background_color: "#f2eadb",
    theme_color: "#164f6b",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
  fs.writeFileSync(path.join(root, "manifest.webmanifest"), `${JSON.stringify(manifest, null, 2)}\n`);
}

function writeServiceWorker() {
  const app = fs.readFileSync(path.join(root, "assets/app.js"));
  const css = fs.readFileSync(path.join(root, "assets/app.css"));
  const version = crypto.createHash("sha256").update(app).update(css).digest("hex").slice(0, 10);
  const mediaVersion = crypto
    .createHash("sha256")
    .update(responsiveImageManifest.pipelineHash)
    .update(JSON.stringify(Object.fromEntries(
      Object.entries(responsiveImageManifest.images).map(([filename, entry]) => [
        filename,
        { sourceHash: entry.sourceHash, candidates: entry.candidates },
      ]),
    )))
    .digest("hex")
    .slice(0, 10);
  const worker = `const APP_VERSION = "${version}";
const MEDIA_VERSION = "${mediaVersion}";
const CACHE = "porto-field-notes-${version}";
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
`;
  fs.writeFileSync(path.join(root, "sw.js"), worker);
}

async function main() {
  await validateResponsiveImages();
  await generateIcons();

  for (const obsoleteMap of ["app.js.map", "app.css.map"]) {
    fs.rmSync(path.join(root, "assets", obsoleteMap), { force: true });
  }

  await build({
    entryPoints: [path.join(root, "static-src/main.tsx")],
    bundle: true,
    minify: true,
    outfile: path.join(root, "assets/app.js"),
    define: { "process.env.NODE_ENV": '"production"' },
    loader: { ".css": "css" },
  });

  fs.mkdirSync(path.join(root, ".build"), { recursive: true });
  const renderBundle = path.join(root, ".build/render.mjs");
  await build({
    entryPoints: [path.join(root, "static-src/render.tsx")],
    bundle: true,
    platform: "node",
    format: "esm",
    packages: "external",
    outfile: renderBundle,
    define: { "process.env.NODE_ENV": '"production"' },
  });
  const { renderRoute } = await import(`${pathToFileURL(renderBundle).href}?v=${Date.now()}`);

  const homeDescription = `${places.length} carefully chosen places, eight neighborhoods and ${guides.length} routes—edited for the hours between the landmarks.`;
  fs.writeFileSync(
    path.join(root, "index.html"),
    pageShell({
      title: "Porto Field Notes — An independent city companion",
      description: homeDescription,
      canonicalPath: "/",
      prefix: "",
      markup: renderRoute("/", ""),
      home: true,
    }),
  );

  fs.mkdirSync(path.join(root, "about"), { recursive: true });
  fs.writeFileSync(
    path.join(root, "about/index.html"),
    pageShell({
      title: "About & methodology — Porto Field Notes",
      description: "How Porto Field Notes selects, verifies and credits its independent city recommendations.",
      canonicalPath: "/about/",
      prefix: "../",
      markup: renderRoute("/about", "../"),
    }),
  );

  for (const item of places) {
    const directory = path.join(root, "places", item.slug);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(
      path.join(directory, "index.html"),
      pageShell({
        title: `${item.name} — Porto Field Notes`,
        description: item.summary,
        canonicalPath: `/places/${item.slug}/`,
        prefix: "../../",
        markup: renderRoute(`/places/${item.slug}`, "../../"),
        image: socialImageFor(item.image),
      }),
    );
  }

  fs.writeFileSync(
    path.join(root, "404.html"),
    pageShell({
      title: "Place not found — Porto Field Notes",
      description: "Return to Porto Field Notes and continue from a known landmark.",
      canonicalPath: "/404.html",
      prefix: "",
      markup: renderRoute("/404", ""),
      noIndex: true,
    }),
  );

  const urls = ["/", "/about/", ...places.map((item) => `/places/${item.slug}/`)];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((pathname) => `  <url><loc>${canonicalOrigin}${pathname}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${canonicalOrigin}/sitemap.xml\n`);
  writeManifest();
  writeServiceWorker();
  console.log(`Built ${places.length + 3} prerendered pages with shared assets.`);
}

await main();
