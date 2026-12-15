import type { ReactNode } from "react";
import type { Currency } from "@/lib/currency";

/** One plan price, formatted. */
export type PriceView = { currency: Currency; price: string; oldPrice?: string; savePercent?: number };

const VISIBLE: Record<Currency, string> = { PLN: "contents eur:hidden", EUR: "hidden eur:contents" };

/**
 * Renders every currency and lets CSS show the chosen one, so prerendered pages need no
 * JavaScript to be right. A plan with a single price always shows it.
 */
export function ByCurrency({ prices, children }: { prices: PriceView[]; children: (price: PriceView) => ReactNode }) {
  if (prices.length < 2) return children(prices[0] ?? { currency: "PLN", price: "—" });
  return prices.map((p) => (
    <span key={p.currency} className={VISIBLE[p.currency]}>
      {children(p)}
    </span>
  ));
}
