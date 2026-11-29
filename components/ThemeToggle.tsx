"use client";

import { useEffect, useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme";

type Theme = "light" | "dark";

const root = () => document.documentElement;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

const getTheme = (): Theme => (root().getAttribute("data-theme") === "dark" ? "dark" : "light");

function applyTheme(theme: Theme, persist: boolean) {
  root().setAttribute("data-theme", theme);
  if (!persist) return;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage blocked (private mode): the choice lasts for this page view only.
  }
}

/** Light/dark switch. The icon swaps through the `dark:` variant, so server HTML is always right. */
export function ThemeToggle({ label, className = "" }: { label: string; className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme);

  // With no saved choice, keep following the OS setting while the page is open.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {}
      if (saved !== "light" && saved !== "dark") applyTheme(mq.matches ? "dark" : "light", false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={theme === "dark"}
      onClick={() => applyTheme(theme === "dark" ? "light" : "dark", true)}
      className={`grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface/70 text-primary-strong transition-all duration-300 hover:scale-105 hover:border-primary hover:text-accent focus-visible:ring-4 focus-visible:ring-ring active:scale-95 ${className}`}
    >
      {/* Moon in light mode, sun in dark mode */}
      <svg viewBox="0 0 24 24" aria-hidden className="size-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] dark:hidden">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden className="hidden size-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] dark:block">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
