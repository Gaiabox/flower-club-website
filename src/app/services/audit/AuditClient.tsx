import Link from "next/link";
import CaseStudyLinks from "@/components/CaseStudyLinks";
import Accordion from "@/components/design/Accordion";
import { auditFaq } from "./faq";
const steps = [
  {
    title: "Define the goal",
    body: "Choose the workflow and the problem to solve, such as slow inquiry follow-up or repetitive reporting.",
  },
  {
    title: "Map the work",
    body: "Talk with the people doing the work. Document the steps, tools, handoffs, and exceptions.",
  },
  {
    title: "Assess the options",
    body: "Identify where a simpler process, a standard automation, or an AI-assisted workflow could help.",
  },
  {
    title: "Estimate the value",
    body: "Compare potential time savings with build and running costs. Make the assumptions and limitations explicit.",
  },
  {
    title: "Set priorities",
    body: "Rank opportunities by usefulness, effort, dependencies, and the review they need.",
  },
  {
    title: "Plan the next step",
    body: "Deliver a roadmap with a recommended first project, measures of success, and implementation considerations.",
  },
];
export default function AuditClient() {
  return (
    <div className="bg-cream pt-36 pb-24">
      <div className="section-padding max-w-6xl mx-auto">
        <header className="max-w-4xl mb-20">
          <p className="label mb-4">Business Automation · Discovery</p>
          <h1 className="text-display-xl text-navy font-bold mb-6">
            Know what to automate before you invest.
          </h1>
          <p className="text-navy/85 text-xl leading-relaxed mb-6">
            A focused review of how work moves through your business. We
            identify repetitive tasks, assess where automation can help, and
            give you a practical roadmap for what to build first.
          </p>
          <p className="text-navy font-semibold text-lg mb-8">
            From $2,500. Typically two to three weeks, with scope and timing
            agreed before kickoff.
          </p>
          <Link href="/contact?type=audit" className="btn-primary">
            Discuss an Audit
          </Link>
          <p className="text-navy/85 mt-6">
            Planning a brand, website, or content project?{" "}
            <Link href="/contact" className="underline underline-offset-4">
              Start a project conversation
            </Link>
            . An audit is not required.
          </p>
        </header>
        <section className="mb-20">
          <h2 className="text-display-lg text-navy font-bold mb-8 max-w-5xl" data-rise>
            A closer look at the work behind the business.
          </h2>
          <p className="text-navy/85 text-lg leading-relaxed max-w-3xl mb-10 md:mb-14" data-rise>
            This service is for teams with recurring intake, follow-up,
            scheduling, reporting, or administrative work. We begin with a
            specific problem and the people affected by it.
          </p>
          <ul className="border-b border-navy/20" data-rows>
            {steps.map((step) => (
              <li key={step.title} className="ds-row border-navy/20">
                <h3 className="ds-row-title text-navy">
                  {step.title}
                </h3>
                <p className="ds-row-body text-navy/85">{step.body}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="mb-20 bg-navy p-8 md:p-14 ds-split">
          <h2 className="ds-head text-display-md text-cream font-bold" data-rise>
            What you receive.
          </h2>
          <ul className="ds-body text-cream/85 text-lg border-b border-cream/20" data-rows>
            {[
              "A map of the workflows reviewed",
              "Prioritized opportunities with estimated value and stated assumptions",
              "A recommended first project and measures of success",
              "Implementation considerations, dependencies, and human review points",
              "A findings walkthrough and a roadmap you can use with any implementation team",
            ].map((item) => (
              <li key={item} className="border-t border-cream/20 py-4">{item}</li>
            ))}
          </ul>
        </section>
        <CaseStudyLinks
          slugs={["fire-and-ash-cigar-carts", "rsk-automotive"]}
          className="mb-20"
        />
        <section className="mb-16">
          <h2 className="text-display-md text-navy font-bold mb-8" data-rise>
            Before we begin.
          </h2>
          <Accordion
            idPrefix="audit-faq"
            size="md"
            defaultOpen={null}
            items={auditFaq.map((faq) => [faq.q, faq.a] as [string, string])}
          />
        </section>
        <section className="border-t border-navy/20 pt-12">
          <h2 className="text-display-md text-navy font-bold mb-5 max-w-4xl" data-rise>
            Start with the workflow you want to improve.
          </h2>
          <p className="text-navy/85 text-lg mb-8">
            Tell us what takes too much time and where the handoffs break down.
            We will discuss whether an audit is the right next step.
          </p>
          <Link href="/contact?type=audit" className="btn-primary">
            Discuss an Audit
          </Link>
        </section>
      </div>
    </div>
  );
}
