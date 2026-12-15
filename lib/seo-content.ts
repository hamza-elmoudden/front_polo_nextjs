import type { Locale } from "./i18n";
import type { FaqPage, InfoSection } from "./sanity/types";

/**
 * Extra home-page copy for search (guide section, extra FAQ answers, longer About text).
 * It lives in code because the Studio content is edited elsewhere; only Polish and English
 * are written, so the other languages keep their current pages untouched (see `hasSeoContent`).
 *
 * Inline links use `[label](/path)`; the path is localized with `href()` when rendered.
 */
type SeoLocale = Extract<Locale, "pl" | "en">;

export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { caption: string; head: string[]; rows: string[][] } };

export type GuideSection = { h3: string; blocks: Block[] };
export type Guide = { label: string; title: string; intro: string; sections: GuideSection[]; ctaText: string };

export function hasSeoContent(locale: Locale): locale is SeoLocale {
  return locale === "pl" || locale === "en";
}

export const GUIDE: Record<SeoLocale, Guide> = {
  pl: {
    label: "Przewodnik",
    title: "IPTV Polska – kompletny przewodnik po telewizji internetowej",
    intro:
      "Szukasz rzetelnych informacji o IPTV? Ten przewodnik w kilku krótkich częściach wyjaśnia, jak działa telewizja internetowa, na jakich urządzeniach ją obejrzysz i co przygotować przed startem. Gotowe rozwiązania znajdziesz w [pakietach](/#plans), a odpowiedzi na najczęstsze pytania w sekcji [FAQ](/faq).",
    sections: [
      {
        h3: "Co to jest IPTV i jak działa?",
        blocks: [
          {
            p: "IPTV (Internet Protocol Television) to telewizja dostarczana przez internet, a nie przez antenę, satelitę czy kabel. Jeśli zastanawiasz się, co to jest IPTV, najprościej powiedzieć, że program trafia do Twojego urządzenia jako strumień danych, podobnie jak film w serwisie wideo.",
          },
          {
            p: "Jak działa IPTV? Dostawca wysyła sygnał ze swoich serwerów przez Twoje łącze do aplikacji w telewizorze, telefonie lub komputerze. Aplikacja loguje się do usługi albo wczytuje listę M3U, czyli plik z adresami strumieni, i pokazuje kanały w czytelnym przewodniku programowym.",
          },
          {
            p: "Telewizja IPTV daje też dostęp do filmów i seriali na życzenie, bez czekania na emisję. Więcej wyjaśniamy w artykule [Co to jest IPTV?](/blog/co-to-jest-iptv)",
          },
        ],
      },
      {
        h3: "Telewizja IPTV a satelita i kablówka",
        blocks: [
          {
            p: "Satelita i kablówka wciąż sprawdzają się w wielu domach, ale działają inaczej niż telewizja internetowa. Poniższe zestawienie pokazuje najważniejsze różnice.",
          },
          {
            table: {
              caption: "IPTV, telewizja satelitarna i kablowa – porównanie",
              head: ["", "IPTV", "Satelita", "Kablówka"],
              rows: [
                ["Sygnał", "Internet", "Antena satelitarna", "Kabel operatora"],
                ["Sprzęt", "Telewizor, telefon lub przystawka", "Dekoder i antena", "Dekoder operatora"],
                ["Instalacja", "Sama aplikacja", "Montaż anteny", "Podłączenie do sieci kablowej"],
                ["Miejsca oglądania", "Każde miejsce z internetem", "Mieszkanie z anteną", "Mieszkanie z przyłączem"],
                ["Wiele ekranów", "Telewizor, telefon, komputer", "Zwykle po jednym dekoderze", "Zwykle po jednym dekoderze"],
              ],
            },
          },
          {
            p: "Największą przewagą IPTV jest swoboda: ta sama usługa działa w domu, w podróży i za granicą, a start nie wymaga ekipy montażowej.",
          },
        ],
      },
      {
        h3: "Na jakich urządzeniach działa IPTV?",
        blocks: [
          { p: "Telewizję internetową obejrzysz na sprzęcie, który najpewniej już masz:" },
          {
            ul: [
              "Smart TV Samsung i LG – IPTV Samsung TV oraz IPTV LG działają przez aplikację zainstalowaną ze sklepu telewizora (IPTV Smart TV w praktyce).",
              "Android TV i Google TV – aplikacje instalujesz bezpośrednio z Google Play.",
              "Amazon Fire TV Stick – IPTV Fire Stick to jedno z najpopularniejszych i najprostszych rozwiązań.",
              "Xiaomi Mi Box – przystawka z Androidem, którą łatwo skonfigurować.",
              "iPhone i iPad – aplikacje dostępne w App Store.",
              "Komputer PC i Mac – wystarczy odtwarzacz obsługujący listy M3U.",
            ],
          },
        ],
      },
      {
        h3: "Jaka aplikacja do IPTV?",
        blocks: [
          { p: "Jaka aplikacja do IPTV będzie najlepsza? To zależy od urządzenia. Cztery sprawdzone propozycje:" },
          {
            ul: [
              "IPTV Smarters Pro – działa na Androidzie, iOS, Fire TV Stick i komputerach, a logowanie jest bardzo proste. Instrukcję znajdziesz w artykule [IPTV Smarters Pro – jak zainstalować](/blog/iptv-smarters-pro-jak-zainstalowac).",
              "TiviMate – wygodny na Android TV i Fire Stick, z przejrzystym przewodnikiem programowym.",
              "Smart IPTV – popularny wybór na telewizorach Samsung i LG.",
              "VLC – darmowy odtwarzacz na każdy system, który otwiera listę M3U.",
            ],
          },
        ],
      },
      {
        h3: "Jaki dekoder do IPTV?",
        blocks: [
          {
            p: "Jaki dekoder do IPTV wybrać? Zwykle żaden. Nowoczesny Smart TV obsługuje aplikacje samodzielnie, więc osobne pudełko nie jest potrzebne.",
          },
          {
            p: "Jeśli telewizor jest starszy, wystarczy niewielka przystawka podłączana kablem HDMI. Najprostszym wyborem są Fire TV Stick 4K albo Xiaomi Mi Box S: tanie w użyciu, szybkie i gotowe na obraz IPTV 4K.",
          },
        ],
      },
      {
        h3: "Jak zacząć oglądać IPTV w 4 krokach",
        blocks: [
          {
            ol: [
              "Wybierz [pakiet](/#plans) dopasowany do czasu, na jaki chcesz zamówić usługę.",
              "Złóż zamówienie i podaj adres e-mail, na który wyślemy dane dostępowe.",
              "Zainstaluj wybraną aplikację na swoim urządzeniu.",
              "Zaloguj się danymi od nas lub wczytaj listę M3U i włącz pierwszy kanał.",
            ],
          },
          { p: "Gdy coś pójdzie nie tak, [napisz do nas](/contact) – pomożemy w konfiguracji." },
        ],
      },
      {
        h3: "Jakie łącze internetowe jest potrzebne?",
        blocks: [
          { p: "Wystarczy zwykły internet stacjonarny lub światłowodowy. Orientacyjne wartości dla jednego urządzenia:" },
          {
            ul: [
              "obraz HD – około 15 Mb/s,",
              "obraz 4K – około 25 Mb/s.",
            ],
          },
          {
            p: "Jeśli oglądasz na kilku ekranach naraz, wartości się sumują. Najlepszą stabilność daje kabel Ethernet; przy Wi-Fi wybierz pasmo 5 GHz i ustaw router blisko telewizora.",
          },
        ],
      },
      {
        h3: "IPTV dla Polaków za granicą",
        blocks: [
          {
            p: "Telewizja przez internet to wygodny sposób, by mieszkając poza Polską, nadal oglądać polskie programy. Wystarczy internet, nie trzeba montować anteny ani podpisywać umowy z lokalnym operatorem. Zakres kanałów zależy od wybranego pakietu, a dostępność treści może się różnić w zależności od kraju.",
          },
          {
            p: "Szukasz, które najlepsze IPTV wybrać? Zwróć uwagę na stabilność, pomoc techniczną i zgodność z Twoim sprzętem. IPTV cena zależy od okresu subskrypcji, dlatego porównaj [pakiety](/#plans) i dopasuj je do swoich potrzeb.",
          },
        ],
      },
    ],
    ctaText: "Masz pytania? [Skontaktuj się z nami](/contact) lub zajrzyj do [FAQ](/faq).",
  },
  en: {
    label: "Guide",
    title: "IPTV Poland – the complete guide to internet TV",
    intro:
      "Looking for clear information about IPTV? This short guide explains how internet television works, which devices can play it and what to prepare before you start. Ready-made options are in our [plans](/#plans), and answers to common questions are in the [FAQ](/faq).",
    sections: [
      {
        h3: "What is IPTV and how does it work?",
        blocks: [
          {
            p: "IPTV (Internet Protocol Television) is television delivered over the internet instead of an aerial, a satellite dish or a cable. In the simplest terms, the programme reaches your device as a stream of data, much like a film on a video service.",
          },
          {
            p: "The provider sends the signal from its servers over your connection to an app on your TV, phone or computer. The app signs in to the service or loads an M3U list, a file of stream addresses, and shows the channels in a clear programme guide.",
          },
          {
            p: "IPTV also gives you films and series on demand, so you don't have to wait for a broadcast. Our article [What is IPTV?](/blog/co-to-jest-iptv) explains more.",
          },
        ],
      },
      {
        h3: "IPTV vs satellite and cable TV",
        blocks: [
          {
            p: "Satellite and cable still work well in many homes, but they work differently from internet TV. The comparison below shows the main differences.",
          },
          {
            table: {
              caption: "IPTV, satellite and cable TV compared",
              head: ["", "IPTV", "Satellite", "Cable"],
              rows: [
                ["Signal", "Internet", "Satellite dish", "Operator's cable"],
                ["Equipment", "TV, phone or small box", "Receiver and dish", "Operator's receiver"],
                ["Setup", "Just an app", "Dish installation", "Connection to the cable network"],
                ["Where you can watch", "Anywhere with internet", "A home with a dish", "A home with a cable outlet"],
                ["Multiple screens", "TV, phone, computer", "Usually one receiver each", "Usually one receiver each"],
              ],
            },
          },
          {
            p: "The biggest advantage of IPTV is freedom: the same service works at home, on the road and abroad, and you don't need an installer to start.",
          },
        ],
      },
      {
        h3: "Which devices work with IPTV?",
        blocks: [
          { p: "You can watch internet TV on equipment you most likely already own:" },
          {
            ul: [
              "Samsung and LG Smart TVs – you install an app from the TV's own store.",
              "Android TV and Google TV – install apps straight from Google Play.",
              "Amazon Fire TV Stick – one of the most popular and simplest options.",
              "Xiaomi Mi Box – an Android box that is easy to set up.",
              "iPhone and iPad – apps are available in the App Store.",
              "PC and Mac – any player that supports M3U lists will do.",
            ],
          },
        ],
      },
      {
        h3: "Which IPTV app should I use?",
        blocks: [
          { p: "The best app depends on your device. Four proven choices:" },
          {
            ul: [
              "IPTV Smarters Pro – runs on Android, iOS, Fire TV Stick and computers, with a very simple sign-in. See [how to install IPTV Smarters Pro](/blog/iptv-smarters-pro-jak-zainstalowac).",
              "TiviMate – comfortable on Android TV and Fire Stick, with a clear programme guide.",
              "Smart IPTV – a popular choice on Samsung and LG TVs.",
              "VLC – a free player for every system that opens M3U lists.",
            ],
          },
        ],
      },
      {
        h3: "Which set-top box do I need for IPTV?",
        blocks: [
          {
            p: "Usually none. A modern Smart TV runs apps on its own, so a separate box isn't needed.",
          },
          {
            p: "If your TV is older, a small streaming stick connected by HDMI is enough. The simplest options are the Fire TV Stick 4K or the Xiaomi Mi Box S: easy to use, quick and ready for 4K picture.",
          },
        ],
      },
      {
        h3: "How to start watching IPTV in 4 steps",
        blocks: [
          {
            ol: [
              "Choose a [plan](/#plans) that matches how long you want to subscribe.",
              "Place your order and enter the e-mail address where we send your access details.",
              "Install the app of your choice on your device.",
              "Sign in with the details we sent, or load the M3U list, and start the first channel.",
            ],
          },
          { p: "If anything goes wrong, [contact us](/contact) and we will help you set it up." },
        ],
      },
      {
        h3: "What internet speed do I need?",
        blocks: [
          { p: "A normal home broadband or fibre line is enough. Approximate figures for one device:" },
          {
            ul: [
              "HD picture – about 15 Mb/s,",
              "4K picture – about 25 Mb/s.",
            ],
          },
          {
            p: "If you watch on several screens at once, the figures add up. An Ethernet cable gives the most stable picture; on Wi-Fi, use the 5 GHz band and keep the router close to the TV.",
          },
        ],
      },
      {
        h3: "IPTV for Poles living abroad",
        blocks: [
          {
            p: "Internet TV is a convenient way to keep watching Polish programmes while living outside Poland. All you need is internet: no dish to mount and no contract with a local operator. The range of channels depends on the plan you choose, and availability may differ by country.",
          },
          {
            p: "When you compare providers, look at stability, technical support and compatibility with your equipment. The price depends on the subscription length, so compare our [plans](/#plans) and pick the one that fits.",
          },
        ],
      },
    ],
    ctaText: "Have questions? [Contact us](/contact) or read the [FAQ](/faq).",
  },
};

/** Five extra FAQ entries (appended after the Studio's questions). */
export const EXTRA_FAQ: { question: Record<SeoLocale, string>; answer: Record<SeoLocale, string> }[] = [
  {
    question: { pl: "Jaka aplikacja do IPTV?", en: "Which app should I use for IPTV?" },
    answer: {
      pl: "Wybór zależy od urządzenia. IPTV Smarters Pro działa na Androidzie, iOS, Fire TV Stick i w wielu telewizorach, a TiviMate jest wygodny na Android TV i Fire Stick. Na Samsungu i LG często używa się aplikacji Smart IPTV, a VLC wczytuje listę M3U na komputerze i telefonie. Wszystkie są proste w obsłudze: logujesz się danymi od nas albo wklejasz adres listy. Jeśli nie wiesz, którą wybrać, napisz do nas – dobierzemy aplikację do Twojego sprzętu i pomożemy ją skonfigurować.",
      en: "It depends on your device. IPTV Smarters Pro runs on Android, iOS, Fire TV Stick and many TVs, while TiviMate is comfortable on Android TV and Fire Stick. Samsung and LG owners often use the Smart IPTV app, and VLC loads an M3U list on a computer or phone. All of them are easy to use: you sign in with the details we send or paste the list address. If you are not sure which to pick, write to us and we will match an app to your device and help you set it up.",
    },
  },
  {
    question: { pl: "Jaki dekoder do IPTV – czy potrzebuję dodatkowego urządzenia?", en: "Which set-top box for IPTV – do I need extra equipment?" },
    answer: {
      pl: "Nie potrzebujesz specjalnego dekodera. Jeśli masz Smart TV Samsung, LG lub Android TV, zainstalujesz aplikację bezpośrednio w telewizorze. W starszym odbiorniku wystarczy przystawka podłączona kablem HDMI. Najprostszym wyborem jest Amazon Fire TV Stick 4K albo Xiaomi Mi Box S: są niewielkie, łatwe w konfiguracji i obsługują obraz 4K. Pamiętaj tylko o stabilnym internecie, najlepiej z dobrym zasięgiem Wi-Fi lub połączeniem kablowym.",
      en: "You don't need a special set-top box. If you have a Samsung, LG or Android Smart TV, you can install the app directly on the TV. On an older set, a small streaming stick connected by HDMI is enough. The simplest choice is the Amazon Fire TV Stick 4K or the Xiaomi Mi Box S: they are compact, easy to set up and support 4K picture. Just make sure your internet is stable, ideally with good Wi-Fi coverage or a wired connection.",
    },
  },
  {
    question: { pl: "Smart IPTV – jak zainstalować?", en: "Smart IPTV – how do I install it?" },
    answer: {
      pl: "Smart IPTV to aplikacja dostępna na wybranych telewizorach Samsung i LG. Zainstaluj ją ze sklepu z aplikacjami w telewizorze, uruchom i zanotuj adres MAC widoczny na ekranie. Potem wejdź na stronę producenta aplikacji, wpisz ten adres MAC oraz link do listy M3U i wyślij formularz. Po ponownym uruchomieniu aplikacji kanały powinny się wczytać. Aplikacja może być płatna, a jej dostępność zależy od modelu telewizora. Jeśli utkniesz, napisz do nas.",
      en: "Smart IPTV is an app available on selected Samsung and LG TVs. Install it from the TV's app store, open it and note the MAC address shown on screen. Then visit the app maker's website, enter that MAC address and the link to your M3U list, and submit the form. After you restart the app, the channels should load. The app may be paid, and availability depends on your TV model. If you get stuck, write to us.",
    },
  },
  {
    question: { pl: "IPTV – jakie kanały?", en: "IPTV – what channels are included?" },
    answer: {
      pl: "Zakres zależy od wybranego pakietu, dlatego nie obiecujemy z góry konkretnych stacji. W ofercie IPTV znajdziesz zwykle kategorie takie jak kanały ogólnopolskie, informacyjne, sportowe, filmowe i serialowe, dziecięce, dokumentalne, muzyczne oraz programy zagraniczne. Do tego dochodzą filmy i seriale na życzenie. Szczegóły każdego pakietu sprawdzisz w sekcji pakietów, a przed zakupem możesz zapytać nas o dokładną zawartość. Chętnie podpowiemy, który pakiet najlepiej pasuje do tego, co lubisz oglądać.",
      en: "The range depends on the plan you choose, so we don't promise specific stations up front. IPTV offers usually include categories such as national, news, sports, film and series, children's, documentary and music channels, plus international programmes. Films and series on demand are added on top. You can check the details of each plan in the plans section, and before you buy you can ask us exactly what is included.",
    },
  },
  {
    question: { pl: "IPTV – czy to legalne?", en: "Is IPTV legal?" },
    answer: {
      pl: "Sama technologia IPTV jest legalna – korzystają z niej operatorzy telekomunikacyjni i serwisy telewizyjne na całym świecie. O legalności konkretnej usługi decyduje to, czy dostawca ma prawa do dystrybucji udostępnianych treści. Dlatego warto zapytać każdego dostawcę, także nas, o źródło treści i warunki usługi oraz przeczytać regulamin. Świadomy wybór chroni Cię przed nieprzyjemnymi niespodziankami, takimi jak nagłe wyłączenie usługi czy brak pomocy technicznej.",
      en: "The IPTV technology itself is legal: telecom operators and TV services around the world use it. Whether a particular service is legal depends on whether the provider holds the distribution rights for the content it offers. That is why you should ask any provider, including us, about the source of the content and the terms of service, and read the policy. An informed choice protects you from unpleasant surprises.",
    },
  },
];

/** Adds the extra FAQ entries to the Studio's list (Polish and English only). */
export function withExtraFaq(faq: FaqPage, locale: Locale): FaqPage {
  if (!faq || !hasSeoContent(locale)) return faq;
  const extra = EXTRA_FAQ.map((e) => ({ question: e.question, answer: e.answer }));
  return { ...faq, questions: [...(faq.questions ?? []), ...extra] } as FaqPage;
}

/** Second half of the About section, appended to the first Studio `infoSection` text. */
export const ABOUT_EXTRA: Record<SeoLocale, string> = {
  pl: "Jak pracujemy? Zaczynamy od prostego pytania: na czym chcesz oglądać? Na tej podstawie podpowiadamy aplikację, która najlepiej pasuje do Twojego telewizora, telefonu lub przystawki, i przesyłamy dane dostępowe e-mailem. Jeśli korzystasz z listy M3U albo instalujesz aplikację po raz pierwszy, krok po kroku pomagamy ją skonfigurować.\n\nW ofercie znajdziesz pakiety na różne okresy z płatnością jednorazową, więc sam wybierasz, jak długo chcesz korzystać z usługi. Oglądasz w domu, w podróży albo za granicą – wszędzie tam, gdzie masz internet. Każdy pakiet opisujemy jasno, bez ukrytych warunków, a w razie pytań możesz skontaktować się z nami przez formularz lub WhatsApp. Zależy nam, żebyś po pierwszym uruchomieniu miał pewność, że wszystko działa tak, jak powinno, dlatego odpowiadamy na pytania także po zakupie i pomagamy rozwiązać problemy z obrazem lub logowaniem.",
  en: "How do we work? We start with a simple question: what do you want to watch on? Based on your answer, we suggest the app that fits your TV, phone or streaming box best, and we send your access details by e-mail. If you use an M3U list or install an app for the first time, we help you set it up step by step.\n\nOur plans cover different lengths of time with a one-time payment, so you decide how long you want to use the service. You can watch at home, on the road or abroad, anywhere you have internet. We describe every plan clearly, without hidden conditions, and if you have questions you can reach us through the contact form or WhatsApp. We want you to be sure that everything works as it should after the first start, so we also answer questions after the purchase and help with picture or sign-in problems.",
};

export function withLongerAbout(sections: InfoSection[], locale: Locale): InfoSection[] {
  if (!hasSeoContent(locale) || !sections.length) return sections;
  const [first, ...rest] = sections;
  const text = { ...first.text, [locale]: `${first.text?.[locale] ?? ""}\n\n${ABOUT_EXTRA[locale]}`.trim() };
  return [{ ...first, text } as InfoSection, ...rest];
}
