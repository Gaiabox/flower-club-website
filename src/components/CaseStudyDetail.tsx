import type { CaseStudy, Pair } from "@/lib/case-studies";
import Words from "@/components/design/Words";

/** Title on the left, detail on the right, one row per item. */
function PairGrid({ items }: { items: Pair[]; columns?: 2 | 3 }) {
  return (
    <dl className="border-b border-cream/20" data-rows>
      {items.map(([title, detail]) => (
        <div key={title} className="ds-row border-cream/20 !py-6 md:!py-7">
          <dt className="md:col-span-5 text-cream font-bold text-[clamp(1.25rem,2.2vw,1.9rem)] leading-tight tracking-[-0.01em]">{title}</dt>
          <dd className="ds-row-body text-cream/85">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

const section = "py-16 border-b border-cream/20";
const heading = "text-display-md font-bold";

/** One short story: challenge, build, how it works, AI, taste, result. */
export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  return (
    <div id="case-study" className="scroll-mt-28">
      <section className={section}>
        <p data-statement className="text-[clamp(1.6rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.015em] max-w-5xl">
          <Words text={study.summary} />
        </p>
      </section>

      <section className={`ds-split ${section}`}>
        <h2 className={`ds-head ${heading}`} data-rise>The challenge.</h2>
        <p className="ds-body text-cream/85 text-lg leading-relaxed" data-rise>{study.challenge}</p>
      </section>

      <section className={section}>
        <h2 className={`${heading} mb-10`} data-rise>{study.builtHeading ?? "What I built."}</h2>
        <PairGrid items={study.built} />
      </section>

      {study.system && (
        <section className={section}>
          <h2 className={`${heading} mb-10`} data-rise>The system behind it.</h2>
          <PairGrid items={study.system} columns={3} />
        </section>
      )}

      {study.flows && (
        <section className={section}>
          <h2 className={`${heading} mb-10`}>How it works.</h2>
          {study.flows.map((flow) => (
            <div key={flow.label} className="mb-10 last:mb-0">
              <h3 className="label-light mb-4">{flow.label}</h3>
              <ol className={`grid gap-3 sm:grid-cols-2 ${flow.steps.length === 3 ? "lg:grid-cols-3" : flow.steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
                {flow.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className={`p-5 border ${step.key ? "border-red bg-red/15" : "border-cream/20 bg-navy"}`}
                  >
                    <span className="font-mono text-xs text-cream/85">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-bold text-lg mt-2">{step.title}</p>
                    <p className="text-cream/85 mt-1">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          {study.flowNote && <p className="text-cream/85 text-sm mt-6">{study.flowNote}</p>}
        </section>
      )}

      <section className={section}>
        <h2 className={`${heading} mb-10`} data-rise>AI from start to finish.</h2>
        <PairGrid items={study.ai} columns={3} />
      </section>

      <section className={section}>
        <h2 className={`${heading} mb-10`} data-rise>The taste behind it.</h2>
        <PairGrid items={study.decisions} columns={3} />
      </section>

      <section className={`ds-split ${section}`}>
        <h2 className={`ds-head ${heading}`} data-rise>The result.</h2>
        <ul className="ds-body space-y-5" data-rows>
          {study.results.map((item) => (
            <li key={item} className="border-l-2 border-red pl-5 text-lg leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
