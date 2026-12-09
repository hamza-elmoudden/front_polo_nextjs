import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "./env";
import type { ContactInfo, SanityImage } from "./types";

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImage) {
  return builder.image(source).auto("format").fit("max");
}

export function hasImage(img?: SanityImage | null): img is SanityImage {
  return Boolean(img?.asset?._ref);
}

/** URL of the WhatsApp icon uploaded in Contact Info, or null (callers fall back to the built-in SVG). */
export function whatsappIconUrl(contact: ContactInfo) {
  return hasImage(contact?.whatsappIcon) ? urlFor(contact.whatsappIcon).width(72).height(72).url() : null;
}
