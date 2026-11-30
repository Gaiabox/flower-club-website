import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FlowerWatermark from "@/components/FlowerWatermark";
import { FounderSchema } from "@/components/JsonLd";
import { buildMeta, FOUNDER } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "About James Highsmith, Founder",
  description:
    "James Highsmith brings big-brand marketing experience and hands-on AI systems to growing businesses. Meet the founder of The Flower Club in Charlotte, NC.",
  path: "/about",
});

const results = [
  ["6 hours to under 1", "Campaign development time"],
  ["30+", "Deliverables produced each week"],
  ["4 functions", "Marketing, design, web, and reporting rebuilt around AI"],
];

const caseStudies = [
  ["Fire & Ash Cigar Carts", "From a one-page website to a connected sales system.", "/work/fire-and-ash-cigar-carts"],
  ["RSK Automotive", "From rental request to agreement with one owner decision.", "/work/rsk-automotive"],
  ["Jade Lilly", "A digital world that matches the scale of the art.", "/work/jade-lilly"],
];

const capabilities = [
  ["AI strategy and implementation", "I find where AI can make a real difference, choose the right approach, and put it to work inside the business. I work every day across ChatGPT, Codex, Claude, Gemini, and other leading and emerging tools."],
  ["AI skills and client training", "I build, curate, and use AI skills that make good work repeatable. Then I teach clients how to use them, so the know-how stays with their team."],
  ["Connected systems and automation", "I connect the tools a business depends on, from inquiries, CRM, and follow-up to approvals, agreements, scheduling, and reporting. APIs, MCP, and custom automations keep information moving."],
  ["Websites, apps, and custom tools", "I take ideas from concept to launch: websites, apps, configurators, calculators, and internal tools. Each one is shaped around the people who will use it."],
  ["Brand, creative, and content", "I bring brand direction, copy, design, images, motion, and video together. AI opens up more ideas and more ways to produce them. Human taste guides every choice."],
  ["Marketing and growth", "I connect strategy, campaigns, email, text messaging, social, paid media, live experiences, and analytics. What we learn from one campaign can make the next one stronger."],
];

export default function AboutPage() {
  return (
    <div className="bg-cream text-navy">
      <FounderSchema />
      <section className="pt-36 pb-20 md:pb-28">
        <div className="section-padding max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <p className="label mb-5">About James Highsmith</p>
            <h1 className="text-display-md font-bold mb-8">
              Big-brand thinking. Built for businesses doing it themselves.
            </h1>
            <div className="space-y-5 text-xl text-navy/85 leading-relaxed">
              <p>
                I’m James Highsmith, founder of The Flower Club. I’ve
                spent more than 15 years in marketing and sales, from local
                venues to national brands to a technology startup.
              </p>
              <p>
                I bring both sides to your business: how to get people to choose
                you, and how to handle the work once they do.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-4 mt-9 font-semibold">
              <Link href="#case-studies" className="underline underline-offset-4">
                See the Work →
              </Link>
              <a
                href={FOUNDER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Connect on LinkedIn ↗
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className="relative aspect-[12/11] overflow-hidden">
            <Image
              src="/assets/images/james-highsmith.jpg"
              alt="James Highsmith, founder of The Flower Club"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="section-padding max-w-7xl mx-auto space-y-16">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 border-t border-navy/20 pt-10">
            <h2 className="text-display-sm font-bold">I learned how brands get chosen.</h2>
            <div className="space-y-5 text-lg text-navy/85 leading-relaxed">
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
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 border-t border-navy/20 pt-10">
            <h2 className="text-display-sm font-bold">I learned that good ideas need good teaching.</h2>
            <div className="space-y-5 text-lg text-navy/85 leading-relaxed">
              <p>
                A campaign only works when the people behind it understand it. I
                trained staff, brand associates, and ambassadors, and I met with
                buyers to learn what their businesses needed.
              </p>
              <p>
                I bring the same approach to AI. Start with the work someone
                already does. Explain the tool in plain language. Then use it on
                something real.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy text-cream py-20 md:py-28 relative overflow-hidden">
        <FlowerWatermark className="w-[520px] md:w-[700px] -right-40 -top-40 text-cream opacity-[0.04]" />
        <div className="relative z-10 section-padding max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 mb-16">
            <h2 className="text-display-md font-bold">At Gaia, I put AI to work.</h2>
            <div className="space-y-5 text-lg text-cream/85 leading-relaxed">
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
          <dl className="grid sm:grid-cols-3 gap-8">
            {results.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end border-t-2 border-red pt-5">
                <dt className="text-cream/85 mt-3">{label}</dt>
                <dd className="text-3xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-cream/85 text-lg leading-relaxed max-w-3xl mt-14">
            Gaia is backed by Techstars. Its partners include the City of Los
            Angeles, the State of Maryland, Georgia Tech, the University of Alabama, and other research
              institutions.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="section-padding max-w-7xl mx-auto space-y-16">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            <h2 className="text-display-sm font-bold">Now I build it for other businesses.</h2>
            <div className="space-y-5 text-lg text-navy/85 leading-relaxed">
              <p>
                I’ve helped people across industries, including country club owners, custom golf cart
                manufacturers, rental car companies, art galleries, museums,
                athletes, hair companies, promotional companies, universities,
                and startups.
              </p>
              <p>
                The businesses are different, but many of the problems are
                familiar. Information gets stuck. Follow-up depends on someone
                remembering. Work that should be simple takes too many steps.
              </p>
              <p>
                I find where things get stuck, build something useful, and keep
                it simple enough for the people doing the work.
              </p>
            </div>
          </div>
          <div id="case-studies" className="scroll-mt-28 grid md:grid-cols-3 gap-8">
            {caseStudies.map(([client, line, href]) => (
              <Link key={href} href={href} className="group border-t-2 border-navy pt-5">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-red transition-colors">{client}</h3>
                <p className="text-lg text-navy/85 leading-relaxed mb-4">{line}</p>
                <span className="font-semibold underline underline-offset-4">Read the case study →</span>
              </Link>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 border-t border-navy/20 pt-10">
            <h2 className="text-display-sm font-bold">You don’t need an enterprise budget to start.</h2>
            <p className="text-lg text-navy/85 leading-relaxed">
              I learned to do a lot of this on $20 plans. Before adding another
              tool, I look at what you already have and what the job really
              needs. Some projects need more, and I’ll tell you when yours
              does.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 border-t border-navy/20 pt-10">
            <h2 className="text-display-sm font-bold">Some people call this a marketing engineer.</h2>
            <div className="space-y-5 text-lg text-navy/85 leading-relaxed">
              <p>
                I think about the brand, the customer, and the system together.
                One day that might mean creative direction or editing a marketing
                video. The next, it might mean building an app or automating a
                signup.
              </p>
              <p>
                AI can help with all of it. It can’t replace taste,
                judgment, or knowing your customer.
              </p>
            </div>
          </div>
          <div className="border-t border-navy/20 pt-10">
            <h2 className="text-display-sm font-bold mb-8">What I bring to the work.</h2>
            <dl className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {capabilities.map(([title, detail]) => (
                <div key={title}>
                  <dt className="text-xl font-bold mb-3">{title}</dt>
                  <dd className="text-navy/85 leading-relaxed">{detail}</dd>
                </div>
              ))}
            </dl>
            <p className="text-lg text-navy/85 leading-relaxed max-w-3xl mt-10">
              New tools come out all the time. I test them, connect them, and
              build what’s missing. The goal stays the same: make something
              useful that people can run.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 border-t border-navy/20 pt-10">
            <h2 className="text-display-sm font-bold">Education and recognition.</h2>
            <ul className="space-y-3 text-lg text-navy/85">
              <li>B.S. in Business Administration, Florida A&amp;M University</li>
              <li>Global Brand Icon Award, Courvoisier / Beam Suntory</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-navy text-cream py-20 md:py-28">
        <div className="section-padding max-w-4xl mx-auto">
          <h2 className="text-display-md font-bold mb-6">Tell me what’s getting in the way.</h2>
          <p className="text-cream/85 text-lg max-w-2xl mb-8">
            You don’t need to know which tool you need. Start with
            what’s taking too much time.
          </p>
          <Link href="/contact" className="btn-primary">Tell Us About Your Project</Link>
        </div>
      </section>
    </div>
  );
}
