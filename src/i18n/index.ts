import en from "./en.json";
import ta from "./ta.json";
import type { Locale } from "@/data/products";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  // REVIEW_TAMIL: ta.json contains draft Tamil strings marked with `_needsReview: true`
  ta: ta as unknown as Dictionary,
};

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "ta";
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export const LOCALES: Locale[] = ["en", "ta"];
