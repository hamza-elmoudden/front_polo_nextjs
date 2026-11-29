"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** `alt` is built on the server (MoviesSlider) because this client component has no access to the dictionary. */
type Movie = { file: string; title: string; alt: string };

// Scrolling poster track: the poster closest to the horizontal centre grows and rises above its neighbours.
export function MoviesTrack({ movies }: { movies: Movie[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const loop = [...movies, ...movies];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => {
      const box = el.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const reach = Math.min(260, box.width / 2);
      let best = -1;
      let bestIdx = 0;
      items.current.forEach((f, i) => {
        if (!f) return;
        const r = f.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - cx);
        const t = Math.max(0, 1 - d / reach);
        const e = t * t * (3 - 2 * t);
        f.style.transform = `scale(${1 + 0.4 * e})`;
        f.style.zIndex = String(Math.round(e * 10));
        f.style.filter = `brightness(${0.7 + 0.3 * e})`;
        if (e > best) {
          best = e;
          bestIdx = i;
        }
      });
      if (best > 0) setActive(bestIdx % movies.length);
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [movies.length]);

  return (
    <>
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {movies.map((m, i) => (
        <Image
          key={m.file}
          // 32px copy from `npm run images`: blur-2xl hides the detail, so the full poster is wasted bytes.
          src={`/_img/blur/${encodeURIComponent(m.file)}`}
          alt=""
          fill
          unoptimized
          className={`scale-125 object-cover blur-2xl transition-opacity duration-700 ${i === active ? "opacity-30" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-b from-surface via-surface/50 to-surface" />
    </div>
    <div ref={wrap} className="relative overflow-x-clip before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-20 before:w-30 before:bg-linear-to-r before:from-surface before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-20 after:w-30 after:bg-linear-to-l after:from-surface after:to-transparent">
      <div className="flex w-max animate-scroll-rtl [animation-duration:40s] gap-5 py-12 hover:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((m, i) => (
          <figure
            ref={(n) => {
              items.current[i] = n;
            }}
            className="group relative m-0 w-[180px] shrink-0 will-change-transform max-[480px]:w-[140px]"
            key={i}
            aria-hidden={i >= movies.length}
          >
            <div className="relative aspect-[2/3] rounded-[14px] border border-line bg-card shadow-soft transition-[border-color,box-shadow] duration-300 group-hover:border-primary/60 group-hover:shadow-glow">
              <Image
                src={`/movies/${encodeURIComponent(m.file)}`}
                alt={i < movies.length ? m.alt : ""}
                fill
                unoptimized
                // The marquee slides posters in from off-screen, so lazy loading shows empty boxes.
                loading="eager"
                fetchPriority={i < 6 ? "high" : "low"}
                className="rounded-[14px] object-cover"
              />
            </div>
            <figcaption className="mt-[0.7rem] truncate text-center text-[0.85rem] font-semibold text-subtle transition-colors duration-300 group-hover:text-accent">
              {m.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
    </>
  );
}
