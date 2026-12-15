// Mirrors the Studio schema in ../iptv-polanda/schemaTypes.
// Every translatable field is a `localeString` / `localeText` object: { en, pl, tr, de }.

type Lang = "en" | "pl" | "tr" | "de";

export type LocaleValue = { [L in Lang]?: string | null } | null | undefined;

/** `localeTags`: comma-separated text per language (older documents store a list per language). */
export type LocaleTags = { [L in Lang]?: string | string[] | null } | null | undefined;

export type SanityImage = {
  _type?: "image";
  asset?: { _ref: string; _type?: "reference" };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

export type Seo = {
  metaTitle?: LocaleValue;
  metaDescription?: LocaleValue;
  /** `localeTags` (a plain string[] in documents saved before keywords were translated). */
  keywords?: LocaleTags | string[];
  canonicalUrl?: string;
  noIndex?: boolean;
  ogTitle?: LocaleValue;
  ogDescription?: LocaleValue;
  ogImage?: SanityImage;
  ogType?: "website" | "article" | "product";
} | null;

export type HomePage = {
  title?: LocaleValue;
  shortDescription?: LocaleValue;
  seo?: Seo;
} | null;

export type AboutPage = {
  title?: LocaleValue;
  description?: LocaleValue;
  list?: { icone?: string; text?: LocaleValue }[] | null;
  seo?: Seo;
} | null;

export type FaqPage = {
  title?: LocaleValue;
  questions?: { question?: LocaleValue; answer?: LocaleValue }[] | null;
  seo?: Seo;
} | null;

export type BlogPage = {
  title?: LocaleValue;
  description?: LocaleValue;
  postsPerPage?: number;
  seo?: Seo;
} | null;

export type ContactInfo = {
  whatsapp?: string;
  whatsappIcon?: SanityImage;
  email?: string;
  facebook?: string;
  address?: LocaleValue;
} | null;

export type Footer = { title?: LocaleValue; text?: LocaleValue } | null;

export type Navbar = { names?: LocaleValue[] | null; ctaLabel?: LocaleValue } | null;

export type PlanSection = {
  title?: LocaleValue;
  shorttext?: LocaleValue;
} | null;

export type InfoSection = {
  _id: string;
  name?: string;
  title?: LocaleValue;
  text?: LocaleValue;
  image?: SanityImage;
  imagePosition?: "left" | "right";
};

export type Plan = {
  _id: string;
  title?: LocaleValue;
  Shortdescription?: LocaleValue;
  description?: LocaleValue;
  /** PLN (zł). */
  price?: number;
  oldPrice?: number;
  /** EUR (€). */
  priceEur?: number;
  oldPriceEur?: number;
  image?: SanityImage;
  salesCount?: number;
  /** `localeSlug`, projected to plain strings: { en, pl, tr, de }. */
  slug?: LocaleValue;
  seo?: Seo;
  /** Only loaded on the plan page. */
  reviews?: Review[] | null;
};

/** A `review` document: written in the Studio, one language, shown as typed. */
export type Review = {
  _id: string;
  _createdAt: string;
  fullname?: string;
  country?: string;
  stars?: number;
  description?: string;
};

export type Category = { _id: string; title?: LocaleValue; color?: string };

export type Post = {
  _id: string;
  _updatedAt?: string;
  title?: LocaleValue;
  slug?: string;
  coverImage?: SanityImage;
  categories?: Category[] | null;
  tags?: string[] | null;
  author?: { name?: string; avatar?: SanityImage } | null;
  status?: "draft" | "published" | "archived";
  publishedAt?: string;
  featured?: boolean;
  excerpt?: LocaleValue;
  body?: LocaleValue;
  seo?: Seo;
};

/** Shape of ROUTE_INDEX_QUERY (only what sitemaps and static params need). */
type Indexing = { _updatedAt: string; noIndex: boolean; canonicalUrl?: string | null };
type Availability = Record<Lang, boolean>;

export type RouteIndexData = {
  singletons: (Indexing & { _type: "homePage" | "aboutPage" | "faqPage" | "blogPage" | "contactInfo" })[];
  plans: (Indexing & Availability & { slug: LocaleValue; title?: LocaleValue; price?: number; priceEur?: number; reviewedAt?: string | null })[];
  posts: (Indexing & { slug: string; title?: LocaleValue; publishedAt?: string })[];
};
