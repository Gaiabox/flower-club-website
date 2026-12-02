"use client";

import { useState } from "react";

/** Numbered accordion rows with +/− toggles. First row starts open. */
export default function ProcessList({ steps }: { steps: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ol className="border-b border-navy/20">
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
                className="group w-full grid grid-cols-[3rem_1fr_auto] md:grid-cols-[6rem_1fr_auto] items-center gap-4 py-6 md:py-7 text-left"
              >
                <span className="font-mono text-sm text-navy/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(1.35rem,3vw,2.5rem)] font-bold leading-tight transition-colors duration-200 group-hover:text-red">
                  {title}
                </span>
                <span
                  aria-hidden
                  className={`relative w-10 h-10 rounded-full border border-navy/30 transition-colors duration-200 ${isOpen ? "bg-navy" : "group-hover:border-navy"}`}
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
                <p className="pl-[calc(3rem+1rem)] md:pl-[calc(6rem+1rem)] pr-14 pb-8 text-lg text-navy/85 leading-relaxed max-w-3xl">
                  {detail}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
