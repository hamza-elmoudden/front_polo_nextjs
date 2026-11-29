"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HREFLANG, LOCALES, switchLocalePath, type Locale } from "@/lib/i18n";
import type { NavItem } from "@/lib/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const navCta =
  "inline-block rounded-full bg-gradient-warm bg-size-[200%_100%] bg-left text-on-warm shadow-glow-warm transition-all duration-300 hover:scale-[1.04] hover:bg-position-[100%_0] focus-visible:ring-4 focus-visible:ring-ring active:scale-[0.98]";

type Props = {
  items: NavItem[];
  locale: Locale;
  homeHref: string;
  ctaHref: string;
  ctaLabel: string;
  menuLabel: string;
  languageLabel: string;
  themeLabel: string;
};

function LanguageSwitch({
  locale,
  pathname,
  label,
  mobile = false,
}: {
  locale: Locale;
  pathname: string;
  label: string;
  mobile?: boolean;
}) {
  return (
    <div
      className="inline-flex rounded-full border border-line bg-surface/70 p-[3px]"
      role="group"
      aria-label={label}
    >
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={switchLocalePath(pathname, l)}
          className={`rounded-full font-bold tracking-[0.04em] text-subtle transition-colors duration-300 hover:text-accent aria-[current=true]:bg-primary-strong aria-[current=true]:text-on-primary ${
            mobile ? "px-[0.9rem] py-[0.35rem] text-[0.85rem]" : "px-[0.7rem] py-[0.3rem] text-[0.78rem]"
          }`}
          hrefLang={HREFLANG[l]}
          lang={HREFLANG[l]}
          aria-current={l === locale ? "true" : undefined}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

export function Navbar({ items, locale, homeHref, ctaHref, ctaLabel, menuLabel, languageLabel, themeLabel }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) =>
    href === homeHref ? pathname === homeHref : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-100">
      <nav
        className={`relative z-100 flex h-[calc(var(--nav-h)+env(safe-area-inset-top,0px))] items-center justify-between border-b px-8 pt-[env(safe-area-inset-top,0px)] backdrop-blur-lg transition duration-300 after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-gradient-warm after:transition-opacity after:duration-300 max-md:px-[1.2rem] ${
          scrolled || open
            ? "border-transparent bg-bg/92 shadow-soft after:opacity-100"
            : "border-line bg-bg/60 after:opacity-0"
        }`}
      >
        <Logo href={homeHref} />

        <div className="max-md:hidden">
          <ul className="flex items-center gap-8">
            {items.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  className="relative py-2 text-[0.95rem] font-medium text-fg/80 transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-300 hover:text-accent hover:after:scale-x-100 aria-[current=page]:text-accent aria-[current=page]:after:scale-x-100"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4 max-md:hidden">
          <ThemeToggle label={themeLabel} />
          <LanguageSwitch locale={locale} pathname={pathname} label={languageLabel} />
          <Link href={ctaHref} className={`${navCta} px-[1.4rem] py-2 font-bold`}>
            {ctaLabel}
          </Link>
        </div>

        <div className="hidden items-center gap-3 max-md:flex">
        <ThemeToggle label={themeLabel} />
        <LanguageSwitch locale={locale} pathname={pathname} label={languageLabel} mobile />
        <button
          type="button"
          className="group flex cursor-pointer flex-col gap-[5px] border-0 bg-transparent p-1"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 rounded-xs bg-fg transition duration-300 group-aria-expanded:translate-y-[7px] group-aria-expanded:rotate-45 group-aria-expanded:bg-primary" />
          <span className="block h-0.5 w-6 rounded-xs bg-fg transition duration-300 group-aria-expanded:opacity-0" />
          <span className="block h-0.5 w-6 rounded-xs bg-fg transition duration-300 group-aria-expanded:-translate-y-[7px] group-aria-expanded:-rotate-45 group-aria-expanded:bg-cool-5" />
        </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full z-99 flex-col gap-4 border-b border-line bg-bg/98 px-8 py-6 backdrop-blur-xl md:hidden ${
          open ? "flex" : "hidden"
        }`}
      >
        {items.map((item) => (
          <Link
            key={item.href + item.label}
            href={item.href}
            className="border-b border-line py-2 text-[1.05rem] font-medium text-fg transition-colors duration-300 hover:text-primary-strong active:text-primary-strong aria-[current=page]:border-primary/40 aria-[current=page]:text-primary-strong"
            aria-current={isActive(item.href) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href={ctaHref}
          className={`${navCta} mt-2 self-start px-[1.8rem] py-[0.7rem] text-[1.05rem] font-bold`}
          onClick={() => setOpen(false)}>
          {ctaLabel}
        </Link>
      </div>
    </header>
  );
}
