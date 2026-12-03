"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type StartingPoint = {
  /** Short name shown in the big stacked list */
  name: string;
  title: string;
  body: string;
  href: string;
  label: string;
};

/** The Flower Club mark, drawn on its own so it can spin with the page. */
function FlowerMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className={className}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse
          key={a}
          cx="18"
          cy="9"
          rx="4.5"
          ry="7.5"
          fill="#FFD700"
          stroke="#1B2A4A"
          strokeWidth="1.6"
          strokeLinejoin="round"
          transform={`rotate(${a} 18 18)`}
        />
      ))}
      <circle cx="18" cy="18" r="8.5" fill="#F4A300" stroke="#1B2A4A" strokeWidth="1.8" />
      <circle cx="18" cy="18" r="3.2" fill="#1B2A4A" />
    </svg>
  );
}

/**
 * "Find the right starting point." A wall of huge stacked names. On
 * desktop the name crossing the middle of the screen turns red and the
 * sticky panel on the left shows what it means; hover works too. On
 * phones every name shows its detail underneath.
 */
export default function StartingPoints({ items }: { items: StartingPoint[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const flowerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      list.querySelectorAll<HTMLElement>("[data-point]").forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 58%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!flowerRef.current) return;
      gsap.fromTo(
        flowerRef.current,
        { rotate: -90, y: -30 },
        {
          rotate: 270,
          y: 30,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        list.querySelectorAll("[data-point-name]"),
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.07,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: list, start: "top 82%", once: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-10">
      {/* Desktop: sticky detail for the active name */}
      <aside className="hidden lg:block lg:col-span-4">
        <div className="sticky top-32">
          <div ref={flowerRef} className="w-16 h-16 mb-10">
            <FlowerMark className="w-full h-full" />
          </div>
          <div className="grid">
            {items.map((it, i) => (
              <div
                key={it.title}
                aria-hidden={i !== active}
                className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 invisible"
                }`}
              >
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-navy/60 mb-4">[ {it.name} ]</p>
                <h3 className="text-navy font-bold text-[clamp(1.5rem,2.2vw,2rem)] leading-tight mb-4">{it.title}</h3>
                <p className="text-navy/85 text-lg leading-relaxed mb-6">{it.body}</p>
                <Link
                  href={it.href}
                  tabIndex={i === active ? 0 : -1}
                  className="text-navy font-semibold underline underline-offset-4 hover:text-red transition-colors"
                >
                  {it.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <ul ref={listRef} className="lg:col-span-8 lg:py-[12vh]">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.name} data-point onMouseEnter={() => setActive(i)} className="border-t border-navy/15 lg:border-0 py-6 lg:py-1">
              <Link
                href={it.href}
                onFocus={() => setActive(i)}
                className="group block overflow-hidden"
                aria-label={`${it.name}: ${it.label}`}
              >
                <span
                  className={`block font-bold uppercase leading-[0.88] tracking-[-0.035em] text-[clamp(2.4rem,6.4vw,6.25rem)] transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    on ? "lg:text-red lg:translate-x-4" : "text-navy"
                  }`}
                >
                  <span data-point-name className="block">
                    {it.name}
                  </span>
                </span>
              </Link>
              {/* Phones and tablets: the detail sits under each name */}
              <div className="lg:hidden mt-4">
                <h3 className="text-navy font-bold text-xl mb-2">{it.title}</h3>
                <p className="text-navy/85 text-lg leading-relaxed mb-4">{it.body}</p>
                <Link href={it.href} className="text-navy font-semibold underline underline-offset-4">
                  {it.label} →
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
