import { createContext, useContext } from "react";
import translations from "@/data/translations.json";

import { languages, localePrefix, type Lang } from "./locales";
export { languages, type Lang };
const dictionary: Record<string, string[]> = translations;
export const Language = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function translate(lang: Lang, text: string) {
  const position = languages.indexOf(lang) - 1;
  return position < 0 ? text : (dictionary[text]?.[position] ?? text);
}

export function useLanguage() {
  const state = useContext(Language);
  return {
    ...state,
    locale: localePrefix(state.lang),
    t: (text: string) => translate(state.lang, text),
  };
}
