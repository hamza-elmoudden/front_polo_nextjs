import type { Metadata } from "next";
import { HREFLANG, LOCALE_PREFIX, LOCALES, OG_LOCALE, localePath, preferredLocale, t, xDefaultLocale, type Locale } from "./i18n";
import { siteUrl } from "./sanity/env";
import { hasImage, urlFor } from "./sanity/image";
import type { Seo } from "./sanity/types";
import { SITE_NAME } from "./site";

/**
 * `path` is the locale-less app path, e.g. "/plans", or one path per language for
 * documents with a localized slug (see `slugPaths()`).
 * `locales` lists the languages that have their own content (default: both). A page viewed in
 * a language it lacks only shows fallback text, so it canonicalizes to a language that has it.
 * `requestPath` is the locale-less path actually requested, when it can differ from `path`.
 */
type Fallback = {
  title?: string;
  description?: string;
  path: string | Record<Locale, string>;
  locales?: readonly Locale[];
  requestPath?: string;
  noIndex?: boolean;
};

/**
 * Resolves the editor-written `seo.canonicalUrl` for one language. Editors enter
 * locale-less paths ("/about"), which would point at a redirect, so same-site URLs
 * without a language prefix get the page's language added. External URLs are kept.
 */
export function resolveCanonical(raw: string | null | undefined, locale: Locale): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  let url: URL;
  try {
    url = new URL(value, siteUrl);
  } catch {
    return undefined;
  }
  if (url.origin !== new URL(siteUrl).origin) return url.href;
  const path = url.pathname.replace(/\/$/, "") || "/";
  const localized = LOCALE_PREFIX.test(path) ? path : localePath(locale, path);
  return `${siteUrl}${localized}${url.search}`;
}

/**
 * The languages that may appear in hreflang (HTML and XML sitemap alike): indexable
 * and their own canonical. Pointing hreflang at any other URL contradicts its canonical.
 */
export function indexableLocales(
  url: (locale: Locale) => string,
  locales: readonly Locale[],
  doc: { noIndex?: boolean; canonicalUrl?: string | null } | null | undefined,
): Locale[] {
  if (doc?.noIndex) return [];
  return locales.filter((l) => {
    const canonical = resolveCanonical(doc?.canonicalUrl, l);
    return !canonical || canonical === url(l);
  });
}

/** Splits comma- or line-separated keyword text; older documents already store a list. */
function toKeywords(value: string | string[] | null | undefined): string[] {
  const list = typeof value === "string" ? value.split(/[,\n]/) : (value ?? []);
  return list.map((k) => k.trim()).filter(Boolean);
}

/** SEO keywords in `locale`, falling back to the first language that has any (the oldest documents store one plain list). */
function keywordsFor(keywords: NonNullable<Seo>["keywords"], locale: Locale) {
  if (!keywords) return undefined;
  if (Array.isArray(keywords)) return keywords;
  return [locale, ...LOCALES].map((l) => toKeywords(keywords[l])).find((k) => k.length);
}

/** Maps a Sanity `seo` object onto Next metadata, with page-level fallbacks. */
export function buildMetadata(seo: Seo | undefined, fallback: Fallback, locale: Locale): Metadata {
  const tr = (f: Parameters<typeof t>[0]) => t(f, locale);
  const title = tr(seo?.metaTitle) || fallback.title || SITE_NAME;
  const description = tr(seo?.metaDescription) || fallback.description || undefined;
  const available = fallback.locales?.length ? fallback.locales : LOCALES;
  const pathFor = (l: Locale) => (typeof fallback.path === "string" ? fallback.path : fallback.path[l]);
  const url = (l: Locale) => `${siteUrl}${localePath(l, pathFor(l))}`;
  const canonicalLocale = available.includes(locale) ? locale : preferredLocale(available);
  const canonical = resolveCanonical(seo?.canonicalUrl, canonicalLocale) || url(canonicalLocale);
  const noIndex = Boolean(seo?.noIndex || fallback.noIndex);
  const hreflangLocales = noIndex ? [] : indexableLocales(url, available, seo);
  // Only a page that is in its own hreflang set may carry one: it needs a self-reference
  // that agrees with its canonical.
  const requested = fallback.requestPath ?? pathFor(locale);
  const languages: Record<string, string> | undefined =
    hreflangLocales.includes(locale) && requested === pathFor(locale)
      ? {
          ...Object.fromEntries(hreflangLocales.map((l) => [HREFLANG[l], url(l)])),
          "x-default": url(xDefaultLocale(hreflangLocales)),
        }
      : undefined;
  const ogImage = hasImage(seo?.ogImage)
    ? urlFor(seo.ogImage).width(1200).height(630).fit("crop").url()
    : undefined;

  return {
    // An editor-written metaTitle is used verbatim; fallbacks get the "| SITE_NAME" template.
    title: tr(seo?.metaTitle) ? { absolute: title } : title,
    description,
    keywords: keywordsFor(seo?.keywords, locale),
    alternates: { canonical, languages },
    // `fallback.noIndex` pages stay out of the index but their links are followed.
    robots: noIndex ? { index: false, follow: !seo?.noIndex } : { index: true, follow: true },
    openGraph: {
      title: tr(seo?.ogTitle) || title,
      description: tr(seo?.ogDescription) || description,
      url: canonical,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: available.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      // Next's openGraph types have no "product"; product pages fall back to "website".
      type: seo?.ogType === "article" ? "article" : "website",
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
    },
  };
}
