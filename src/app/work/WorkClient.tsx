"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { appProjects, projects, siteProjects } from "@/lib/portfolio";
import { PROJECT_LOCATION } from "@/lib/locations";
import MobileWorkGallery from "@/components/MobileWorkGallery";
import SiteShowcase from "@/components/SiteShowcase";
import Lightbox from "@/components/Lightbox";
import BrandFilm from "@/components/BrandFilm";
import ScrollFlower from "@/components/work/ScrollFlower";
import WorkTabs from "@/components/work/WorkTabs";
import { imageMap, videoMap, posterMap } from "@/components/PortfolioAsset";

type Media = { src: string; alt: string; isVideo: boolean; light?: boolean };
export default function WorkClient() {
  const [lightbox, setLightbox] = useState<Media | null>(null);
  return (
    <>
    <MobileWorkGallery />
    <div className="desktop-work-page relative overflow-hidden bg-navy-dark min-h-screen pt-36 pb-24">
      <ScrollFlower />
      <div className="relative z-10 section-padding max-w-7xl mx-auto">
        <header className="mb-16">
          <WorkTabs current="all" className="mb-12" />
          <p className="label-light mb-4">A Sample of Our Work</p>
          <h1 className="text-cream font-bold mb-6 text-[clamp(2.5rem,6.3vw,6.4rem)] leading-[0.95] tracking-[-0.02em] lg:whitespace-nowrap">
            The idea, brought to life.
          </h1>
          <p className="text-cream/85 text-xl max-w-2xl leading-relaxed">
            Websites, marketing, brand identities, content, and live
            experiences. The brand activations and partnerships here were
            made without AI, through years of hands-on craft. Our newer work
            adds AI to that same taste.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-cream/60 mt-6">
            [ A selection, not the full archive. Ask to see work in your industry. ]
          </p>
        </header>
        <nav
          aria-label="Work categories"
          className="flex flex-wrap gap-6 text-cream mb-14"
        >
          {[
            ["websites", "Websites"],
            ["apps-systems", "Apps & Systems"],
            ["brand-identity", "Brand Identity"],
            ["content-experiences", "Content & Experiences"],
          ].map(([id, title]) => (
            <a
              key={id}
              href={`#${id}`}
              className="underline underline-offset-4"
            >
              {title}
            </a>
          ))}
        </nav>
        <section id="websites" className="scroll-mt-28 mb-24">
          <h2 className="text-display-sm text-cream font-bold mb-8">
            Websites
          </h2>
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
        </section>
        <section id="apps-systems" className="scroll-mt-28 mb-24">
          <h2 className="text-display-sm text-cream font-bold mb-8">
            Apps &amp; Systems
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {appProjects.map((site) => (
              <SiteShowcase
                key={site.slug}
                {...site}
                href={site.url}
                caseStudyHref={`/work/${site.slug}`}
              />
            ))}
          </div>
        </section>
        {[
          {
            id: "brand-identity",
            title: "Brand Identity",
            items: projects.filter((p) => p.tier === 2),
          },
          {
            id: "content-experiences",
            title: "Content & Experiences",
            items: projects.filter((p) => p.tier !== 2),
          },
        ].map((group) => (
          <section id={group.id} key={group.id} className="scroll-mt-28 mb-24">
            <h2 className="text-display-sm text-cream font-bold mb-8">
              {group.title}
            </h2>
            <div
              className={
                group.id === "brand-identity"
                  ? "grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
                  : "grid md:grid-cols-2 gap-x-8 gap-y-12"
              }
            >
              {group.items.map((project) => {
                const video = videoMap[project.slug];
                const image = posterMap[project.slug] || imageMap[project.slug];
                return (
                  <article key={project.slug}>
                    <button
                      type="button"
                      className={`block relative w-full aspect-[4/3] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-red ${group.id === "brand-identity" ? "bg-white" : "bg-navy"}`}
                      aria-label={`${video ? "Play" : "Expand"} ${project.title}`}
                      onClick={() =>
                        setLightbox({
                          src: video || image,
                          alt: project.title,
                          isVideo: Boolean(video),
                          light: group.id === "brand-identity",
                        })
                      }
                    >
                      <Image
                        src={image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={
                          group.id === "brand-identity"
                            ? "object-contain p-8"
                            : "object-cover"
                        }
                      />
                      <span className="absolute bottom-4 right-4 bg-navy-dark text-cream px-4 py-2 text-sm">
                        {video ? "Play video" : "Expand image"}
                      </span>
                    </button>
                    <h3 className="text-cream text-2xl font-bold mt-5">
                      {project.title}
                    </h3>
                    <p className="text-cream/85 mt-2">
                      {project.category}
                      {PROJECT_LOCATION[project.slug] && (
                        <>
                          {" · "}
                          <Link
                            href={PROJECT_LOCATION[project.slug].href}
                            className="underline underline-offset-4"
                          >
                            {PROJECT_LOCATION[project.slug].label}
                          </Link>
                        </>
                      )}
                    </p>
                    <p className="text-cream/85 mt-4 leading-relaxed max-w-xl">
                      {project.description}
                    </p>
                  </article>
                );
              })}
            </div>
            {group.id === "content-experiences" && (
              <>
                <div id="studio-studies" className="scroll-mt-28 mt-14">
                  <h2 className="text-2xl text-cream font-bold mb-5">
                    Studio Studies
                  </h2>
                  <p className="text-cream/85 text-lg max-w-2xl mb-10">
                    In-house explorations in character design, motion, and
                    AI-assisted animation. Made for The Flower Club, separate
                    from commissioned client work.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-6 max-w-4xl">
                    <BrandFilm
                      src="/assets/videos/fc-bloomfire.mp4"
                      poster="/assets/images/fc-bloomfire-thumb.jpg"
                      title="Operation Bloomfire"
                      meta="Studio study · AI-assisted animation"
                      aspect="4/3"
                    />
                    <BrandFilm
                      src="/assets/videos/fc-hoops.mp4"
                      poster="/assets/images/fc-hoops-thumb.jpg"
                      title="Club Ball"
                      meta="Studio study · Character and motion design"
                      aspect="4/3"
                    />
                  </div>
                  <Link
                    href="/services/ai-video-creative"
                    className="inline-block text-cream underline underline-offset-4 mt-8"
                  >
                    AI video &amp; creative direction →
                  </Link>
                </div>
              </>
            )}
          </section>
        ))}
        <p className="text-cream/85 text-base leading-relaxed mb-10">
          Client names and marks belong to their respective owners. Project
          descriptions identify the scope shown. In-house studies are labeled
          separately.
        </p>
        <section className="border-t border-cream/20 pt-12">
          <h2 className="text-display-md text-cream font-bold mb-6" data-rise>
            Have a project in mind?
          </h2>
          <Link href="/contact" className="btn-primary">
            Start a Project
          </Link>
        </section>
      </div>
      {lightbox && <Lightbox {...lightbox} onClose={() => setLightbox(null)} />}
    </div>
    </>
  );
}

