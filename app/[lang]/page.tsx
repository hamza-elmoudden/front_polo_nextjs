import type { Metadata } from "next";
import { ChannelsSlider } from "@/components/ChannelsSlider";
import { CountriesSection } from "@/components/CountriesSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Hero } from "@/components/Hero";
import { InfoSections } from "@/components/InfoSections";
import { MoviesSlider } from "@/components/MoviesSlider";
import { JsonLd } from "@/components/JsonLd";
import { WaveDivider } from "@/components/WaveDivider";
import { PricingSection } from "@/components/PricingSection";
import { SeoGuideSection } from "@/components/SeoGuideSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FreeTrialSection } from "@/components/FreeTrialSection";
import { getFaqPage, getHomePage, getInfoSections, getPlanSection, getPlans } from "@/lib/data";
import { getI18n } from "@/lib/locale";
import { faqNode, graph, productNode } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { withExtraFaq, withLongerAbout } from "@/lib/seo-content";

export async function generateMetadata(): Promise<Metadata> {
  const [{ locale, tr }, home] = await Promise.all([getI18n(), getHomePage()]);
  return buildMetadata(home?.seo, {
    title: tr(home?.title),
    description: tr(home?.shortDescription),
    path: "/",
  }, locale);
}

export default async function HomePage() {
  const [{ locale, ui, tr, href }, home, studioInfoSections, plans, planSection, studioFaq] = await Promise.all([
    getI18n(),
    getHomePage(),
    getInfoSections(),
    getPlans(),
    getPlanSection(),
    getFaqPage(),
  ]);

  const infoSections = withLongerAbout(studioInfoSections, locale);
  const faq = withExtraFaq(studioFaq, locale);

  const jsonLd = graph(
    ...plans.map((plan) => productNode(plan, locale)),
    ...(faq?.questions?.length ? [faqNode(faq, "/", tr(faq.title) || ui.faq.title, locale)] : []),
  );

  return (
    <>
      {jsonLd["@graph"].length > 0 && <JsonLd data={jsonLd} />}
      <Hero home={home} plans={plans} />
      <ChannelsSlider />
      <CountriesSection locale={locale} ui={ui} href={href} />
      <InfoSections sections={infoSections} eagles mockup />
      <FeaturesSection locale={locale} ui={ui} />
      <WaveDivider />
      <MoviesSlider />
      <WaveDivider variant="b" />
      <TestimonialsSection />
      <FreeTrialSection ui={ui} href={href} />
      <PricingSection plans={plans} section={planSection} eagles />
      <WaveDivider />
      <FaqSection faq={faq} />
      <SeoGuideSection />
    </>
  );
}
