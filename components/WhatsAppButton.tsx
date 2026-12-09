import { WhatsAppIcon } from "./WhatsAppIcon";

type Props = { href: string; icon?: string | null; label: string };

/** Floating WhatsApp chat button, bottom-right on every page (ScrollToTop sits bottom-left). */
export function WhatsAppButton({ href, icon, label }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed right-6 bottom-6 z-90 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1ebe5b] focus-visible:ring-4 focus-visible:ring-[#25d366]/40 active:scale-95 max-md:right-4 max-md:bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] max-md:size-12"
    >
      <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366]/40 motion-reduce:hidden" />
      <WhatsAppIcon icon={icon} className="size-7 max-md:size-6" />
    </a>
  );
}
