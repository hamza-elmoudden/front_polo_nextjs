"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { CURRENCY_STORAGE_PREFIX, LOCALE_CURRENCY, isCurrency, type Currency } from "@/lib/currency";
import type { Locale } from "@/lib/i18n";

const root = () => document.documentElement;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["data-currency"] });
  return () => mo.disconnect();
}

function saved(locale: Locale) {
  try {
    const value = localStorage.getItem(CURRENCY_STORAGE_PREFIX + locale);
    return isCurrency(value) ? value : null;
  } catch {
    return null;
  }
}

function choose(locale: Locale, currency: Currency) {
  root().setAttribute("data-currency", currency);
  try {
    localStorage.setItem(CURRENCY_STORAGE_PREFIX + locale, currency);
  } catch {
    // Storage blocked (private mode): the choice lasts for this page view only.
  }
}

/** The currency the visitor sees in this language, shared by every switch and price on the page. */
export function useCurrency(locale: Locale) {
  const currency = useSyncExternalStore(
    subscribe,
    () => {
      const value = root().getAttribute("data-currency");
      return isCurrency(value) ? value : LOCALE_CURRENCY[locale];
    },
    () => LOCALE_CURRENCY[locale],
  );

  // On a language change: that language's saved choice, or else its default currency.
  useLayoutEffect(() => {
    const value = saved(locale);
    if (value) root().setAttribute("data-currency", value);
    else root().removeAttribute("data-currency");
  }, [locale]);

  return [currency, (next: Currency) => choose(locale, next)] as const;
}
