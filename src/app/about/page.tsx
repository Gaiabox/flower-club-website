import type { Metadata } from "next";
import Link from "next/link";
import FlowerWatermark from "@/components/FlowerWatermark";
import { FounderSchema } from "@/components/JsonLd";
import AboutMotion from "@/components/about/AboutMotion";
import Capabilities from "@/components/about/Capabilities";
import PhotoRail, { type RailPhoto } from "@/components/about/PhotoRail";
import ProcessList from "@/components/about/ProcessList";
import { buildMeta, FOUNDER } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "About James Highsmith, Founder",
  description:
    "Meet James Highsmith of The Flower Club in Charlotte. Big-brand experience, taste, and AI across strategy, marketing, video, websites, and systems.",
  path: "/about",
});

const results = [
  ["6 hours to under 1", "Campaign development time"],
  ["30+", "Deliverables produced each week"],
];

const caseStudies = [
  ["Fire & Ash Cigar Carts", "Strategy, social, weekly video, email, search, a website, and the systems behind it.", "/work/fire-and-ash-cigar-carts"],
  ["RSK Automotive", "From rental request to agreement with one owner decision.", "/work/rsk-automotive"],
  ["Jade Lilly", "A digital world that matches the scale of the art.", "/work/jade-lilly"],
  ["Flower Club Email Platform", "Our own email platform for large lists, built instead of a costly Mailchimp or Brevo subscription.", "/work/flower-club-email-platform"],
];

const process: [string, string][] = [
  ["Find the reference.", "I look for work that sets the bar, then study what makes it work. For video, that can mean going frame by frame."],
  ["Plan the story.", "I work out what people should see, feel, and do. Then I plan the shots, camera, lens, color, emotion, and sound to set the mood."],
  ["Choose where AI belongs.", "It might help with planning, supporting images, motion, editing, or code. When people need to see the real product, person, or craft, I use the real thing."],
  ["Direct every version.", "I compare options, change the details, and remake what isn’t working. If the whole direction is wrong, I start over."],
  ["Finish it by hand.", "I refine the pacing, type, color, sound, layout, and code until everything feels connected."],
  ["Make it repeatable.", "I turn what works into AI skills. I also consult on creative AI and teach clients how to use the tools and troubleshoot."],
];

const capabilities = [
  ["Strategy and research", "I use AI to study customers, markets, competitors, and ideas. Then I turn what I learn into positioning, plans, and outreach."],
  ["Social media and video", "I plan the story, write the scripts, edit video, and create social content. I connect AI to professional editing software, then shape the pace, sound, captions, color, and feel."],
  ["Brand and graphic design", "I create identities, campaign graphics, flyers, posters, images, and motion. AI helps me explore more ideas. My eye for detail decides what makes the cut."],
  ["Email and campaigns", "I plan campaigns, write the copy, and build custom Mailchimp and Brevo templates. Each one is made for its platform and the people receiving it."],
  ["SEO and AI search", "I bring strategy, content, page structure, and technical details together to help search engines and AI tools understand a business."],
  ["Websites, apps, and tools", "I design, code, and build websites, apps, configurators, calculators, and internal tools, from the first idea through testing and launch."],
  ["Business systems", "I connect inquiries, customer records, follow-up, approvals, agreements, scheduling, and reporting. APIs, MCP, and custom code keep the work moving."],
  ["AI skills and workflows", "I build, curate, and use AI skills that bring my standards to every part of the work. They make a strong process easier to repeat and improve."],
  ["Training and troubleshooting", "I show clients what each tool does, how it fits into their work, and what to do when something goes wrong."],
];

const IMG = "/assets/images/about";

/** Photos from live brand activations James produced. Not AI-generated. */
const capabilityPhotos: [string, string][] = [
  [`${IMG}/courvoisier-runway-crowd.jpg`, "Guests packed along the fence at a rainy Courvoisier runway activation"],
  [`${IMG}/courvoisier-performer.jpg`, "Performer on stage at a Courvoisier activation"],
  [`${IMG}/courvoisier-women-in-radio.jpg`, "Courvoisier Women in Radio dinner graphic"],
  [`${IMG}/makers-mark-table.jpg`, "Maker’s Mark bottles and fresh flowers set on a red table"],
  [`${IMG}/makers-mark-gallery.jpg`, "Black-and-white photo gallery at a Maker’s Mark event"],
  [`${IMG}/skillosophy-painting.jpg`, "Artist painting a live mural at a Skillosophy event"],
  [`${IMG}/makers-mark-bottle-wall.jpg`, "Shelves of Maker’s Mark bottles behind the bar"],
  [`${IMG}/makers-mark-bartender.jpg`, "Bartender pouring a Maker’s Mark cocktail"],
  [`${IMG}/courvoisier-panel.jpg`, "Panel discussion on stage at a Courvoisier Women in Radio event"],
];

const heroRail: RailPhoto[] = [
  { src: "/assets/images/james-highsmith.jpg", alt: "James Highsmith, founder of The Flower Club", caption: "James Highsmith", shape: "tall", priority: true },
  { src: `${IMG}/courvoisier-stage.jpg`, alt: "Performer on the Courvoisier stage at a live music activation", caption: "Courvoisier", shape: "wide", priority: true },
  { src: `${IMG}/makers-mark-concert-stage.jpg`, alt: "Stage lights over a packed concert crowd at a Maker’s Mark activation", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/courvoisier-runway-rain.jpg`, alt: "Model walking an outdoor runway in the rain at a Courvoisier activation", caption: "Courvoisier", shape: "wide" },
  { src: `${IMG}/courvoisier-cocktail-tray.jpg`, alt: "Lit Courvoisier cocktail tray at a nightlife event", caption: "Courvoisier", shape: "wide" },
  { src: `${IMG}/skillosophy-mural.jpg`, alt: "Finished live mural at a Skillosophy event", caption: "Skillosophy", shape: "wide" },
  { src: `${IMG}/makers-mark-crowd-lights.jpg`, alt: "Concert crowd holding up phone lights at a Maker’s Mark activation", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/courvoisier-lounge.jpg`, alt: "White lounge set with plants and string lights at a Courvoisier event", caption: "Courvoisier", shape: "wide" },
];

const careerRail: RailPhoto[] = [
  { src: `${IMG}/courvoisier-bottle-service.jpg`, alt: "Courvoisier bottles on ice in a lit bucket", caption: "Courvoisier", shape: "tall" },
  { src: `${IMG}/makers-mark-red-table.jpg`, alt: "Roses and Maker’s Mark bottles on a red table", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/makers-mark-braiding.jpg`, alt: "Live hair braiding at a Maker’s Mark culture event", caption: "Maker’s Mark", shape: "tall" },
  { src: `${IMG}/courvoisier-garden-stage.jpg`, alt: "Warm garden stage and crowd at a Courvoisier event", caption: "Courvoisier", shape: "wide" },
  { src: `${IMG}/skillosophy-crew.jpg`, alt: "Guests posing in front of a live mural at a Skillosophy event", caption: "Skillosophy", shape: "wide" },
  { src: `${IMG}/courvoisier-service.jpg`, alt: "Server carrying a lit tray of Courvoisier cocktails", caption: "Courvoisier", shape: "tall" },
  { src: `${IMG}/makers-mark-dinner-crowd.jpg`, alt: "Full room under a chandelier at a Maker’s Mark dinner", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/makers-mark-tray.jpg`, alt: "A Maker’s Mark bottle on a wooden tray at the bar", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/makers-mark-floor-art.jpg`, alt: "Guests looking over colorful art laid out on the floor at a Maker’s Mark event", caption: "Maker’s Mark", shape: "wide" },
];

/** Splits text into word spans so AboutMotion can brighten them on scroll. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} data-word className="inline">
          {w}{" "}
        </span>
      ))}
    </>
  );
}

const headline = "Big-brand thinking. Built for businesses doing it themselves.";

export default function AboutPage() {
  return (
    <div className="bg-cream text-navy">
      <FounderSchema />
      <AboutMotion />

      {/* Hero: oversized headline, then the photo rail */}
      <section className="pt-36 md:pt-44 pb-16 md:pb-24">
        <div className="section-padding">
          <p className="label mb-6">About James Highsmith</p>
          <h1 className="text-[clamp(2.75rem,8.4vw,9.5rem)] font-bold leading-[0.92] tracking-[-0.035em] max-w-[15ch]">
            {headline.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
                <span data-hero-word className="inline-block">
                  {w}
                  {" "}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div className="mt-14 md:mt-20" data-rail-in>
          <PhotoRail photos={heroRail} label="Photos from James’s brand activations" />
        </div>

        <div className="section-padding mt-14 md:mt-20 grid md:grid-cols-12 gap-8">
          <p className="md:col-span-5 lg:col-span-4 text-xl text-navy/85 leading-relaxed" data-rise>
            I’m James Highsmith, founder of The Flower Club. I’ve
            spent more than 15 years in marketing and sales, from local
            venues to national brands to a technology startup.
          </p>
          <div className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8 flex flex-wrap content-start gap-x-8 gap-y-4 font-semibold text-lg" data-rise>
            <Link href="#case-studies" className="underline underline-offset-4 hover:text-red transition-colors">
              See the Work →
            </Link>
            <a
              href={FOUNDER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-red transition-colors"
            >
              Connect on LinkedIn ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="pb-20 md:pb-32">
        <div className="section-padding">
          <p data-statement className="text-[clamp(1.75rem,4.4vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.02em] max-w-[22ch]">
            <Words text="Today, AI runs through all of my work, from the first research to the final line of code. My taste, experience, and skills decide what’s worth making." />
          </p>
        </div>
      </section>

      {/* Career story */}
      <section className="pb-16 md:pb-24">
        <div className="section-padding grid md:grid-cols-12 gap-8 md:gap-10 border-t border-navy/20 pt-10">
          <h2 className="md:col-span-5 text-display-md font-bold" data-rise>I learned how brands get chosen.</h2>
          <div className="md:col-span-6 md:col-start-7 space-y-5 text-lg text-navy/85 leading-relaxed" data-rise>
            <p>
              I started in Tallahassee, running promotions and event
              programming for two venues. In New York, I worked with accounts
              at MillerCoors, led brand campaigns at an agency, then joined
              Beam Suntory.
            </p>
            <p>
              At Beam Suntory, I was Multicultural Marketing Manager and Key
              Account Manager, then U.S. Commercial Sales Manager for
              Maker’s Mark. My work also covered Courvoisier, Jim Beam,
              and Hornitos. I built and ran an 18-city Courvoisier program with
              Def Jam Recordings, which earned the Global Brand Icon Award.
            </p>
            <p>
              Later, as an Account Director at Society Global, I directed
              campaigns for brands including P&amp;G, Amazon, Walmart,
              Paramount, Red Bull, Chevrolet, Meta, Bacardi, and Rémy Martin.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28" data-rail-in>
        <PhotoRail photos={careerRail} label="More photos from Maker’s Mark, Courvoisier, and Skillosophy activations" />
      </section>

      {/* Big numbers */}
      <section className="pb-20 md:pb-28">
        <dl className="section-padding grid sm:grid-cols-2 gap-10 md:gap-16">
          <div className="flex flex-col-reverse justify-end border-t-2 border-red pt-5" data-rise>
            <dt className="text-lg text-navy/85 mt-3">Years in marketing and sales</dt>
            <dd className="text-[clamp(5rem,14vw,13rem)] font-bold leading-[0.85] tracking-[-0.04em]">
              <span data-count="15" data-suffix="+" className="tabular-nums">15+</span>
            </dd>
          </div>
          <div className="flex flex-col-reverse justify-end border-t-2 border-red pt-5" data-rise>
            <dt className="text-lg text-navy/85 mt-3">Cities in the Courvoisier and Def Jam program</dt>
            <dd className="text-[clamp(5rem,14vw,13rem)] font-bold leading-[0.85] tracking-[-0.04em]">
              <span data-count="18" className="tabular-nums">18</span>
            </dd>
          </div>
        </dl>
      </section>

      {/* Teaching */}
      <section className="pb-20 md:pb-28">
        <div className="section-padding grid md:grid-cols-12 gap-8 md:gap-10 border-t border-navy/20 pt-10">
          <h2 className="md:col-span-5 text-display-md font-bold" data-rise>I learned that good ideas need good teaching.</h2>
          <div className="md:col-span-6 md:col-start-7 space-y-5 text-lg text-navy/85 leading-relaxed" data-rise>
            <p>
              A campaign only works when the people behind it understand it. I
              trained staff, brand associates, and ambassadors, and I met with
              buyers to learn what their businesses needed.
            </p>
            <p>
              I do the same with my clients. I teach them how to use the
              systems I build, work with the tools I introduce, and
              troubleshoot. We start with the work they already do, so the
              training is useful from the start.
            </p>
          </div>
        </div>
      </section>

      {/* Gaia */}
      <section className="bg-navy text-cream py-20 md:py-32 relative overflow-hidden">
        <FlowerWatermark className="w-[520px] md:w-[700px] -right-40 -top-40 text-cream opacity-[0.04]" />
        <div className="relative z-10 section-padding">
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 mb-16 md:mb-24">
            <h2 className="md:col-span-5 text-display-lg font-bold" data-rise>At Gaia, I put AI to work.</h2>
            <div className="md:col-span-6 md:col-start-7 space-y-5 text-lg text-cream/85 leading-relaxed" data-rise>
              <p>
                I lead business development at Gaia, a technology startup
                I’ve helped grow. It was hard to find people for every job,
                and I noticed that a lot of the work came down to the same thing:
                what you do with information.
              </p>
              <p>
                As new AI tools came out, I tested them on real work: marketing,
                bookkeeping, research, calendars, and notes that turned into
                tasks.
              </p>
              <p>
                I rebuilt Gaia’s marketing, design, web, and reporting work
                as AI-driven workflows. They connect work across our CRM, email,
                text messages, and website. I still have the final say on brand,
                voice, and messaging.
              </p>
            </div>
          </div>
          <dl className="grid md:grid-cols-2 gap-10 md:gap-16">
            {results.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end border-t-2 border-red pt-5" data-rise>
                <dt className="text-cream/85 text-lg mt-3">{label}</dt>
                <dd className="text-[clamp(3rem,7vw,7rem)] font-bold leading-[0.9] tracking-[-0.03em]">
                  {value === "30+" ? (
                    <span data-count="30" data-suffix="+" className="tabular-nums">30+</span>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-cream/85 text-lg leading-relaxed max-w-3xl mt-16" data-rise>
            Gaia is backed by Techstars. Its partners include the City of Los
            Angeles, the State of Maryland, Georgia Tech, the University of Alabama, and other research
              institutions.
          </p>
        </div>
      </section>

      {/* Now / case studies */}
      <section className="py-20 md:py-32">
        <div className="section-padding grid md:grid-cols-12 gap-8 md:gap-10">
          <h2 className="md:col-span-5 text-display-md font-bold" data-rise>Now I build it for other businesses.</h2>
          <div className="md:col-span-6 md:col-start-7 space-y-5 text-lg text-navy/85 leading-relaxed" data-rise>
            <p>
              I’ve helped people across industries, including country club owners, custom golf cart
              manufacturers, rental car companies, art galleries, museums,
              athletes, hair companies, promotional companies, universities,
              and startups.
            </p>
            <p>
              Some need a clearer strategy, or a brand people remember. Some
              need steady marketing, or a better way to get found. Others
              need a website or a system that keeps work moving.
              Often, they need all of it to work together.
            </p>
            <p>
              I work with clients on individual projects and ongoing monthly
              work. I can move from the big idea to the smallest detail
              without losing the story.
            </p>
          </div>
        </div>

        <div className="section-padding mt-20 md:mt-28">
          <h2 id="case-studies" className="scroll-mt-28 text-display-lg font-bold mb-10 md:mb-14" data-rise>
            The work speaks for itself.
          </h2>
          <ul className="border-b border-navy/20">
            {caseStudies.map(([client, line, href], i) => (
              <li key={href} className="border-t border-navy/20">
                <Link
                  href={href}
                  className="group relative grid md:grid-cols-12 gap-3 md:gap-10 items-baseline py-8 md:py-10"
                >
                  <span className="hidden md:block md:col-span-1 font-mono text-sm text-navy/50 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="md:col-span-5 text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1] tracking-[-0.02em] transition-[color,transform] duration-300 ease-out group-hover:text-red md:group-hover:translate-x-3">
                    {client}
                  </h3>
                  <p className="md:col-span-5 text-lg text-navy/85 leading-relaxed">
                    {line}
                    <span className="block mt-3 font-semibold text-navy underline underline-offset-4">Read the case study →</span>
                  </p>
                  <span
                    aria-hidden
                    className="hidden md:flex md:col-span-1 justify-self-end self-center w-12 h-12 rounded-full border border-navy/30 items-center justify-center transition-colors duration-200 group-hover:bg-red group-hover:border-red group-hover:text-cream"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Budget + marketing engineer */}
      <section className="pb-20 md:pb-28">
        <div className="section-padding space-y-16 md:space-y-24">
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 border-t border-navy/20 pt-10">
            <h2 className="md:col-span-5 text-display-md font-bold" data-rise>You don’t need an enterprise budget to start.</h2>
            <p className="md:col-span-6 md:col-start-7 text-lg text-navy/85 leading-relaxed" data-rise>
              I learned to do a lot of this on $20 plans. Before adding another
              tool, I look at what you already have and what the job really
              needs. Some projects need more, and I’ll tell you when yours
              does.
            </p>
          </div>
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 border-t border-navy/20 pt-10">
            <h2 className="md:col-span-5 text-display-md font-bold" data-rise>Some people call this a marketing engineer.</h2>
            <div className="md:col-span-6 md:col-start-7 space-y-5 text-lg text-navy/85 leading-relaxed" data-rise>
              <p>
                I can go from customer research to a campaign, from a video edit
                to an email template, or from a search strategy to the code
                behind a website. I see how it all connects.
              </p>
              <p>
                I’m in the code, too. I use Codex, ChatGPT, and Claude to build,
                solve problems, and test, and I make changes in the code
                myself. AI gives me more range. It can’t replace taste,
                judgment, or knowing your customer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="pb-20 md:pb-32">
        <div className="section-padding">
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 border-t border-navy/20 pt-10 mb-12 md:mb-16">
            <h2 className="md:col-span-6 text-display-md font-bold" data-rise>
              I direct the work from the first reference to the final detail.
            </h2>
            <div className="md:col-span-5 md:col-start-8 space-y-5 text-lg text-navy/85 leading-relaxed" data-rise>
              <p>
                You can use the same AI tools I use. You can’t download my
                experience. More than 15 years in marketing and sales built
                the taste, skill, and judgment I bring to every project. My
                experience leads, and the tools follow.
              </p>
              <Link
                href="/services/ai-video-creative"
                className="inline-block font-semibold underline underline-offset-4 hover:text-red transition-colors"
              >
                AI video &amp; creative direction →
              </Link>
            </div>
          </div>
          <ProcessList steps={process} />
        </div>
      </section>

      {/* Capabilities */}
      <section className="pb-20 md:pb-32">
        <div className="section-padding">
          <h2 className="text-display-lg font-bold mb-10 lg:mb-4 border-t border-navy/20 pt-10" data-rise>
            What I bring to the work.
          </h2>
          <Capabilities
            items={capabilities.map(([title, detail], i) => ({
              title,
              detail,
              image: capabilityPhotos[i][0],
              alt: capabilityPhotos[i][1],
            }))}
          />
        </div>
      </section>

      {/* Education */}
      <section className="pb-20 md:pb-32">
        <div className="section-padding grid md:grid-cols-12 gap-8 md:gap-10 border-t border-navy/20 pt-10">
          <h2 className="md:col-span-5 text-display-md font-bold" data-rise>Education and recognition.</h2>
          <ul className="md:col-span-6 md:col-start-7 text-lg text-navy/85" data-rise>
            <li className="py-4 border-b border-navy/15">B.S. in Business Administration, Florida A&amp;M University</li>
            <li className="py-4 border-b border-navy/15">Global Brand Icon Award, Courvoisier / Beam Suntory</li>
          </ul>
        </div>
      </section>

      <section className="bg-navy text-cream py-20 md:py-32">
        <div className="section-padding">
          <h2 className="text-display-lg font-bold mb-8 max-w-[16ch]" data-rise>Tell me what’s getting in the way.</h2>
          <p className="text-cream/85 text-lg max-w-2xl mb-10">
            You don’t need to know which tool you need. Start with
            what’s taking too much time.
          </p>
          <Link href="/contact" className="btn-primary">Tell Us About Your Project</Link>
        </div>
      </section>
    </div>
  );
}
