import type { Metadata } from "next";
import Link from "next/link";
import { InfoSections } from "@/components/InfoSections";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { WaveDivider } from "@/components/WaveDivider";
import { getInfoSections } from "@/lib/data";
import { HREFLANG, localePath } from "@/lib/i18n";
import { ORG_ID, WEBSITE_ID } from "@/lib/jsonld";
import { getI18n } from "@/lib/locale";
import { siteUrl } from "@/lib/sanity/env";
import { buildMetadata } from "@/lib/seo";
import { btnPrimary, panel, proseText, section } from "@/lib/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, ui } = await getI18n();
  return buildMetadata(undefined, { title: ui.policy.title, description: ui.policy.sub, path: "/policy" }, locale);
}

export default async function PolicyPage() {
  const [{ locale, ui, href }, infoSections] = await Promise.all([getI18n(), getInfoSections()]);
  const url = `${siteUrl}${localePath(locale, "/policy")}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: ui.policy.title,
          description: ui.policy.sub,
          inLanguage: HREFLANG[locale],
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORG_ID },
        }}
      />
      <PageHero label={ui.policy.label} title={ui.policy.title} sub={ui.policy.sub} />
      <WaveDivider variant="f" />
      <section className={section}>
        <div className="mx-auto grid max-w-[820px] gap-6">
          {ui.policy.sections.map(([title, text]) => (
            <article key={title} className={`${panel} transition-colors duration-300 hover:border-muted/50`}>
              <h2 className="mb-3 text-[1.2rem] font-extrabold text-accent">{title}</h2>
              <p className={proseText}>{text}</p>
            </article>
          ))}
          <div className="mt-4 text-center">
            <Link href={href("/contact")} className={btnPrimary}>
              {ui.contactUs}
            </Link>
          </div>
        </div>
      </section>
      {infoSections.length > 0 && <InfoSections sections={infoSections} id="info" />}
    </>
  );
}
