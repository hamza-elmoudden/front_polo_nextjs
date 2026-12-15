import type { Review } from "./sanity/types";

/** Reviews with an author and a star rating: the ones that are shown and counted. */
export function ratedReviews(reviews: Review[] | null | undefined) {
  return (reviews ?? []).filter((r): r is Review & { fullname: string; stars: number } => Boolean(r.fullname && r.stars));
}

export function averageStars(reviews: { stars: number }[]) {
  return reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length;
}
