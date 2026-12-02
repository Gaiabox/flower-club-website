"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Item = { title: string; detail: string; image: string; alt: string };

/**
 * "What I bring to the work." Huge stacked type on the right; the item
 * crossing the middle of the screen lights up and opens its detail while
 * the sticky photo on the left swaps to match. Phones get a plain list.
 */
export default function Capabilities({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const rows = Array.from(list.querySelectorAll<HTMLElement>("[data-cap]"));
      rows.forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-navy/10">
          {items.map((it, i) => (
            <Image
              key={it.image}
              src={it.image}
              alt={i === active ? it.alt : ""}
              aria-hidden={i !== active}
              fill
              sizes="40vw"
              className={`object-cover transition-[opacity,transform] duration-500 ease-out ${
                i === active ? "opacity-100 scale-100" : "opacity-0 scale-[1.06]"
              }`}
            />
          ))}
          <span className="absolute left-4 bottom-4 bg-cream text-navy font-mono text-[11px] tracking-[0.15em] px-3 py-1.5 tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <ol ref={listRef} className="lg:py-[18vh]">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li
              key={it.title}
              data-cap
              onMouseEnter={() => setActive(i)}
              className="border-t border-navy/15 lg:border-0 py-6 lg:py-3"
            >
              <h3
                className={`font-bold tracking-[-0.02em] leading-[0.98] text-[clamp(1.75rem,4.6vw,4.5rem)] transition-colors duration-300 ${
                  on ? "lg:text-navy" : "lg:text-navy/15"
                }`}
              >
                <span className={`inline-block font-mono text-xs align-top mr-3 mt-2 lg:mt-3 tracking-normal transition-colors duration-300 ${on ? "text-red" : "text-navy/40 lg:text-navy/15"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {it.title}
              </h3>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out grid-rows-[1fr] ${
                  on ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-lg text-navy/85 leading-relaxed max-w-xl pt-4 lg:pb-4">{it.detail}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
