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
      <ul className="flex flex-wrap gap-x-8 gap-y-3">
        {websites
          .filter((site) => slugs.includes(site.slug))
          .map((site) => (
            <li key={site.slug}>
              <Link
                href={`/work/${site.slug}`}
                className={`${dark ? "text-cream" : "text-navy"} underline underline-offset-4`}
              >
                {site.client} →
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
