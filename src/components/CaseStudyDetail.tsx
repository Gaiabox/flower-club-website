import type { CaseStudy, Pair } from "@/lib/case-studies";

function PairGrid({ items, columns = 2 }: { items: Pair[]; columns?: 2 | 3 }) {
  return (
    <dl className={`grid gap-x-12 gap-y-8 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map(([title, detail]) => (
        <div key={title} className="border-t border-cream/20 pt-5">
          <dt className="text-cream font-bold text-xl mb-2">{title}</dt>
          <dd className="text-cream/85 leading-relaxed">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function Section({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section className="py-16 border-b border-cream/20">
      <h2 className="text-display-sm font-bold mb-6 max-w-3xl">{title}</h2>
      {intro && <p className="text-cream/85 text-lg leading-relaxed max-w-3xl mb-10">{intro}</p>}
      {children}
    </section>
  );
}

/** The full, first-person case study that follows a project overview. */
export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  const { problem, role, built, flows, ai, outcomes } = study;
  return (
    <div id="case-study" className="scroll-mt-28">
      <section className="py-16 border-b border-cream/20">
        <p className="label-light mb-5">Case study by James Highsmith</p>
        <p className="text-2xl md:text-3xl leading-snug max-w-4xl mb-12">{study.summary}</p>
        <dl className="grid sm:grid-cols-3 gap-8">
          {study.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end border-t-2 border-red pt-5">
              <dt className="text-cream/85 leading-relaxed mt-2">{fact.label}</dt>
              <dd className="text-display-md font-bold">{fact.value}</dd>
            </div>
          ))}
        </dl>
        {study.factsNote && (
          <p className="text-cream/85 text-sm leading-relaxed max-w-3xl mt-8">{study.factsNote}</p>
        )}
      </section>

      <Section title={problem.heading} intro={problem.intro}>
        <PairGrid items={problem.items} />
        {problem.note && <p className="text-cream/85 text-sm mt-8 max-w-3xl">{problem.note}</p>}
      </Section>

      <Section title="What success looked like.">
        <PairGrid items={study.goals} columns={3} />
      </Section>

      <Section title="My role." intro={role.intro}>
        <PairGrid items={role.items} columns={3} />
      </Section>

      <Section title="What I delivered." intro={built.intro}>
        <PairGrid items={built.items} />
      </Section>

      {flows && (
        <Section title="How it works.">
          {flows.map((flow) => (
            <div key={flow.label} className="mb-10 last:mb-0">
              <h3 className="label-light mb-4">{flow.label}</h3>
              <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
          {study.flowNote && (
            <p className="text-cream/85 text-sm leading-relaxed max-w-3xl mt-8">{study.flowNote}</p>
          )}
        </Section>
      )}

      <Section title="How I used AI." intro={ai.intro}>
        <div aria-hidden="true" className="hidden md:grid grid-cols-[9rem_1fr_1fr] gap-8 pb-4 label-light">
          <span />
          <span>{ai.columns[0]}</span>
          <span>{ai.columns[1]}</span>
        </div>
        <ul>
          {ai.rows.map(([stage, left, right]) => (
            <li key={stage} className="border-t border-cream/20 py-5 grid md:grid-cols-[9rem_1fr_1fr] gap-4 md:gap-8">
              <p className="font-bold">{stage}</p>
              <p className="text-cream/85 leading-relaxed">
                <span className="block text-sm text-cream/85 font-mono mb-1 md:sr-only">{ai.columns[0]}: </span>
                {left}
              </p>
              <p className="leading-relaxed">
                <span className="block text-sm text-cream/85 font-mono mb-1 md:sr-only">{ai.columns[1]}: </span>
                {right}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          {(
            [
              ["Skills and workflows I can use again", study.skills],
              ["The tools and why they fit", study.tools],
            ] as [string, Pair[]][]
          ).map(([label, items]) => (
            <details key={label} className="border-t border-cream/20 py-5">
              <summary className="font-bold text-lg cursor-pointer">{label}</summary>
              <div className="pt-6 pb-4">
                <PairGrid items={items} />
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Section title="The judgment behind it.">
        <PairGrid items={study.decisions} />
      </Section>

      <Section title="What changed." intro={outcomes.intro}>
        <ul className="space-y-4 max-w-4xl mb-14">
          {outcomes.observed.map((item) => (
            <li key={item} className="border-l-2 border-red pl-5 text-lg leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
        <h3 className="text-2xl font-bold mb-4">{outcomes.valueHeading}</h3>
        {outcomes.valueNote && <p className="text-cream/85 mb-8 max-w-3xl">{outcomes.valueNote}</p>}
        <PairGrid items={outcomes.value} />
        <h3 className="text-2xl font-bold mt-14 mb-4">What comes next</h3>
        <p className="text-cream/85 text-lg leading-relaxed max-w-3xl">{outcomes.next}</p>
      </Section>

      <section className="grid md:grid-cols-2 gap-12 py-16 border-b border-cream/20">
        <h2 className="text-display-sm font-bold">In plain English.</h2>
        <div className="space-y-5 text-cream/85 text-lg leading-relaxed">
          {study.plain.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
