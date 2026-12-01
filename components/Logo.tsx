import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const styles = {
  // `pro` colours (the highlighted "IPTV" part): primary on the white navbar; light lilac on the dark footer (large text, ≥ 3:1).
  nav: { link: "", icon: "size-10 rounded-[10px] text-[1.1rem]", text: "text-[1.3rem] text-accent", pro: "text-primary-strong" },
  footer: { link: "mb-4", icon: "size-9 rounded-[9px] text-base", text: "text-[1.15rem] text-white", pro: "text-warm-1" },
};

export function Logo({ variant = "nav", href }: { variant?: "nav" | "footer"; href: string }) {
  const s = styles[variant];
  return (
    <Link href={href} className={`group flex shrink-0 items-center gap-[0.6rem] ${s.link}`} aria-label={SITE_NAME}>
      <span
        className={`flex items-center justify-center bg-gradient-cool text-white shadow-glow-warm ring-1 ring-line transition-transform duration-300 group-hover:scale-105 ${s.icon}`}
        aria-hidden
      >
        {/* Globe with a play button: worldwide streaming. */}
        <svg viewBox="0 0 24 24" className="size-[70%]" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h4M17.5 12h4M12 2.5c-2.6 2.6-3.9 5.8-4 9.5M12 2.5c2.6 2.6 3.9 5.8 4 9.5M12 21.5c-2.6-2.6-3.9-5.8-4-9.5M12 21.5c2.6-2.6 3.9-5.8 4-9.5" strokeOpacity={0.55} />
          <path d="M10 8.6v6.8l5.6-3.4z" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className={`font-extrabold tracking-[-0.5px] ${s.text}`}>
        TVPolska<span className={s.pro}>IPTV</span>
      </span>
    </Link>
  );
}
