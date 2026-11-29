"use client";

import { useActionState, useSyncExternalStore } from "react";
import { createSubmission, type FormState } from "@/app/actions";
import type { Dict, Locale } from "@/lib/i18n";
import { PhoneField } from "@/components/PhoneField";
import { btnPrimary, fieldInput, fieldLabel, formCard, formGrid, formMsgErr, formMsgOk, honeypot } from "@/lib/ui";

const initial: FormState = { status: "idle", message: "" };

/** `/contact#trial` (from the free-trial section) switches the form to a trial request. */
function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
const isTrialHash = () => window.location.hash === "#trial";
const noTrialOnServer = () => false;

export function ContactForm({ locale, labels, trial: trialLabels }: { locale: Locale; labels: Dict["contact"]; trial: Dict["trial"] }) {
  const ui = { contact: labels };
  const trial = useSyncExternalStore(subscribeHash, isTrialHash, noTrialOnServer);
  const [state, action, pending] = useActionState(createSubmission, initial);

  if (state.status === "success") {
    return (
      <div className={formCard}>
        <p className={formMsgOk} role="status">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <div id="trial" className={`${formCard} scroll-mt-[calc(var(--nav-h)+1.5rem)]`}>
      <h2 className="sr-only">{trial ? trialLabels.title : ui.contact.title}</h2>
      {/* Keyed so the subject's default value resets when trial mode toggles. */}
      <form key={trial ? "trial" : "contact"} action={action} className={formGrid}>
        {trial && (
          <p className={formMsgOk} role="note">
            <span aria-hidden>🎁</span> <strong>{trialLabels.title}</strong>
            <br />
            {trialLabels.note}
          </p>
        )}
        <input type="hidden" name="locale" value={locale} />
        <div className={honeypot} aria-hidden>
          <label>
            Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-fullname">{ui.contact.fullname} *</label>
          <input className={fieldInput} id="c-fullname" name="fullname" required autoComplete="name" maxLength={200} />
        </div>
        <PhoneField id="c-phone" label={trial ? trialLabels.phone : ui.contact.phone} codeLabel={ui.contact.phoneCode} />
        <div>
          <label className={fieldLabel} htmlFor="c-email">{ui.contact.email} *</label>
          <input className={fieldInput} id="c-email" name="email" type="email" required autoComplete="email" maxLength={200} />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-title">{ui.contact.subject} *</label>
          <input className={fieldInput} id="c-title" name="title" required maxLength={200} defaultValue={trial ? trialLabels.subject : undefined} />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-description">{ui.contact.message}</label>
          <textarea className={`${fieldInput} min-h-35 resize-y`} id="c-description" name="description" maxLength={5000} />
        </div>

        {state.status === "error" && (
          <p className={formMsgErr} role="alert">
            {state.message}
          </p>
        )}

        <button type="submit" className={btnPrimary} disabled={pending}>
          {pending ? ui.contact.sending : ui.contact.submit}
        </button>
      </form>
    </div>
  );
}
