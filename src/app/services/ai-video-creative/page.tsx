import Link from "next/link";
import BrandFilm from "@/components/BrandFilm";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { SITE, buildMeta } from "@/lib/seo";

const path = "/services/ai-video-creative";
const name = "AI Video & Creative Direction";
const intro =
  "We create AI commercials, brand characters, and campaign visuals, and we use AI to bring out more in your real footage. You can hire us for one video, a full campaign, or ongoing content. Taste and creative direction shape it from the first reference to the final edit.";

export const metadata = buildMeta({
  title: "AI Video Production & Creative Direction",
  description:
    "AI video production and creative direction for brands: commercials, characters, campaign visuals, editing, and voiceovers. Charlotte-based, working nationwide.",
  path,
});

const offers = [
  ["AI commercials and videos", "Full AI commercials, social ads, and short videos. We handle the concept, storyboard, shot-by-shot script, visuals, and edit."],
  ["Your footage, enhanced with AI", "We edit your real footage, improve the lighting and color, and add animation, text, and sound. We can also change backgrounds or props and add effects."],
  ["Characters and brand worlds", "A hero character, a supporting cast, and the places and stories around them, with reference sheets to help keep characters, products, and locations consistent."],
  ["Campaign visuals", "Themed ads, social content, and graphics that all feel like they belong to the same brand."],
  ["Brand identity and guidelines", "Logos, colors, visual direction, and guidelines that can grow into a full campaign."],
  ["Voice, music, and sound", "AI voiceovers, music direction, and sound that fit the story. We only match a real person’s voice with their permission."],
  ["Planning for shoots", "Mood boards, storyboards, shot lists, and visual references, so everyone knows the plan before filming starts."],
  ["Creative AI consulting", "Help choosing where AI belongs, which tools fit, and how to build a process your team can use."],
];

const steps = [
  ["Reference", "We find work that sets the bar and study what makes it work."],
  ["Look", "We choose the camera, lens, film style, lighting, and color for the feeling we want to create."],
  ["Story", "We plan the shots, action, emotion, and sound."],
  ["Create", "We choose the right AI models, compare versions, and remake what isn’t working."],
  ["Edit", "We bring the best parts together, then refine the pacing, color, text, music, and sound."],
];

const faqs = [
  ["Can you use our existing footage?", "Yes. We can edit it, improve the lighting and color, add animation, text, and sound, or combine it with AI visuals."],
  ["Does everything have to be made with AI?", "No. A project can use real footage, AI visuals, or both. Sometimes AI is most useful in planning. We’ll help you choose what fits your brand."],
  ["Can you keep our characters and products consistent?", "We use detailed reference sheets and review every version. When a product detail has to be exact, we recommend using real footage or photos."],
  ["Can you create content every month?", "Yes. We can plan a single project or ongoing content. We’ll agree on the amount, formats, schedule, and review process before we start."],
  ["Who owns the final work?", "The agreement covers usage rights, final files, music and voice permissions, and any third-party terms."],
];

const related = [
  ["/services/brand-identity", "Brand identity"],
  ["/services#marketing-search", "Marketing & search"],
  ["/services#content-experiences", "Content & experiences"],
  ["/services/digital-employees", "AI across your business"],
];

export default function AiVideoCreativePage() {
  return (
    <div className="bg-cream text-navy pt-36 pb-24">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE.url },
          { name: "Services", url: `${SITE.url}/services` },
          { name, url: SITE.url + path },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name,
            description: intro,
            url: SITE.url + path,
            provider: { "@id": `${SITE.url}/#organization` },
            areaServed: [
              { "@type": "City", name: "Charlotte" },
              { "@type": "Country", name: "United States" },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="section-padding max-w-6xl mx-auto">
        <header>
          <p className="label mb-5">{name}</p>
          <h1 className="text-display-lg font-bold max-w-4xl mb-7">
            Build a world people remember.
          </h1>
          <p className="text-xl text-navy/85 leading-relaxed max-w-3xl mb-8">{intro}</p>
          <Link href="/contact?type=content" className="btn-primary">
            Discuss your project
          </Link>
        </header>

        <section className="py-16 mt-10 border-t border-navy/20">
          <h2 className="text-display-sm font-bold mb-10">What you can hire us for</h2>
          <div className="grid md:grid-cols-2 gap-10">
            {offers.map(([title, body]) => (
              <div key={title} className="border-t border-navy/20 pt-6">
                <h3 className="text-2xl font-bold mb-4">{title}</h3>
                <p className="text-lg text-navy/85 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-navy text-cream p-8 md:p-12 grid md:grid-cols-2 gap-8 md:gap-16">
          <h2 className="text-display-sm font-bold">
            Anyone can get the tools. You can’t download the experience.
          </h2>
          <div className="space-y-5 text-lg text-cream/90 leading-relaxed">
            <p>
              Our founder, James Highsmith, brings more than 15 years in
              marketing and sales to every project. That includes Maker’s Mark
              and Courvoisier at Beam Suntory, an award-winning 18-city program
              with Def Jam Recordings, and campaigns for brands including
              P&amp;G, Amazon, Red Bull, and Meta at Society Global.
            </p>
            <p>
              That experience built the taste to know what fits, the skill to
              shape it, and the judgment to know what to leave out. Two people
              can use the same AI tools and make very different work. Here,
              experience leads and the tools follow.
            </p>
            <Link href="/about" className="inline-block underline underline-offset-4">
              Meet James →
            </Link>
          </div>
        </section>

        <section className="py-16">
          <h2 className="text-display-sm font-bold mb-10">Every choice sets the mood.</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map(([title, body]) => (
              <li key={title} className="border-t-2 border-red pt-5">
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-navy/85 leading-relaxed">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-navy text-cream p-8 md:p-12 mb-16">
          <h2 className="text-display-sm font-bold mb-5">See the creative work.</h2>
          <p className="text-lg text-cream/90 mb-8">
            Watch <strong>Operation Bloomfire</strong> and{" "}
            <strong>Club Ball</strong>, two Flower Club originals.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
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
          <Link href="/work" className="underline underline-offset-4 text-lg">
            Explore all work →
          </Link>
        </section>

        <section>
          <h2 className="text-display-sm font-bold mb-8">Before we begin</h2>
          <div className="max-w-4xl">
            {faqs.map(([q, a]) => (
              <div key={q} className="border-t border-navy/20 py-7">
                <h3 className="text-xl font-semibold mb-3">{q}</h3>
                <p className="text-lg leading-relaxed text-navy/85">{a}</p>
              </div>
            ))}
          </div>
          <Link href="/contact?type=content" className="btn-primary mt-4">
            Discuss your project
          </Link>
        </section>

        <nav
          aria-label="Related services"
          className="flex flex-wrap gap-6 border-t border-navy/20 pt-8 mt-12"
        >
          {related.map(([href, label]) => (
            <Link key={href} href={href} className="underline underline-offset-4">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
