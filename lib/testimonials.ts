import type { Locale } from "./i18n";

type L = Record<Locale, string>;

export type Country = "us" | "ca" | "gb" | "fr" | "br" | "tr" | "mx";

/** Flag + localized country name, shown on the chips and under each reviewer. */
export const COUNTRIES: Record<Country, { flag: string; name: L }> = {
  us: { flag: "🇺🇸", name: { en: "United States", pl: "Stany Zjednoczone", tr: "Amerika Birleşik Devletleri", de: "Vereinigte Staaten" } },
  ca: { flag: "🇨🇦", name: { en: "Canada", pl: "Kanada", tr: "Kanada", de: "Kanada" } },
  gb: { flag: "🇬🇧", name: { en: "United Kingdom", pl: "Wielka Brytania", tr: "Birleşik Krallık", de: "Vereinigtes Königreich" } },
  fr: { flag: "🇫🇷", name: { en: "France", pl: "Francja", tr: "Fransa", de: "Frankreich" } },
  br: { flag: "🇧🇷", name: { en: "Brazil", pl: "Brazylia", tr: "Brezilya", de: "Brasilien" } },
  tr: { flag: "🇹🇷", name: { en: "Türkiye", pl: "Turcja", tr: "Türkiye", de: "Türkei" } },
  mx: { flag: "🇲🇽", name: { en: "Mexico", pl: "Meksyk", tr: "Meksika", de: "Mexiko" } },
};

export type Testimonial = {
  name: string;
  country: Country;
  /** 1–5 stars. */
  rating: number;
  /** Plan length in months, shown as a badge. */
  months: number;
  quote: L;
};

/** Hard-coded strings of the testimonials section (components/TestimonialsSection.tsx). */
export const TESTIMONIALS_UI: Record<Locale, { label: string; title: string; sub: string; rating: string; countries: string; plan: string; stars: string }> = {
  en: {
    label: "Testimonials",
    title: "Loved by Viewers Around the World",
    sub: "What subscribers in the US, Canada, the UK, France, Brazil, Turkey and Mexico say about us.",
    rating: "average rating",
    countries: "countries",
    plan: "{n}-month plan",
    stars: "{n} out of 5 stars",
  },
  pl: {
    label: "Opinie",
    title: "Doceniani przez widzów na całym świecie",
    sub: "Co mówią o nas abonenci z USA, Kanady, Wielkiej Brytanii, Francji, Brazylii, Turcji i Meksyku.",
    rating: "średnia ocena",
    countries: "krajów",
    plan: "Pakiet {n} mies.",
    stars: "{n} na 5 gwiazdek",
  },
  tr: {
    label: "Yorumlar",
    title: "Dünyanın Dört Bir Yanındaki İzleyicilerin Gözdesi",
    sub: "ABD, Kanada, İngiltere, Fransa, Brezilya, Türkiye ve Meksika'daki abonelerimiz hakkımızda ne diyor?",
    rating: "ortalama puan",
    countries: "ülke",
    plan: "{n} aylık paket",
    stars: "5 üzerinden {n} yıldız",
  },
  de: {
    label: "Kundenstimmen",
    title: "Beliebt bei Zuschauern weltweit",
    sub: "Was Abonnenten in den USA, Kanada, Großbritannien, Frankreich, Brasilien, der Türkei und Mexiko über uns sagen.",
    rating: "Durchschnittsbewertung",
    countries: "Länder",
    plan: "{n}-Monats-Paket",
    stars: "{n} von 5 Sternen",
  },
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Camille D.",
    country: "fr",
    rating: 5,
    months: 3,
    quote: {
      en: "I tried the free trial and subscribed the same day. Huge VOD library with French subtitles, and it works on every device at home.",
      pl: "Wypróbowałam darmowy test i tego samego dnia wykupiłam abonament. Ogromna biblioteka VOD z francuskimi napisami i działa na każdym urządzeniu w domu.",
      tr: "Ücretsiz denemeyi kullandım ve aynı gün abone oldum. Fransızca altyazılı devasa bir VOD arşivi var ve evdeki her cihazda çalışıyor.",
      de: "Ich habe den kostenlosen Test ausprobiert und noch am selben Tag abonniert. Riesige VOD-Bibliothek mit französischen Untertiteln, läuft auf jedem Gerät zu Hause.",
    },
  },
  {
    name: "Lucas M.",
    country: "br",
    rating: 5,
    months: 12,
    quote: {
      en: "Brasileirão, Libertadores and all the novelas. Stable even during the big matches. Highly recommended!",
      pl: "Brasileirão, Libertadores i wszystkie telenowele. Stabilnie nawet podczas wielkich meczów. Gorąco polecam!",
      tr: "Brasileirão, Libertadores ve tüm diziler. Büyük maçlarda bile kesintisiz. Kesinlikle tavsiye ederim!",
      de: "Brasileirão, Libertadores und alle Telenovelas. Stabil selbst bei den großen Spielen. Absolut empfehlenswert!",
    },
  },
  {
    name: "Emre K.",
    country: "tr",
    rating: 5,
    months: 6,
    quote: {
      en: "All the Turkish channels and Süper Lig live, plus great movies for the kids. The EPG makes it really easy to use.",
      pl: "Wszystkie tureckie kanały i Süper Lig na żywo, do tego świetne filmy dla dzieci. Dzięki EPG obsługa jest naprawdę prosta.",
      tr: "Tüm Türk kanalları ve Süper Lig canlı, üstelik çocuklar için harika filmler. EPG sayesinde kullanımı çok kolay.",
      de: "Alle türkischen Sender und die Süper Lig live, dazu tolle Filme für die Kinder. Mit dem EPG ist die Bedienung wirklich einfach.",
    },
  },
  {
    name: "Alejandra G.",
    country: "mx",
    rating: 5,
    months: 3,
    quote: {
      en: "Liga MX, boxing PPV and my favourite series, all on my phone and TV. Great value compared to cable.",
      pl: "Liga MX, gale bokserskie PPV i moje ulubione seriale — na telefonie i telewizorze. Świetna cena w porównaniu z kablówką.",
      tr: "Liga MX, boks PPV ve en sevdiğim diziler; hepsi telefonumda ve televizyonumda. Kabloya göre çok uygun fiyatlı.",
      de: "Liga MX, Box-PPV und meine Lieblingsserien, alles auf Handy und TV. Super Preis im Vergleich zum Kabelfernsehen.",
    },
  },
  {
    name: "Michael R.",
    country: "us",
    rating: 5,
    months: 12,
    quote: {
      en: "Every NFL game in HD with zero buffering. Setup on my Firestick took five minutes. Best money I've spent this year.",
      pl: "Każdy mecz NFL w HD bez buforowania. Konfiguracja na Firesticku zajęła pięć minut. Najlepiej wydane pieniądze w tym roku.",
      tr: "Her NFL maçı HD ve sıfır donma. Firestick kurulumu beş dakika sürdü. Bu yıl harcadığım en iyi para.",
      de: "Jedes NFL-Spiel in HD ohne Puffern. Die Einrichtung auf meinem Firestick dauerte fünf Minuten. Das beste Geld, das ich dieses Jahr ausgegeben habe.",
    },
  },
  {
    name: "Oliver H.",
    country: "gb",
    rating: 5,
    months: 6,
    quote: {
      en: "Premier League, Sky Sports and the kids' channels in one place. Picture quality is better than my old cable box.",
      pl: "Premier League, Sky Sports i kanały dla dzieci w jednym miejscu. Jakość obrazu lepsza niż w moim starym dekoderze.",
      tr: "Premier Lig, Sky Sports ve çocuk kanalları tek yerde. Görüntü kalitesi eski kablo kutumdan daha iyi.",
      de: "Premier League, Sky Sports und die Kindersender an einem Ort. Die Bildqualität ist besser als bei meiner alten Kabelbox.",
    },
  },
  {
    name: "Beatriz S.",
    country: "br",
    rating: 5,
    months: 6,
    quote: {
      en: "I live abroad and can watch Globo and all the Brazilian channels again. It feels like being home.",
      pl: "Mieszkam za granicą i znów mogę oglądać Globo i wszystkie brazylijskie kanały. Czuję się jak w domu.",
      tr: "Yurt dışında yaşıyorum ve yeniden Globo ile tüm Brezilya kanallarını izleyebiliyorum. Evdeymiş gibi hissediyorum.",
      de: "Ich lebe im Ausland und kann wieder Globo und alle brasilianischen Sender schauen. Es fühlt sich an wie zu Hause.",
    },
  },
  {
    name: "Zeynep A.",
    country: "tr",
    rating: 4,
    months: 12,
    quote: {
      en: "Great selection of Turkish series and news. Had a small setup question and they walked me through it right away.",
      pl: "Świetny wybór tureckich seriali i wiadomości. Miałam drobne pytanie o konfigurację i od razu mi pomogli.",
      tr: "Türk dizileri ve haberlerde harika bir seçki. Kurulumla ilgili küçük bir sorum vardı, hemen yardımcı oldular.",
      de: "Tolle Auswahl an türkischen Serien und Nachrichten. Ich hatte eine kleine Frage zur Einrichtung und wurde sofort Schritt für Schritt begleitet.",
    },
  },
  {
    name: "Diego H.",
    country: "mx",
    rating: 5,
    months: 12,
    quote: {
      en: "Every Liga MX and NFL game without interruptions. My whole family uses it every day. Totally worth it.",
      pl: "Każdy mecz Liga MX i NFL bez przerw. Cała rodzina korzysta codziennie. Zdecydowanie warto.",
      tr: "Her Liga MX ve NFL maçı kesintisiz. Bütün ailem her gün kullanıyor. Kesinlikle değer.",
      de: "Jedes Liga-MX- und NFL-Spiel ohne Unterbrechungen. Die ganze Familie nutzt es täglich. Absolut lohnenswert.",
    },
  },
  {
    name: "Ashley P.",
    country: "us",
    rating: 4,
    months: 1,
    quote: {
      en: "Started with one month to test it and I'm already upgrading to the yearly plan. Channel list is massive.",
      pl: "Zaczęłam od jednego miesiąca na próbę, a już przechodzę na pakiet roczny. Lista kanałów jest ogromna.",
      tr: "Denemek için bir ayla başladım, şimdiden yıllık pakete geçiyorum. Kanal listesi devasa.",
      de: "Ich habe mit einem Monat zum Testen angefangen und wechsle schon zum Jahrespaket. Die Senderliste ist riesig.",
    },
  },
  {
    name: "Marc-André B.",
    country: "ca",
    rating: 5,
    months: 12,
    quote: {
      en: "We cut cable and don't miss it at all. RDS, TSN and every Canadiens game. Activation was instant.",
      pl: "Zrezygnowaliśmy z kablówki i wcale za nią nie tęsknimy. RDS, TSN i każdy mecz Canadiens. Aktywacja była natychmiastowa.",
      tr: "Kabloyu bıraktık ve hiç aramıyoruz. RDS, TSN ve tüm Canadiens maçları. Aktivasyon anında oldu.",
      de: "Wir haben Kabel gekündigt und vermissen es kein bisschen. RDS, TSN und jedes Canadiens-Spiel. Die Aktivierung ging sofort.",
    },
  },
  {
    name: "Sophie L.",
    country: "ca",
    rating: 5,
    months: 3,
    quote: {
      en: "Works perfectly on our Samsung TV and the kids' tablets. Support answered on WhatsApp within minutes.",
      pl: "Działa idealnie na naszym telewizorze Samsung i tabletach dzieci. Wsparcie odpowiedziało na WhatsAppie w kilka minut.",
      tr: "Samsung televizyonumuzda ve çocukların tabletlerinde kusursuz çalışıyor. Destek WhatsApp'tan dakikalar içinde yanıt verdi.",
      de: "Läuft perfekt auf unserem Samsung-TV und den Tablets der Kinder. Der Support hat auf WhatsApp innerhalb von Minuten geantwortet.",
    },
  },
];
