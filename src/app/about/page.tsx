import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FlowerWatermark from "@/components/FlowerWatermark";
import { FounderSchema } from "@/components/JsonLd";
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

const process = [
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
                Today, AI runs through all of my work, from the first research to
                the final line of code. My taste, experience, and skills decide
                what’s worth making.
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
                I do the same with my clients. I teach them how to use the
                systems I build, work with the tools I introduce, and
                troubleshoot. We start with the work they already do, so the
                training is useful from the start.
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
          <dl className="grid sm:grid-cols-2 gap-8">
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
          <h2 id="case-studies" className="scroll-mt-28 text-display-sm font-bold">
            The work speaks for itself.
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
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
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 mb-12">
              <h2 className="text-display-sm font-bold">
                I direct the work from the first reference to the final detail.
              </h2>
              <div className="space-y-5 text-lg text-navy/85 leading-relaxed">
                <p>
                  You can use the same AI tools I use. You can’t download my
                  experience. More than 15 years in marketing and sales built
                  the taste, skill, and judgment I bring to every project. My
                  experience leads, and the tools follow.
                </p>
                <Link
                  href="/services/ai-video-creative"
                  className="inline-block font-semibold underline underline-offset-4"
                >
                  AI video &amp; creative direction →
                </Link>
              </div>
            </div>
            <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {process.map(([title, detail]) => (
                <li key={title}>
                  <h3 className="text-xl font-bold mb-3">{title}</h3>
                  <p className="text-navy/85 leading-relaxed">{detail}</p>
                </li>
              ))}
            </ol>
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
