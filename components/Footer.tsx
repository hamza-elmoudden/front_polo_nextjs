import Link from "next/link";
import { getI18n } from "@/lib/locale";
import type { ContactInfo, Footer as FooterDoc } from "@/lib/sanity/types";
import { SITE_NAME, whatsappLink, type NavItem } from "@/lib/site";
import { whatsappIconUrl } from "@/lib/sanity/image";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const contactItem = "group mb-[0.9rem] flex items-center gap-3 text-[0.87rem] break-words text-tint/85 transition-colors duration-300";
const contactIcon =
  "flex size-8 min-w-8 items-center justify-center rounded-lg border border-white/15 bg-accent-deep text-[0.9rem] transition-all duration-300 group-hover:scale-110 group-hover:border-warm-1/60";
const socialIcon =
  "flex size-[38px] items-center justify-center rounded-[10px] border border-white/15 bg-accent-deep text-base transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-transparent hover:bg-gradient-warm hover:shadow-glow-warm active:scale-95";
const footerLink = "text-tint/85 transition-colors duration-300 hover:text-white";

type Props = { footer: FooterDoc; contact: ContactInfo; nav: NavItem[]; year: number };

export async function Footer({ footer, contact, nav, year }: Props) {
  const { ui, tr, href } = await getI18n();
  const wa = whatsappLink(contact);
  const waIcon = whatsappIconUrl(contact);
  const email = contact?.email;
  const facebook = contact?.facebook;
  const address = tr(contact?.address);

  return (
    <footer className="relative isolate overflow-hidden bg-deep px-8 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-warm pt-16 pb-[calc(2rem+env(safe-area-inset-bottom,0px))]">
      {/* Faint brand glow in the corner */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 -z-10 size-[420px] rounded-full bg-warm-1/15 blur-[120px]" />
      <div className="mx-auto mb-12 grid max-w-[1200px] grid-cols-[2fr_1fr_1fr] gap-16 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-10">
        <div>
          <Logo variant="footer" href={href("/")} />
          {tr(footer?.title) && <p className="mb-[0.6rem] text-base font-bold text-white">{tr(footer?.title)}</p>}
          <p className="mb-6 text-[0.88rem] leading-[1.8] whitespace-pre-line text-tint/85">{tr(footer?.text) || ui.footer.desc}</p>
          <div className="flex gap-3">
            {wa && (
              <a href={wa} className={socialIcon} title="WhatsApp" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon icon={waIcon} />
              </a>
            )}
            {facebook && (
              <a href={facebook} className={socialIcon} title="Facebook" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                📘
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className={socialIcon} title="Email" aria-label="Email">
                ✉️
              </a>
            )}
          </div>
        </div>

        <div>
          <h2 className="mb-[1.2rem] text-[0.9rem] font-bold text-white">{ui.footer.quickLinks}</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.href + item.label} className="mb-[0.6rem]">
                <Link href={item.href} className={`${footerLink} text-[0.87rem]`}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-[1.2rem] text-[0.9rem] font-bold text-white">{ui.footer.contact}</h2>
          {email && (
            <a href={`mailto:${email}`} className={`${contactItem} hover:text-white`}>
              <span className={contactIcon} aria-hidden>✉️</span>
              {email}
            </a>
          )}
          {wa && (
            <a href={wa} className={`${contactItem} hover:text-white`} title="WhatsApp" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <span className={contactIcon} aria-hidden><WhatsAppIcon icon={waIcon} className="size-4" /></span>
            </a>
          )}
          {facebook && (
            <a href={facebook} className={`${contactItem} hover:text-white`} target="_blank" rel="noopener noreferrer">
              <span className={contactIcon} aria-hidden>📘</span>
              Facebook
            </a>
          )}
          {address && (
            <p className={contactItem}>
              <span className={contactIcon} aria-hidden>📍</span>
              {address}
            </p>
          )}
          {!email && !wa && !facebook && (
            <Link href={href("/contact")} className={`${contactItem} hover:text-white`}>
              <span className={contactIcon} aria-hidden>✉️</span>
              {ui.nav.contact}
            </Link>
          )}
        </div>
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8 max-md:justify-center max-md:text-center">
        <span className="text-[0.82rem] text-tint/85">
          © {year} {SITE_NAME} — {ui.footer.rights}
        </span>
        <span className="flex flex-wrap items-center gap-4 max-md:justify-center">
          <Link href={href("/sitemap")} className={`${footerLink} text-[0.82rem]`}>
            {ui.footer.sitemap}
          </Link>
          <Link href={href("/policy")} className={`${footerLink} text-[0.82rem]`}>
            {ui.footer.policy}
          </Link>
          <span className="text-[0.78rem] font-semibold text-warm-5">{ui.footer.tagline}</span>
        </span>
      </div>
    </footer>
  );
}
