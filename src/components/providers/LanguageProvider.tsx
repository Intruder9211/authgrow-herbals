"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type SiteLanguage = "en" | "hi";

interface LanguageContextValue {
  lang: SiteLanguage;
  setLang: (lang: SiteLanguage) => void;
  toggleLang: () => void;
  t: (en: string, hi: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: (en) => en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SiteLanguage>("en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: SiteLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem("authgrow_lang", next);
      document.documentElement.lang = next === "hi" ? "hi" : "en";
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "hi" : "en");
  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
