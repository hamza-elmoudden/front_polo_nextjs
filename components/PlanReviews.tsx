import { Stars } from "@/components/TestimonialsSection";
import { INTL_LOCALE, type Dict, type Locale } from "@/lib/i18n";
import { averageStars, ratedReviews } from "@/lib/reviews";
import type { Review } from "@/lib/sanity/types";
import { TESTIMONIALS_UI } from "@/lib/testimonials";
import { panel, sectionTitle } from "@/lib/ui";

type Props = { reviews: Review[] | null | undefined; locale: Locale; labels: Dict["reviews"] };

/** The Studio reviews of one plan; renders nothing while the plan has none. */
export function PlanReviews({ reviews, locale, labels }: Props) {
  const rated = ratedReviews(reviews);
  if (!rated.length) return null;

  const average = averageStars(rated);
  const averageText = average.toLocaleString(INTL_LOCALE[locale], { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const starsLabel = (n: string | number) => TESTIMONIALS_UI[locale].stars.replace("{n}", String(n));

  return (
    <div id="reviews" className="mx-auto mt-16 max-w-[1100px]">
      <h2 className={sectionTitle}>{labels.title}</h2>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="text-[2rem] leading-none font-black text-accent">{averageText}</span>
        <Stars rating={Math.round(average)} label={starsLabel(averageText)} className="size-5" />
        <span className="text-[0.9rem] text-subtle">{labels.count.replace("{n}", String(rated.length))}</span>
      </div>
      <ul className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
        {rated.map((review) => (
          <li key={review._id} className={`${panel} flex flex-col gap-4`}>
            <Stars rating={review.stars} label={starsLabel(review.stars)} />
            <p className="flex-1 text-[0.95rem] leading-[1.7] whitespace-pre-line text-fg">{review.description}</p>
            <div>
              <span className="block font-bold text-accent">{review.fullname}</span>
              <span className="block text-[0.82rem] text-subtle">{review.country}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
