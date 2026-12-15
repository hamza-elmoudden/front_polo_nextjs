import { getI18n } from "@/lib/locale";
import { COUNTRIES, TESTIMONIALS, TESTIMONIALS_UI, type Country, type Testimonial } from "@/lib/testimonials";
import { section, sectionHeadCenter } from "@/lib/ui";

type Ui = (typeof TESTIMONIALS_UI)["en"];

export function Stars({ rating, label, className = "size-4" }: { rating: number; label: string; className?: string }) {
  return (
    <span role="img" aria-label={label} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          aria-hidden
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className={`${className} ${i <= rating ? "fill-warm-5 stroke-warm-5" : "fill-none stroke-warm-5/70"}`}
        >
          <path d="m12 2.5 2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5Z" />
        </svg>
      ))}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(/[\s-]+/)
    .filter((p) => /^\p{L}/u.test(p))
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

function Card({ item, locale, ui, hidden }: { item: Testimonial; locale: keyof typeof TESTIMONIALS_UI; ui: Ui; hidden: boolean }) {
  const country = COUNTRIES[item.country];
  return (
    <li aria-hidden={hidden || undefined} className="w-[340px] shrink-0 max-[480px]:w-[280px]">
      <figure className="flex h-full flex-col rounded-[20px] border border-white/10 bg-accent-deep p-6 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-tint/40 hover:shadow-[0_24px_60px_-24px_color-mix(in_srgb,var(--color-tint)_45%,transparent)] motion-reduce:hover:translate-y-0">
        <div className="flex items-center justify-between gap-3">
          <Stars rating={item.rating} label={ui.stars.replace("{n}", String(item.rating))} />
          <span className="rounded-full border border-tint/30 bg-tint/10 px-3 py-1 text-[0.72rem] font-bold whitespace-nowrap text-tint">
            {ui.plan.replace("{n}", String(item.months))}
          </span>
        </div>
        <blockquote className="mt-6 mb-6 flex-1 text-[0.98rem] leading-[1.7] text-white/90">
          <p>“{item.quote[locale]}”</p>
        </blockquote>
        <figcaption className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint text-sm font-extrabold text-on-tint"
          >
            {initials(item.name)}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-bold text-white">{item.name}</span>
            <span className="block truncate text-[0.82rem] text-tint/75">
              <span aria-hidden>{country.flag}</span> {country.name[locale]}
            </span>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

/** One marquee row; the list is doubled so the -50% keyframe loops seamlessly. */
function Row({ items, reverse, ...rest }: { items: Testimonial[]; reverse?: boolean; locale: keyof typeof TESTIMONIALS_UI; ui: Ui }) {
  return (
    <div className="group overflow-x-clip mask-[linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className={`flex w-max gap-6 py-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
          reverse ? "animate-scroll-rtl [animation-duration:70s]" : "animate-scroll-ltr [animation-duration:60s]"
        }`}
      >
        {[...items, ...items].map((item, i) => (
          <Card key={i} item={item} hidden={i >= items.length} {...rest} />
        ))}
      </ul>
    </div>
  );
}

/** "Testimonials" section: rating summary, country chips and two opposite marquee rows of reviews. */
export async function TestimonialsSection() {
  const { locale } = await getI18n();
  const ui = TESTIMONIALS_UI[locale];
  const average = TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / TESTIMONIALS.length;
  const countries = Object.keys(COUNTRIES) as Country[];
  const half = Math.ceil(TESTIMONIALS.length / 2);
  const averageText = average.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className={`${section} relative isolate overflow-hidden bg-deep max-md:px-0!`}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(color-mix(in_srgb,var(--color-tint)_10%,transparent)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,#000_40%,transparent_80%)]" />
        <div className="absolute -top-40 -left-40 size-[520px] rounded-full bg-linear-135 from-cool-1/15 to-warm-2/15 blur-[120px]" />
      </div>

      <div className={`${sectionHeadCenter} mx-auto max-w-[760px] px-5`}>
        <span className="mb-4 inline-block text-xs font-bold tracking-[0.16em] text-tint uppercase">{ui.label}</span>
        <h2
          id="testimonials-title"
          className="mb-4 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.2] font-extrabold text-white"
        >
          {ui.title}
        </h2>
        <p className="mx-auto max-w-[560px] text-base leading-[1.8] text-tint/85">{ui.sub}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          <div className="flex items-center gap-3">
            <span className="text-[2.4rem] leading-none font-black text-white">{averageText}</span>
            <span className="text-left">
              <Stars rating={Math.round(average)} label={ui.stars.replace("{n}", averageText)} />
              <span className="mt-1 block text-[0.8rem] text-tint/75">{ui.rating}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[2.4rem] leading-none font-black text-white">{countries.length}</span>
            <span className="text-[0.8rem] text-tint/75">{ui.countries}</span>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {countries.map((c) => (
            <li
              key={c}
              className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[0.8rem] font-semibold text-white/85"
            >
              <span aria-hidden>{COUNTRIES[c].flag}</span> {COUNTRIES[c].name[locale]}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <Row items={TESTIMONIALS.slice(0, half)} locale={locale} ui={ui} />
        <Row items={TESTIMONIALS.slice(half)} reverse locale={locale} ui={ui} />
      </div>
    </section>
  );
}
