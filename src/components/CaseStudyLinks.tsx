import Link from "next/link";
import { websites } from "@/lib/portfolio";

/** Text links to the project pages that fit the page they appear on. */
export default function CaseStudyLinks({
  slugs,
  dark = false,
  label = "Related case studies",
  className = "",
}: {
  slugs: string[];
  dark?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <p className={`${dark ? "label-light" : "label"} mb-3`}>{label}</p>
      <ul className="flex flex-wrap gap-x-10 gap-y-5">
        {websites
          .filter((site) => slugs.includes(site.slug))
          .map((site) => (
            <li key={site.slug}>
              <Link
                href={`/work/${site.slug}`}
                className={`group block ${dark ? "text-cream" : "text-navy"}`}
              >
                <span className="underline underline-offset-4 group-hover:text-red transition-colors">
                  {site.client} →
                </span>
                <span
                  className={`block mt-1 font-mono text-[11px] uppercase tracking-[0.14em] ${dark ? "text-cream/60" : "text-navy/60"}`}
                >
                  {site.kind}
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
