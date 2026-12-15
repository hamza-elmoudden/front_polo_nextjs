import Link from "next/link";
import { Fragment } from "react";
import { getI18n } from "@/lib/locale";
import { GUIDE, hasSeoContent, type Block } from "@/lib/seo-content";
import { section, sectionHeadCenter, sectionLabel, sectionTitle } from "@/lib/ui";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const linkClass = "font-semibold text-primary-strong underline underline-offset-2 transition-colors duration-300 hover:text-primary-hover";
const bodyText = "text-[0.98rem] leading-[1.8] text-subtle";

/** Renders "text [label](/path) text" with localized internal links. */
function Rich({ text, href }: { text: string; href: (path: string) => string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={href(m[2])} className={linkClass}>
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

function BlockView({ block, href }: { block: Block; href: (path: string) => string }) {
  if ("p" in block) {
    return (
      <p className={bodyText}>
        <Rich text={block.p} href={href} />
      </p>
    );
  }
  if ("ul" in block || "ol" in block) {
    const ordered = "ol" in block;
    const items = ordered ? block.ol : block.ul;
    const List = ordered ? "ol" : "ul";
    return (
      <List className={`${bodyText} ml-5 flex flex-col gap-2 ${ordered ? "list-decimal" : "list-disc"} marker:text-primary-strong`}>
        {items.map((item, i) => (
          <li key={i} className="pl-1">
            <Rich text={item} href={href} />
          </li>
        ))}
      </List>
    );
  }
  const { caption, head, rows } = block.table;
  return (
    // Focusable so keyboard users can scroll the table on narrow screens.
    <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[34rem] border-collapse text-left text-[0.9rem]">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-card text-fg">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="px-4 py-3 font-bold">
                {h || <span className="sr-only">—</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-card/60 text-subtle">
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-line">
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row" className="px-4 py-3 font-semibold text-fg">
                    {cell}
                  </th>
                ) : (
                  <td key={c} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Long-form SEO guide. All text is server-rendered; Polish and English only. */
export async function SeoGuideSection() {
  const { locale, href } = await getI18n();
  if (!hasSeoContent(locale)) return null;
  const guide = GUIDE[locale];

  return (
    <section id="guide" aria-labelledby="guide-title" className={`${section} relative isolate overflow-hidden bg-surface`}>
      <div className="mx-auto max-w-[70ch]">
        <div className={`${sectionHeadCenter} mb-10`}>
          <span className={sectionLabel}>{guide.label}</span>
          <h2 id="guide-title" className={sectionTitle}>
            {guide.title}
          </h2>
          <p className={`${bodyText} mt-4 text-left`}>
            <Rich text={guide.intro} href={href} />
          </p>
        </div>
        {guide.sections.map((s) => (
          <Fragment key={s.h3}>
            <h3 className="mt-10 mb-3 text-[1.2rem] leading-[1.4] font-bold text-fg">{s.h3}</h3>
            <div className="flex flex-col gap-4">
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} href={href} />
              ))}
            </div>
          </Fragment>
        ))}
        <p className={`${bodyText} mt-12 text-center`}>
          <Rich text={guide.ctaText} href={href} />
        </p>
      </div>
    </section>
  );
}
