import type { Locale } from "./i18n";

type L = Record<Locale, string>;

export type FeatureIcon = "tv" | "film" | "trophy" | "uhd" | "devices" | "clock";

export type Feature = {
  icon: FeatureIcon;
  /** Accent colour (a token from app/globals.css): icon, hover border, glow and spotlight. Shown on the dark accent-deep card, so every value is ≥ 3:1 there. */
  accent: string;
  pill: L;
  title: L;
  text: L;
};

/** Cards of the home page "Features" section (components/FeaturesSection.tsx). */
export const FEATURES: Feature[] = [
  {
    icon: "tv",
    accent: "var(--color-cool-1)",
    pill: { en: "18,000+ Channels", pl: "18 000+ kanałów", tr: "18.000+ Kanal", de: "18.000+ Sender" },
    title: { en: "Live TV Channels", pl: "Kanały TV na żywo", tr: "Canlı TV Kanalları", de: "Live-TV-Sender" },
    text: {
      en: "Access thousands of international, national, news, documentary, and entertainment networks from the US, UK, Europe, Middle East, and worldwide.",
      pl: "Tysiące kanałów międzynarodowych, krajowych, informacyjnych, dokumentalnych i rozrywkowych z USA, Wielkiej Brytanii, Europy, Bliskiego Wschodu i całego świata.",
      tr: "ABD, İngiltere, Avrupa, Orta Doğu ve dünyanın dört bir yanından binlerce uluslararası, ulusal, haber, belgesel ve eğlence kanalına erişin.",
      de: "Tausende internationale, nationale, Nachrichten-, Doku- und Unterhaltungssender aus den USA, Großbritannien, Europa, dem Nahen Osten und der ganzen Welt.",
    },
  },
  {
    icon: "film",
    accent: "var(--color-warm-1)",
    pill: { en: "60,000+ VOD", pl: "60 000+ VOD", tr: "60.000+ VOD", de: "60.000+ VOD" },
    title: { en: "Movies & TV Series", pl: "Filmy i seriale", tr: "Filmler ve Diziler", de: "Filme & Serien" },
    text: {
      en: "Binge the latest box-office premieres, trending series, and classic cinema on demand with multi-language subtitles and Dolby Surround sound.",
      pl: "Najnowsze premiery kinowe, popularne seriale i klasyka kina na żądanie — z napisami w wielu językach i dźwiękiem Dolby Surround.",
      tr: "En yeni vizyon filmleri, popüler diziler ve sinema klasikleri isteğe bağlı olarak — çok dilli altyazı ve Dolby Surround sesle.",
      de: "Die neuesten Kinopremieren, angesagte Serien und Filmklassiker auf Abruf – mit mehrsprachigen Untertiteln und Dolby-Surround-Sound.",
    },
  },
  {
    icon: "trophy",
    accent: "var(--color-tint)",
    pill: { en: "PPV & 60 FPS", pl: "PPV i 60 FPS", tr: "PPV ve 60 FPS", de: "PPV & 60 FPS" },
    title: { en: "Live Sports", pl: "Sport na żywo", tr: "Canlı Spor", de: "Live-Sport" },
    text: {
      en: "Never miss a goal or knockout. Watch top football leagues, Formula 1, UFC PPV events, NBA, and NFL in smooth 60fps feeds.",
      pl: "Nie przegap żadnego gola ani nokautu. Najlepsze ligi piłkarskie, Formuła 1, gale UFC PPV, NBA i NFL w płynnym obrazie 60 kl./s.",
      tr: "Hiçbir golü veya nakavtı kaçırmayın. En iyi futbol ligleri, Formula 1, UFC PPV etkinlikleri, NBA ve NFL akıcı 60 fps yayınlarla.",
      de: "Verpasse kein Tor und keinen K.o. Top-Fußballligen, Formel 1, UFC-PPV-Events, NBA und NFL in flüssigen 60 fps.",
    },
  },
  {
    icon: "uhd",
    accent: "var(--color-warm-2)",
    pill: { en: "4K UHD / HEVC", pl: "4K UHD / HEVC", tr: "4K UHD / HEVC", de: "4K UHD / HEVC" },
    title: { en: "HD & 4K Streaming", pl: "Streaming HD i 4K", tr: "HD ve 4K Yayın", de: "HD- & 4K-Streaming" },
    text: {
      en: "Powered by H.265 HEVC compression and adaptive bitrate streaming so you enjoy razor-sharp 4K, Full HD, and HD playback on any internet speed.",
      pl: "Kompresja H.265 HEVC i adaptacyjny bitrate zapewniają ostry jak brzytwa obraz 4K, Full HD i HD przy każdej prędkości internetu.",
      tr: "H.265 HEVC sıkıştırma ve uyarlanabilir bit hızı sayesinde her internet hızında jilet gibi keskin 4K, Full HD ve HD görüntünün keyfini çıkarın.",
      de: "H.265-HEVC-Kompression und adaptive Bitrate sorgen für gestochen scharfes 4K-, Full-HD- und HD-Bild bei jeder Internetgeschwindigkeit.",
    },
  },
  {
    icon: "devices",
    accent: "var(--color-cool-1)",
    pill: { en: "All Platforms", pl: "Wszystkie platformy", tr: "Tüm Platformlar", de: "Alle Plattformen" },
    title: { en: "Multi-Device Compatibility", pl: "Działa na każdym urządzeniu", tr: "Çoklu Cihaz Uyumluluğu", de: "Auf jedem Gerät" },
    text: {
      en: "Stream effortlessly across Samsung & LG Smart TVs, Amazon Firestick, Apple TV, Android boxes, iOS, Windows, Mac, and MAG portals.",
      pl: "Oglądaj bez problemu na telewizorach Samsung i LG Smart TV, Amazon Firestick, Apple TV, przystawkach Android, iOS, Windows, Mac i portalach MAG.",
      tr: "Samsung ve LG Smart TV'ler, Amazon Firestick, Apple TV, Android kutular, iOS, Windows, Mac ve MAG portallarında zahmetsizce izleyin.",
      de: "Streame mühelos auf Samsung- und LG-Smart-TVs, Amazon Firestick, Apple TV, Android-Boxen, iOS, Windows, Mac und MAG-Portalen.",
    },
  },
  {
    icon: "clock",
    accent: "var(--color-warm-5)",
    pill: { en: "EPG + Catch-Up", pl: "EPG + Catch-Up", tr: "EPG + Catch-Up", de: "EPG + Catch-Up" },
    title: { en: "24/7 Entertainment", pl: "Rozrywka 24/7", tr: "7/24 Eğlence", de: "Unterhaltung rund um die Uhr" },
    text: {
      en: "Non-stop round-the-clock streaming complete with a real-time Electronic Program Guide (EPG), 7-day TV catch-up, and dedicated 24/7 assistance.",
      pl: "Streaming bez przerwy przez całą dobę, z elektronicznym przewodnikiem po programach (EPG) w czasie rzeczywistym, 7-dniowym catch-up i wsparciem 24/7.",
      tr: "Gerçek zamanlı Elektronik Program Rehberi (EPG), 7 günlük catch-up ve 7/24 özel destekle kesintisiz yayın.",
      de: "Streaming rund um die Uhr mit elektronischem Programmführer (EPG) in Echtzeit, 7 Tage Catch-up und Support rund um die Uhr.",
    },
  },
];
