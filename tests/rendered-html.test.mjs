import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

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

test("server-renders the SpecTrace product intelligence workspace", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>SpecTrace AI — Evidence-first product intelligence<\/title>/i);
  assert.match(html, /Every attribute\./);
  assert.match(html, /Evidence attached\./);
  assert.match(html, /Enrich &amp; validate product/);
  assert.match(html, /AXM-100L-4/);
  assert.match(html, /Source conflict blocks safe publishing/);
  assert.match(html, /A product data compiler—not a black box\./);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
});

test("keeps explainability and export paths in the interactive source", async () => {
  const [page, css, layout] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /resolveConflict/);
  assert.match(page, /downloadText/);
  assert.match(page, /Synchronous speed/);
  assert.match(page, /Manufacturer datasheet/);
  assert.match(page, /Commerce copy/);
  assert.match(page, /JSON output/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(layout, /SpecTrace AI/);
});
