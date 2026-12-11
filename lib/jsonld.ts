// JSON-LD builders following the shapes in schema_query/schema.js.txt.
import { HREFLANG, LOCALES, LOCALE_COUNTRY, getDict, localePath, slugPaths, t, type Locale } from "./i18n";
import { siteUrl } from "./sanity/env";
import { hasImage, urlFor } from "./sanity/image";
import type { ContactInfo, FaqPage, Plan } from "./sanity/types";
import { SITE_NAME, currencyCode, whatsappLink } from "./site";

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

/** A plan is a digital subscription: a Service, so there is no shipping or physical-goods markup. */
export function serviceNode(plan: Plan, locale: Locale) {
  const url = `${siteUrl}${localePath(locale, slugPaths("/plans", plan.slug)[locale])}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: t(plan.title, locale),
    description: t(plan.Shortdescription, locale) || t(plan.description, locale),
    image: hasImage(plan.image) ? [urlFor(plan.image).width(1200).url()] : undefined,
    brand: { "@type": "Brand", name: SITE_NAME },
    provider: { "@id": ORG_ID },
    serviceType: "IPTV Subscription",
    category: "IPTV Subscription",
    areaServed: LOCALES.map((l) => countryNode(l)),
    availableChannel: deliveryChannelNode(url, locale),
    offers: {
      "@type": "Offer",
      url,
      price: plan.price != null ? plan.price.toFixed(2) : undefined,
      priceCurrency: currencyCode(plan.currency),
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
      eligibleRegion: LOCALES.map((l) => countryNode(l)),
      hasMerchantReturnPolicy: returnPolicyNode(locale),
    },
  };
}

/** How the subscription is delivered, in the same words as the delivery section of the policy page. */
function deliveryChannelNode(serviceUrl: string, locale: Locale) {
  const [name, description] = getDict(locale).policy.sections[0];
  // The heading starts with an emoji, which doesn't belong in structured data.
  return { "@type": "ServiceChannel", name: name.replace(/^[^\p{L}]+/u, ""), description, serviceUrl };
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
