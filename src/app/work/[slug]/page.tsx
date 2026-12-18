import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { websites } from "@/lib/portfolio";
import { buildMeta } from "@/lib/seo";
import { CASE_STUDIES } from "@/lib/case-studies";
import CaseStudyLinks from "@/components/CaseStudyLinks";
import CaseStudyDetail from "@/components/CaseStudyDetail";
const details: Record<
  string,
  { context: string; approach: string; delivery: string[] } | undefined
> = {
  "fire-and-ash-events": {
    context:
      "People planning an event need to understand the experience, the pricing, and whether the service fits their occasion. The website brings those details together before asking for an inquiry.",
    approach:
      "Published pricing and an event photo gallery help visitors explore the mobile cigar lounge. A five-step match survey then collects the event details, giving the team context for a follow-up conversation.",
    delivery: [
      "Five-page custom website",
      "Published pricing and service information",
      "Five-step event inquiry survey",
      "Event photography gallery and local SEO foundations",
    ],
  },
  "georgia-dental-foundation": {
    context:
      "Donors, volunteers, sponsors, and families each come to the site for something different. The website gives each of them a clear next step.",
    approach:
      "We organized the foundation’s work into three programs, added stories from the people it serves, and built forms that send each visitor to the right conversation.",
    delivery: [
      "Program pages for cleft and craniofacial care, Purple Heart Smiles, and orthodontic scholarships",
      "Contact forms preset for volunteering, sponsoring an event, and giving",
      "Display options for larger text, higher contrast, and reduced motion",
      "Newsletter signup and a privacy panel with no ad or social trackers",
    ],
  },
  gaia: {
    context:
      "Gaia’s buyers range from business districts to city agencies, and most have never seen a product like it. The website explains what it is, who it’s for, and what the old way costs.",
    approach:
      "We split the product into the parts buyers ask about and gave each type of buyer its own page. A site calculator and a short site survey turn interest into a conversation about a real location.",
    delivery: [
      "Product pages for power, growing, exterior, monitoring, and install and service",
      "Pages for business districts, properties, campuses, and cities",
      "A site calculator that compares Gaia with the cost of trenching",
      "A two-minute site survey, project pages, and press coverage",
    ],
  },
};
/** Projects where AI was a tool, not the story: skip the "Made with AI" line. */
const QUIET_AI = new Set(["georgia-dental-foundation", "gaia"]);
export const dynamicParams = false;
export function generateStaticParams() {
  return websites.map((site) => ({ slug: site.slug }));
}
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = websites.find((site) => site.slug === params.slug);
  if (!project) notFound();
  return buildMeta({
    title: `${project.client} Case Study`,
    description: project.searchDescription,
    path: `/work/${project.slug}`,
  });
}
export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = websites.find((site) => site.slug === params.slug);
  if (!project) notFound();
  const detail = details[project.slug];
  const study = CASE_STUDIES[project.slug];
  return (
    <div className="bg-navy-dark text-cream pt-36 pb-24">
      <div className="section-padding max-w-6xl mx-auto">
        <Link
          href="/work"
          className="text-cream/85 underline underline-offset-4"
        >
          ← All work
        </Link>
        <header className="mt-12 mb-12">
          <p className="label-light mb-5">
            {project.discipline ?? "Website design & development"}
          </p>
          <h1 className="text-display-xl font-bold mb-6">{project.client}</h1>
          <p className="text-cream/80 text-2xl leading-relaxed max-w-3xl">
            {project.title}
          </p>
          <p className="text-cream font-semibold text-lg mt-6">
            Designed, coded, and built by James Highsmith, founder of The Flower
            Club.
          </p>
          {!QUIET_AI.has(project.slug) && (
            <p className="text-cream/85 text-lg mt-2 max-w-3xl">
              Made with AI from start to finish, led by James’s strategy, taste,
              and hands-on work in the code.
            </p>
          )}
        </header>
        <div className="relative aspect-[16/10] overflow-hidden border border-cream/20">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1100px"
            className="object-cover object-top"
          />
        </div>
        {study ? (
          <CaseStudyDetail study={study} />
        ) : (
          detail && (
            <>
        <section className="ds-split py-16 border-b border-cream/20">
          <h2 className="ds-head text-display-md font-bold" data-rise>The visitor journey.</h2>
          <p className="ds-body text-cream/85 text-lg leading-relaxed" data-rise>
            {detail.context}
          </p>
        </section>
        <section className="ds-split py-16 border-b border-cream/20">
          <h2 className="ds-head text-display-md font-bold" data-rise>What we built.</h2>
          <div className="ds-body" data-rise>
            <p className="text-cream/85 text-lg leading-relaxed mb-8">
              {detail.approach}
            </p>
            <ul className="text-cream/85 space-y-3">
              {detail.delivery.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </section>
            </>
          )
        )}
        {project.screens && (
          <section className="py-16 border-b border-cream/20">
            <h2 className="text-display-sm font-bold mb-10">See the workspace.</h2>
            <div className="grid gap-8">
              {project.screens.map((screen) => (
                <Image
                  key={screen.src}
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  sizes="(max-width: 768px) 100vw, 1100px"
                  className="w-full h-auto border border-cream/20"
                />
              ))}
            </div>
          </section>
        )}
        {project.url && (
        <section className="py-16">
          <h2 className="text-display-md font-bold mb-6" data-rise>
            Explore the finished site.
          </h2>
          <p className="text-cream/85 text-lg max-w-2xl mb-8">
            See the design, content, and inquiry experience in context.
          </p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Visit Live Site ↗
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>
        )}
        {["fire-and-ash-cigar-carts", "rsk-automotive", "flower-club-email-platform"].includes(
          project.slug,
        ) && (
          <p className="pb-12">
            <Link
              href="/services/charlotte/business-automation"
              className="text-cream underline underline-offset-4"
            >
              AI automation in Charlotte →
            </Link>
          </p>
        )}
        <CaseStudyLinks
          slugs={websites.filter((site) => site.slug !== project.slug).map((site) => site.slug)}
          dark
          label="More case studies"
          className="border-t border-cream/20 py-12"
        />
        <section className="border-t border-cream/20 pt-12">
          <h2 className="text-display-md font-bold mb-6" data-rise>
            {project.url ? "Let’s build your website." : "Let’s build your system."}
          </h2>
          <Link
            href={project.url ? "/contact?type=website" : "/contact?type=automation"}
            className="btn-outline"
          >
            Start a Project
          </Link>
        </section>
      </div>
    </div>
  );
}
