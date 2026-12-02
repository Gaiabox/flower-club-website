import type { CaseStudy, Pair } from "@/lib/case-studies";

function PairGrid({ items, columns = 2 }: { items: Pair[]; columns?: 2 | 3 }) {
  return (
    <dl className={`grid gap-x-12 gap-y-8 ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map(([title, detail]) => (
        <div key={title} className="border-t border-cream/20 pt-5">
          <dt className="text-cream font-bold text-xl mb-2">{title}</dt>
          <dd className="text-cream/85 text-lg leading-relaxed">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

const section = "py-16 border-b border-cream/20";
const heading = "text-display-sm font-bold";

/** One short story: challenge, build, how it works, AI, taste, result. */
export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  return (
    <div id="case-study" className="scroll-mt-28">
      <section className={section}>
        <p className="text-2xl md:text-3xl leading-snug max-w-4xl">{study.summary}</p>
      </section>

      <section className={`grid md:grid-cols-2 gap-8 md:gap-12 ${section}`}>
        <h2 className={heading}>The challenge.</h2>
        <p className="text-cream/85 text-lg leading-relaxed">{study.challenge}</p>
      </section>

      <section className={section}>
        <h2 className={`${heading} mb-10`}>{study.builtHeading ?? "What I built."}</h2>
        <PairGrid items={study.built} />
      </section>

      {study.system && (
        <section className={section}>
          <h2 className={`${heading} mb-10`}>The system behind it.</h2>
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
        <h2 className={`${heading} mb-10`}>AI from start to finish.</h2>
        <PairGrid items={study.ai} columns={3} />
      </section>

      <section className={section}>
        <h2 className={`${heading} mb-10`}>The taste behind it.</h2>
        <PairGrid items={study.decisions} columns={3} />
      </section>

      <section className={`grid md:grid-cols-2 gap-8 md:gap-12 ${section}`}>
        <h2 className={heading}>The result.</h2>
        <ul className="space-y-5">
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
