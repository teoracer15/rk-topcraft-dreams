import type { ReactNode } from "react";
import { useLocation, useNavigate, useParams } from "@tanstack/react-router";
import { Language, languages, useLanguage, type Lang } from "@/lib/language";
import { localeFromPath, localePrefix } from "@/lib/locales";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const { slug, document: legalPage } = useParams({ strict: false });
  const navigate = useNavigate();
  const lang = localeFromPath(pathname);
  function setLang(next: Lang) {
    if (lang === next) return;
    const params = { lang: localePrefix(next) };
    const keep = {
      search: true,
      hash: true,
      resetScroll: false,
      hashScrollIntoView: false,
    } as const;
    if (legalPage) {
      void navigate({
        ...keep,
        to: "/{-$lang}/legal/$document",
        params: { ...params, document: legalPage },
      });
    } else if (slug) {
      void navigate({ ...keep, to: "/{-$lang}/projects/$slug", params: { ...params, slug } });
    } else {
      void navigate({
        ...keep,
        to: /\/projects\/?$/.test(pathname) ? "/{-$lang}/projects" : "/{-$lang}",
        params,
      });
    }
  }
  return <Language.Provider value={{ lang, setLang }}>{children}</Language.Provider>;
}

export function LanguageMenu() {
  const { lang, setLang, t } = useLanguage();
  return (
    <select
      aria-label={t("Language")}
      value={lang}
      onChange={(e) => setLang(e.target.value as Lang)}
      className="min-h-11 w-14 bg-transparent text-xs uppercase text-ink"
    >
      {languages.map((code) => (
        <option key={code} value={code}>
          {code.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
