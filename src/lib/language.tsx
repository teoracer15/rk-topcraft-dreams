import { createContext, useContext } from "react";
import translations from "@/data/translations.json";

export const languages = ["en", "es", "de", "ru"] as const;
export type Lang = (typeof languages)[number];
const dictionary: Record<string, string[]> = translations;
export const Language = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function useLanguage() {
  const state = useContext(Language);
  const position = languages.indexOf(state.lang) - 1;
  function t(text: string) {
    return position < 0 ? text : (dictionary[text]?.[position] ?? text);
  }
  return { ...state, t };
}
