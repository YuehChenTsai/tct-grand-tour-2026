import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the TCT trip companion", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>TCT 切地瓜｜四日縱走旅程夥伴<\/title>/i);
  assert.match(html, /鵝鑾鼻/);
  assert.match(html, /富貴角/);
  assert.match(html, /約 777/);
  assert.match(html, /taiwan-route\.png/);
  assert.match(html, /Google Maps/);
});

test("keeps the geographic route asset and mobile navigation in source", async () => {
  const [page, companion, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/TripCompanion.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    access(new URL("public/taiwan-route.png", projectRoot)),
  ]);

  assert.match(page, /<TripCompanion \/>/);
  assert.match(companion, /taiwan-route\.png/);
  assert.match(companion, /bottom-nav/);
  assert.match(companion, /localStorage/);
  assert.doesNotMatch(css, /linear-gradient|radial-gradient/i);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /prefers-color-scheme: dark/);
});
