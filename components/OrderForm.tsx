"use client";

import { useActionState, useEffect } from "react";
import { createOrder, type FormState } from "@/app/actions";
import type { Dict, Locale } from "@/lib/i18n";
import type { PriceView } from "@/components/ByCurrency";
import { useCurrency } from "@/components/useCurrency";
import { PhoneField } from "@/components/PhoneField";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { btnOutline, btnPrimary, fieldInput, fieldLabel, formCard, formGrid, formMsgErr, formMsgOk, honeypot } from "@/lib/ui";

const initial: FormState & { whatsapp?: string } = { status: "idle", message: "" };

type Props = {
  planId: string;
  planTitle: string;
  prices: PriceView[];
  /** wa.me link without text: the message is appended here. */
  whatsappBase?: string | null;
  whatsappIcon?: string | null;
  locale: Locale;
  labels: Dict["order"];
  currencyLabel: string;
};

type OrderState = FormState & { whatsapp?: string };

export function OrderForm({ planId, planTitle, prices, whatsappBase, whatsappIcon, locale, labels, currencyLabel }: Props) {
  const ui = { order: labels };
  const [currency, chooseCurrency] = useCurrency(locale);
  // A plan missing the chosen currency is ordered in the one it has.
  const chosen = prices.find((p) => p.currency === currency) ?? prices[0];
  const summary = chosen ? `${planTitle} (${chosen.price})` : planTitle;
  /** Used before the form is sent. */
  const whatsappHref = whatsappBase && `${whatsappBase}?text=${encodeURIComponent(`${ui.order.title}: ${summary}`)}`;
  const [state, action, pending] = useActionState(async (prev: OrderState, form: FormData): Promise<OrderState> => {
    const result = await createOrder(prev, form);
    if (result.status !== "success" || !whatsappBase || form.get("website")) return result;
    // Pre-filled WhatsApp message with the order details the customer just entered.
    const text = [
      `${ui.order.title}: ${summary}`,
      `${ui.order.fullname}: ${String(form.get("fullname") ?? "").trim()}`,
      `${ui.order.email}: ${String(form.get("email") ?? "").trim()}`,
    ].join("\n");
    return { ...result, whatsapp: `${whatsappBase}?text=${encodeURIComponent(text)}` };
  }, initial);

  // Once the order is saved, take the customer to WhatsApp with the message ready to send.
  // Same-tab navigation: popup blockers stop window.open after an async action.
  useEffect(() => {
    if (state.whatsapp) window.location.assign(state.whatsapp);
  }, [state.whatsapp]);

  return (
    <div className={formCard}>
      <h2 className="mb-2 text-[1.4rem] font-extrabold text-accent">{ui.order.title}</h2>
      <p className="mb-6 text-[0.92rem] leading-[1.7] text-subtle">{ui.order.sub}</p>

      {state.status === "success" ? (
        <div className={formMsgOk} role="status">
          {state.message}
          {(state.whatsapp || whatsappHref) && (
            <>
              {" "}
              <a href={state.whatsapp || whatsappHref!} className="font-bold text-on-tint underline" target="_blank" rel="noopener noreferrer">
                {ui.order.whatsapp} →
              </a>
            </>
          )}
        </div>
      ) : (
        <form action={action} className={formGrid}>
          <input type="hidden" name="planId" value={planId} />
          <input type="hidden" name="locale" value={locale} />
          <div className={honeypot} aria-hidden>
            <label>
              Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div>
            <label className={fieldLabel} htmlFor="order-fullname">{ui.order.fullname} *</label>
            <input className={fieldInput} id="order-fullname" name="fullname" required autoComplete="name" maxLength={200} />
          </div>
          <PhoneField id="order-phone" label={ui.order.phone} codeLabel={ui.order.phoneCode} />
          <div>
            <label className={fieldLabel} htmlFor="order-email">{ui.order.email} *</label>
            <input className={fieldInput} id="order-email" name="email" type="email" required autoComplete="email" maxLength={200} />
          </div>

          {prices.length > 1 && (
            <fieldset>
              <legend className={fieldLabel}>{currencyLabel} *</legend>
              <div className="grid grid-cols-2 gap-3">
                {prices.map((p) => (
                  <label
                    key={p.currency}
                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-muted bg-card px-4 py-[0.8rem] text-[0.95rem] font-semibold text-fg transition duration-300 hover:border-accent has-checked:border-primary-strong has-checked:ring-3 has-checked:ring-ring"
                  >
                    <input
                      type="radio"
                      name="currency"
                      value={p.currency}
                      checked={chosen.currency === p.currency}
                      onChange={() => chooseCurrency(p.currency)}
                      className="accent-primary-strong"
                    />
                    {p.price}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {prices.length === 1 && <input type="hidden" name="currency" value={prices[0].currency} />}

          {state.status === "error" && (
            <p className={formMsgErr} role="alert">
              {state.message}
            </p>
          )}

          <button type="submit" className={btnPrimary} disabled={pending}>
            {pending ? ui.order.sending : ui.order.submit}
          </button>
          {whatsappHref && (
            <a href={whatsappHref} className={btnOutline} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon icon={whatsappIcon} className="size-5" /> {ui.order.whatsapp}
            </a>
          )}
        </form>
      )}
    </div>
  );
}
