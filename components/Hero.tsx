import Link from "next/link";
import { getI18n } from "@/lib/locale";
import type { HomePage, Plan } from "@/lib/sanity/types";
import { btnOutline, btnWarm, cardSave } from "@/lib/ui";
import { ByCurrency } from "@/components/ByCurrency";
import { bestSellerId, toPlanCard } from "@/components/PricingSection";
import { HeroTitle } from "@/components/HeroText";
import { localSrcSet, localVariant } from "@/lib/local-images";

/** Paragraph, buttons and stats fade up one after another while the title types. */
const fadeUp = "motion-safe:animate-fade-up";
const delay = (k: number) => ({ animationDelay: `${400 + k * 150}ms` });

/** Plans highlighted in the hero, matched by their English slug, in display order. */
const HERO_PLANS = [
  { slug: "iptv-12-months", border: "bg-[linear-gradient(135deg,var(--color-primary-strong),var(--color-warm-2),var(--color-warm-5),var(--color-primary-strong))] shadow-glow-lg" },
  { slug: "iptv-1-month", border: "bg-gradient-cool shadow-glow" },
];

export async function Hero({ home, plans }: { home: HomePage; plans: Plan[] }) {
  const { locale, ui, tr, href } = await getI18n();
  const featuredId = bestSellerId(plans);
  const heroPlans = HERO_PLANS.flatMap(({ slug, border }) => {
    const plan = plans.find((p) => p.slug?.en === slug);
    return plan ? [{ ...toPlanCard(plan, locale, featuredId), border }] : [];
  });
  const title = tr(home?.title) || ui.hero.title;
  const desc = tr(home?.shortDescription) || ui.hero.desc;

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[calc(100svh-var(--nav-h))] items-center overflow-hidden py-12"
    >
      {/* Art direction: phones (<768px) get the portrait crop, larger screens the wide one.
          A <picture> lets the browser download only the image that matches. */}
      <picture>
        <source media="(max-width: 767px)" srcSet={localSrcSet("/hero-mobile.jpeg")} sizes="100vw" />
        <img
          src={localVariant("/hero.jpeg", 1376) ?? "/hero.jpeg"}
          srcSet={localSrcSet("/hero.jpeg")}
          sizes="100vw"
          alt={ui.alt.hero}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      </picture>
      {/* Light veil behind the text so dark text stays readable over the image. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-bg/95 via-bg/70 to-bg/10 max-md:bg-bg/75" />
      {/* Warm (generic) gradient wash and two soft glows; multiply keeps the photo visible on the right. */}
      <div className="absolute inset-0 -z-10 bg-gradient-warm opacity-60 mix-blend-multiply" />
      <div className="absolute top-[15%] -left-40 -z-10 size-[560px] rounded-full bg-warm-2/30 blur-[140px] max-md:size-[340px]" />
      <div className="absolute -right-32 -bottom-40 -z-10 size-[480px] rounded-full bg-warm-1/35 blur-[140px] max-md:hidden" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-surface to-transparent" />

      <div className="relative z-2 ml-[8%] max-w-[760px] px-8 max-md:ml-0 max-[480px]:px-[1.2rem]">
        <div
          style={delay(0)}
          className={`mb-[1.8rem] inline-flex items-center gap-2 rounded-full border border-accent/15 bg-tint px-4 py-[0.4rem] text-[0.82rem] font-semibold text-on-tint ${fadeUp}`}
        >
          <span className="size-[7px] animate-pulse-dot rounded-full bg-cool-5 shadow-[0_0_10px_var(--color-cool-5)]" />
          {ui.hero.badge}
        </div>

        <HeroTitle
          text={title}
          className="mb-[1.4rem] text-[clamp(1.7rem,7vw,2.2rem)] leading-[1.2] font-black drop-shadow-[0_2px_12px_var(--color-bg)] md:text-[clamp(2rem,5vw,3.6rem)]"
        />

        <p
          style={delay(1)}
          className={`mb-[2.4rem] max-w-[580px] text-[0.95rem] leading-[1.8] text-fg md:text-[1.08rem] ${fadeUp}`}
        >
          {desc}
        </p>

        {heroPlans.length > 0 && (
          <div style={delay(2)} className={`mb-8 grid max-w-[480px] grid-cols-2 gap-4 max-[360px]:grid-cols-1 ${fadeUp}`}>
            {heroPlans.map((plan) => (
              // The outer box is the moving colored border: its 3px padding stays visible around the card.
              <Link
                key={plan.id}
                href={plan.href}
                className={`relative flex rounded-2xl bg-size-[300%_300%] p-[3px] transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-ring active:scale-[0.98] motion-safe:animate-[rainbow-shift_3s_ease-in-out_infinite] ${plan.border}`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-warm px-3 py-0.5 text-[0.68rem] font-extrabold whitespace-nowrap text-on-warm uppercase">
                    {ui.plans.bestSeller}
                  </span>
                )}
                <span className="flex w-full flex-col items-center rounded-[13px] bg-card px-3 py-4 text-center">
                  <span className="text-[0.95rem] font-extrabold text-accent">{plan.title}</span>
                  <ByCurrency prices={plan.prices}>
                    {(p) => (
                      <>
                        <span className="bg-gradient-ink text-[1.7rem] leading-tight font-black text-gradient">{p.price}</span>
                        {p.oldPrice && (
                          <span className="text-[0.82rem] text-subtle">
                            <s>{p.oldPrice}</s>
                            <span className={cardSave}>
                              {ui.plans.save} {p.savePercent}%
                            </span>
                          </span>
                        )}
                      </>
                    )}
                  </ByCurrency>
                </span>
              </Link>
            ))}
          </div>
        )}

        <div style={delay(3)} className={`flex flex-wrap gap-4 max-[480px]:flex-col ${fadeUp}`}>
          <Link href={href("/#plans")} className={btnWarm}>
            🎬 {ui.explorePlans}
          </Link>
          <Link href={href("/contact")} className={btnOutline}>
            {ui.contactUs}
          </Link>
        </div>

        <div
          style={delay(4)}
          className={`mt-12 flex gap-10 border-t border-line pt-8 max-md:gap-6 max-[480px]:flex-wrap ${fadeUp}`}
        >
          {ui.hero.stats.map(([num, label]) => (
            <div className="text-center" key={label}>
              <span className="inline-block bg-gradient-ink text-[1.8rem] font-black text-gradient">{num}</span>
              <span className="block text-[0.8rem] font-medium text-subtle">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
