"use client";

import { useState, type ReactNode } from "react";

/**
 * Large accordion rows with round +/− toggles. Answers stay in the page
 * (collapsed with CSS), so search engines and screen readers still get them.
 */
export default function Accordion({
  items,
  idPrefix,
  defaultOpen = 0,
  dark = false,
  size = "lg",
}: {
  items: [string, ReactNode][];
  idPrefix: string;
  defaultOpen?: number | null;
  dark?: boolean;
  /** "md" for longer lines such as FAQ questions */
  size?: "lg" | "md";
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const steps = items;

  return (
    <ul className={`border-b ${dark ? "border-cream/20" : "border-navy/20"}`}>
      {steps.map(([title, detail], i) => {
        const isOpen = open === i;
        const id = `${idPrefix}-${i}`;
        return (
          <li key={title} className={`border-t ${dark ? "border-cream/20" : "border-navy/20"}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group w-full flex items-center justify-between gap-6 py-6 md:py-7 text-left"
              >
                <span className={`${size === "md" ? "text-[clamp(1.2rem,2vw,1.75rem)]" : "text-[clamp(1.35rem,3vw,2.5rem)]"} font-bold leading-tight transition-[color,transform] duration-300 ease-out md:group-hover:translate-x-2 ${dark ? "group-hover:text-cream/70" : "group-hover:text-red"}`}>
                  {title}
                </span>
                <span
                  aria-hidden
                  className={`relative shrink-0 w-10 h-10 rounded-full border transition-colors duration-200 ${dark ? (isOpen ? "bg-cream border-cream" : "border-cream/40 group-hover:border-cream") : (isOpen ? "bg-navy border-navy" : "border-navy/30 group-hover:border-navy")}`}
                >
                  <span className={`absolute left-1/2 top-1/2 w-3.5 h-[1.5px] -translate-x-1/2 -translate-y-1/2 ${dark ? (isOpen ? "bg-navy" : "bg-cream") : (isOpen ? "bg-cream" : "bg-navy")}`} />
                  <span
                    className={`absolute left-1/2 top-1/2 w-[1.5px] h-3.5 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${isOpen ? "scale-y-0" : ""} ${dark ? (isOpen ? "bg-navy" : "bg-cream") : (isOpen ? "bg-cream" : "bg-navy")}`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={id}
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className={`pr-14 pb-8 text-lg leading-relaxed max-w-3xl ${dark ? "text-cream/85" : "text-navy/85"}`}>{detail}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
