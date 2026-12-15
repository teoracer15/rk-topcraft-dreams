// Run after the production build. Requests stay inside the local Nitro handler.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import app from "../.output/server/index.mjs";

const origin = process.env.VITE_SITE_URL
  ? new URL(process.env.VITE_SITE_URL).origin
  : "https://rk.example";
const languages = ["en", "es", "de", "ru"];
const url = (lang, path) => origin + (lang === "en" ? path || "/" : "/" + lang + path);

async function get(path, status = 200) {
  const response = await app.fetch(new Request(origin + path), {}, { waitUntil() {} });
  assert.equal(response.status, status, path);
  if (status === 200) assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/i);
  return response.text();
}

const robots = await get("/robots.txt");
assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
assert.doesNotMatch(robots, /^Disallow:\s*\/$/im);
const sitemap = await get("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, href]) => href);
const projects = [...(await get("/projects")).matchAll(/href="(\/projects\/[a-z0-9-]+)"/g)].map(
  ([, path]) => path,
);
const paths = ["", "/projects", ...new Set(projects)];
assert.ok(paths.length >= 7);
assert.equal(urls.length, paths.length * languages.length);
assert.equal(new Set(urls).size, urls.length);
for (const path of paths) {
  const descriptions = new Set();
  for (const lang of languages) {
    const canonical = url(lang, path);
    assert.ok(urls.includes(canonical), canonical);
    const html = await get(new URL(canonical).pathname);
    const head = html.split("</head>")[0];
    assert.ok(head.includes('<html lang="' + lang + '"'), canonical);
    assert.ok(head.includes('<link rel="canonical" href="' + canonical + '"'), canonical);
    assert.equal(head.match(/rel="canonical"/g)?.length, 1);
    assert.doesNotMatch(head, /noindex/i);
    assert.match(head, /<title>[^<]+RK Topcraft|<title>RK Topcraft/);
    const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(description, canonical);
    descriptions.add(description);
    for (const alternate of [...languages, "x-default"]) {
      const expected = url(alternate === "x-default" ? "en" : alternate, path);
      assert.ok(
        head
          .toLowerCase()
          .includes('hreflang="' + alternate + '" href="' + expected.toLowerCase() + '"'),
        canonical,
      );
    }
    assert.match(html, /<h1[ >]/);
    assert.equal(html.match(/<main[ >]/g)?.length, 1, canonical);
    if (path.startsWith("/projects/")) {
      assert.match(html, /href="#project-content"/);
      assert.match(html, /<main id="project-content" aria-labelledby="project-title"/);
      assert.match(html, /<h1 id="project-title"/);
    }
    const imagePath = "/share/" + (path.split("/").pop() || "home") + ".jpg";
    assert.ok(head.includes('property="og:image" content="' + origin + imagePath + '"'), canonical);
    assert.ok(
      head.includes('name="twitter:image" content="' + origin + imagePath + '"'),
      canonical,
    );
    assert.match(head, /property="og:image:alt" content="[^"]+"/);
    assert.equal(
      readFileSync(new URL("../.output/public" + imagePath, import.meta.url)).readUInt16BE(0),
      0xffd8,
    );
    for (const doc of ["notice", "privacy", "cookies"]) {
      const legalPath = url(lang, "/legal/" + doc).slice(origin.length);
      assert.ok(html.includes('href="' + legalPath + '"'), canonical + " → " + legalPath);
    }
    assert.doesNotMatch(
      html,
      /fonts\.(googleapis|gstatic)\.com|1,400,000|€|Laura Martínez|Michael Weber|Javier Rodríguez|Licence No\. B75276881/,
    );
    if (!path) {
      const data = JSON.parse(
        head.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? "null",
      );
      assert.equal(data?.name, "RK Topcraft");
      assert.equal(data.legalName, "RK TOPCRAFT S.L.");
      assert.equal(data.taxID, "B75276881");
      assert.equal(data.url, origin + "/");
      assert.ok(data.telephone && data.email);
      assert.ok(html.includes('href="' + url(lang, "/projects").slice(origin.length) + '"'));
    }
    if (path === "/projects") {
      for (const detail of new Set(projects))
        assert.ok(html.includes('href="' + url(lang, detail).slice(origin.length) + '"'));
    }
  }
  assert.equal(descriptions.size, languages.length, path);
}
for (const lang of languages) {
  for (const doc of ["notice", "privacy", "cookies"]) {
    const path = url(lang, "/legal/" + doc).slice(origin.length);
    const html = await get(path);
    assert.ok(html.includes('<html lang="' + lang + '"'), path);
    assert.match(html, /<meta name="robots" content="noindex, follow"/);
    assert.match(html, /NIF B75276881/);
    const address = html.match(/<address\b[^>]*>([\s\S]*?)<\/address>/)?.[1] ?? "";
    assert.match(address, /Edificio San José, 3ª Planta, Calle Real, 66/);
    assert.match(address, /29680 Estepona \(Málaga\)/);
    assert.doesNotMatch(html, /Guadalmina Baja|29670 Marbella/);
    assert.match(html, /mailto:rktopcraft@gmail\.com/);
    assert.ok(!urls.includes(origin + path));
    if (doc === "privacy") assert.match(html, /https:\/\/www.aepd.es\//);
  }
}
for (const path of [
  "/legal/other",
  "/fr/legal/privacy",
  "/fr",
  "/es/projects/nonexistent",
  "/projects/nonexistent",
  "/es/not-a-page",
]) {
  const html = await get(path, 404);
  assert.doesNotMatch(html, /rel="canonical"/);
}
console.log(
  "Passed",
  urls.length,
  "server-rendered URLs, 12 legal pages, language links, metadata, organization details, sitemap, robots and missing pages.",
);
