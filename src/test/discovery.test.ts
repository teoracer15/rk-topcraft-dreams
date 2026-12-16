import assert from "node:assert/strict";
import { test } from "node:test";
import { discoveryResponse } from "../lib/discovery";

test("crawler rules point to the public sitemap from preview", async () => {
  const response = discoveryResponse(new Request("https://preview.example/robots.txt"));
  assert.ok(response);
  assert.equal(await response.text(), "User-agent: *\nAllow: /\nSitemap: https://rktopcraft.com/sitemap.xml\n");
});

test("every sitemap entry uses the public domain regardless of request host", async () => {
  for (const origin of ["https://preview.example", "http://localhost:8080", "https://www.rktopcraft.com"]) {
    const response = discoveryResponse(new Request(origin + "/sitemap.xml"));
    assert.ok(response);
    const xml = await response.text();
    const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    assert.ok(locations.length > 0);
    for (const location of locations) {
      assert.ok(location);
      assert.equal(new URL(location).origin, "https://rktopcraft.com");
    }
  }
});