import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { websites } from "@/lib/portfolio";
import { CASE_STUDIES } from "@/lib/case-studies";
import { buildMeta } from "@/lib/seo";
import WorkTabs from "@/components/work/WorkTabs";

export const metadata: Metadata = buildMeta({
  title: "Case Studies: Web Design, Marketing & AI Automation",
  description:
    "Website design, marketing, and AI automation case studies from The Flower Club. The problem, what we built, and what changed for each client.",
  path: "/work/case-studies",
});

/** Fire & Ash Events has no long-form study yet, so it uses its project page details. */
const fallback: Record<string, { challenge: string; outcomes: string[] }> = {
  "fire-and-ash-events": {
    challenge:
      "People planning an event need to understand the experience, the pricing, and whether the service fits their occasion. The website brings those details together before asking for an inquiry.",
    outcomes: [
      "Published pricing and an event photo gallery help visitors explore the experience.",
      "A five-step survey gives the team the event details before the first conversation.",
    ],
  },
  "georgia-dental-foundation": {
    challenge:
      "Donors, volunteers, sponsors, and families each come to the site for something different. The website gives each of them a clear next step.",
    outcomes: [
      "Three program pages show where support goes.",
      "Preset forms send volunteers, sponsors, and donors to the right conversation.",
    ],
  },
  gaia: {
    challenge:
      "Gaia’s buyers range from business districts to city agencies, and most have never seen a product like it. The website explains what it is, who it’s for, and what the old way costs.",
    outcomes: [
      "Each type of buyer has a page written for their situation.",
      "A site calculator and site survey turn interest into a conversation about a real location.",
    ],
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="bg-cream pt-36 pb-24">
      <div className="section-padding max-w-7xl mx-auto">
        <header className="mb-16 md:mb-24">
          <WorkTabs current="case-studies" dark={false} className="mb-12" />
          <p className="label mb-4" data-rise>[ Case Studies ]</p>
          <div className="ds-split items-end">
            <h1 className="ds-head md:!col-span-7 text-display-xl text-navy font-bold" data-rise>
              The story behind the work.
            </h1>
            <p className="ds-body md:!col-span-4 md:!col-start-9 text-navy/85 text-lg leading-relaxed" data-rise>
              Websites, marketing, and AI automation, told start to finish:
              the problem, what we built, and what changed.
            </p>
          </div>
        </header>

        <ol className="border-b border-navy/15">
          {websites.map((site, i) => {
            const study = CASE_STUDIES[site.slug];
            const challenge = study?.challenge ?? fallback[site.slug]?.challenge;
            const outcomes = study ? study.results.slice(0, 2) : fallback[site.slug]?.outcomes ?? [];
            const flip = i % 2 === 1;
            return (
              <li key={site.slug} className="border-t border-navy/15 py-14 md:py-20">
                <article className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <Link
                    href={`/work/${site.slug}`}
                    className={`group block lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
                    aria-label={`Read the ${site.client} case study`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy" data-reveal>
                      <Image
                        src={site.image}
                        alt={site.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </Link>
                  <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`} data-rise>
                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-red mb-4">
                      [ {site.kind} ]
                    </p>
                    <h2 className="text-navy font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[clamp(2.2rem,4.6vw,4.25rem)] mb-4">
                      {site.client}
                    </h2>
                    <p className="text-navy text-xl font-semibold leading-snug mb-8 max-w-xl">{site.title}</p>
                    {challenge && (
                      <div className="mb-7">
                        <p className="label mb-2">The problem</p>
                        <p className="text-navy/85 leading-relaxed max-w-xl">{challenge}</p>
                      </div>
                    )}
                    {outcomes.length > 0 && (
                      <div className="mb-8">
                        <p className="label mb-2">What changed</p>
                        <ul className="space-y-2 max-w-xl">
                          {outcomes.map((o) => (
                            <li key={o} className="text-navy/85 leading-relaxed pl-5 relative">
                              <span aria-hidden className="absolute left-0 top-[0.6em] w-2 h-2 rounded-full bg-red" />
                              {o}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <Link
                      href={`/work/${site.slug}`}
                      className="text-navy font-semibold underline underline-offset-4 hover:text-red transition-colors"
                    >
                      Read the case study →
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <section className="ds-split pt-16 md:pt-24">
          <h2 className="ds-head text-display-md text-navy font-bold" data-rise>
            Want the full range?
          </h2>
          <div className="ds-body" data-rise>
            <p className="text-navy/85 text-lg leading-relaxed mb-6">
              Brand identities, live activations, video, and studio studies
              live in the full gallery.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/work" className="btn-outline !text-navy !border-navy hover:!bg-navy hover:!text-cream">
                See All Work
              </Link>
              <Link href="/contact" className="btn-primary">
                Start a Project
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
