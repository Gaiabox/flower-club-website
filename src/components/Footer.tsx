import Link from "next/link";
import FlowerLogo from "@/components/FlowerLogo";
import { AnalyticsPreferencesButton } from "@/components/PrivacyControls";
import { SITE } from "@/lib/seo";

const pages = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Start a Project" },
];

const places = [
  { href: "/services/new-york", label: "New York" },
  { href: "/services/florida", label: "Florida" },
  { href: "/services/charlotte", label: "Charlotte" },
  { href: "/where-we-work", label: "Atlanta" },
  { href: "/where-we-work", label: "Los Angeles" },
];

const services = [
  { href: "/services/brand-identity", label: "Brand Identity" },
  { href: "/services/web-design", label: "Websites" },
  { href: "/services#marketing-search", label: "Marketing & Search" },
  { href: "/services/ai-video-creative", label: "AI Video & Creative" },
  { href: "/services#content-experiences", label: "Content & Experiences" },
  { href: "/services/digital-employees", label: "Business Automation" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-cream/10 relative overflow-hidden">
      <div className="section-padding max-w-7xl mx-auto pt-16 md:pt-20 pb-8">
        {/* Big wordmark */}
        <Link
          href="/"
          className="block text-cream hover:text-cream/80 transition-colors"
        >
          <span className="text-3xl sm:text-4xl md:text-6xl">
            <FlowerLogo />
          </span>
        </Link>

        {/* Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-14 md:mt-16">
          <div>
            <p className="label-light mb-5">Explore</p>
            <ul className="space-y-3">
              {pages.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-cream/85 hover:text-cream transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-light mb-5">Services</p>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-cream/85 hover:text-cream transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2">
            <p className="label-light mb-5">Start a Conversation</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 text-cream text-lg md:text-2xl font-bold hover:text-red transition-colors group"
            >
              Start a Project
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
            <p className="text-cream/85 text-sm mt-6 leading-relaxed">
              Charlotte, NC, serving Miami, New York, Los Angeles, and
              everywhere in between.
            </p>
            <p className="text-cream/85 text-sm mt-4 leading-relaxed">
              <Link href="/where-we-work" className="underline underline-offset-4">
                Where we&apos;ve worked
              </Link>
              :{" "}
              {places.map((pl, i) => (
                <span key={pl.label}>
                  {i > 0 && " · "}
                  <Link href={pl.href} className="hover:text-cream transition-colors">
                    {pl.label}
                  </Link>
                </span>
              ))}
            </p>
            <div className="flex gap-6 mt-6">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/85 hover:text-cream transition-colors text-xs font-mono uppercase tracking-widest"
              >
                Instagram
              </a>
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/85 hover:text-cream transition-colors text-xs font-mono uppercase tracking-widest"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 mt-10 text-sm">
          <Link
            href="/legal/privacy"
            className="text-cream/85 underline underline-offset-4"
          >
            Privacy &amp; Cookies
          </Link>
          <Link
            href="/legal/terms"
            className="text-cream/85 underline underline-offset-4"
          >
            Website Terms
          </Link>
          <Link
            href="/legal/accessibility"
            className="text-cream/85 underline underline-offset-4"
          >
            Accessibility
          </Link>
          <AnalyticsPreferencesButton />
        </div>
        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-16 pt-6 border-t border-cream/10">
          <p className="text-cream/85 text-[11px] font-mono uppercase tracking-wider">
            © {new Date().getFullYear()} The Flower Club. All rights reserved.
          </p>
          <p className="text-cream/85 text-[11px] font-mono uppercase tracking-wider">
            Brand identities. Websites. Creative direction.
          </p>
        </div>
      </div>
    </footer>
  );
}
