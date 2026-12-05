import Link from "next/link";
import Accordion from "@/components/design/Accordion";
const workflows = [
  {
    title: "Intake and lead follow-up",
    body: "Collect the details you need, route inquiries, and trigger follow-up steps so the next person has useful context.",
  },
  {
    title: "Scheduling and reminders",
    body: "Connect inquiry and appointment workflows, send confirmations, and flag changes that need a person to respond.",
  },
  {
    title: "Reporting and summaries",
    body: "Bring information from agreed sources into recurring reports, with review before important decisions or communication.",
  },
  {
    title: "Recurring administration",
    body: "Connect repetitive tasks across your tools and define how exceptions are identified and handled.",
  },
];
const examples = [
  {
    label: "AI workflows",
    title: "Gaia",
    body: "Marketing, design, web, and reporting were rebuilt around AI. Campaign development went from six hours to under one, and the team produces more than 30 deliverables a week. A person still approves the brand, voice, and messaging.",
    href: "/about",
    link: "Read the story",
  },
  {
    label: "AI-built website and system",
    title: "RSK Automotive",
    body: "James used ChatGPT and Claude Code to take this from the first plan through building and testing. A customer requests a car online. The owner reviews the details and price, then approves or declines. Approval sends the details to a DocuSign agreement, where license photos are collected. The owner stays in control, and the details don’t have to be typed again.",
    href: "/work/rsk-automotive",
    link: "Read the case study",
  },
  {
    label: "AI across marketing, web, and sales",
    title: "Fire & Ash Cigar Carts",
    body: "AI runs through the strategy, social media marketing, weekly video editing, email, SEO, AI search, website, and code. It all leads to a custom cart builder, with automated follow-up and affiliate signup behind it. James’s taste and skills bring it together.",
    href: "/work/fire-and-ash-cigar-carts#case-study",
    link: "Read the case study",
  },
  {
    label: "AI-built platform",
    title: "Flower Club Email Platform",
    body: "James built The Flower Club its own email platform with ChatGPT and Codex, instead of paying for a costly Mailchimp or Brevo subscription. One secure login stores contacts and designed emails, sends large campaigns in the background, and tracks results live.",
    href: "/work/flower-club-email-platform",
    link: "Read the case study",
  },
];
const ownWork = [
  ["Strategy and research", "Exploring markets, customers, and ideas, then turning what we learn into a clear direction"],
  ["Marketing and social", "Social strategy, outreach, scripts, email campaigns, and custom Mailchimp and Brevo templates"],
  ["Video and design", "Weekly video editing, graphics, flyers, posters, images, and motion, shaped by strong references and creative direction"],
  ["SEO and AI search", "Content, page structure, and technical details that help people find a business and help AI understand it"],
  ["Operations and finance", "Executive support, calendars, bookkeeping, reporting, and everyday administration"],
  ["Meetings and follow-through", "Turning notes into insights, insights into tasks, and tasks into a calendar that guides what’s next"],
  ["Websites, apps, and code", "Building, editing code directly, finding problems, testing, and improving with Codex, ChatGPT, and Claude"],
  ["Connected systems", "Bringing tools, data, and people together so work moves from one step to the next"],
  ["Training and troubleshooting", "Turning what we build into clear steps people can use and come back to"],
];
export default function DigitalEmployeesClient() {
  return (
    <div className="bg-cream pt-36 pb-24">
      <div className="section-padding max-w-6xl mx-auto">
        <header className="max-w-4xl mb-20">
          <p className="label mb-4">AI Automation for Business</p>
          <h1 className="text-display-xl text-navy font-bold mb-6">
            AI in the process. Taste in every detail.
          </h1>
          <p className="text-navy/85 text-xl leading-relaxed mb-8">
            We use AI across strategy, research, outreach, social media, video,
            design, email, SEO, AI search, websites, and code. We also build
            connected systems for intake, follow-up, scheduling, reporting, and
            administration. Then we teach your team how to use it all.
          </p>
          <Link href="/contact" className="btn-primary">
            Tell Us About Your Project
          </Link>
        </header>
        <section className="grid md:grid-cols-2 gap-10 md:gap-16 mb-20 border-t border-navy/20 pt-10">
          <div data-rise>
            <h2 className="text-display-md text-navy font-bold mb-6">
              A new inquiry should start the next step.
            </h2>
            <p className="text-navy/85 text-lg leading-relaxed">
              When a customer reaches out, the details need to reach the right
              person. We connect the form, customer record, notifications, and
              follow-up process so your team can respond with context.
            </p>
            <p className="text-navy/85 mt-5">
              If you are copying the same information between tools or losing
              track of who needs a response, start with that workflow.
            </p>
          </div>
          <div className="bg-navy p-8 md:p-10 self-start" data-rise>
            <p className="label-light mb-4">Related Work · Website + CRM</p>
            <h3 className="text-cream font-bold text-2xl mb-4">
              Fire &amp; Ash Cigar Carts
            </h3>
            <p className="text-cream/80 leading-relaxed mb-6">
              We built a product configurator that sends a visitor’s choices
              into HubSpot with their inquiry. It gives the sales conversation a
              starting point.
            </p>
            <Link
              href="/work/fire-and-ash-cigar-carts"
              className="text-cream underline underline-offset-4"
            >
              See what we built →
            </Link>
          </div>
        </section>
        <section className="mb-20">
          <h2 className="text-display-lg text-navy font-bold mb-6" data-rise>
            See it at work.
          </h2>
          <p className="text-navy/85 text-lg max-w-3xl mb-10 md:mb-14" data-rise>
            AI can shape the strategy, the creative, the code, and how the work
            gets done. Here’s how it all comes together.
          </p>
          <ul className="border-b border-navy/20" data-rows>
            {examples.map((item) => (
              <li key={item.title} className="ds-row border-navy/20 group">
                <div className="md:col-span-5">
                  <p className="label mb-3">{item.label}</p>
                  <h3 className="ds-row-title text-navy group-hover:text-red md:group-hover:translate-x-2">{item.title}</h3>
                </div>
                <div className="ds-row-body">
                  <p className="text-navy/85 mb-4">{item.body}</p>
                  <Link href={item.href} className="text-navy font-semibold underline underline-offset-4 hover:text-red transition-colors">
                    {item.link} →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-navy p-8 md:p-14 mb-20">
          <h2 className="text-display-md text-cream font-bold mb-6" data-rise>
            We use it in our own work.
          </h2>
          <p className="text-cream/85 text-lg leading-relaxed max-w-3xl mb-10" data-rise>
            AI runs through how we work. We build, curate, and use AI skills
            that make good work repeatable, and we put new tools to the test
            before we recommend them. Our work with AI spans:
          </p>
          <dl className="border-b border-cream/20" data-rows>
            {ownWork.map(([title, detail]) => (
              <div key={title} className="ds-row border-cream/20 !py-5 md:!py-6">
                <dt className="md:col-span-5 text-cream font-bold text-[clamp(1.25rem,2vw,1.75rem)] leading-tight">{title}</dt>
                <dd className="ds-row-body text-cream/85">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="training" className="scroll-mt-28 ds-split mb-20 border-t border-navy/20 pt-10">
          <h2 className="ds-head text-display-md text-navy font-bold" data-rise>
            You should know how it works.
          </h2>
          <p className="ds-body text-navy/85 text-lg leading-relaxed" data-rise>
            We start with how you work today and build around it. Then we teach
            your team how to use the systems we build, work with the tools and
            AI skills we introduce, and troubleshoot when something isn’t
            working. You don’t need a technical background. You need to know
            what you want to make better.
          </p>
        </section>
        <section className="mb-20">
          <h2 className="text-display-lg text-navy font-bold mb-6" data-rise>
            Start with a task your team knows well.
          </h2>
          <p className="text-navy/85 text-lg max-w-3xl mb-10 md:mb-14" data-rise>
            These are examples of workflows we can scope. The connections,
            permissions, and level of automation depend on your tools and how
            the task works.
          </p>
          <ul className="border-b border-navy/20" data-rows>
            {workflows.map((item) => (
              <li key={item.title} className="ds-row border-navy/20">
                <h3 className="ds-row-title text-navy">
                  {item.title}
                </h3>
                <p className="ds-row-body text-navy/85">{item.body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/services/charlotte/business-automation"
            className="inline-block text-navy font-semibold underline underline-offset-4 mt-10"
          >
            AI automation in Charlotte →
          </Link>
        </section>
        <section className="ds-split mb-20 border-t border-navy/20 pt-10">
          <h2 className="ds-head text-display-md text-navy font-bold" data-rise>
            Define the process, then build the system.
          </h2>
          <div className="ds-body text-navy/85 text-lg leading-relaxed" data-rise>
            <p>
              We agree on the task, inputs, expected output, and measures of
              success. Then we connect the tools, test the workflow, and
              document where a person reviews or takes over.
            </p>
            <p className="mt-5">
              We choose the hosting and access setup around the work. Ongoing
              monitoring, maintenance, and changes are defined in the support
              scope.
            </p>
          </div>
        </section>
        <section className="bg-navy p-8 md:p-12 mb-20">
          <h2 className="text-display-md text-cream font-bold mb-6" data-rise>
            A focused build or ongoing support.
          </h2>
          <p className="text-cream/80 text-lg leading-relaxed max-w-3xl">
            We confirm deliverables, running costs,
            responsibilities, and support before work begins.
          </p>
          <p className="text-cream/85 mt-6 max-w-3xl">
            If you need to decide which workflows to address, start with our{" "}
            <Link
              href="/services/audit"
              className="text-cream underline underline-offset-4"
            >
              automation audit
            </Link>
            . If the task is already clear, we can discuss the build directly.
          </p>
        </section>
        <section className="ds-split mb-20 border-t border-navy/20 pt-10">
          <h2 className="ds-head text-display-md text-navy font-bold" data-rise>
            Want AI in your marketing and creative?
          </h2>
          <p className="ds-body text-navy/85 text-lg leading-relaxed" data-rise>
            Explore strategy, social, weekly video, email, and search in{" "}
            <Link
              href="/services#marketing-search"
              className="underline underline-offset-4"
            >
              Marketing &amp; Search
            </Link>
            . For AI commercials, characters, campaign visuals, and voiceovers,
            see{" "}
            <Link
              href="/services/ai-video-creative"
              className="underline underline-offset-4"
            >
              AI Video &amp; Creative Direction
            </Link>
            . For graphics, animation, brand films, and motion design, see{" "}
            <Link
              href="/services#content-experiences"
              className="underline underline-offset-4"
            >
              Content &amp; Experiences
            </Link>
            .
          </p>
        </section>
        <section className="mb-16">
          <h2 className="text-display-md text-navy font-bold mb-8" data-rise>
            Questions before you automate.
          </h2>
          <Accordion
            idPrefix="automation-faq"
            size="md"
            defaultOpen={null}
            items={[
            [
              "Are you an AI automation agency?",
              "Yes, with a creative background most AI agencies don’t have. We spent 15+ years in marketing, brand campaigns, live events, and sales before AI. That experience decides what we automate and how it should feel to your customers.",
            ],
            [
              "What can AI automation do for a small business?",
              "Take repeat work off your team: intake, lead follow-up, scheduling, reporting, and admin. You keep the decisions and the customer relationships.",
            ],
            [
              "Do you build AI agents for business?",
              "We build AI workflows that handle defined jobs, like routing inquiries, drafting follow-up, and summarizing reports. We set clear rules for when a person reviews or takes over.",
            ],
            [
              "Do we need to replace all our tools?",
              "We start with the tools you already use and assess their integration options. The proposal identifies any new services, subscriptions, or access required.",
            ],
            [
              "Will AI send messages or make decisions without review?",
              "We agree on the permissions, approval steps, and handoffs before building. The level of automation depends on the task and the consequences of an error.",
            ],
            [
              "Can you promise a specific amount of savings?",
              "No. We define a baseline and measures of success for the workflow. Estimates depend on actual task volume, tool costs, and adoption.",
            ],
            [
              "Do I need the paid audit first?",
              "Only if discovery is needed to choose or define the workflow. If the task and requirements are clear, we can scope a build directly.",
            ],
          ]}
          />
        </section>
        <section className="border-t border-navy/20 pt-12">
          <h2 className="text-display-md text-navy font-bold mb-8 max-w-4xl" data-rise>
            What would you like to take off your team&apos;s plate?
          </h2>
          <Link href="/contact?type=automation" className="btn-primary">
            Discuss Automation
          </Link>
        </section>
      </div>
    </div>
  );
}
