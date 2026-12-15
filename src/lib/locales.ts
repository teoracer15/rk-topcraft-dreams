export const languages = ["en", "es", "de", "ru"] as const;
export type Lang = (typeof languages)[number];

// The original, unprefixed English URLs remain permanent.
export function localePrefix(lang: Lang) {
  return lang === "en" ? undefined : lang;
}

export function localeFromPath(pathname: string): Lang {
  const segment = pathname.split("/")[1];
  return languages.find((lang) => lang === segment) ?? "en";
}

export function localizedPath(lang: Lang, path: string) {
  if (lang === "en") return path;
  return "/" + lang + (path === "/" ? "" : path);
}

// When a primary domain is confirmed it can be pinned with VITE_SITE_URL.
// Until then use the actual origin, never an assumed company domain.
export function siteOrigin(requestOrigin: string) {
  const configured = import.meta.env.VITE_SITE_URL?.trim();
  return configured ? new URL(configured).origin : requestOrigin;
}
