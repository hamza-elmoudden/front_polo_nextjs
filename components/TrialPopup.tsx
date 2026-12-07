"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { btnWarm } from "@/lib/ui";

const STORAGE_KEY = "trial-popup-dismissed";
/** Once closed, the card stays hidden for this long. */
const HIDE_FOR_MS = 24 * 60 * 60 * 1000;
/** Delay before the card appears, so it doesn't cover the page while it loads. */
const SHOW_AFTER_MS = 2500;

function recentlyDismissed() {
  try {
    const at = Number(localStorage.getItem(STORAGE_KEY));
    return at > 0 && Date.now() - at < HIDE_FOR_MS;
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Private mode / storage disabled: the card just shows again next visit.
  }
}

/**
 * "Free 24h trial" card shown shortly after a visitor opens the site.
 * Closing it (or clicking the CTA) hides it for a day. Not shown on the contact page,
 * which already holds the trial form.
 */
export function TrialPopup({ labels, ctaHref }: { labels: Dict["trial"]; ctaHref: string }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (/\/contact\/?$/.test(window.location.pathname) || recentlyDismissed()) return;
    const timer = setTimeout(() => setOpen(true), SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      rememberDismissal();
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    rememberDismissal();
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
      <div aria-hidden onClick={dismiss} className="absolute inset-0 animate-fade-in bg-bg/60 backdrop-blur-sm [animation-duration:0.3s]" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="trial-popup-title"
        className="relative w-full max-w-[460px] animate-fade-up overflow-hidden rounded-[28px] border border-line bg-card px-8 pt-10 pb-8 text-center shadow-glow-lg max-[480px]:px-5"
      >
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-full bg-gradient-warm opacity-30 blur-[70px]" />
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label={labels.close}
          title={labels.close}
          className="absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full text-subtle transition-colors duration-300 hover:bg-surface hover:text-fg focus-visible:ring-4 focus-visible:ring-ring"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="relative">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-on-tint uppercase">
            <span aria-hidden>🎁</span> {labels.label}
          </span>
          <h2 id="trial-popup-title" className="mb-3 text-[clamp(1.5rem,5vw,2rem)] leading-[1.2] font-extrabold text-accent">
            {labels.title}
          </h2>
          <p className="mb-6 text-[0.95rem] leading-[1.7] text-subtle">{labels.sub}</p>
          <ul className="mb-7 grid gap-2 text-left">
            {labels.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-[0.9rem] font-semibold text-fg">
                <span aria-hidden className="text-highlight">✓</span> {perk}
              </li>
            ))}
          </ul>
          <Link href={ctaHref} onClick={dismiss} className={`${btnWarm} w-full`}>
            {labels.cta} <span aria-hidden>→</span>
          </Link>
          <button
            type="button"
            onClick={dismiss}
            className="mt-3 cursor-pointer text-[0.85rem] font-semibold text-subtle underline-offset-4 hover:text-fg hover:underline"
          >
            {labels.later}
          </button>
        </div>
      </div>
    </div>
  );
}
