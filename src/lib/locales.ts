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

// Publish one canonical URL per language, including on the Lovable alias.
export function siteOrigin(requestOrigin: string) {
  const configured = import.meta.env.VITE_SITE_URL?.trim();
  if (configured) return new URL(configured).origin;
  const host = new URL(requestOrigin).hostname;
  return ["rktopcraft.com", "www.rktopcraft.com", "topcraft-costa-dreams.lovable.app"].includes(
    host,
  )
    ? "https://rktopcraft.com"
    : requestOrigin;
}
