"use client";

import { useState } from "react";

/** Accordion rows with +/− toggles. First row starts open. */
export default function ProcessList({ steps }: { steps: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="border-b border-navy/20">
      {steps.map(([title, detail], i) => {
        const isOpen = open === i;
        const id = `process-step-${i}`;
        return (
          <li key={title} className="border-t border-navy/20">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group w-full flex items-center justify-between gap-6 py-6 md:py-7 text-left"
              >
                <span className="text-[clamp(1.35rem,3vw,2.5rem)] font-bold leading-tight transition-[color,transform] duration-300 ease-out group-hover:text-red md:group-hover:translate-x-2">
                  {title}
                </span>
                <span
                  aria-hidden
                  className={`relative shrink-0 w-10 h-10 rounded-full border border-navy/30 transition-colors duration-200 ${isOpen ? "bg-navy" : "group-hover:border-navy"}`}
                >
                  <span className={`absolute left-1/2 top-1/2 w-3.5 h-[1.5px] -translate-x-1/2 -translate-y-1/2 ${isOpen ? "bg-cream" : "bg-navy"}`} />
                  <span
                    className={`absolute left-1/2 top-1/2 w-[1.5px] h-3.5 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${isOpen ? "scale-y-0 bg-cream" : "bg-navy"}`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={id}
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="pr-14 pb-8 text-lg text-navy/85 leading-relaxed max-w-3xl">{detail}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
