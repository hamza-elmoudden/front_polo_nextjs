import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { ByCurrency } from "@/components/ByCurrency";
import { CountriesSection } from "@/components/CountriesSection";
import { JsonLd } from "@/components/JsonLd";
import { OrderForm } from "@/components/OrderForm";
import { PlanReviews } from "@/components/PlanReviews";
import { toPlanCard } from "@/components/PricingSection";
import { getContactInfo, getPlan } from "@/lib/data";
import { localePath, slugPaths } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { whatsappIconUrl } from "@/lib/sanity/image";
import { productNode } from "@/lib/jsonld";
import { getRoute, slugParams } from "@/lib/routes";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { backLink, cardOldPrice, cardPrice, cardSave, proseText, sectionLabel, sectionTitle, sectionTop } from "@/lib/ui";

// Each language prerenders its own slugs (plans have a `localeSlug`).
export async function generateStaticParams({ params }: { params: { lang: string } }) {
  return slugParams("plans", params.lang);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/plans/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [{ locale, tr }, plan, route] = await Promise.all([getI18n(), getPlan(slug), getRoute(`/plans/${slug}`)]);
  if (!plan) return {};
  return buildMetadata(plan.seo, {
    title: tr(plan.title),
    description: tr(plan.Shortdescription),
    path: slugPaths("/plans", plan.slug),
    locales: route?.locales,
    requestPath: `/plans/${slug}`,
  }, locale);
}

// `params` is URL data: with partialPrefetching it must be read inside
// <Suspense> so the route's App Shell stays shared across every plan link.
export default async function PlanPage({ params }: PageProps<"/[lang]/plans/[slug]">) {
  const { locale, ui, href } = await getI18n();
  return (
    <>
      <section className={sectionTop}>
        <Suspense fallback={<PlanSkeleton />}>
          <PlanDetails params={params} />
        </Suspense>
      </section>
      <CountriesSection locale={locale} ui={ui} href={href} />
    </>
  );
}

function PlanSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1100px] grid-cols-[1.1fr_1fr] items-start gap-12 max-lg:grid-cols-1" aria-busy="true">
      <div className="aspect-[16/10] animate-pulse rounded-[20px] border border-line bg-card" />
      <div className="h-[420px] animate-pulse rounded-[20px] border border-line bg-card" />
    </div>
  );
}

async function PlanDetails({ params }: Pick<PageProps<"/[lang]/plans/[slug]">, "params">) {
  const { slug } = await params;
  const [{ locale, ui, href }, plan, contact] = await Promise.all([getI18n(), getPlan(slug), getContactInfo()]);
  if (!plan) notFound();

  // The URL may carry another language's slug (an old link, or a hand-swapped
  // language prefix): send it to this language's slug.
  const path = slugPaths("/plans", plan.slug)[locale];
  if (path !== `/plans/${slug}`) permanentRedirect(localePath(locale, path));

  const card = toPlanCard(plan, locale);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...productNode(plan, locale) }} />
      <div className="mx-auto grid max-w-[1100px] grid-cols-[1.1fr_1fr] items-start gap-12 max-lg:grid-cols-1">
        <div>
          <Link href={href("/#plans")} className={backLink}>
            {ui.order.back}
          </Link>
          {card.imageUrl && (
            <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-[20px] border border-line bg-surface shadow-glow">
              <Image src={card.imageUrl} alt={card.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 560px" />
            </div>
          )}
          <span className={sectionLabel}>{ui.plans.label}</span>
          <h1 className={sectionTitle}>{card.title}</h1>
          <div className="mb-6 flex flex-wrap items-baseline gap-[0.8rem]">
            <ByCurrency prices={card.prices}>
              {(p) => (
                <>
                  <span className={`${cardPrice} !m-0 !text-[2.8rem]`}>{p.price}</span>
                  {p.oldPrice && (
                    <span className={cardOldPrice}>
                      <s className="opacity-80">{p.oldPrice}</s>
                      <span className={cardSave}>
                        {ui.plans.save} {p.savePercent}%
                      </span>
                    </span>
                  )}
                </>
              )}
            </ByCurrency>
          </div>
          {/* Full description only; the short one is for the plan cards (falls back if no description is set). */}
          {(card.description || card.shortDescription) && (
            <p className={proseText}>{card.description || card.shortDescription}</p>
          )}
        </div>

        <OrderForm planId={plan._id} planTitle={card.title} prices={card.prices} whatsappBase={whatsappLink(contact)} whatsappIcon={whatsappIconUrl(contact)} locale={locale} labels={ui.order} currencyLabel={ui.currency} />
      </div>
      <PlanReviews reviews={plan.reviews} locale={locale} labels={ui.reviews} />
    </>
  );
}
