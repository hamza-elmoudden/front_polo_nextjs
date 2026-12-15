// JSON-LD builders following the shapes in schema_query/schema.js.txt.
import { HREFLANG, LOCALES, LOCALE_COUNTRY, localePath, slugPaths, t, type Locale } from "./i18n";
import { siteUrl } from "./sanity/env";
import { hasImage, urlFor } from "./sanity/image";
import { averageStars, ratedReviews } from "./reviews";
import type { ContactInfo, FaqPage, Plan } from "./sanity/types";
import { SITE_NAME, planPrices, whatsappLink } from "./site";

export const ORG_ID = `${siteUrl}/#organization`;
export const WEBSITE_ID = `${siteUrl}/#website`;
/** Square brand mark (public/logo.png), used as the Organization logo in search results. */
export const LOGO_URL = `${siteUrl}/logo.png`;

export function organizationNode(contact: ContactInfo, locale: Locale, description?: string) {
  const sameAs = [contact?.facebook, whatsappLink(contact)].filter(Boolean);
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: siteUrl,
    logo: { "@type": "ImageObject", "@id": `${siteUrl}/#logo`, url: LOGO_URL, width: 512, height: 512, caption: SITE_NAME },
    image: { "@id": `${siteUrl}/#logo` },
    description: description || undefined,
    email: contact?.email || undefined,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${siteUrl}${localePath(locale, "/contact")}`,
      telephone: contact?.whatsapp || undefined,
      email: contact?.email || undefined,
    },
    sameAs: sameAs.length ? sameAs : undefined,
    areaServed: LOCALES.map((l) => countryNode(l)),
    knowsLanguage: LOCALES.map((l) => HREFLANG[l]),
  };
}

/** The country a language version targets, as a schema.org Country. */
function countryNode(locale: Locale) {
  const { code, name } = LOCALE_COUNTRY[locale];
  return { "@type": "Country", name, identifier: code };
}

export function websiteNode(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteUrl,
    name: SITE_NAME,
    inLanguage: HREFLANG[locale],
    publisher: { "@id": ORG_ID },
  };
}

/**
 * A plan as a Product (digital subscription: no shipping markup). Ratings come only from the
 * Studio's `review` documents, which are loaded on the plan page, where they are also visible.
 */
export function productNode(plan: Plan, locale: Locale) {
  const url = `${siteUrl}${localePath(locale, slugPaths("/plans", plan.slug)[locale])}`;
  // One offer, in the currency the page shows first.
  const [main] = planPrices(plan, locale);
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    url,
    name: t(plan.title, locale),
    description: t(plan.Shortdescription, locale) || t(plan.description, locale),
    image: hasImage(plan.image) ? [urlFor(plan.image).width(1200).url()] : undefined,
    sku: plan._id,
    brand: { "@type": "Brand", name: SITE_NAME },
    category: "IPTV Subscription",
    offers: main && {
      "@type": "Offer",
      url,
      price: main.price.toFixed(2),
      priceCurrency: main.currency,
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
      eligibleRegion: LOCALES.map((l) => countryNode(l)),
      hasMerchantReturnPolicy: returnPolicyNode(locale),
    },
    ...reviewNodes(plan),
  };
}

function reviewNodes({ reviews }: Plan) {
  const rated = ratedReviews(reviews);
  if (!rated.length) return {};
  return {
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: averageStars(rated).toFixed(1),
      reviewCount: rated.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: rated.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.fullname },
      datePublished: r._createdAt,
      reviewBody: r.description,
      reviewRating: { "@type": "Rating", ratingValue: r.stars, bestRating: 5, worstRating: 1 },
    })),
  };
}

/** Country the return policy applies to. */
const MARKET_COUNTRY = "PL";
/** Refund window in days; keep in sync with the policy page text in lib/i18n.ts. */
export const REFUND_DAYS = 6;

function returnPolicyNode(locale: Locale) {
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: MARKET_COUNTRY,
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: REFUND_DAYS,
    // No returnMethod: delivery is digital (code + credentials by email), so the customer
    // keeps the product and none of the valid values (ReturnByMail/InStore/AtKiosk) apply.
    returnFees: "https://schema.org/FreeReturn",
    refundType: "https://schema.org/FullRefund",
    merchantReturnLink: `${siteUrl}${localePath(locale, "/policy")}`,
  };
}

export function faqNode(faq: FaqPage, path: string, name: string, locale: Locale) {
  const url = `${siteUrl}${localePath(locale, path)}`;
  return {
    "@type": "FAQPage",
    "@id": `${url}#webpage`,
    url,
    name,
    inLanguage: HREFLANG[locale],
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: (faq?.questions ?? []).map((item) => ({
      "@type": "Question",
      name: t(item.question, locale),
      acceptedAnswer: { "@type": "Answer", text: t(item.answer, locale) },
    })),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
