"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export type RailPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** "tall" = portrait card, "wide" = landscape card */
  shape: "tall" | "wide";
};

/**
 * A row of photos that drifts on its own, endlessly. Scrolling the page
 * gives it a push, so it speeds up with you and eases back to cruising.
 * Hover, keyboard focus, or the pause button stops it. Visitors who
 * prefer reduced motion get a still row they can swipe instead.
 */
export default function PhotoMarquee({
  photos,
  label,
  direction = "left",
  speed = 38,
  eager = false,
}: {
  photos: RailPhoto[];
  label: string;
  direction?: "left" | "right";
  /** cruising speed in px per second */
  speed?: number;
  eager?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const hover = useRef(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const on = () => setStill(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (still) return;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const set = setRef.current;
    if (!wrap || !track || !set) return;

    const sign = direction === "left" ? -1 : 1;
    let x = 0;
    let boost = 0;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;
    let visible = true;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(wrap);

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const y = window.scrollY;
      const dy = Math.abs(y - lastY);
      lastY = y;
      // page scroll pushes the row; the push fades out smoothly
      boost = Math.min(boost + dy * 0.9, 900);
      boost *= Math.pow(0.04, dt);

      const stopped = hover.current || pausedRef.current;
      if (visible && !stopped) {
        const w = set.offsetWidth;
        x += sign * (speed + boost) * dt;
        if (w > 0) {
          if (x <= -w) x += w;
          if (x > 0) x -= w;
        }
        track.style.transform = `translate3d(${x}px,0,0)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [still, direction, speed]);

  const card = (p: RailPhoto, key: string, hidden = false) => (
    <figure key={key} className="shrink-0" aria-hidden={hidden || undefined}>
      <div
        className={`relative overflow-hidden bg-navy/10 h-[220px] sm:h-[270px] md:h-[320px] lg:h-[360px] ${
          p.shape === "tall" ? "aspect-[4/5]" : "aspect-[3/2]"
        }`}
      >
        <Image
          src={p.src}
          alt={hidden ? "" : p.alt}
          fill
          draggable={false}
          loading={eager ? "eager" : "lazy"}
          sizes={p.shape === "tall" ? "(max-width: 767px) 200px, 340px" : "(max-width: 767px) 360px, 640px"}
          className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
        />
      </div>
      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.15em] text-navy/60">
        {p.caption}
      </figcaption>
    </figure>
  );

  if (still) {
    return (
      <div role="region" aria-label={label} tabIndex={0} className="about-rail flex gap-4 md:gap-6 overflow-x-auto section-padding pb-2">
        {photos.map((p) => card(p, p.src))}
      </div>
    );
  }

  return (
    <div className="relative">
      <div
        ref={wrapRef}
        role="region"
        aria-label={label}
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
        onFocus={() => (hover.current = true)}
        onBlur={() => (hover.current = false)}
        className="overflow-hidden"
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          <div ref={setRef} className="flex gap-4 md:gap-6 pr-4 md:pr-6">
            {photos.map((p) => card(p, p.src))}
          </div>
          <div className="flex gap-4 md:gap-6 pr-4 md:pr-6" aria-hidden>
            {photos.map((p) => card(p, `${p.src}-copy`, true))}
          </div>
        </div>
      </div>
      <div className="section-padding mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Play photos" : "Pause photos"}
          aria-pressed={paused}
          className="w-10 h-10 rounded-full border border-navy/25 flex items-center justify-center text-navy transition-colors duration-200 hover:bg-navy hover:text-cream"
        >
          {paused ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" /></svg>
          )}
        </button>
      </div>
    </div>
  );
}
