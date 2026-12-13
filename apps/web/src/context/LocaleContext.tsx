import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Locale, LocalizedText } from "@portifolio/shared";

interface LocaleContextValue {
  locale: Locale;
  /** seleciona o texto conforme o idioma atual */
  t: (value: LocalizedText) => string;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "pt",
  t: (v) => v.pt,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() =>
    navigator.language.startsWith("pt") ? "pt" : "en",
  );

  useEffect(() => {
    let cancelled = false;
    // mesma deteccao do site antigo (scripts/main.js): ipwho.is -> BR = pt
    fetch("https://ipwho.is/")
      .then((r) => r.json())
      .then((data: { success?: boolean; country_code?: string }) => {
        if (!cancelled && data.success) setLocale(data.country_code === "BR" ? "pt" : "en");
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  const value: LocaleContextValue = {
    locale,
    t: (v) => v[locale],
  };
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
