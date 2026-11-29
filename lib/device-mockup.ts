import type { Locale } from "./i18n";

/**
 * Text and images for the "device mockup" visual (components/DeviceMockup.tsx) shown
 * in the home page's about section. Edit here; every string needs all four languages (en, pl, tr, de).
 * Unsplash URLs are given without query params: lib/image-loader.ts adds w/q/format.
 */
type L = Record<Locale, string>;

export type MockupScreen = {
  id: string;
  tab: L;
  image: string;
  alt: L;
  /** Red pill (with pulsing dot) and dark glass pill in the top-left corner. */
  badges: [L, L];
  eyebrow: L;
  title: L;
  meta: L;
  /** Progress bar fill, 0–100. */
  progress: number;
  status: L;
};

const UNSPLASH = "https://images.unsplash.com/";

export const MOCKUP = {
  screens: [
    {
      id: "movies",
      tab: { en: "Movies 4K", pl: "Filmy 4K", tr: "4K Filmler", de: "Filme in 4K" },
      image: `${UNSPLASH}photo-1536440136628-849c177e76a1`,
      alt: {
        en: "Neon-lit cinema entrance – 4K movies on demand with IPTV Poland",
        pl: "Neonowe wejście do kina – filmy 4K na żądanie z IPTV Polska",
        tr: "Neon ışıklı sinema girişi – IPTV Polonya ile isteğe bağlı 4K filmler",
        de: "Neonbeleuchteter Kinoeingang – 4K-Filme auf Abruf mit IPTV Polen",
      },
      badges: [
        { en: "4K Premiere", pl: "Premiera 4K", tr: "4K Prömiyer", de: "4K-Premiere" },
        { en: "Dolby Atmos", pl: "Dolby Atmos", tr: "Dolby Atmos", de: "Dolby Atmos" },
      ],
      eyebrow: { en: "On Demand • Ultra HD Blockbuster", pl: "Na żądanie • Hit Ultra HD", tr: "İsteğe Bağlı • Ultra HD Gişe Filmi", de: "On Demand • Ultra-HD-Blockbuster" },
      title: { en: "Cyber Horizon: Beyond the Orbit", pl: "Cyber Horizon: Poza orbitą", tr: "Cyber Horizon: Yörüngenin Ötesinde", de: "Cyber Horizon: Jenseits des Orbits" },
      meta: {
        en: "2026 • Sci-Fi / Thriller • 2160p HDR10+ • Multi-Audio & Subtitles",
        pl: "2026 • Sci-Fi / Thriller • 2160p HDR10+ • Wiele ścieżek audio i napisy",
        tr: "2026 • Bilim Kurgu / Gerilim • 2160p HDR10+ • Çoklu Ses ve Altyazı",
        de: "2026 • Sci-Fi / Thriller • 2160p HDR10+ • Mehrere Tonspuren & Untertitel",
      },
      progress: 60,
      status: { en: "Live / 60FPS", pl: "Na żywo / 60FPS", tr: "Canlı / 60FPS", de: "Live / 60FPS" },
    },
    {
      id: "sports",
      tab: { en: "Live Sports", pl: "Sport na żywo", tr: "Canlı Spor", de: "Live-Sport" },
      image: `${UNSPLASH}photo-1574629810360-7efbbe195018`,
      alt: {
        en: "Football on the pitch – live sports in 4K with IPTV Poland",
        pl: "Piłka na boisku – sport na żywo w 4K z IPTV Polska",
        tr: "Sahada futbol – IPTV Polonya ile 4K canlı spor",
        de: "Fußball auf dem Rasen – Live-Sport in 4K mit IPTV Polen",
      },
      badges: [
        { en: "Live", pl: "Na żywo", tr: "Canlı", de: "Live" },
        { en: "Multi-Cam", pl: "Multi-Cam", tr: "Çoklu Kamera", de: "Multi-Cam" },
      ],
      eyebrow: { en: "Live • 4K Sports", pl: "Na żywo • Sport 4K", tr: "Canlı • 4K Spor", de: "Live • Sport in 4K" },
      title: { en: "Champions League: Matchday Live", pl: "Liga Mistrzów: mecz na żywo", tr: "Şampiyonlar Ligi: Canlı Maç Günü", de: "Champions League: Spieltag live" },
      meta: {
        en: "UEFA • Football • 2160p HDR • Multi-Camera & Commentary",
        pl: "UEFA • Piłka nożna • 2160p HDR • Wiele kamer i komentarz",
        tr: "UEFA • Futbol • 2160p HDR • Çoklu Kamera ve Yorum",
        de: "UEFA • Fußball • 2160p HDR • Mehrere Kameras & Kommentar",
      },
      progress: 72,
      status: { en: "Live / 60FPS", pl: "Na żywo / 60FPS", tr: "Canlı / 60FPS", de: "Live / 60FPS" },
    },
    {
      id: "tv",
      tab: { en: "Live TV", pl: "TV na żywo", tr: "Canlı TV", de: "Live-TV" },
      image: "/hero.jpeg",
      alt: {
        en: "Smart TV with a grid of live channels – IPTV Poland live TV",
        pl: "Smart TV z siatką kanałów na żywo – telewizja IPTV Polska",
        tr: "Canlı kanal ızgarasıyla Smart TV – IPTV Polonya canlı TV",
        de: "Smart TV mit Live-Sender-Raster – Live-TV von IPTV Polen",
      },
      badges: [
        { en: "Live", pl: "Na żywo", tr: "Canlı", de: "Live" },
        { en: "EPG", pl: "EPG", tr: "EPG", de: "EPG" },
      ],
      eyebrow: { en: "Live TV • 10,000+ Channels", pl: "TV na żywo • 10 000+ kanałów", tr: "Canlı TV • 10.000+ Kanal", de: "Live-TV • 10.000+ Sender" },
      title: { en: "Polish & International TV", pl: "Polska i zagraniczna telewizja", tr: "Polonya ve Uluslararası TV", de: "Polnisches & internationales TV" },
      meta: {
        en: "Polsat • TVN • Canal+ • EPG & Catch-up • 7-Day Archive",
        pl: "Polsat • TVN • Canal+ • EPG i Catch-up • Archiwum 7 dni",
        tr: "Polsat • TVN • Canal+ • EPG ve Catch-up • 7 Günlük Arşiv",
        de: "Polsat • TVN • Canal+ • EPG & Catch-up • 7-Tage-Archiv",
      },
      progress: 45,
      status: { en: "Live / 50FPS", pl: "Na żywo / 50FPS", tr: "Canlı / 50FPS", de: "Live / 50FPS" },
    },
  ] satisfies MockupScreen[],
  stream: { en: "4K HEVC Stream • 28.4 Mbps", pl: "Strumień 4K HEVC • 28,4 Mb/s", tr: "4K HEVC Yayın • 28,4 Mbps", de: "4K-HEVC-Stream • 28,4 Mbit/s" },
  vod: {
    image: `${UNSPLASH}photo-1489599849927-2ee91cede3ba`,
    alt: { en: "Red cinema seats", pl: "Czerwone fotele kinowe", tr: "Kırmızı sinema koltukları", de: "Rote Kinosessel" },
    label: { en: "VOD Library", pl: "Biblioteka VOD", tr: "VOD Kütüphanesi", de: "VOD-Bibliothek" },
    title: { en: "60,000+ Movies", pl: "60 000+ filmów", tr: "60.000+ Film", de: "60.000+ Filme" },
    sub: { en: "Updated Daily in 4K HDR", pl: "Nowości codziennie w 4K", tr: "Her Gün 4K HDR ile Güncellenir", de: "Täglich neu in 4K HDR" },
  },
  sport: {
    image: `${UNSPLASH}photo-1522778119026-d647f0596c20`,
    alt: { en: "Football stadium under floodlights", pl: "Stadion piłkarski w świetle jupiterów", tr: "Projektör ışıkları altında futbol stadyumu", de: "Fußballstadion unter Flutlicht" },
    live: { en: "Live", pl: "Live", tr: "Canlı", de: "Live" },
    label: { en: "Sports 4K", pl: "Sport 4K", tr: "4K Spor", de: "Sport in 4K" },
    fps: { en: "60 FPS", pl: "60 FPS", tr: "60 FPS", de: "60 FPS" },
    title: { en: "Champions League", pl: "Liga Mistrzów", tr: "Şampiyonlar Ligi", de: "Champions League" },
    sub: { en: "Stadium Feed • Zero Delay", pl: "Obraz ze stadionu • Bez opóźnień", tr: "Stadyum Yayını • Sıfır Gecikme", de: "Stadion-Feed • Ohne Verzögerung" },
  },
  categories: [
    { label: { en: "Cinema", pl: "Kino", tr: "Sinema", de: "Kino" }, dot: "bg-warm-2" },
    { label: { en: "Sports PPV", pl: "Sport PPV", tr: "PPV Spor", de: "Sport-PPV" }, dot: "bg-cool-1" },
    { label: { en: "News & Kids", pl: "Wiadomości i bajki", tr: "Haber ve Çocuk", de: "News & Kinder" }, dot: "bg-tint" },
  ],
  aria: {
    tabs: { en: "Content type", pl: "Rodzaj treści", tr: "İçerik türü", de: "Inhaltstyp" },
    categories: { en: "Categories", pl: "Kategorie", tr: "Kategoriler", de: "Kategorien" },
    play: { en: "Play {name}", pl: "Odtwórz {name}", tr: "{name} oynat", de: "{name} abspielen" },
    scroll: { en: "Scroll to the next section", pl: "Przewiń do następnej sekcji", tr: "Sonraki bölüme kaydır", de: "Zum nächsten Abschnitt scrollen" },
    stage: { en: "IPTV Poland on a Smart TV", pl: "IPTV Polska na Smart TV", tr: "Smart TV'de IPTV Polonya", de: "IPTV Polen auf einem Smart TV" },
  },
};
