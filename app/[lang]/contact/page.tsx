import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { FeaturesSection } from "@/components/FeaturesSection";
import { InfoSections } from "@/components/InfoSections";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getContactInfo, getInfoSections } from "@/lib/data";
import { getI18n } from "@/lib/locale";
import { whatsappIconUrl } from "@/lib/sanity/image";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { featureIcon, infoCard, infoCardHover, section } from "@/lib/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, ui } = await getI18n();
  return buildMetadata(undefined, { title: ui.contact.title, description: ui.contact.sub, path: "/contact" }, locale);
}

export default async function ContactPage() {
  const [{ locale, ui, tr }, contact, infoSections] = await Promise.all([getI18n(), getContactInfo(), getInfoSections()]);
  const wa = whatsappLink(contact);
  const address = tr(contact?.address);
  const hasDetails = Boolean(wa || contact?.email || contact?.facebook || address);

  return (
    <>
      <PageHero label={ui.contact.label} title={ui.contact.title} sub={ui.contact.sub} />
      <section className={section}>
        <div
          className={`mx-auto grid max-w-[1100px] items-start gap-12 max-lg:grid-cols-1 ${
            hasDetails ? "grid-cols-[1.1fr_1fr]" : "grid-cols-[minmax(0,560px)] justify-center"
          }`}
        >
          <div className="flex flex-col gap-4" hidden={!hasDetails}>
            <h2 className="sr-only">{ui.contact.label}</h2>
            {wa && (
              <a href={wa} className={`${infoCard} ${infoCardHover} text-fg`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
                <span className={featureIcon} aria-hidden><WhatsAppIcon icon={whatsappIconUrl(contact)} className="size-6" /></span>
                <div className="break-words whitespace-pre-line">
                  <h3 className="block text-xs font-semibold tracking-[0.05em] text-subtle uppercase">{ui.contact.whatsapp}</h3>
                </div>
              </a>
            )}
            {contact?.email && (
              <a href={`mailto:${contact.email}`} className={`${infoCard} ${infoCardHover} text-fg`}>
                <span className={featureIcon} aria-hidden>✉️</span>
                <div className="break-words whitespace-pre-line">
                  <h3 className="block text-xs font-semibold tracking-[0.05em] text-subtle uppercase">{ui.contact.emailLabel}</h3>
                  {contact.email}
                </div>
              </a>
            )}
            {contact?.facebook && (
              <a href={contact.facebook} className={`${infoCard} ${infoCardHover} text-fg`} target="_blank" rel="noopener noreferrer">
                <span className={featureIcon} aria-hidden>📘</span>
                <div className="break-words whitespace-pre-line">
                  <h3 className="block text-xs font-semibold tracking-[0.05em] text-subtle uppercase">{ui.contact.facebook}</h3>
                  {contact.facebook.replace(/^https?:\/\/(www\.)?/, "")}
                </div>
              </a>
            )}
            {address && (
              <div className={`${infoCard} text-fg`}>
                <span className={featureIcon} aria-hidden>📍</span>
                <div className="break-words whitespace-pre-line">
                  <h3 className="block text-xs font-semibold tracking-[0.05em] text-subtle uppercase">{ui.contact.address}</h3>
                  {address}
                </div>
              </div>
            )}
          </div>
          <ContactForm locale={locale} labels={ui.contact} trial={ui.trial} />
        </div>
      </section>
      {infoSections.length > 0 && <InfoSections sections={infoSections} id="info" />}
      <FeaturesSection locale={locale} ui={ui} />
    </>
  );
}
