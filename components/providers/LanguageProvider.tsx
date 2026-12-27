"use client";

import React, { createContext, useContext, useMemo } from "react";
import { usePathname } from "next/navigation";
import { PortfolioData, portfolioDataId, getPortfolioData } from "@/data/portfolio-data";
import { getLanguagePaths, type Language } from "@/lib/site";

export type { Language };

interface LanguageContextType {
  lang: Language;
  /** URL of the current page in each language. */
  languagePaths: Record<Language, string>;
  t: PortfolioData;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "id",
  languagePaths: { id: "/", en: "/en" },
  t: portfolioDataId,
});

/** The language is fixed by the URL, so every version can be indexed on its own. */
export const LanguageProvider: React.FC<{ lang: Language; children: React.ReactNode }> = ({
  lang,
  children,
}) => {
  const pathname = usePathname();
  const value = useMemo(
    () => ({ lang, languagePaths: getLanguagePaths(pathname ?? "/"), t: getPortfolioData(lang) }),
    [lang, pathname]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
