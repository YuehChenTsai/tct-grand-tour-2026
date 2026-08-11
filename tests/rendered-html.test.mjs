import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the mobile trip companion", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>四天縱走旅程夥伴｜TCT 切地瓜<\/title>/i);
  assert.match(html, /從最南/);
  assert.match(html, /鵝鑾鼻/);
  assert.match(html, /富貴角/);
  assert.match(html, /約 777/);
  assert.match(html, /taiwan-route-app\.png/);
  assert.match(html, /公路局/);
  assert.match(html, /1968/);
  assert.match(html, /氣象署天氣/);
});

test("keeps complete route, safety and source data in the application", async () => {
  const [page, companion, data, css, pwa, manifestText, serviceWorker, offlinePage] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/TripCompanion.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/tripData.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/PwaSupport.tsx", import.meta.url), "utf8"),
    readFile(new URL("../public/manifest.webmanifest", import.meta.url), "utf8"),
    readFile(new URL("../public/sw.js", import.meta.url), "utf8"),
    readFile(new URL("../public/offline.html", import.meta.url), "utf8"),
    access(new URL("public/taiwan-route-app.png", projectRoot)),
    access(new URL("public/route-d1.png", projectRoot)),
    access(new URL("public/route-d4.png", projectRoot)),
    access(new URL("public/TCT-4D-guide.pdf", projectRoot)),
    access(new URL("public/Grand-Tour-TCT-4D.kmz", projectRoot)),
    access(new URL("public/fonts/tct-sans.woff2", projectRoot)),
    access(new URL("public/fonts/tct-serif.woff2", projectRoot)),
    access(new URL("public/apple-touch-icon.png", projectRoot)),
    access(new URL("public/pwa-192.png", projectRoot)),
    access(new URL("public/pwa-512.png", projectRoot)),
    access(new URL("public/pwa-maskable-512.png", projectRoot)),
  ]);

  assert.match(page, /<TripCompanion \/>/);
  assert.match(companion, /localStorage/);
  assert.match(companion, /bottom-nav/);
  assert.match(companion, /TCT-4D-guide\.pdf/);
  assert.match(companion, /Grand-Tour-TCT-4D\.kmz/);
  assert.match(companion, /PDF 資料覆蓋表/);
  assert.match(companion, /4 \/ 4 頁・100%/);
  assert.match(companion, /計畫資料/);
  assert.match(companion, /即時資料入口/);
  assert.match(data, /https:\/\/168\.thb\.gov\.tw\//);
  assert.match(data, /https:\/\/1968\.freeway\.gov\.tw\//);
  assert.match(data, /https:\/\/www\.cwa\.gov\.tw\//);
  assert.match(data, /楓港派出所/);
  assert.match(data, /塔塔加排雲登山服務中心/);
  assert.match(data, /pdfKm: 296/);
  assert.match(data, /markdownKm: 210/);
  assert.match(data, /time: "18:00",\s+title: "埔里市區・晚餐"/);
  assert.match(data, /lodging: "那瑪夏／甲仙民宿"/);
  assert.match(data, /lodging: "清境農場民宿"/);
  assert.match(data, /lodging: "宜蘭三星鄉民宿"/);
  assert.match(data, /lodging: "溫暖的家"/);
  assert.equal((data.match(/page: [1-4]/g) ?? []).length, 4);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@font-face/);
  assert.match(css, /"TCT Serif"/);
  assert.match(css, /padding-bottom: calc\(112px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(pwa, /serviceWorker/);
  assert.match(pwa, /beforeinstallprompt/);
  assert.match(pwa, /目前離線/);
  assert.match(pwa, /加入主畫面/);

  const manifest = JSON.parse(manifestText);
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "/");
  assert.ok(manifest.icons.some((icon) => icon.sizes === "192x192"));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "512x512" && icon.purpose === "maskable"));

  assert.match(serviceWorker, /TCT-4D-guide\.pdf/);
  assert.match(serviceWorker, /Grand-Tour-TCT-4D\.kmz/);
  assert.match(serviceWorker, /route-d1\.png/);
  assert.match(serviceWorker, /route-d4\.png/);
  assert.match(serviceWorker, /SKIP_WAITING/);
  assert.doesNotMatch(serviceWorker, /168\.thb\.gov\.tw|1968\.freeway\.gov\.tw|cwa\.gov\.tw/);
  assert.match(offlinePage, /公路局、1968、氣象署與 Google Maps 需要網路連線/);
});
