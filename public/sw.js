const CACHE_PREFIX = "tct-grand-tour";
const CACHE_VERSION = "p2-preview-1";
const STATIC_CACHE = `${CACHE_PREFIX}-static-${CACHE_VERSION}`;
const PAGE_CACHE = `${CACHE_PREFIX}-pages-${CACHE_VERSION}`;

const CORE_ASSETS = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/apple-touch-icon.png",
  "/pwa-192.png",
  "/pwa-512.png",
  "/pwa-maskable-512.png",
  "/fonts/tct-sans.woff2",
  "/fonts/tct-serif.woff2",
  "/paper-grain.png",
  "/topo-lines.png",
  "/taiwan-route-app.png",
  "/route-d1.png",
  "/route-d2.png",
  "/route-d3.png",
  "/route-d4.png",
  "/og.png",
  "/TCT-4D-guide.pdf",
  "/Grand-Tour-TCT-4D.kmz",
];

async function putIfSuccessful(cache, request) {
  const response = await fetch(request, { cache: "reload" });
  if (response.ok) await cache.put(request, response.clone());
  return response;
}

async function cacheApplicationShell() {
  const cache = await caches.open(STATIC_CACHE);
  await Promise.allSettled(CORE_ASSETS.map((url) => putIfSuccessful(cache, url)));

  const rootResponse = await cache.match("/");
  if (!rootResponse) return;
  const html = await rootResponse.text();
  const linkedAssets = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((url) => url.startsWith("/_next/") || url.startsWith("/assets/"));
  await Promise.allSettled([...new Set(linkedAssets)].map((url) => putIfSuccessful(cache, url)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(cacheApplicationShell());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && ![STATIC_CACHE, PAGE_CACHE].includes(key)).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          if (response.ok) {
            const cache = await caches.open(PAGE_CACHE);
            await cache.put("/", response.clone());
          }
          return response;
        })
        .catch(async () => (await caches.match("/")) || (await caches.match("/offline.html"))),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then(async (response) => {
        if (response.ok && ["script", "style", "font", "image"].includes(request.destination)) {
          const cache = await caches.open(STATIC_CACHE);
          await cache.put(request, response.clone());
        }
        return response;
      });
    }),
  );
});
