"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

export type RailPhoto = {
  src: string;
  alt: string;
  caption?: string;
  /** "tall" = portrait card, "wide" = landscape card */
  shape: "tall" | "wide";
  priority?: boolean;
};

/**
 * Horizontal photo rail in the spirit of an editorial studio page:
 * mixed portrait/landscape cards, drag to scroll on desktop, native
 * swipe on touch, round prev/next buttons, and a progress line.
 */
export default function PhotoRail({
  photos,
  label,
  tone = "light",
}: {
  photos: RailPhoto[];
  label: string;
  tone?: "light" | "dark";
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    setProgress(p);
    setAtStart(el.scrollLeft < 4);
    setAtEnd(el.scrollLeft > max - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-rail-card]");
    const amount = card ? card.offsetWidth + 24 : el.clientWidth * 0.6;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * amount, behavior: reduce ? "auto" : "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = railRef.current;
    if (!el) return;
    drag.current = { active: true, moved: false, startX: e.clientX, startScroll: el.scrollLeft };
    el.style.scrollSnapType = "none";
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const el = railRef.current;
    if (!el || !drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = () => {
    const el = railRef.current;
    if (!el || !drag.current.active) return;
    drag.current.active = false;
    el.style.scrollSnapType = "";
  };

  const dark = tone === "dark";
  const btn = dark
    ? "border-cream/40 text-cream hover:bg-cream hover:text-navy"
    : "border-navy/30 text-navy hover:bg-navy hover:text-cream";

  return (
    <div className="relative">
      <div
        ref={railRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className="about-rail flex items-end gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory section-padding scroll-px-6 md:scroll-px-12 lg:scroll-px-20 xl:scroll-px-28 pb-2 cursor-grab active:cursor-grabbing select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-red"
      >
        {photos.map((p, i) => (
          <figure
            key={p.src}
            data-rail-card
            className={`shrink-0 snap-start ${
              p.shape === "tall"
                ? "w-[62vw] sm:w-[40vw] md:w-[26vw] lg:w-[22vw]"
                : "w-[84vw] sm:w-[62vw] md:w-[44vw] lg:w-[38vw]"
            }`}
          >
            <div
              className={`relative overflow-hidden bg-navy/10 ${
                p.shape === "tall" ? "aspect-[4/5]" : "aspect-[3/2]"
              }`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                draggable={false}
                priority={p.priority}
                sizes={p.shape === "tall" ? "(max-width: 767px) 62vw, 26vw" : "(max-width: 767px) 84vw, 44vw"}
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
              />
            </div>
            {p.caption && (
              <figcaption className={`mt-3 font-mono text-[11px] uppercase tracking-[0.15em] ${dark ? "text-cream/70" : "text-navy/60"}`}>
                <span className="tabular-nums mr-3">{String(i + 1).padStart(2, "0")}</span>
                {p.caption}
              </figcaption>
            )}
          </figure>
        ))}
        <div aria-hidden className="shrink-0 w-px" />
      </div>

      <div className="section-padding mt-6 flex items-center gap-6">
        <div className={`relative h-px flex-1 ${dark ? "bg-cream/20" : "bg-navy/15"}`}>
          <div
            className="absolute inset-y-0 left-0 bg-red"
            style={{ width: `${Math.max(8, progress * 100)}%`, height: 2, top: -0.5 }}
          />
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous photos"
            className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors duration-200 disabled:opacity-30 disabled:pointer-events-none ${btn}`}
          >
            <span aria-hidden>←</span>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next photos"
            className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors duration-200 disabled:opacity-30 disabled:pointer-events-none ${btn}`}
          >
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
