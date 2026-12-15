import type { LocaleValue } from "./sanity/types";

/** Site languages, in the order the language switcher shows them. Must match the Studio's SUPPORTED_LANGUAGES. */
export const LOCALES = ["en", "pl", "tr", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Language that locale-less URLs open in (NEXT_PUBLIC_SITE_LOCALE, default "pl"). */
export const DEFAULT_LOCALE: Locale = isLocale(process.env.NEXT_PUBLIC_SITE_LOCALE) ? process.env.NEXT_PUBLIC_SITE_LOCALE : "pl";

/**
 * The country each language targets (ISO 3166-1 alpha-2). The URL prefix stays the bare
 * language (/de, /pl…); search engines get the language-COUNTRY pair through `hreflang`,
 * `<html lang>`, `og:locale` and JSON-LD. Must match `country` in the Studio's SUPPORTED_LANGUAGES.
 */
export const LOCALE_COUNTRY: Record<Locale, { code: string; name: string }> = {
  en: { code: "GB", name: "United Kingdom" },
  pl: { code: "PL", name: "Poland" },
  tr: { code: "TR", name: "Turkey" },
  de: { code: "DE", name: "Germany" },
};

/** Each language's name in that language, shown in the language switcher. */
export const LOCALE_NATIVE_NAME: Record<Locale, string> = {
  en: "English",
  pl: "Polski",
  tr: "Türkçe",
  de: "Deutsch",
};

/** BCP 47 language-region tag ("de-DE"), used for hreflang, `<html lang>`, Intl and JSON-LD `inLanguage`. */
export const HREFLANG = Object.fromEntries(
  LOCALES.map((l) => [l, `${l}-${LOCALE_COUNTRY[l].code}`]),
) as Record<Locale, string>;

/** BCP 47 tag for Intl (dates). */
export const INTL_LOCALE = HREFLANG;

/** Open Graph `og:locale` values ("de_DE"). */
export const OG_LOCALE = Object.fromEntries(LOCALES.map((l) => [l, HREFLANG[l].replace("-", "_")])) as Record<Locale, string>;

/** Matches a leading locale segment: "/pl", "/de/plans"… */
export const LOCALE_PREFIX = new RegExp(`^/(${LOCALES.join("|")})(?=/|$)`);

/**
 * Reads a Sanity localeString/localeText in `locale`. Missing translations fall back
 * to English, then Polish, then any language that is filled in.
 */
export function t(field: LocaleValue, locale: Locale): string {
  if (!field) return "";
  return field[locale] || field.en || field.pl || LOCALES.map((l) => field[l]).find(Boolean) || "";
}

/** Prefixes an app path with the locale: ("pl", "/plans") → "/pl/plans", ("en", "/#plans") → "/en#plans". */
export function localePath(locale: Locale, path: string) {
  if (path === "/" || path === "") return `/${locale}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** Locale-less path per language for a document with a localized slug: ("/plans", { en: "a", pl: "b" }) → { en: "/plans/a", pl: "/plans/b" }. */
export function slugPaths(prefix: string, slug: LocaleValue): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, `${prefix}/${t(slug, l)}`])) as Record<Locale, string>;
}

/**
 * Language that cross-language canonicals point to:
 * DEFAULT_LOCALE when the page exists in it, otherwise the first available one.
 */
export function preferredLocale(available: readonly Locale[]): Locale {
  return available.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : (available[0] ?? DEFAULT_LOCALE);
}

/** Language for visitors whose language has no version of the page: Poland is the primary market. */
export const X_DEFAULT_LOCALE: Locale = "pl";

/** Language the hreflang `x-default` alternate points to: Polish when the page has it. */
export function xDefaultLocale(available: readonly Locale[]): Locale {
  return available.includes(X_DEFAULT_LOCALE) ? X_DEFAULT_LOCALE : preferredLocale(available);
}

/**
 * The same page in another language (used by the language switcher): swaps the locale
 * segment, and the slug too for pages listed in `localized` (one locale-less path per language).
 */
export function switchLocalePath(pathname: string, to: Locale, localized: readonly Record<Locale, string>[] = []) {
  const rest = pathname.replace(LOCALE_PREFIX, "");
  const match = localized.find((paths) => LOCALES.some((l) => paths[l] === rest));
  return `/${to}${match ? match[to] : rest}`;
}

const dictionary = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      plans: "Plans",
      faq: "FAQ",
      blog: "Blog",
      contact: "Contact",
    },
    subscribeNow: "Subscribe Now",
    explorePlans: "Explore Plans",
    contactUs: "Contact Us",
    menu: "Menu",
    backToTop: "Back to top",
    hero: {
      badge: "Professional IPTV Service",
      title: "Experience a World of Entertainment Without Limits",
      desc: "Enjoy thousands of live channels, movies, and series in stunning quality, anytime and anywhere.",
      stats: [
        ["+10K", "Live Channels"],
        ["4K", "Picture Quality"],
        ["24/7", "Support"],
        ["99%", "Uptime"],
      ],
    },
    channelsLabel: "Channels included",
    alt: {
      hero: "IPTV Poland: live Polish TV channels, sports and movies on a Smart TV",
      channel: "{name} logo – live TV channel on IPTV Poland",
      movie: "{name} poster – stream it with IPTV Poland",
      plan: "{name} – IPTV Poland subscription plan",
      post: "{name} – IPTV Poland blog",
      section: "{name} – IPTV Poland streaming service",
    },
    movies: {
      label: "Movies & Series",
      title: "Blockbusters and Hit Series",
      sub: "The latest films and the most popular series, ready to stream whenever you want.",
    },
    features: {
      label: "Why choose us",
      title: "Everything You Need in One Subscription",
      sub: "Live TV, movies, sports and 4K streaming on every device — all in a single plan.",
    },
    countryChoice: {
      label: "Your country",
      title: "Choose the Country You Need",
      sub: "You are not limited to a few countries. Pick any country whose channels you want to watch. If it is not listed here, just tell us.",
      more: "+ many more",
      cta: "Ask for your country",
    },
    language: "Language",
    currency: "Currency",
    darkMode: "Dark mode",
    about: {
      label: "About Us",
      title: "An Entertainment Experience Like No Other",
      imageAlt: "IPTV Poland streaming service on Smart TV, phone and tablet",
    },
    plans: {
      label: "Plans",
      title: "Choose the Plan That Fits You",
      sub: "Enjoy the best streaming experience with flexible plans built around your needs.",
      bestSeller: "⭐ Best Seller",
      sold: "sold",
      save: "Save",
      showDetails: "Show details",
      hideDetails: "Hide details",
      prev: "Previous plans",
      next: "Next plans",
      empty: "Plans will be available soon.",
      oneTime: "One-time payment",
    },
    faq: {
      label: "FAQ",
      title: "Everything You Need to Know",
      empty: "No questions yet.",
    },
    blog: {
      label: "Blog",
      title: "News & Guides",
      readMore: "Read more →",
      empty: "No articles published yet.",
      back: "← Back to blog",
      prev: "← Newer",
      next: "Older →",
      by: "by",
    },
    reviews: {
      title: "Customer Reviews",
      count: "Number of reviews: {n}",
    },
    order: {
      title: "Order this plan",
      sub: "Leave your details and we will contact you to activate your subscription.",
      fullname: "Full name",
      phone: "Phone",
      phoneCode: "Country code",
      email: "Email",
      submit: "Place order",
      sending: "Sending…",
      success: "Thank you! Your order was received. We will contact you shortly.",
      whatsapp: "Message us on WhatsApp",
      back: "← All plans",
    },
    contact: {
      label: "Contact",
      title: "Get in Touch",
      sub: "Questions about a plan or setup? Send us a message and we will reply quickly.",
      fullname: "Full name",
      phone: "Phone",
      phoneCode: "Country code",
      email: "Email",
      subject: "Subject",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
      success: "Thank you! Your message was sent.",
      whatsapp: "WhatsApp",
      emailLabel: "Email",
      facebook: "Facebook",
      address: "Address",
    },
    trial: {
      label: "Free Trial",
      title: "Try It Free for 24 Hours",
      sub: "Not sure yet? Test every channel, movie and series on your own devices for a full day — no payment, no commitment.",
      perks: ["All channels & VOD", "Full HD & 4K quality", "No payment needed"],
      cta: "Get my free trial",
      subject: "Free 24h trial",
      note: "Leave your email and phone number. The number must be on WhatsApp: we send your trial access there.",
      phone: "WhatsApp number",
      close: "Close",
      later: "Maybe later",
    },
    form: {
      required: "Please fill in all required fields.",
      invalidEmail: "Please enter a valid email address.",
      invalidPhone: "Please enter a valid phone number.",
      failed: "Something went wrong. Please try again or contact us on WhatsApp.",
    },
    footer: {
      quickLinks: "Quick Links",
      contact: "Contact Us",
      rights: "All rights reserved",
      tagline: "Unlimited Entertainment 🎬",
      sitemap: "Sitemap",
      policy: "Refund Policy",
      desc: "Premium IPTV with diverse content and effortless streaming on any screen.",
    },
    policy: {
      label: "Policy",
      title: "Delivery & Refund Policy",
      sub: "How you receive your subscription, the free trial, and how refunds work.",
      sections: [
        [
          "📩 Delivery",
          "TVPolskaIPTV is a digital service: nothing is shipped. After your payment is confirmed, we send your activation code and setup instructions by email or WhatsApp. Delivery is free and usually takes a few minutes, at most 24 hours.",
        ],
        [
          "🎁 1-day free trial",
          "Before you buy, you can ask for a free 24-hour test so you can check the channels, picture quality and stability on your own devices. Contact us to request your trial.",
        ],
        [
          "💸 Refunds",
          "You can ask for a full refund within 6 days of your purchase. To request it, contact us by email or WhatsApp with your order details. Refunds are free and go back to your original payment method.",
        ],
        [
          "📞 Questions",
          "If anything is unclear, contact us and we will help you.",
        ],
      ],
    },
    sitemap: {
      label: "Sitemap",
      title: "Sitemap",
      sub: "Every page of our site in one place: plans, guides and help.",
      pages: "Pages",
      plans: "Plans",
      blog: "Blog articles",
      otherLanguage: "Not yet available in your language",
      updated: "Updated",
    },
    notFound: {
      title: "Page not found",
      text: "The page you are looking for does not exist or was moved.",
      back: "Back to home",
      redirect: "Redirecting to the home page in {s}s…",
    },
  },
  pl: {
    nav: {
      home: "Strona główna",
      about: "O nas",
      plans: "Pakiety",
      faq: "FAQ",
      blog: "Blog",
      contact: "Kontakt",
    },
    subscribeNow: "Kup teraz",
    explorePlans: "Zobacz pakiety",
    contactUs: "Kontakt",
    menu: "Menu",
    backToTop: "Do góry",
    hero: {
      badge: "Profesjonalna usługa IPTV",
      title: "Świat rozrywki bez ograniczeń",
      desc: "Tysiące kanałów na żywo, filmów i seriali w świetnej jakości — zawsze i wszędzie.",
      stats: [
        ["+10K", "Kanałów na żywo"],
        ["4K", "Jakość obrazu"],
        ["24/7", "Wsparcie"],
        ["99%", "Dostępność"],
      ],
    },
    channelsLabel: "Dostępne kanały",
    alt: {
      hero: "IPTV Polska: polskie kanały na żywo, sport i filmy na Smart TV",
      channel: "Logo {name} – kanał na żywo w IPTV Polska",
      movie: "Plakat {name} – oglądaj w IPTV Polska",
      plan: "{name} – pakiet abonamentu IPTV Polska",
      post: "{name} – blog IPTV Polska",
      section: "{name} – usługa IPTV Polska",
    },
    movies: {
      label: "Filmy i seriale",
      title: "Hity kinowe i najpopularniejsze seriale",
      sub: "Najnowsze filmy i najchętniej oglądane seriale — gotowe do oglądania, kiedy tylko chcesz.",
    },
    features: {
      label: "Dlaczego my",
      title: "Wszystko, czego potrzebujesz, w jednej subskrypcji",
      sub: "Telewizja IPTV na żywo, filmy, sport i streaming 4K na każdym urządzeniu — w jednym pakiecie, bez kabli i anten",
    },
    countryChoice: {
      label: "Twój kraj",
      title: "Wybierz kraj, którego potrzebujesz",
      sub: "Nie ograniczamy Cię do kilku krajów. Wybierz dowolny kraj, którego kanały chcesz oglądać. Jeśli nie ma go na liście, po prostu daj nam znać.",
      more: "+ wiele innych",
      cta: "Zapytaj o swój kraj",
    },
    language: "Język",
    currency: "Waluta",
    darkMode: "Tryb ciemny",
    about: {
      label: "O nas",
      title: "Rozrywka, jakiej jeszcze nie znasz",
      imageAlt: "Usługa IPTV Polska na Smart TV, telefonie i tablecie",
    },
    plans: {
      label: "Pakiety",
      title: "Wybierz pakiet dla siebie",
      sub: "Najlepsze doświadczenie streamingu w elastycznych pakietach dopasowanych do Ciebie.",
      bestSeller: "⭐ Najczęściej wybierany",
      sold: "sprzedanych",
      save: "Oszczędzasz",
      showDetails: "Pokaż szczegóły",
      hideDetails: "Ukryj szczegóły",
      prev: "Poprzednie plany",
      next: "Następne plany",
      empty: "Pakiety będą dostępne wkrótce.",
      oneTime: "Płatność jednorazowa",
    },
    faq: {
      label: "FAQ",
      title: "Wszystko, co musisz wiedzieć",
      empty: "Brak pytań.",
    },
    blog: {
      label: "Blog",
      title: "Aktualności i poradniki",
      readMore: "Czytaj dalej →",
      empty: "Brak opublikowanych artykułów.",
      back: "← Wróć do bloga",
      prev: "← Nowsze",
      next: "Starsze →",
      by: "autor:",
    },
    reviews: {
      title: "Opinie klientów",
      count: "Liczba opinii: {n}",
    },
    order: {
      title: "Zamów ten pakiet",
      sub: "Zostaw swoje dane, a skontaktujemy się z Tobą, aby aktywować subskrypcję.",
      fullname: "Imię i nazwisko",
      phone: "Telefon",
      phoneCode: "Kierunkowy kraju",
      email: "E-mail",
      submit: "Złóż zamówienie",
      sending: "Wysyłanie…",
      success: "Dziękujemy! Otrzymaliśmy Twoje zamówienie. Wkrótce się odezwiemy.",
      whatsapp: "Napisz do nas na WhatsApp",
      back: "← Wszystkie pakiety",
    },
    contact: {
      label: "Kontakt",
      title: "Skontaktuj się z nami",
      sub: "Pytania o pakiet lub instalację? Napisz do nas — odpowiemy szybko.",
      fullname: "Imię i nazwisko",
      phone: "Telefon",
      phoneCode: "Kierunkowy kraju",
      email: "E-mail",
      subject: "Temat",
      message: "Wiadomość",
      submit: "Wyślij wiadomość",
      sending: "Wysyłanie…",
      success: "Dziękujemy! Wiadomość została wysłana.",
      whatsapp: "WhatsApp",
      emailLabel: "E-mail",
      facebook: "Facebook",
      address: "Adres",
    },
    trial: {
      label: "Darmowy test",
      title: "Przetestuj IPTV za darmo przez 24 godziny",
      sub: "Sprawdź wszystkie kanały, filmy i seriale na żywo na swoich urządzeniach przez cały dzień — bez płatności i zobowiązań.",
      perks: ["Wszystkie kanały i VOD", "Jakość Full HD i 4K", "Bez płatności"],
      cta: "Odbierz darmowy test",
      subject: "Darmowy test 24h",
      note: "Podaj e-mail i numer telefonu. Numer musi mieć WhatsApp — tam wyślemy dostęp testowy.",
      phone: "Numer WhatsApp",
      close: "Zamknij",
      later: "Może później",
    },
    form: {
      required: "Uzupełnij wszystkie wymagane pola.",
      invalidEmail: "Podaj poprawny adres e-mail.",
      invalidPhone: "Podaj poprawny numer telefonu.",
      failed: "Coś poszło nie tak. Spróbuj ponownie lub napisz do nas na WhatsApp.",
    },
    footer: {
      quickLinks: "Szybkie linki",
      contact: "Kontakt",
      rights: "Wszelkie prawa zastrzeżone",
      tagline: "Rozrywka bez limitu 🎬",
      sitemap: "Mapa strony",
      policy: "Polityka zwrotów",
      desc: "Premium IPTV z bogatą ofertą i wygodnym oglądaniem na każdym ekranie.",
    },
    policy: {
      label: "Regulamin",
      title: "Polityka dostawy i zwrotów",
      sub: "Jak otrzymujesz subskrypcję, darmowy test i zasady zwrotu pieniędzy.",
      sections: [
        [
          "📩 Dostawa",
          "TVPolskaIPTV to usługa cyfrowa — niczego nie wysyłamy pocztą. Po potwierdzeniu płatności wysyłamy kod aktywacyjny i instrukcję konfiguracji e-mailem lub przez WhatsApp. Dostawa jest bezpłatna i zwykle trwa kilka minut, maksymalnie 24 godziny.",
        ],
        [
          "🎁 Darmowy test na 1 dzień",
          "Przed zakupem możesz poprosić o bezpłatny 24-godzinny test, aby sprawdzić kanały, jakość obrazu i stabilność na swoich urządzeniach. Skontaktuj się z nami, aby otrzymać test.",
        ],
        [
          "💸 Zwroty",
          "Możesz poprosić o pełny zwrot pieniędzy w ciągu 6 dni od zakupu. Aby to zrobić, napisz do nas e-mailem lub przez WhatsApp, podając dane zamówienia. Zwrot jest bezpłatny i trafia na pierwotną metodę płatności.",
        ],
        [
          "📞 Pytania",
          "Jeśli coś jest niejasne, skontaktuj się z nami — chętnie pomożemy.",
        ],
      ],
    },
    sitemap: {
      label: "Mapa strony",
      title: "Mapa strony",
      sub: "Wszystkie strony serwisu w jednym miejscu: pakiety, poradniki i pomoc.",
      pages: "Strony",
      plans: "Pakiety",
      blog: "Artykuły na blogu",
      otherLanguage: "Jeszcze niedostępne w Twoim języku",
      updated: "Aktualizacja",
    },
    notFound: {
      title: "Nie znaleziono strony",
      text: "Strona, której szukasz, nie istnieje lub została przeniesiona.",
      back: "Wróć na stronę główną",
      redirect: "Przekierowanie na stronę główną za {s} s…",
    },
  },
  tr: {
    nav: {
      home: "Ana Sayfa",
      about: "Hakkımızda",
      plans: "Paketler",
      faq: "SSS",
      blog: "Blog",
      contact: "İletişim",
    },
    subscribeNow: "Hemen Abone Ol",
    explorePlans: "Paketleri İncele",
    contactUs: "Bize Ulaşın",
    menu: "Menü",
    backToTop: "Başa dön",
    hero: {
      badge: "Profesyonel IPTV Hizmeti",
      title: "Sınırsız Bir Eğlence Dünyasını Keşfedin",
      desc: "Binlerce canlı kanal, film ve diziyi her zaman, her yerde muhteşem kalitede izleyin.",
      stats: [
        ["+10K", "Canlı Kanal"],
        ["4K", "Görüntü Kalitesi"],
        ["24/7", "Destek"],
        ["99%", "Kesintisiz Hizmet"],
      ],
    },
    channelsLabel: "Dahil olan kanallar",
    alt: {
      hero: "IPTV Polonya: Smart TV'de canlı Polonya kanalları, spor ve filmler",
      channel: "{name} logosu – IPTV Polonya'da canlı TV kanalı",
      movie: "{name} afişi – IPTV Polonya ile izleyin",
      plan: "{name} – IPTV Polonya abonelik paketi",
      post: "{name} – IPTV Polonya blogu",
      section: "{name} – IPTV Polonya yayın hizmeti",
    },
    movies: {
      label: "Filmler ve Diziler",
      title: "Gişe Rekortmenleri ve Popüler Diziler",
      sub: "En yeni filmler ve en sevilen diziler, istediğiniz an izlemeye hazır.",
    },
    features: {
      label: "Neden biz",
      title: "İhtiyacınız Olan Her Şey Tek Abonelikte",
      sub: "Canlı TV, filmler, spor ve 4K yayın her cihazda — hepsi tek pakette.",
    },
    countryChoice: {
      label: "Ülkeniz",
      title: "İhtiyacınız Olan Ülkeyi Seçin",
      sub: "Birkaç ülkeyle sınırlı değilsiniz. Kanallarını izlemek istediğiniz herhangi bir ülkeyi seçin. Listede yoksa bize bildirmeniz yeterli.",
      more: "+ daha fazlası",
      cta: "Ülkenizi sorun",
    },
    language: "Dil",
    currency: "Para birimi",
    darkMode: "Karanlık mod",
    about: {
      label: "Hakkımızda",
      title: "Eşi Benzeri Olmayan Bir Eğlence Deneyimi",
      imageAlt: "Smart TV, telefon ve tablette IPTV Polonya yayın hizmeti",
    },
    plans: {
      label: "Paketler",
      title: "Size Uygun Paketi Seçin",
      sub: "İhtiyaçlarınıza göre hazırlanmış esnek paketlerle en iyi yayın deneyimini yaşayın.",
      bestSeller: "⭐ En Çok Satan",
      sold: "satıldı",
      save: "Tasarruf",
      showDetails: "Detayları göster",
      hideDetails: "Detayları gizle",
      prev: "Önceki paketler",
      next: "Sonraki paketler",
      empty: "Paketler yakında burada olacak.",
      oneTime: "Tek seferlik ödeme",
    },
    faq: {
      label: "SSS",
      title: "Bilmeniz Gereken Her Şey",
      empty: "Henüz soru yok.",
    },
    blog: {
      label: "Blog",
      title: "Haberler ve Rehberler",
      readMore: "Devamını oku →",
      empty: "Henüz yayınlanmış makale yok.",
      back: "← Bloga dön",
      prev: "← Daha yeni",
      next: "Daha eski →",
      by: "yazar:",
    },
    reviews: {
      title: "Müşteri Yorumları",
      count: "Yorum sayısı: {n}",
    },
    order: {
      title: "Bu paketi sipariş et",
      sub: "Bilgilerinizi bırakın, aboneliğinizi etkinleştirmek için sizinle iletişime geçelim.",
      fullname: "Ad soyad",
      phone: "Telefon",
      phoneCode: "Ülke kodu",
      email: "E-posta",
      submit: "Sipariş ver",
      sending: "Gönderiliyor…",
      success: "Teşekkürler! Siparişiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.",
      whatsapp: "WhatsApp'tan yazın",
      back: "← Tüm paketler",
    },
    contact: {
      label: "İletişim",
      title: "Bizimle İletişime Geçin",
      sub: "Paket veya kurulum hakkında sorunuz mu var? Bize yazın, hızlıca yanıt verelim.",
      fullname: "Ad soyad",
      phone: "Telefon",
      phoneCode: "Ülke kodu",
      email: "E-posta",
      subject: "Konu",
      message: "Mesaj",
      submit: "Mesaj gönder",
      sending: "Gönderiliyor…",
      success: "Teşekkürler! Mesajınız gönderildi.",
      whatsapp: "WhatsApp",
      emailLabel: "E-posta",
      facebook: "Facebook",
      address: "Adres",
    },
    trial: {
      label: "Ücretsiz Deneme",
      title: "24 Saat Ücretsiz Deneyin",
      sub: "Emin değil misiniz? Tüm kanalları, filmleri ve dizileri kendi cihazlarınızda bir gün boyunca test edin — ödeme yok, taahhüt yok.",
      perks: ["Tüm kanallar ve VOD", "Full HD ve 4K kalite", "Ödeme gerekmez"],
      cta: "Ücretsiz denememi al",
      subject: "24 saat ücretsiz deneme",
      note: "E-posta adresinizi ve telefon numaranızı bırakın. Numara WhatsApp'ta kayıtlı olmalı: deneme erişiminizi oraya gönderiyoruz.",
      phone: "WhatsApp numarası",
      close: "Kapat",
      later: "Belki sonra",
    },
    form: {
      required: "Lütfen tüm zorunlu alanları doldurun.",
      invalidEmail: "Lütfen geçerli bir e-posta adresi girin.",
      invalidPhone: "Lütfen geçerli bir telefon numarası girin.",
      failed: "Bir şeyler ters gitti. Lütfen tekrar deneyin veya WhatsApp'tan bize ulaşın.",
    },
    footer: {
      quickLinks: "Hızlı Bağlantılar",
      contact: "Bize Ulaşın",
      rights: "Tüm hakları saklıdır",
      tagline: "Sınırsız Eğlence 🎬",
      sitemap: "Site haritası",
      policy: "İade Politikası",
      desc: "Zengin içerik ve her ekranda zahmetsiz yayın sunan premium IPTV.",
    },
    policy: {
      label: "Politika",
      title: "Teslimat ve İade Politikası",
      sub: "Aboneliğinizi nasıl aldığınız, ücretsiz deneme ve iadelerin nasıl işlediği.",
      sections: [
        [
          "📩 Teslimat",
          "TVPolskaIPTV dijital bir hizmettir: hiçbir şey kargoyla gönderilmez. Ödemeniz onaylandıktan sonra aktivasyon kodunuzu ve kurulum talimatlarını e-posta veya WhatsApp ile göndeririz. Teslimat ücretsizdir ve genellikle birkaç dakika, en fazla 24 saat sürer.",
        ],
        [
          "🎁 1 günlük ücretsiz deneme",
          "Satın almadan önce kanalları, görüntü kalitesini ve kendi cihazlarınızdaki kararlılığı kontrol edebilmeniz için 24 saatlik ücretsiz test isteyebilirsiniz. Deneme talebi için bizimle iletişime geçin.",
        ],
        [
          "💸 İadeler",
          "Satın alımınızdan sonraki 6 gün içinde tam iade talep edebilirsiniz. Bunun için sipariş bilgilerinizle birlikte e-posta veya WhatsApp üzerinden bize ulaşın. İadeler ücretsizdir ve orijinal ödeme yönteminize yapılır.",
        ],
        [
          "📞 Sorular",
          "Anlaşılmayan bir şey olursa bizimle iletişime geçin, size yardımcı olalım.",
        ],
      ],
    },
    sitemap: {
      label: "Site haritası",
      title: "Site haritası",
      sub: "Sitemizin tüm sayfaları tek bir yerde: paketler, rehberler ve yardım.",
      pages: "Sayfalar",
      plans: "Paketler",
      blog: "Blog yazıları",
      otherLanguage: "Henüz dilinizde mevcut değil",
      updated: "Güncellendi",
    },
    notFound: {
      title: "Sayfa bulunamadı",
      text: "Aradığınız sayfa mevcut değil veya taşınmış.",
      back: "Ana sayfaya dön",
      redirect: "{s} sn içinde ana sayfaya yönlendiriliyorsunuz…",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      about: "Über uns",
      plans: "Pakete",
      faq: "FAQ",
      blog: "Blog",
      contact: "Kontakt",
    },
    subscribeNow: "Jetzt abonnieren",
    explorePlans: "Pakete ansehen",
    contactUs: "Kontakt aufnehmen",
    menu: "Menü",
    backToTop: "Nach oben",
    hero: {
      badge: "Professioneller IPTV-Service",
      title: "Erlebe eine Welt grenzenloser Unterhaltung",
      desc: "Tausende Live-Sender, Filme und Serien in beeindruckender Qualität – jederzeit und überall.",
      stats: [
        ["+10K", "Live-Sender"],
        ["4K", "Bildqualität"],
        ["24/7", "Support"],
        ["99%", "Verfügbarkeit"],
      ],
    },
    channelsLabel: "Enthaltene Sender",
    alt: {
      hero: "IPTV Polen: polnische Live-Sender, Sport und Filme auf einem Smart TV",
      channel: "{name}-Logo – Live-TV-Sender bei IPTV Polen",
      movie: "{name}-Poster – streamen mit IPTV Polen",
      plan: "{name} – Abo-Paket von IPTV Polen",
      post: "{name} – Blog von IPTV Polen",
      section: "{name} – Streaming-Dienst IPTV Polen",
    },
    movies: {
      label: "Filme & Serien",
      title: "Blockbuster und Erfolgsserien",
      sub: "Die neuesten Filme und beliebtesten Serien, jederzeit bereit zum Streamen.",
    },
    features: {
      label: "Warum wir",
      title: "Alles, was du brauchst, in einem Abo",
      sub: "Live-TV, Filme, Sport und 4K-Streaming auf jedem Gerät – alles in einem Paket.",
    },
    countryChoice: {
      label: "Dein Land",
      title: "Wähle das Land, das du brauchst",
      sub: "Du bist nicht auf wenige Länder beschränkt. Wähle jedes Land, dessen Sender du sehen möchtest. Steht es nicht in der Liste, sag uns einfach Bescheid.",
      more: "+ viele weitere",
      cta: "Nach deinem Land fragen",
    },
    language: "Sprache",
    currency: "Währung",
    darkMode: "Dunkelmodus",
    about: {
      label: "Über uns",
      title: "Ein Unterhaltungserlebnis wie kein anderes",
      imageAlt: "Streaming-Dienst IPTV Polen auf Smart TV, Smartphone und Tablet",
    },
    plans: {
      label: "Pakete",
      title: "Wähle das passende Paket",
      sub: "Genieße das beste Streaming-Erlebnis mit flexiblen Paketen, die zu dir passen.",
      bestSeller: "⭐ Bestseller",
      sold: "verkauft",
      save: "Spare",
      showDetails: "Details anzeigen",
      hideDetails: "Details ausblenden",
      prev: "Vorherige Pakete",
      next: "Nächste Pakete",
      empty: "Pakete sind bald verfügbar.",
      oneTime: "Einmalzahlung",
    },
    faq: {
      label: "FAQ",
      title: "Alles, was du wissen musst",
      empty: "Noch keine Fragen.",
    },
    blog: {
      label: "Blog",
      title: "News & Ratgeber",
      readMore: "Weiterlesen →",
      empty: "Noch keine Artikel veröffentlicht.",
      back: "← Zurück zum Blog",
      prev: "← Neuer",
      next: "Älter →",
      by: "von",
    },
    reviews: {
      title: "Kundenbewertungen",
      count: "Anzahl der Bewertungen: {n}",
    },
    order: {
      title: "Dieses Paket bestellen",
      sub: "Hinterlasse deine Daten, und wir melden uns, um dein Abo zu aktivieren.",
      fullname: "Vollständiger Name",
      phone: "Telefon",
      phoneCode: "Ländervorwahl",
      email: "E-Mail",
      submit: "Bestellung aufgeben",
      sending: "Wird gesendet…",
      success: "Danke! Deine Bestellung ist eingegangen. Wir melden uns in Kürze.",
      whatsapp: "Schreib uns auf WhatsApp",
      back: "← Alle Pakete",
    },
    contact: {
      label: "Kontakt",
      title: "Kontakt aufnehmen",
      sub: "Fragen zu einem Paket oder zur Einrichtung? Schreib uns – wir antworten schnell.",
      fullname: "Vollständiger Name",
      phone: "Telefon",
      phoneCode: "Ländervorwahl",
      email: "E-Mail",
      subject: "Betreff",
      message: "Nachricht",
      submit: "Nachricht senden",
      sending: "Wird gesendet…",
      success: "Danke! Deine Nachricht wurde gesendet.",
      whatsapp: "WhatsApp",
      emailLabel: "E-Mail",
      facebook: "Facebook",
      address: "Adresse",
    },
    trial: {
      label: "Gratis-Test",
      title: "24 Stunden kostenlos testen",
      sub: "Noch unsicher? Teste alle Sender, Filme und Serien einen ganzen Tag lang auf deinen eigenen Geräten — ohne Zahlung, ohne Verpflichtung.",
      perks: ["Alle Sender & VOD", "Full-HD- & 4K-Qualität", "Keine Zahlung nötig"],
      cta: "Gratis-Test anfordern",
      subject: "Kostenloser 24h-Test",
      note: "Gib deine E-Mail und Telefonnummer an. Die Nummer muss WhatsApp haben: Dorthin schicken wir deinen Testzugang.",
      phone: "WhatsApp-Nummer",
      close: "Schließen",
      later: "Vielleicht später",
    },
    form: {
      required: "Bitte fülle alle Pflichtfelder aus.",
      invalidEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
      invalidPhone: "Bitte gib eine gültige Telefonnummer ein.",
      failed: "Etwas ist schiefgelaufen. Bitte versuche es erneut oder kontaktiere uns über WhatsApp.",
    },
    footer: {
      quickLinks: "Schnellzugriff",
      contact: "Kontakt",
      rights: "Alle Rechte vorbehalten",
      tagline: "Unbegrenzte Unterhaltung 🎬",
      sitemap: "Sitemap",
      policy: "Rückerstattung",
      desc: "Premium-IPTV mit vielfältigen Inhalten und mühelosem Streaming auf jedem Bildschirm.",
    },
    policy: {
      label: "Richtlinien",
      title: "Liefer- und Rückerstattungsrichtlinie",
      sub: "Wie du dein Abo erhältst, wie der Gratistest funktioniert und wie Rückerstattungen ablaufen.",
      sections: [
        [
          "📩 Lieferung",
          "TVPolskaIPTV ist ein digitaler Dienst: Es wird nichts verschickt. Nach Bestätigung deiner Zahlung senden wir dir deinen Aktivierungscode und die Einrichtungsanleitung per E-Mail oder WhatsApp. Die Lieferung ist kostenlos und dauert meist nur wenige Minuten, höchstens 24 Stunden.",
        ],
        [
          "🎁 1 Tag gratis testen",
          "Vor dem Kauf kannst du einen kostenlosen 24-Stunden-Test anfordern, um Sender, Bildqualität und Stabilität auf deinen eigenen Geräten zu prüfen. Kontaktiere uns, um deinen Test zu erhalten.",
        ],
        [
          "💸 Rückerstattung",
          "Innerhalb von 6 Tagen nach dem Kauf kannst du eine vollständige Rückerstattung verlangen. Kontaktiere uns dazu per E-Mail oder WhatsApp mit deinen Bestelldaten. Die Rückerstattung ist kostenlos und erfolgt über deine ursprüngliche Zahlungsmethode.",
        ],
        [
          "📞 Fragen",
          "Wenn etwas unklar ist, kontaktiere uns – wir helfen dir gern.",
        ],
      ],
    },
    sitemap: {
      label: "Sitemap",
      title: "Sitemap",
      sub: "Alle Seiten unserer Website an einem Ort: Pakete, Ratgeber und Hilfe.",
      pages: "Seiten",
      plans: "Pakete",
      blog: "Blogartikel",
      otherLanguage: "Noch nicht in deiner Sprache verfügbar",
      updated: "Aktualisiert",
    },
    notFound: {
      title: "Seite nicht gefunden",
      text: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
      back: "Zur Startseite",
      redirect: "Weiterleitung zur Startseite in {s} s…",
    },
  },
} as const;

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
export type Dict = Widen<(typeof dictionary)["en"]>;

export function getDict(locale: Locale): Dict {
  return dictionary[locale];
}

/** Fills an `alt` template from the dictionary, e.g. altText(ui.alt.movie, "Titanic"). */
export function altText(template: string, name: string) {
  return template.replaceAll("{name}", name);
}
