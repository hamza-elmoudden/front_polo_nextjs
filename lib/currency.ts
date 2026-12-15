import type { Locale } from "./i18n";

export const CURRENCIES = ["PLN", "EUR"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const CURRENCY_SYMBOLS: Record<Currency, string> = { PLN: "zł", EUR: "€" };

/**
 * Shown until the visitor chooses. The `eur:` variant in app/globals.css applies the same rule
 * (euro on every language but Polish), so keep the two in step.
 */
export const LOCALE_CURRENCY: Record<Locale, Currency> = { pl: "PLN", en: "EUR", de: "EUR", tr: "EUR" };

export function isCurrency(value: unknown): value is Currency {
  return (CURRENCIES as readonly unknown[]).includes(value);
}

/**
 * localStorage key prefix for the visitor's choice (components/useCurrency.ts). It is saved per
 * language ("currency-pl"), so picking a language always starts in that language's currency.
 */
export const CURRENCY_STORAGE_PREFIX = "currency-";

/** Runs in <head> before the first paint, so a saved choice never flashes the other price. */
export const currencyScript = `(function(){try{var c=localStorage.getItem("${CURRENCY_STORAGE_PREFIX}"+document.documentElement.lang.slice(0,2));if(c==="PLN"||c==="EUR")document.documentElement.setAttribute("data-currency",c)}catch(e){}})()`;
