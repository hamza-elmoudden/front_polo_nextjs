import { altText, getDict, localePath, slugPaths, t, type Locale } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { hasImage, urlFor } from "@/lib/sanity/image";
import type { Plan, PlanSection } from "@/lib/sanity/types";
import { formatPrice, planPrices } from "@/lib/site";
import { emptyNote, section as sectionPadding, sectionHeadCenter, sectionLabel, sectionSubCenter, sectionTitle } from "@/lib/ui";
import { EagleBackground } from "./EagleBackground";
import { PlanSlider } from "./PlanSlider";
import { PlanCard, type PlanCardData } from "./PlanCard";

type Props = {
  plans: Plan[];
  section: PlanSection;
  /** Inner pages render their own <h1>, so the section header can be hidden. */
  showHeader?: boolean;
  /** Show the animated eagle background (home and about pages). */
  eagles?: boolean;
};

export function toPlanCard(plan: Plan, locale: Locale, featuredId?: string): PlanCardData {
  const prices = planPrices(plan, locale).map(({ currency, price, oldPrice }) => {
    const save = oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : undefined;
    return {
      currency,
      price: formatPrice(price, currency),
      oldPrice: save ? formatPrice(oldPrice!, currency) : undefined,
      savePercent: save,
    };
  });
  const title = t(plan.title, locale);
  return {
    id: plan._id,
    href: localePath(locale, slugPaths("/plans", plan.slug)[locale]),
    title,
    shortDescription: t(plan.Shortdescription, locale),
    description: t(plan.description, locale),
    prices,
    imageAlt: altText(getDict(locale).alt.plan, title),
    imageUrl: hasImage(plan.image) ? urlFor(plan.image).width(640).height(400).fit("crop").url() : undefined,
    salesCount: plan.salesCount,
    featured: plan._id === featuredId,
  };
}

/** The best-selling plan gets the "featured" treatment from the design. */
export function bestSellerId(plans: Plan[]) {
  const top = plans.reduce<Plan | undefined>(
    (best, p) => ((p.salesCount ?? 0) > (best?.salesCount ?? 0) ? p : best),
    undefined,
  );
  return top?._id;
}

export async function PricingSection({ plans, section, showHeader = true, eagles = false }: Props) {
  const { locale, ui, tr } = await getI18n();
  const featuredId = bestSellerId(plans);
  const labels = {
    bestSeller: ui.plans.bestSeller,
    sold: ui.plans.sold,
    save: ui.plans.save,
    showDetails: ui.plans.showDetails,
    hideDetails: ui.plans.hideDetails,
    oneTime: ui.plans.oneTime,
    cta: ui.subscribeNow,
  };

  return (
    <section id="plans" className={`${sectionPadding} max-md:px-3! relative isolate scroll-mt-20 overflow-hidden bg-bg`}>
      {/* Ambient glows: warm pink top-left, cool periwinkle bottom-right. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute top-[10%] -left-[10%] size-[520px] rounded-full bg-warm-2/20 blur-[140px] max-md:size-[320px]" />
        <div className="absolute -right-[10%] bottom-0 size-[520px] rounded-full bg-cool-1/20 blur-[140px] max-md:size-[320px]" />
      </div>
      {eagles && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <EagleBackground />
        </div>
      )}
      {showHeader ? (
        <div className={sectionHeadCenter}>
          <span className={sectionLabel}>{ui.plans.label}</span>
          <h2 className={sectionTitle}>{tr(section?.title) || ui.plans.title}</h2>
          <p className={sectionSubCenter}>{tr(section?.shorttext) || ui.plans.sub}</p>
        </div>
      ) : (
        <h2 className="sr-only">{tr(section?.title) || ui.plans.title}</h2>
      )}

      {plans.length ? (
        <PlanSlider prev={ui.plans.prev} next={ui.plans.next}>
          {plans.map((plan) => (
            <div key={plan._id} className="w-[360px] shrink-0 snap-center max-md:w-full">
              <PlanCard plan={toPlanCard(plan, locale, featuredId)} labels={labels} />
            </div>
          ))}
        </PlanSlider>
      ) : (
        <p className={emptyNote}>{ui.plans.empty}</p>
      )}
    </section>
  );
}
