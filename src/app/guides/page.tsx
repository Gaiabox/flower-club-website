import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/guides";
import { buildMeta } from "@/lib/seo";
export const metadata: Metadata = buildMeta({
  title: "Guides: Websites, Branding, and Brand Activations",
  description:
    "Plain answers to the questions businesses ask before hiring for a website, a brand identity, or a brand activation.",
  path: "/guides",
});
export default function GuidesIndex() {
  return (
    <div className="bg-cream text-navy pt-36 pb-24">
      <div className="section-padding max-w-6xl mx-auto">
        <p className="label mb-5">Guides</p>
        <h1 className="text-display-lg font-bold mb-8">Questions worth answering before you hire anyone.</h1>
        <p className="text-xl text-navy/85 leading-relaxed mb-14">
          Plain answers about websites, branding, and brand activations, with examples from our own work.
        </p>
        <ul className="border-b border-navy/20" data-rows>
          {GUIDES.map((g) => (
            <li key={g.slug} className="border-t border-navy/20">
              <Link href={`/guides/${g.slug}`} className="group ds-row border-0 items-center">
                <h2 className="ds-row-title group-hover:text-red md:group-hover:translate-x-2">{g.question} →</h2>
                <p className="ds-row-body text-navy/85">{g.metaDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="bg-navy text-cream p-8 md:p-12 mt-12">
          <h2 className="text-display-md font-bold mb-6" data-rise>Have a project in mind?</h2>
          <Link href="/contact" className="btn-primary">
            Tell Us About Your Project
          </Link>
        </div>
      </div>
    </div>
  );
}
