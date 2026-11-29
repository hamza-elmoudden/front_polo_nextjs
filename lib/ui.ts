/**
 * Tailwind class strings shared by several components. Kept in one place so the
 * design stays consistent; Tailwind picks the classes up because it scans this file.
 */

// Layout
export const section = "px-8 py-24 max-[480px]:px-[1.2rem] max-[480px]:py-16";
export const sectionTop = `${section} pt-[calc(var(--nav-h)+3rem)] max-[480px]:pt-[calc(var(--nav-h)+3rem)]`;
export const sectionHeadCenter = "mb-14 text-center";
export const emptyNote = "py-8 text-center text-subtle";

// Section typography
/** Small eyebrow above section titles: primary text with a cool-gradient dash. */
export const sectionLabel =
  "mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-primary-strong uppercase before:h-0.5 before:w-6 before:rounded-full before:bg-gradient-cool";
export const sectionTitle = "mb-4 text-[clamp(1.6rem,3.5vw,2.5rem)] leading-[1.3] font-extrabold text-accent";
export const sectionSub = "max-w-[560px] text-base leading-[1.8] whitespace-pre-line text-subtle";
export const sectionSubCenter = `${sectionSub} mx-auto`;
export const proseText = "text-base leading-[1.85] whitespace-pre-line text-fg";
export const backLink = "mb-6 inline-block text-[0.9rem] font-semibold text-primary-strong transition-colors duration-300 hover:text-primary-hover";

// Buttons
// Solid primary (white text 5.24:1), a shade darker on hover; focus adds the lilac ring.
// `hover:` only fires on devices that can hover, so touch gets an `active:` press state instead.
const btnBase =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-[0.85rem] text-base font-bold transition-all duration-300 hover:scale-[1.03] focus-visible:ring-4 focus-visible:ring-ring active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 disabled:hover:scale-100";
export const btnPrimary = `${btnBase} bg-primary-strong text-on-primary shadow-glow hover:bg-primary-hover hover:shadow-glow-lg`;
/** Main call to action (hero, navbar): warm gradient with dark text (≥ 6:1 on every stop). */
export const btnWarm = `${btnBase} bg-gradient-warm bg-size-[200%_100%] bg-left text-on-warm shadow-glow-warm hover:bg-position-[100%_0]`;
export const btnOutline =
  "inline-flex cursor-pointer items-center justify-center rounded-full border border-primary/50 bg-card/70 px-8 py-[0.85rem] text-base font-semibold text-primary-strong backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] hover:border-primary hover:bg-surface focus-visible:ring-4 focus-visible:ring-ring active:scale-[0.98]";

// Cards
/** Surface used by standalone blocks (policy articles, sitemap groups). */
export const panel = "rounded-[20px] border border-line bg-card/80 p-7 max-[480px]:px-[1.2rem] max-[480px]:py-6";
export const infoCard =
  "group flex items-center gap-4 rounded-xl border border-line bg-card/80 px-[1.2rem] py-4 backdrop-blur-sm transition-all duration-300";
export const infoCardHover =
  "hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-glow active:translate-y-0";
export const featureIcon =
  "flex size-10 min-w-10 items-center justify-center rounded-[10px] bg-gradient-cool text-[1.1rem] shadow-glow transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6";
/** Inline-block so the gradient spans the number itself, not the whole card width. */
export const cardPrice =
  "mb-[0.3rem] inline-block bg-gradient-ink text-[2.4rem] leading-none font-black text-gradient";
export const cardOldPrice = "mb-[0.3rem] text-[0.95rem] text-subtle";
/** Tags, badges, chips: tint background with deep-accent text (7.2:1). */
export const badge = "rounded-full bg-tint font-bold text-on-tint";
export const cardSave = `${badge} ml-[0.4rem] inline-block px-[0.55rem] py-[0.1rem] text-[0.72rem]`;
export const chip = `${badge} inline-block border border-muted/30 px-[0.6rem] py-[0.15rem] text-[0.7rem]`;

// Forms
export const formCard =
  "rounded-[20px] border border-line bg-card/80 p-8 shadow-soft backdrop-blur-sm max-[480px]:px-[1.2rem] max-[480px]:py-6";
export const formGrid = "grid gap-4";
export const fieldLabel = "mb-[0.4rem] block text-[0.82rem] font-semibold text-subtle";
const fieldBase =
  "rounded-xl border border-muted bg-card py-[0.8rem] text-[0.95rem] text-fg transition duration-300 hover:border-accent focus:border-primary-strong focus:ring-3 focus:ring-ring focus:outline-none";
export const fieldInput = `${fieldBase} w-full px-4`;
/** Fixed-width country-code select that sits left of the phone input. */
export const fieldSelect = `${fieldBase} w-[6.5rem] shrink-0 cursor-pointer px-2`;
export const honeypot = "absolute -left-[10000px] size-px overflow-hidden";
const formMsg = "rounded-xl border px-4 py-[0.8rem] text-[0.9rem] leading-[1.6]";
export const formMsgOk = `${formMsg} border-accent/30 bg-tint text-on-tint`;
export const formMsgErr = `${formMsg} border-danger/40 bg-danger/8 text-danger`;
