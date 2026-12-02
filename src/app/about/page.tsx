import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FlowerWatermark from "@/components/FlowerWatermark";
import { FounderSchema } from "@/components/JsonLd";
import Words from "@/components/design/Words";
import Capabilities from "@/components/about/Capabilities";
import PhotoMarquee, { type RailPhoto } from "@/components/about/PhotoMarquee";
import Accordion from "@/components/design/Accordion";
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

const caseStudyImages: Record<string, string> = {
  "/work/fire-and-ash-cigar-carts": "/assets/images/fire-ash-cigar-carts.jpg",
  "/work/rsk-automotive": "/assets/images/rsk-automotive.jpg",
  "/work/jade-lilly": "/assets/images/jade-lilly-website.jpg",
  "/work/flower-club-email-platform": "/assets/images/email-platform-overview.jpg",
};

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
  ["Brand activations and events", "I’ve planned and run live brand experiences, from venue promotions to an 18-city Courvoisier program with Def Jam Recordings. I bring that same eye for what people feel and remember to every project."],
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
const SITE = "/assets/images";

/** Real work from each discipline, shown beside "What I bring to the work." */
const capabilityMedia: { image: string; alt: string; fit?: "cover" | "contain" }[] = [
  { image: `${IMG}/courvoisier-stage.jpg`, alt: "Performer on the Courvoisier stage at a live brand activation" },
  { image: `${SITE}/fire-ash-cigar-carts.jpg`, alt: "Fire & Ash Cigar Carts website, part of a full strategy and marketing build", fit: "contain" },
  { image: `${SITE}/ai-animation-hero-thumb.jpg`, alt: "Still from an AI video spot set in New York" },
  { image: `${SITE}/bean-locks.jpg`, alt: "Bean Locks logo and brand identity", fit: "contain" },
  { image: `${SITE}/email-platform-create-campaign.jpg`, alt: "Create campaign screen in The Flower Club email platform", fit: "contain" },
  { image: `${SITE}/fire-ash-events.jpg`, alt: "Fire & Ash events page built for search and inquiries", fit: "contain" },
  { image: `${SITE}/jade-lilly-website.jpg`, alt: "Jade Lilly website, a digital world for an experiential artist" },
  { image: `${SITE}/rsk-automotive.jpg`, alt: "RSK Automotive rental site connected to the booking and agreement system", fit: "contain" },
  { image: `${SITE}/3d-animation-thumb.jpg`, alt: "Still from a 3D animated piece made with AI tools" },
  { image: `${IMG}/courvoisier-panel.jpg`, alt: "Panel discussion on stage at a Courvoisier Women in Radio event" },
];

/** Photos from live brand activations. Not AI-generated. */
const rowOne: RailPhoto[] = [
  { src: `${IMG}/courvoisier-stage.jpg`, alt: "Performer on the Courvoisier stage at a live music activation", caption: "Courvoisier", shape: "wide" },
  { src: `${SITE}/popeyes-wing-truck-tour.jpg`, alt: "Guests at the Popeyes wing truck tour", caption: "Popeyes", shape: "wide" },
  { src: `${IMG}/makers-mark-concert-stage.jpg`, alt: "Stage lights over a packed concert crowd at a Maker’s Mark activation", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/courvoisier-bottle-service.jpg`, alt: "Courvoisier bottles on ice in a lit bucket", caption: "Courvoisier", shape: "tall" },
  { src: `${SITE}/redbull-daysnatchers.jpg`, alt: "Guest at a Red Bull outdoor brand activation", caption: "Red Bull", shape: "wide" },
  { src: `${IMG}/courvoisier-runway-rain.jpg`, alt: "Model walking an outdoor runway in the rain at a Courvoisier activation", caption: "Courvoisier", shape: "wide" },
  { src: `${SITE}/febreze.jpg`, alt: "Guests on a flower-covered bench at a Febreze outdoor activation", caption: "Febreze", shape: "wide" },
  { src: `${IMG}/skillosophy-mural.jpg`, alt: "Finished live mural at Skillosophy presented by Effen Vodka", caption: "Skillosophy × Effen Vodka", shape: "wide" },
  { src: `${IMG}/makers-mark-braiding.jpg`, alt: "Live hair braiding at a Maker’s Mark culture event", caption: "Maker’s Mark", shape: "tall" },
  { src: `${SITE}/bacardi.jpg`, alt: "Guests toasting with gold cups at a Bacardi brand activation", caption: "Bacardi", shape: "wide" },
  { src: `${IMG}/makers-mark-crowd-lights.jpg`, alt: "Concert crowd holding up phone lights at a Maker’s Mark activation", caption: "Maker’s Mark", shape: "wide" },
];

const rowTwo: RailPhoto[] = [
  { src: `${IMG}/makers-mark-red-table.jpg`, alt: "Roses and Maker’s Mark bottles on a red table", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/courvoisier-lounge.jpg`, alt: "White lounge set with plants and string lights at a Courvoisier event", caption: "Courvoisier", shape: "wide" },
  { src: `${SITE}/popeyes-community.jpg`, alt: "Love That Chicken installation at a Popeyes homecoming activation", caption: "Popeyes", shape: "wide" },
  { src: `${IMG}/courvoisier-service.jpg`, alt: "Server carrying a lit tray of Courvoisier cocktails", caption: "Courvoisier", shape: "tall" },
  { src: `${SITE}/liquiddeath.jpg`, alt: "Guests celebrating at a Liquid Death activation", caption: "Liquid Death", shape: "wide" },
  { src: `${IMG}/skillosophy-crew.jpg`, alt: "Guests posing in front of a live mural at Skillosophy presented by Effen Vodka", caption: "Skillosophy × Effen Vodka", shape: "wide" },
  { src: `${IMG}/makers-mark-dinner-crowd.jpg`, alt: "Full room under a chandelier at a Maker’s Mark dinner", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/courvoisier-cocktail-tray.jpg`, alt: "Lit Courvoisier cocktail tray at a nightlife event", caption: "Courvoisier", shape: "wide" },
  { src: `${IMG}/makers-mark-bartender.jpg`, alt: "Bartender pouring a Maker’s Mark cocktail", caption: "Maker’s Mark", shape: "tall" },
  { src: `${IMG}/makers-mark-floor-art.jpg`, alt: "Guests looking over colorful art laid out on the floor at a Maker’s Mark event", caption: "Maker’s Mark", shape: "wide" },
  { src: `${IMG}/courvoisier-garden-stage.jpg`, alt: "Warm garden stage and crowd at a Courvoisier event", caption: "Courvoisier", shape: "wide" },
];

/** Small chapter marker so the page reads as one story. */
function Chapter({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`mb-8 ${light ? "label-light" : "label"}`} data-rise>
      {children}
    </p>
  );
}

const headline = "Big-brand thinking. Built for businesses doing it themselves.";

export default function AboutPage() {
  return (
    <div className="bg-cream text-navy">
      <FounderSchema />

      {/* Who I am */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24">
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

          <div className="mt-10 md:mt-14 grid md:grid-cols-12 gap-10 md:gap-10 items-end">
            <div className="md:col-span-5 lg:col-span-4 relative aspect-[4/5] overflow-hidden bg-navy/10">
              <div data-parallax className="absolute inset-0">
                <Image
                  src="/assets/images/james-highsmith.jpg"
                  alt="James Highsmith, founder of The Flower Club"
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 34vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
              <div className="space-y-5 text-xl md:text-2xl text-navy/85 leading-relaxed" data-rise>
                <p>
                  I’m James Highsmith, founder of The Flower Club. I’ve
                  spent more than 15 years in marketing and sales, from local
                  venues to national brands to a technology startup.
                </p>
                <p>
                  Today, AI runs through all of my work, from the first research to
                  the final line of code. My taste, experience, and skills decide
                  what’s worth making.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-4 mt-9 font-semibold text-lg" data-rise>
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
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="pb-16 md:pb-24">
        <div className="section-padding">
          <div className="border-t border-navy/20 pt-10">
            <Chapter>At a glance</Chapter>
          </div>
          <h2 className="text-display-md font-bold mb-8 md:mb-10" data-rise>
            What I bring to the work.
          </h2>
          <Capabilities
            items={capabilities.map(([title, detail], i) => ({
              title,
              detail,
              ...capabilityMedia[i],
            }))}
          />
        </div>
      </section>

      {/* Chapter 1: where I started */}
      <section className="pb-16 md:pb-20">
        <div className="section-padding border-t border-navy/20 pt-10">
          <Chapter>The full story: where I started</Chapter>
          <div className="grid md:grid-cols-12 gap-8 md:gap-10">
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
        </div>
      </section>

      <section className="pb-14 md:pb-20 space-y-8 md:space-y-10">
        <PhotoMarquee photos={rowOne} label="Photos from live brand activations" direction="left" eager />
        <PhotoMarquee photos={rowTwo} label="More photos from live brand activations" direction="right" speed={30} />
      </section>

      <section className="pb-14 md:pb-20">
        <dl className="section-padding">
          <div className="flex flex-wrap items-end gap-x-8 gap-y-3 border-t-2 border-red pt-5" data-rise>
            <dd className="order-1 text-[clamp(4rem,11vw,10rem)] font-bold leading-[0.85] tracking-[-0.04em]">
              <span data-count="15" data-suffix="+" className="tabular-nums">15+</span>
            </dd>
            <dt className="order-2 text-xl md:text-2xl text-navy/85 pb-2 md:pb-4">Years in marketing and sales</dt>
          </div>
        </dl>
      </section>

      <section className="pb-14 md:pb-20">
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

      {/* Bridge */}
      <section className="pb-16 md:pb-24">
        <div className="section-padding">
          <p data-statement className="text-[clamp(1.75rem,4.4vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.02em] max-w-[24ch]">
            <Words text="Live events, brand campaigns, video, design, and sales taught me what makes people choose a brand. AI is how I take it further." />
          </p>
        </div>
      </section>

      {/* Chapter 2: where AI came in */}
      <section className="bg-navy text-cream py-16 md:py-24 relative overflow-hidden">
        <FlowerWatermark className="w-[520px] md:w-[700px] -right-40 -top-40 text-cream opacity-[0.04]" />
        <div className="relative z-10 section-padding">
          <Chapter light>Where AI came in</Chapter>
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 mb-12 md:mb-16">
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

      {/* Chapter 3: what I do now */}
      <section className="py-16 md:py-24">
        <div className="section-padding">
          <Chapter>What I do now</Chapter>
          <div className="grid md:grid-cols-12 gap-8 md:gap-10">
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
        </div>

        <div className="section-padding mt-14 md:mt-20">
          <h2 id="case-studies" className="scroll-mt-28 text-display-lg font-bold mb-10 md:mb-14" data-rise>
            The work speaks for itself.
          </h2>
          <ul className="border-b border-navy/20">
            {caseStudies.map(([client, line, href]) => (
              <li key={href} className="border-t border-navy/20">
                <Link
                  href={href}
                  className="group grid md:grid-cols-12 gap-5 md:gap-10 items-center py-6 md:py-8"
                >
                  <div data-reveal className="md:col-span-4 relative aspect-[16/10] overflow-hidden bg-navy">
                    <Image
                      src={caseStudyImages[href]}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 100vw, 32vw"
                      className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <h3 className="md:col-span-4 text-[clamp(1.75rem,3.2vw,3rem)] font-bold leading-[1] tracking-[-0.02em] transition-[color,transform] duration-300 ease-out group-hover:text-red md:group-hover:translate-x-2">
                    {client}
                  </h3>
                  <p className="md:col-span-3 text-lg text-navy/85 leading-relaxed">
                    {line}
                    <span className="block mt-3 font-semibold text-navy underline underline-offset-4">Read the case study →</span>
                  </p>
                  <span
                    aria-hidden
                    className="hidden md:flex md:col-span-1 justify-self-end w-12 h-12 rounded-full border border-navy/30 items-center justify-center transition-colors duration-200 group-hover:bg-red group-hover:border-red group-hover:text-cream"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Chapter 4: how I work */}
      <section className="pb-16 md:pb-24">
        <div className="section-padding">
          <div className="border-t border-navy/20 pt-10">
            <Chapter>How I work</Chapter>
          </div>
          <div className="space-y-12 md:space-y-16">
            <div className="grid md:grid-cols-12 gap-8 md:gap-10">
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
            <div className="border-t border-navy/20 pt-10">
              <div className="grid md:grid-cols-12 gap-8 md:gap-10 mb-12 md:mb-16">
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
              <Accordion items={process} idPrefix="process-step" />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="section-padding grid md:grid-cols-12 gap-8 md:gap-10 border-t border-navy/20 pt-10">
          <h2 className="md:col-span-5 text-display-md font-bold" data-rise>Education and recognition.</h2>
          <ul className="md:col-span-6 md:col-start-7 text-lg text-navy/85" data-rise>
            <li className="py-4 border-b border-navy/15">B.S. in Business Administration, Florida A&amp;M University</li>
            <li className="py-4 border-b border-navy/15">Global Brand Icon Award, Courvoisier / Beam Suntory</li>
          </ul>
        </div>
      </section>

      <section className="bg-navy text-cream py-16 md:py-24">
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
