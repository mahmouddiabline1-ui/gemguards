"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { translations, type Lang, type Translations } from "@/lib/translations";

interface LanguageCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: Translations;
  isRTL: boolean;
  headingClass: string;
}

const LanguageContext = createContext<LanguageCtx>({
  lang: "ar",
  setLang: () => {},
  tr: translations.ar as unknown as Translations,
  isRTL: true,
  headingClass: "font-arabic-heading",
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ar");
  const isRTL = lang === "ar";
  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        tr: translations[lang] as unknown as Translations,
        isRTL,
        headingClass: isRTL ? "font-arabic-heading" : "font-heading",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
