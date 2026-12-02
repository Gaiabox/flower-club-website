"use client";

import { useState } from "react";
import Image from "next/image";

type Item = {
  title: string;
  detail: string;
  image: string;
  alt: string;
  /** "contain" for screenshots and logos, so nothing gets cropped */
  fit?: "cover" | "contain";
};

/**
 * Expertise at a glance. Every discipline is visible at once so people
 * can scan it fast; hovering, focusing, or tapping one opens its detail
 * and swaps the image to real work from that discipline.
 */
export default function Capabilities({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-start">
      <div className="hidden lg:block sticky top-28">
        <div className="relative aspect-[5/4] overflow-hidden bg-cream-dark">
          {items.map((it, i) => (
            <Image
              key={it.image}
              src={it.image}
              alt={i === active ? it.alt : ""}
              aria-hidden={i !== active}
              fill
              sizes="40vw"
              className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                it.fit === "contain" ? "object-contain p-8" : "object-cover"
              } ${i === active ? "opacity-100 scale-100" : "opacity-0 scale-[1.08]"}`}
            />
          ))}
        </div>
      </div>

      <ul className="border-b border-navy/15">
        {items.map((it, i) => {
          const on = i === active;
          const id = `capability-${i}`;
          return (
            <li key={it.title} className="border-t border-navy/15" onMouseEnter={() => setActive(i)}>
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={id}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group w-full flex items-center justify-between gap-6 py-4 md:py-5 text-left"
                >
                  <span
                    className={`font-bold tracking-[-0.015em] leading-[1.05] text-[clamp(1.4rem,2.6vw,2.4rem)] transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      on ? "text-navy translate-x-0" : "text-navy/35 group-hover:text-navy/70"
                    }`}
                  >
                    {it.title}
                  </span>
                  <span
                    aria-hidden
                    className={`shrink-0 w-2.5 h-2.5 rounded-full transition-[background-color,transform] duration-300 ${on ? "bg-red scale-100" : "bg-navy/20 scale-75"}`}
                  />
                </button>
              </h3>
              <div
                id={id}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                  on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-lg text-navy/85 leading-relaxed max-w-xl pb-5">{it.detail}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
