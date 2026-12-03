"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Step = { title: string; description: string };

/** Big markers on the left, one per step. Words, not numbers. */
const MARKERS = ["Now", "Next", "Then"];

/**
 * "Know what happens next." On desktop the stage holds in place while
 * you scroll and lights up one step at a time: the big marker on the
 * left changes, the active step turns red, and its detail appears on the
 * right. Phones and reduced-motion visitors get a plain stacked list.
 */
export default function NextSteps({
  steps,
  label,
  heading,
}: {
  steps: Step[];
  label: string;
  heading: string;
}) {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Desktop with motion allowed gets the held stage
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      return () => {
        setPinned(false);
        setActive(0);
      };
    });
    return () => mm.revert();
  }, []);

  // The stage holds with CSS sticky inside a tall section, so nothing
  // has to be measured ahead of time. Scroll position picks the step.
  useEffect(() => {
    const section = sectionRef.current;
    if (!pinned || !section) return;
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
    });
    ScrollTrigger.refresh();
    return () => st.kill();
  }, [pinned, steps.length]);

  return (
    <section ref={sectionRef} className={`bg-cream ${pinned ? "relative h-[250vh]" : ""}`}>
      <div
        className={`section-padding max-w-7xl mx-auto ${pinned ? "sticky top-0 h-screen flex flex-col justify-center pt-24 pb-10" : "py-20 md:py-28"}`}
      >
        <p className="label mb-4" data-rise>[ {label} ]</p>
        <h2 className="text-display-lg text-navy font-bold mb-10 md:mb-14" data-rise>
          {heading}
        </h2>

        {pinned ? (
          <div className="grid grid-cols-12 gap-8 items-center border-t border-navy/20 pt-12">
            {/* Left marker */}
            <div className="col-span-3 relative h-[clamp(3rem,5.6vw,5.5rem)] overflow-hidden" aria-hidden>
              {MARKERS.slice(0, steps.length).map((m, i) => (
                <span
                  key={m}
                  className={`absolute inset-0 font-bold uppercase leading-[0.85] tracking-[-0.04em] text-[clamp(3rem,5.6vw,5.5rem)] text-navy transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    i === active ? "translate-y-0 opacity-100" : i < active ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
                  }`}
                >
                  {m}
                </span>
              ))}
            </div>

            {/* Center: every step, stacked; the active one lights up */}
            <ol className="col-span-6 text-center">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  aria-current={i === active ? "step" : undefined}
                  className={`font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[clamp(2rem,4.4vw,4.25rem)] py-1 transition-[color,opacity] duration-500 ${
                    i === active ? "text-red" : i < active ? "text-navy/25" : "text-navy"
                  }`}
                >
                  {s.title}
                </li>
              ))}
            </ol>

            {/* Right: the active step's detail */}
            <div className="col-span-3 grid">
              {steps.map((s, i) => (
                <p
                  key={s.title}
                  aria-hidden={i !== active}
                  className={`col-start-1 row-start-1 font-mono text-[13px] uppercase tracking-[0.08em] leading-relaxed text-navy/80 transition-[opacity,transform] duration-500 ${
                    i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                  }`}
                >
                  {s.description}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <ol className="border-b border-navy/20" data-rows>
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-navy/20 py-7">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-red mb-3" aria-hidden>
                  [ {MARKERS[i]} ]
                </p>
                <h3 className="font-bold uppercase leading-[0.95] tracking-[-0.02em] text-[clamp(1.9rem,7vw,3rem)] text-navy mb-3">
                  {s.title}
                </h3>
                <p className="text-navy/85 text-lg leading-relaxed max-w-2xl">{s.description}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
