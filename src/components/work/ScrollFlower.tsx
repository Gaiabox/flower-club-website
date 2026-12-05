"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * A large outlined flower behind the Work page. It spins and travels
 * with the page: scroll down and it drifts from the top of the screen
 * to the bottom, scroll up and it climbs back. Faint, behind everything,
 * never clickable. Still for visitors who prefer reduced motion.
 * Parent must be `relative overflow-hidden`.
 */
export default function ScrollFlower() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { y: 0, rotation: 0 },
        {
          y: () => Math.max(0, parent.offsetHeight - el.getBoundingClientRect().height),
          rotation: 540,
          ease: "none",
          scrollTrigger: {
            trigger: parent,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-24 -right-[14vw] w-[52vw] max-w-[760px] text-cream opacity-[0.05] z-0 will-change-transform"
      style={{ height: "auto", aspectRatio: "1" }}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <ellipse
          key={angle}
          cx="18"
          cy="9"
          rx="4.5"
          ry="7.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          transform={`rotate(${angle} 18 18)`}
        />
      ))}
      <circle cx="18" cy="18" r="8.5" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="18" cy="18" r="4.5" fill="none" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  );
}
