import { useId } from "react";
import type { Locale } from "@/lib/i18n";

/**
 * Inline SVG flag of the country each language targets (LOCALE_COUNTRY).
 * SVG instead of emoji flags, which Windows renders as two letters.
 */
export function Flag({ locale, className = "" }: { locale: Locale; className?: string }) {
  const id = useId().replace(/[^\w-]/g, "");
  const box = `inline-block shrink-0 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgb(0_0_0/0.12)] ${className}`;

  switch (locale) {
    case "pl":
      return (
        <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" className={box} aria-hidden="true">
          <rect width="30" height="10" fill="#fff" />
          <rect y="10" width="30" height="10" fill="#DC143C" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" className={box} aria-hidden="true">
          <rect width="30" height="6.67" fill="#000" />
          <rect y="6.67" width="30" height="6.67" fill="#DD0000" />
          <rect y="13.33" width="30" height="6.67" fill="#FFCE00" />
        </svg>
      );
    case "tr":
      return (
        <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" className={box} aria-hidden="true">
          <rect width="30" height="20" fill="#E30A17" />
          <circle cx="10.5" cy="10" r="5" fill="#fff" />
          <circle cx="11.75" cy="10" r="4" fill="#E30A17" />
          <polygon
            fill="#fff"
            points="14,10 15.73,9.44 15.73,7.62 16.8,9.09 18.52,8.53 17.45,10 18.52,11.47 16.8,10.91 15.73,12.38 15.73,10.56"
          />
        </svg>
      );
    case "en":
      return (
        <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className={box} aria-hidden="true">
          <clipPath id={`${id}t`}>
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      );
  }
}
