import { useEffect, useState, type ReactNode } from "react";
import { Language, languages, useLanguage, type Lang } from "@/lib/language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, change] = useState<Lang>("en");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("rk-language");
      const preferred = languages.find((code) => code === saved);
      if (preferred) change(preferred);
    } catch {
      /* Storage is optional in embedded previews. */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  function setLang(next: Lang) {
    change(next);
    try {
      localStorage.setItem("rk-language", next);
    } catch {
      /* Use session state. */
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
