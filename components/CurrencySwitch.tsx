"use client";

import { CURRENCIES, CURRENCY_SYMBOLS } from "@/lib/currency";
import type { Locale } from "@/lib/i18n";
import { useCurrency } from "./useCurrency";

/** zł / € buttons in the navbar. */
export function CurrencySwitch({ locale, label }: { locale: Locale; label: string }) {
  const [currency, choose] = useCurrency(locale);

  return (
    <div role="group" aria-label={label} className="flex shrink-0 rounded-full border border-line bg-surface/70 p-0.5">
      {CURRENCIES.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={currency === c}
          onClick={() => choose(c)}
          className="min-w-8 cursor-pointer rounded-full px-2 py-1 text-[0.8rem] font-bold text-fg transition-colors duration-200 hover:text-accent focus-visible:ring-4 focus-visible:ring-ring aria-pressed:bg-primary-strong aria-pressed:text-on-primary"
        >
          {CURRENCY_SYMBOLS[c]}
        </button>
      ))}
    </div>
  );
}
