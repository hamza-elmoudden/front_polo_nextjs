import Link from "next/link";
import type { getI18n } from "@/lib/locale";
import { btnWarm, section } from "@/lib/ui";

/** "Free 24h trial" call to action: links to the contact form in trial mode (`/contact#trial`). */
export function FreeTrialSection({ ui, href }: Pick<Awaited<ReturnType<typeof getI18n>>, "ui" | "href">) {
  const t = ui.trial;

  return (
    <section id="free-trial" aria-labelledby="free-trial-title" className={`${section} relative isolate overflow-hidden bg-surface`}>
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[380px] w-[min(900px,100%)] -translate-1/2 rounded-full bg-gradient-warm opacity-25 blur-[120px]" />
      <div className="mx-auto max-w-[900px] rounded-[28px] border border-line bg-card/85 px-10 py-14 text-center shadow-glow backdrop-blur-sm max-[480px]:px-5 max-[480px]:py-10">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-on-tint uppercase">
          <span aria-hidden>🎁</span> {t.label}
        </span>
        <h2 id="free-trial-title" className="mb-4 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.2] font-extrabold text-accent">
          {t.title}
        </h2>
        <p className="mx-auto mb-8 max-w-[600px] text-base leading-[1.8] text-subtle">{t.sub}</p>
        <ul className="mb-10 flex flex-wrap justify-center gap-3">
          {t.perks.map((perk) => (
            <li key={perk} className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[0.9rem] font-semibold text-fg">
              <span aria-hidden className="text-highlight">✓</span> {perk}
            </li>
          ))}
        </ul>
        <Link href={href("/contact#trial")} className={btnWarm}>
          {t.cta} <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
