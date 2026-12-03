import { createContext, useContext } from "react";

export type Language = "en" | "fr";

/** One piece of copy in every language the site offers. */
export type Localized = Record<Language, string>;

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  /** Picks the English or French wording for the current language. */
  t: (en: string, fr: string) => string;
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: (en) => en,
});

export const useLanguage = () => useContext(LanguageContext);
