"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Page-level motion for /about, driven by data attributes so the page
 * itself can stay a server component:
 *  [data-hero-word]   headline words rise in on load
 *  [data-statement]   words brighten one by one as you scroll (scrubbed)
 *  [data-rise]        blocks fade up as they enter
 *  [data-count]       numbers count up once
 *  [data-rail-in]     photo rails slide in from the right
 * Everything is skipped when the visitor prefers reduced motion.
 */
export default function AboutMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-word]", {
        yPercent: 110,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.06,
        delay: 0.15,
      });

      gsap.utils.toArray<HTMLElement>("[data-statement]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll("[data-word]"),
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.5 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-rail-in]").forEach((el) => {
        gsap.from(el.querySelectorAll("[data-rail-card]"), {
          x: 120,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const counter = { n: 0 };
        gsap.to(counter, {
          n: end,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.n)}${suffix}`;
          },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return null;
}
