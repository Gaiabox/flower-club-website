"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AnimatedLogo from "@/components/AnimatedLogo";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Pages with light (cream) background, nav text must be dark when unscrolled
  const lightBgPages = [
    "/services",
    "/services/digital-employees",
    "/services/audit",
    "/contact",
    "/about",
    "/services/brand-identity",
    "/services/ai-video-creative",
    "/services/business-systems",
    "/services/charlotte/business-automation",
    "/work/case-studies",
  ];
  const isLightPage =
    lightBgPages.includes(pathname) ||
    pathname.startsWith("/legal") ||
    pathname.startsWith("/guides") ||
    pathname === "/services/web-design";

  type NavLink = { href: string; label: string; children?: { href: string; label: string }[] };
  const links: NavLink[] = [
    {
      href: "/work",
      label: "Work",
      children: [
        { href: "/work", label: "All Work" },
        { href: "/work/case-studies", label: "Case Studies" },
      ],
    },
    {
      href: "/services",
      label: "Services",
      children: [
        { href: "/services", label: "All Services" },
        { href: "/services/web-design", label: "Web Design" },
        { href: "/services/digital-employees", label: "AI Automation" },
        { href: "/services/brand-identity", label: "Brand Identity" },
        { href: "/services/ai-video-creative", label: "AI Video & Creative" },
        { href: "/services/business-systems", label: "Business Systems" },
      ],
    },
    { href: "/about", label: "About" },
  ];
  const inSection = (link: NavLink) =>
    pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`));

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-navy-dark/95 backdrop-blur-md py-4"
            : mobileOpen
              ? "bg-navy-dark py-6"
              : isLightPage
              ? "bg-cream/95 backdrop-blur-sm py-6 border-b border-navy/10"
              : "bg-transparent py-6"
        }`}
      >
        <div className="section-padding flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-50 shrink-0 whitespace-nowrap">
            <span
              className={`text-xl ${!scrolled && isLightPage && !mobileOpen ? "text-navy" : "text-cream"}`}
            >
              <AnimatedLogo />
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5 min-[1400px]:gap-8 whitespace-nowrap">
            {links.map((link) => {
              const tone = !scrolled && isLightPage
                ? "!text-navy hover:!text-red"
                : inSection(link)
                  ? "!text-cream"
                  : "";
              if (!link.children) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`nav-link max-xl:!text-[11px] max-xl:!tracking-normal ${tone}`}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    aria-haspopup="true"
                    className={`nav-link max-xl:!text-[11px] max-xl:!tracking-normal inline-flex items-center gap-1.5 py-2 ${tone}`}
                  >
                    {link.label}
                    <svg width="8" height="5" viewBox="0 0 8 5" aria-hidden className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180">
                      <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.3" fill="none" />
                    </svg>
                  </Link>
                  {/* Opens on hover and when any link inside has keyboard focus */}
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-[opacity,transform] duration-200">
                    <ul className="min-w-[220px] bg-navy-dark border border-cream/10 shadow-2xl py-3">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={pathname === child.href ? "page" : undefined}
                            className={`block px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:text-red hover:bg-cream/5 ${
                              pathname === child.href ? "text-red" : "text-cream/85"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
            <Link
              href="/contact"
              className={`!py-3 !px-6 max-xl:!px-4 !text-xs ${!scrolled && isLightPage ? "border border-navy text-navy font-bold uppercase tracking-widest text-xs px-6 py-3 hover:bg-navy hover:text-cream transition-colors" : "btn-primary"}`}
            >
              Start a Project
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden relative z-50 w-11 h-11 flex flex-col justify-center gap-1.5 ${!scrolled && isLightPage && !mobileOpen ? "[&>span]:bg-navy" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`block w-full h-0.5 bg-cream transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-1" : ""
              }`}
            />
            <span
              className={`block w-full h-0.5 bg-cream transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-1" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu, sibling of <nav>, NOT inside it: the nav's
        backdrop-blur creates a containing block that would trap this
        fixed overlay inside the bar and squash it. */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 bg-navy-dark z-[45] overflow-y-auto transition-all duration-500 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-h-full flex flex-col justify-center section-padding pt-28 pb-12 gap-8">
          {links.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className="text-cream text-3xl font-bold uppercase tracking-wider hover:text-red transition-colors"
              >
                {link.label}
              </Link>
              {link.children && (
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {link.children
                    .filter((child) => child.href !== link.href)
                    .map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="font-mono text-xs uppercase tracking-[0.14em] text-cream/70 hover:text-red transition-colors"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
          <Link href="/contact" className="btn-primary self-start mt-2">
            Start a Project
          </Link>
        </div>
      </div>
    </>
  );
}
