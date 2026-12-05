import Link from "next/link";

/** Switches between the two halves of Work: the full gallery and the case studies. */
export default function WorkTabs({
  current,
  dark = true,
  className = "",
}: {
  current: "all" | "case-studies";
  dark?: boolean;
  className?: string;
}) {
  const tabs = [
    { id: "all", href: "/work", label: "All Work" },
    { id: "case-studies", href: "/work/case-studies", label: "Case Studies" },
  ] as const;
  return (
    <nav aria-label="Work sections" className={`flex flex-wrap gap-2 ${className}`}>
      {tabs.map((tab) => {
        const on = tab.id === current;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            aria-current={on ? "page" : undefined}
            className={`font-mono text-xs uppercase tracking-[0.15em] px-5 py-3 rounded-full border transition-colors duration-200 ${
              on
                ? "bg-red border-red text-cream"
                : dark
                  ? "border-cream/30 text-cream hover:border-cream"
                  : "border-navy/30 text-navy hover:border-navy"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
