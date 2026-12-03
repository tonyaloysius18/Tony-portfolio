import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "./language";

const STORAGE_KEY = "portfolio:language";

function storedLanguage(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "fr" ? "fr" : "en";
  } catch {
    // Storage can be blocked; the site then simply opens in English.
    return "en";
  }
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(storedLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // The choice just is not remembered.
    }
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: (en: string, fr: string) => (lang === "fr" ? fr : en) }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
