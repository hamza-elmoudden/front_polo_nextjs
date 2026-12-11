import Link from "next/link";
import { HREFLANG } from "@/lib/i18n";
import type { getI18n } from "@/lib/locale";
import { btnWarm, section, sectionHeadCenter, sectionLabel, sectionSubCenter, sectionTitle } from "@/lib/ui";

/** Popular choices (ISO 3166-1 alpha-2). Only examples: the section says any other country can be requested. */
const COUNTRY_CODES = ["PL", "GB", "DE", "TR", "US", "CA", "FR", "IT", "ES", "NL", "BE", "SE", "PT", "BR", "MX", "MA"];

/** "Choose your country": tells visitors they are not limited to the site's languages or the listed countries. */
export function CountriesSection({ locale, ui, href }: Pick<Awaited<ReturnType<typeof getI18n>>, "locale" | "ui" | "href">) {
  const t = ui.countryChoice;
  const names = new Intl.DisplayNames(HREFLANG[locale], { type: "region" });

  return (
    <section id="countries" aria-labelledby="countries-title" className={`${section} bg-surface`}>
      <div className={`${sectionHeadCenter} mx-auto max-w-[760px]`}>
        <span className={sectionLabel}>{t.label}</span>
        <h2 id="countries-title" className={sectionTitle}>
          {t.title}
        </h2>
        <p className={sectionSubCenter}>{t.sub}</p>
      </div>

      <ul className="mx-auto mb-10 flex max-w-[900px] flex-wrap justify-center gap-3">
        {COUNTRY_CODES.map((code) => (
          <li key={code} className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-[0.9rem] font-semibold text-fg">
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, nothing to optimize */}
            <img
              src={`/flags/${code.toLowerCase()}.svg`}
              alt=""
              width={24}
              height={16}
              loading="lazy"
              className="h-4 w-6 shrink-0 rounded-[3px] shadow-[0_0_0_1px_rgb(0_0_0/0.12)]"
            />
            {names.of(code)}
          </li>
        ))}
        <li className="flex items-center rounded-full border border-dashed border-primary/60 px-4 py-2 text-[0.9rem] font-bold text-primary-strong">
          {t.more}
        </li>
      </ul>

      <div className="text-center">
        <Link href={href("/contact")} className={btnWarm}>
          {t.cta} <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
