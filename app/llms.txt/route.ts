import { DEFAULT_LOCALE, LOCALES, LOCALE_NATIVE_NAME, getDict, t, type Locale } from "@/lib/i18n";
import { absoluteUrl, getRouteIndex, type RouteEntry } from "@/lib/routes";
import { siteUrl } from "@/lib/sanity/env";
import { SITE_NAME, planPrices } from "@/lib/site";

// llms.txt (https://llmstxt.org): a Markdown index of the public pages for LLM crawlers.
// URLs come from lib/routes.ts, so it follows the XML sitemap's indexing rules.
const SECTION_TITLE = { pages: "Pages", plans: "Plans", blog: "Blog" } as const;

function link(entry: RouteEntry, locale: Locale) {
  const dict = getDict(locale);
  const label = entry.title
    ? t(entry.title, locale).trim()
    : entry.pageKey === "policy"
      ? dict.footer.policy
      : entry.pageKey
        ? dict.nav[entry.pageKey as keyof typeof dict.nav]
        : entry.paths[locale];
  const prices = planPrices(entry, locale).map((p) => `${p.price} ${p.currency}`).join(" / ");
  const price = prices ? `: ${prices}` : "";
  return `- [${label}](${absoluteUrl(locale, entry.paths[locale])})${price}`;
}

export async function GET() {
  const entries = (await getRouteIndex()).filter((e) => e.pageKey !== "sitemap");
  const order = [DEFAULT_LOCALE, ...LOCALES.filter((l) => l !== DEFAULT_LOCALE)];

  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> IPTV subscription service for the Polish market, available in ${LOCALES.map((l) => LOCALE_NATIVE_NAME[l]).join(", ")}. Digital subscriptions only: nothing is shipped.`,
    "",
    `Main language: ${LOCALE_NATIVE_NAME[DEFAULT_LOCALE]}. Full sitemap: ${siteUrl}/sitemap.xml`,
  ];

  for (const locale of order) {
    lines.push("", `## ${LOCALE_NATIVE_NAME[locale]}`);
    for (const section of ["pages", "plans", "blog"] as const) {
      const items = entries.filter((e) => e.section === section && e.indexed.includes(locale));
      if (!items.length) continue;
      lines.push("", `### ${SECTION_TITLE[section]}`, ...items.map((e) => link(e, locale)));
    }
  }

  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
