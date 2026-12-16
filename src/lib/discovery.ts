import { PROJECTS } from "@/data/current-projects";
import { languages, localizedPath } from "./locales";

const paths = ["/", "/projects", ...PROJECTS.map(({ slug }) => "/projects/" + slug)];

export function discoveryResponse(request: Request) {
  const url = new URL(request.url);
  if (!["/sitemap.xml", "/robots.txt"].includes(url.pathname)) return;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  // Discovery always advertises the public domain, even when checked in preview.
  const origin = "https://rktopcraft.com";
  const robots = url.pathname === "/robots.txt";
  const lines = robots
    ? ["User-agent: *", "Allow: /", "Sitemap: " + origin + "/sitemap.xml"]
    : [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...paths.flatMap((path) =>
          languages.map((lang) => {
            const loc = new URL(localizedPath(lang, path), origin).href.replaceAll("&", "&amp;");
            return "  <url><loc>" + loc + "</loc></url>";
          }),
        ),
        "</urlset>",
      ];
  return new Response(request.method === "HEAD" ? null : lines.join("\n") + "\n", {
    headers: {
      "Content-Type": (robots ? "text/plain" : "application/xml") + "; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
