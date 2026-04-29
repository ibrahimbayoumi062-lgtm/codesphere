"use client";

import { useState, useCallback } from "react";
import { translations } from "@/data/translations";
import type { Locale } from "@/types";

type Translations = (typeof translations)["en"];

function getNestedValue(obj: Translations, path: string): string {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const saved = localStorage.getItem("codesphere-locale") as Locale;
  if (saved && saved in translations) return saved;
  return "en";
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("codesphere-locale", newLocale);
    document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLocale;
  }, []);

  const t = useCallback(
    (key: string): string => {
      const dict = translations[locale] as Translations;
      return getNestedValue(dict, key);
    },
    [locale]
  );

  const getLocalized = useCallback(
    (en: string, ar: string, de: string): string => {
      if (locale === "ar" && ar) return ar;
      if (locale === "de" && de) return de;
      return en;
    },
    [locale]
  );

  return { locale, setLocale, t, getLocalized, isRtl: locale === "ar" };
}
