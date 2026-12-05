import type { Metadata } from "next";
import Link from "next/link";
import SiteShowcase from "@/components/SiteShowcase";
import Accordion from "@/components/design/Accordion";
import { siteProjects } from "@/lib/portfolio";
import { buildMeta } from "@/lib/seo";
export const metadata: Metadata = buildMeta({
  title: "Web Design & Website Design Services in Charlotte, NC",
  description:
    "Custom website design and web development for small businesses in Charlotte, NC and nationwide. Strategy, copy, design, build, SEO, and inquiry flows.",
  path: "/services/web-design",
});
export default function WebDesignPage() {
  return (
    <>
      <section className="bg-cream pt-36 pb-20">
        <div className="section-padding max-w-6xl mx-auto">
          <p className="label mb-5">
            Web Design Company · Charlotte, NC · Working Nationwide
          </p>
          <h1 className="text-display-xl text-navy font-bold max-w-5xl mb-7">
            Give visitors a reason to choose you. Then make it easy to act.
          </h1>
          <p className="text-navy/85 text-xl leading-relaxed max-w-3xl mb-8">
            Based in Charlotte, we plan, write, design, and build custom
            websites for small businesses and brands with something worth showing. Clear messaging, relevant work, and
            thoughtful inquiry flows help customers understand your offer and
            take the next step.
          </p>
          <Link href="/contact?type=website" className="btn-primary">
            Discuss Your Website
          </Link>
          <p className="text-navy/85 mt-5">
            Starting fresh or replacing a site that no longer fits? We can help
            define the scope.
          </p>
        </div>
      </section>
      <section className="bg-navy py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <h2 className="text-display-md text-cream font-bold mb-6">
            Websites we designed and built.
          </h2>
          <p className="text-cream/85 text-lg mb-10 max-w-2xl">
            See the work, the visitor journey, and what we delivered. These are
            our website projects, not template examples.
          </p>
          <div className="grid md:grid-cols-2 gap-12">
            {siteProjects.map((site) => (
                <SiteShowcase
                  key={site.slug}
                  {...site}
                  href={site.url}
                  caseStudyHref={`/work/${site.slug}`}
                />
              ))}
          </div>
        </div>
      </section>
      <section className="bg-cream py-20">
        <div className="section-padding max-w-6xl mx-auto">
          <h2 className="text-display-lg text-navy font-bold mb-10 md:mb-14" data-rise>
            The pages and the process behind them.
          </h2>
          <ul className="border-b border-navy/20" data-rows>
            {[
              [
                "Make the offer clear",
                "Positioning, page structure, and copy that answer what you do, who it is for, and why a customer should get in touch.",
              ],
              [
                "Make the design your own",
                "We use AI to explore, build, and test, then work in the code to refine the details. Custom layouts, responsive development, and your real assets make the site feel like yours.",
              ],
              [
                "Make the next step useful",
                "Forms, booking links, product selection, and CRM connections as scoped. Capture the information your team needs for the next conversation.",
              ],
              [
                "Prepare for launch",
                "Mobile and interaction checks, metadata, and on-page SEO foundations. Agree on ownership, handoff, hosting, and support before the project starts.",
              ],
            ].map(([title, body]) => (
              <li className="ds-row border-navy/20" key={title}>
                <h3 className="ds-row-title text-navy">{title}</h3>
                <p className="ds-row-body text-navy/85">{body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/services/charlotte/business-automation"
            className="inline-block text-navy font-semibold underline underline-offset-4 mt-10"
          >
            AI automation in Charlotte →
          </Link>
          <div className="mt-14 border-t border-navy/20 pt-10 ds-split">
            <h2 className="ds-head text-display-md text-navy font-bold" data-rise>
              What does a website project cost?
            </h2>
            <p className="ds-body text-navy/85 text-lg leading-relaxed" data-rise>
              The scope depends on pages, copy, assets, integrations, and the
              features your customers need. We discuss those requirements and
              agree on a proposal before you commit. Hosting, ongoing support,
              and third-party fees are identified in the scope.
            </p>
          </div>
          <div className="mt-16 md:mt-20">
            <h2 className="text-display-md text-navy font-bold mb-8" data-rise>
              Before you start.
            </h2>
            <Accordion
              idPrefix="web-faq"
              size="md"
              defaultOpen={null}
              items={[
              [
                "Are you a web design company near me?",
                "We’re a web design company based in Charlotte, NC, and we design websites for businesses nationwide. Most of the work happens online, so location isn’t a barrier.",
              ],
              [
                "Do you design websites for small businesses?",
                "Yes. Most of our website clients are small businesses and independent brands that need a custom website, not a template.",
              ],
              [
                "Do you handle web development and SEO too?",
                "Yes. We design and build the website ourselves, set up on-page SEO and AI search foundations, and connect forms, booking, and CRMs as scoped.",
              ],
              [
                "Can you help with the brand and copy too?",
                "Yes. We can scope positioning, identity, copy, design, and development together, or work with the brand assets you already have.",
              ],
              [
                "Will this guarantee more leads or better rankings?",
                "No. A clearer website supports the customer journey, but leads and rankings also depend on your offer, audience, traffic, and market. We agree on what to measure instead of promising a result we cannot substantiate.",
              ],
              [
                "What happens after launch?",
                "Your proposal defines the handoff, access, ownership, and any ongoing support. We can discuss a maintenance or creative support scope when needed.",
              ],
            ]}
            />
          </div>
          <div className="bg-navy p-8 md:p-12 mt-12">
            <h2 className="text-cream text-display-md font-bold mb-5" data-rise>
              What should your next website make possible?
            </h2>
            <p className="text-cream/80 text-lg mb-8">
              Share your current site, what needs to change, and your timeline.
              We will discuss the right scope and next steps.
            </p>
            <Link href="/contact?type=website" className="btn-primary">
              Discuss Your Website
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
