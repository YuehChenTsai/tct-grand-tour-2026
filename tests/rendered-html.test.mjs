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
  const [page, companion, data, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/TripCompanion.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/tripData.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    access(new URL("public/taiwan-route-app.png", projectRoot)),
    access(new URL("public/route-d1.png", projectRoot)),
    access(new URL("public/route-d4.png", projectRoot)),
  ]);

  assert.match(page, /<TripCompanion \/>/);
  assert.match(companion, /localStorage/);
  assert.match(companion, /bottom-nav/);
  assert.match(companion, /TCT-4D-guide\.pdf/);
  assert.match(companion, /Grand-Tour-TCT-4D\.kmz/);
  assert.match(data, /https:\/\/168\.thb\.gov\.tw\//);
  assert.match(data, /https:\/\/1968\.freeway\.gov\.tw\//);
  assert.match(data, /https:\/\/www\.cwa\.gov\.tw\//);
  assert.match(data, /楓港派出所/);
  assert.match(data, /塔塔加排雲登山服務中心/);
  assert.match(data, /pdfKm: 296/);
  assert.match(data, /markdownKm: 210/);
  assert.match(css, /prefers-reduced-motion/);
  assert.doesNotMatch(companion + css, /serviceWorker|beforeinstallprompt|manifest\.webmanifest/i);
});
