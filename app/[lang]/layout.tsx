import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { cacheLife } from "next/cache";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { TrialPopup } from "@/components/TrialPopup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { currencyScript } from "@/lib/currency";
import { getContactInfo, getFooter, getNavbar } from "@/lib/data";
import { HREFLANG, LOCALES, t } from "@/lib/i18n";
import { graph, organizationNode, websiteNode } from "@/lib/jsonld";
import { getI18n } from "@/lib/locale";
import { getRouteIndex } from "@/lib/routes";
import { whatsappIconUrl } from "@/lib/sanity/image";
import { siteUrl } from "@/lib/sanity/env";
import { SITE_NAME, buildNav, whatsappLink } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

// Both languages are prerendered; proxy.ts redirects locale-less URLs to one of them.
export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { ui } = await getI18n();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description: ui.hero.desc,
  };
}

/** Browser UI colour (address bar, PWA title bar): --color-primary in app/globals.css. */
export const viewport: Viewport = {
  themeColor: "#8b71ba",
  colorScheme: "light dark",
};

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, ui, tr, href } = await getI18n();
  const [navbar, footer, contact, year, routes] = await Promise.all([
    getNavbar(),
    getFooter(),
    getContactInfo(),
    currentYear(),
    getRouteIndex(),
  ]);
  const nav = buildNav(navbar, locale);
  const wa = whatsappLink(contact);

  return (
    // data-theme is corrected by the inline script before paint, hence suppressHydrationWarning.
    <html lang={HREFLANG[locale]} data-theme="light" suppressHydrationWarning className={`${inter.variable} scroll-smooth motion-reduce:scroll-auto`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${currencyScript}` }} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-bg font-sans text-fg">
        <JsonLd data={graph(organizationNode(contact, locale, t(footer?.text, locale)), websiteNode(locale))} />
        <Navbar
          items={nav}
          locale={locale}
          homeHref={href("/")}
          ctaHref={href("/#plans")}
          ctaLabel={tr(navbar?.ctaLabel) || ui.subscribeNow}
          menuLabel={ui.menu}
          languageLabel={ui.language}
          themeLabel={ui.darkMode}
          currencyLabel={ui.currency}
          localizedPaths={routes.filter((r) => r.section === "plans").map((r) => r.paths)}
        />
        <main className="flex-1">{children}</main>
        <ScrollToTop label={ui.backToTop} />
        {wa && <WhatsAppButton href={wa} icon={whatsappIconUrl(contact)} label={ui.order.whatsapp} />}
        <TrialPopup labels={ui.trial} ctaHref={href("/contact#trial")} />
        <Footer footer={footer} contact={contact} nav={nav} year={year} />
      </body>
    </html>
  );
}
