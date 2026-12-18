export interface Project {
  slug: string;
  client: string;
  title: string;
  category: string;
  tier: 1 | 2 | 3;
  description: string;
  tags: string[];
  video?: boolean;
}

export const projects: Project[] = [
  // TIER 1, Fortune 500 + Cultural Icons
  {
    slug: "makers-mark-culturecon",
    client: "Maker's Mark",
    title: "Maker's Mark × CultureCon",
    category: "Brand Activation",
    tier: 1,
    description:
      "Brand activation at CultureCon, including experience design, on-site creative direction, and content capture.",
    tags: ["Brand Activation", "Event Creative", "Content"],
    video: true,
  },
  {
    slug: "remy-martin",
    client: "Rémy Martin × Meta",
    title: "Rémy Martin, Art Basel Miami",
    category: "Experiential",
    tier: 1,
    description:
      "A dinner activation for Rémy Martin and Instagram at Art Basel Miami, bringing the brand into an intimate hospitality setting.",
    tags: ["Experiential", "Luxury", "Content Creation"],
    video: true,
  },
  {
    slug: "redbull-daysnatchers",
    client: "Red Bull",
    title: "Red Bull × Daysnatchers",
    category: "Brand Activation",
    tier: 1,
    description:
      "Brand integration, event design, and content creation for the Red Bull and Daysnatchers activation.",
    tags: ["Brand Strategy", "Event Creative", "Content Creation"],
  },
  {
    slug: "bacardi",
    client: "Bacardi Brands",
    title: "Bacardi Brands",
    category: "Brand Campaign",
    tier: 1,
    description:
      "Campaign creative and brand activation work for Bacardi, connecting the brand with live experiences and supporting content.",
    tags: ["Brand Campaign", "Creative Direction"],
  },
  {
    slug: "popeyes",
    client: "Popeyes",
    title: "Popeyes",
    category: "Brand Creative",
    tier: 1,
    description:
      "Brand creative and campaign assets for Popeyes. Selected imagery shows the brand in a live activation setting.",
    tags: ["Brand Creative", "Campaign"],
  },

  {
    slug: "febreze",
    client: "Febreze",
    title: "Febreze",
    category: "Brand Activation",
    tier: 1,
    description:
      "An outdoor brand activation for Febreze, including booth buildout, a brand ambassador program, and product sampling.",
    tags: ["Brand Activation", "Experiential", "P&G"],
  },

  // TIER 2, Creative/Design Range
  {
    slug: "bean-locks",
    client: "Bean Locks",
    title: "Bean Locks",
    category: "Brand Identity",
    tier: 2,
    description:
      "Logo and brand identity for Bean Locks, with a bold mark and a consistent visual direction.",
    tags: ["Logo Design", "Brand Identity", "Sports"],
  },
  {
    slug: "kens-computer-solutions",
    client: "Ken's Computer Solutions",
    title: "Ken's Computer Solutions",
    category: "Brand Identity",
    tier: 2,
    description:
      "Logo and brand identity for Ken's Computer Solutions, designed to give the technology business a clear, approachable presence.",
    tags: ["Logo Design", "Brand Identity", "Tech"],
  },
  {
    slug: "db4d",
    client: "Db4D",
    title: 'Db4D, "Death B4 Dishonor"',
    category: "3D Typography",
    tier: 2,
    description:
      "Custom 3D typography and brand design for Death B4 Dishonor, using dimensional lettering as the central visual element.",
    tags: ["3D Typography", "Brand Design"],
  },
  {
    slug: "kannagruv",
    client: "KannaGruv",
    title: "KannaGruv",
    category: "Brand Identity",
    tier: 2,
    description:
      "A retro-inspired logo and visual identity for KannaGruv, developed into a consistent brand design system.",
    tags: ["Brand Identity", "Retro", "Lifestyle"],
  },
  // TIER 3, Industry Range
  {
    slug: "courvoisier-herstory",
    client: "Courvoisier",
    title: "Courvoisier Presents #HerStory",
    category: "Brand Activation",
    tier: 3,
    description:
      "Video production for Courvoisier's #HerStory campaign, documenting the event and its brand experience.",
    tags: ["Video Production", "Brand Activation", "Spirits"],
  },
  {
    slug: "skillosophy-effen-vodka",
    client: "Effen Vodka",
    title: "Skillosophy × Effen Vodka",
    category: "Brand Activation",
    tier: 3,
    description:
      "Video production for Skillosophy presented by Effen Vodka, capturing the event and its cultural programming.",
    tags: ["Video Production", "Brand Activation", "Spirits"],
  },

  {
    slug: "makers-mark-handcrafted",
    client: "Maker's Mark",
    title: "Maker's Mark, Handcrafted",
    category: "Video Production",
    tier: 3,
    description:
      "Video production for Maker's Mark, with a focus on the brand's craft and heritage.",
    tags: ["Video Production", "Brand Storytelling", "Spirits"],
  },
];

export const services = [
  {
    id: "brand-identity",
    title: "Brand Identity",
    headline: "A clear identity for the business you are building.",
    description:
      "We define how your brand looks and speaks, then create the logo, typography, color palette, and design guidelines that keep it consistent across your website, packaging, and marketing.",
    deliverables: [
      "Brand direction and messaging",
      "Logo and visual identity",
      "Brand guidelines",
      "Print, packaging, and launch assets",
    ],
    details: { href: "/services/brand-identity", label: "Everything about brand identity" },
    example: "See it in action",
    proofHref: "/work#brand-identity",
    inquiry: "brand",
  },
  {
    id: "websites",
    title: "Websites",
    headline: "Turn interest in your business into a clear next step.",
    description:
      "We plan, write, design, and build custom websites around what your customers need to know. Clear service pages, thoughtful inquiry flows, and responsive design make it easier to explore your offer and get in touch.",
    deliverables: [
      "Website strategy and copy",
      "Custom design and development",
      "Mobile layouts and on-page SEO",
      "Forms, booking, and CRM connections as scoped",
    ],
    details: { href: "/services/web-design", label: "Everything about web design" },
    example: "See it in action",
    proofHref: "/work/case-studies",
    inquiry: "website",
  },
  {
    id: "marketing-search",
    title: "Marketing & Search",
    headline: "Give people a reason to find you, follow you, and come back.",
    description:
      "We turn strategy into marketing people see every week. Social, video, email, graphics, outreach, SEO, and AI search optimization all work from the same idea. AI runs through the process, and human taste shapes what goes out.",
    deliverables: [
      "Marketing strategy, research, and outreach",
      "Social media marketing and ongoing video editing",
      "Email campaigns and custom Mailchimp and Brevo templates",
      "SEO and AI search optimization",
    ],
    example: "See it in action",
    proofHref: "/work/fire-and-ash-cigar-carts",
    inquiry: "marketing",
  },
  {
    id: "ai-video-creative",
    title: "AI Video & Creative Direction",
    headline: "From one idea to a whole world.",
    description:
      "We create AI commercials, characters, campaign visuals, and voiceovers, and use AI to enhance your real footage. Creative direction keeps it all connected.",
    deliverables: [
      "AI commercials, social ads, and videos",
      "AI editing, lighting, color, and animation for real footage",
      "Characters, brand worlds, and campaign visuals",
      "Storyboards, scripts, voiceovers, music direction, and sound",
      "Creative AI planning and consulting",
    ],
    details: { href: "/services/ai-video-creative", label: "Everything about AI video" },
    example: "See it in action",
    proofHref: "/work#studio-studies",
    inquiry: "content",
  },
  {
    id: "content-experiences",
    title: "Content & Experiences",
    headline: "Bring your brand into the places people see and experience it.",
    description:
      "From flyers, posters, and campaign graphics to video, animation, and live activations, we carry your identity into the work your audience encounters. Creative direction guides the idea, the production, and the finished assets.",
    deliverables: [
      "Campaign graphics, flyers, and posters",
      "Video production and photography",
      "Motion design and AI-assisted animation",
      "Event creative and brand activations",
    ],
    example: "See it in action",
    proofHref: "/work#content-experiences",
    inquiry: "content",
  },
  {
    id: "business-automation",
    title: "Business Automation",
    headline: "Your website is the front door. We build what happens behind it.",
    description:
      "We build custom databases, connect your CRM, automate follow-up, and create the tools your team needs to run the business. From customer intake to affiliate onboarding and reporting, we turn disconnected steps into a working system. We build it with AI, keep people in control, and teach your team to use it and troubleshoot it.",
    deliverables: [
      "Custom databases, dashboards, and internal tools",
      "Lead capture, CRM integration, and automated follow-up",
      "Affiliate onboarding, agreement workflows, and referral tracking",
      "API connections, reporting, and AI-assisted workflows",
    ],
    details: { href: "/services/digital-employees", label: "Everything about AI automation" },
    example: "See it in action",
    proofHref: "/work/case-studies",
    inquiry: "automation",
  },
];

export const projectSteps = [
  {
    title: "Tell us what you need.",
    description:
      "Share your business, goals, and timeline. We will discuss the project and recommend a scope that fits.",
  },
  {
    title: "Set the direction.",
    description:
      "We agree on the deliverables, budget, and schedule before work begins, then develop the creative direction together.",
  },
  {
    title: "Build, review, and launch.",
    description:
      "We create the work, review it with you, and prepare the final files or website for launch. Ongoing support is scoped separately.",
  },
];

export interface WebsiteProject {
  slug: string;
  /** Label for projects that go beyond the website. */
  discipline?: string;
  /** One or two words for what it is, shown under the name in link lists. */
  kind: string;
  client: string;
  /** Shorter description for search results. */
  searchDescription: string;
  title: string;
  description: string;
  tags: string[];
  /** Live address. Private tools, such as a login-only platform, have none. */
  url?: string;
  image: string;
  alt: string;
  /** Extra screenshots for projects without a public site. */
  screens?: { src: string; alt: string; width: number; height: number }[];
}

/** Live client sites, the proof behind the web design service. */
export const websites: WebsiteProject[] = [
  {
    slug: "jade-lilly",
    kind: "Website",
    discipline: "Strategy, creative direction & website",
    client: "Jade Lilly",
    searchDescription:
      "A custom website for Jade Lilly’s photography, textile installations, and experiences, with a clear way to start a project with the artist.",
    title: "A digital world for an experiential artist",
    description:
      "We designed and built a website that brings Jade Lilly’s photography, textile installations, and experiences into one world. Visitors can explore the work, discover Strings Attached, and start a project with the artist.",
    tags: [
      "Website design & development",
      "Creative direction",
      "Artist portfolio",
    ],
    url: "https://jadelillystudio.com/",
    image: "/assets/images/jade-lilly-website.jpg",
    alt: "Hero artwork from the Jade Lilly website, showing an island of yarn-built creative spaces",
  },
  {
    slug: "fire-and-ash-cigar-carts",
    kind: "Marketing, website & configurator",
    discipline: "Strategy, marketing, website & systems",
    client: "Fire & Ash Cigar Carts",
    searchDescription:
      "Strategy, social media, weekly video, email, SEO, and AI search, connected to a custom website with a golf-inspired configurator and HubSpot.",
    title: "The strategy, marketing, website, and systems behind a custom cart",
    description:
      "Strategy, social media marketing, weekly video editing, email, SEO, and AI search, all connected to a custom website. A golf-inspired configurator sends each buyer’s choices to HubSpot, giving the sales team context for the next conversation.",
    tags: [
      "Strategy & social media",
      "Video & email",
      "SEO & AI search",
      "Website & CRM systems",
    ],
    url: "https://fireandashcigarcarts.com",
    image: "/assets/images/fire-ash-cigar-carts.jpg",
    alt: "Fire and Ash Cigar Carts website showing a custom cigar humidor golf cart at dusk on a Florida golf course with the headline A new era of the back nine",
  },
  {
    slug: "fire-and-ash-events",
    kind: "Website",
    client: "Fire & Ash Events",
    searchDescription:
      "A five-page website for a Florida mobile cigar lounge, with event photography, pricing, and a five-step survey that captures each event’s details.",
    title: "An event experience with a clear path to inquiry",
    description:
      "A five-page website for a Florida mobile cigar lounge. Visitors can explore the experience, see pricing, and browse event photography before completing a five-step survey that captures the details of their event.",
    tags: ["Website design & development", "Event inquiry flow", "Local SEO"],
    url: "https://fireandashevents.com",
    image: "/assets/images/fire-ash-events.jpg",
    alt: "Fire and Ash Events website home page showing a dark cinematic hero of a mobile cigar lounge with the headline The night slows down when the torch lights",
  },
  {
    slug: "rsk-automotive",
    kind: "Website & approval system",
    discipline: "Strategy, website & business systems",
    client: "RSK Automotive",
    searchDescription:
      "A custom website and approval system for a North Carolina car rental business. The owner approves each request, and approval triggers the agreement.",
    title: "A rental request, one owner decision, and a connected agreement",
    description:
      "A website and approval system for a small North Carolina car rental business. Customers request a car, the owner approves or declines, and approval triggers the agreement. Designed, coded, and built with AI development tools, with content the owner can update without code.",
    tags: ["Website design & development", "Owner approval workflow", "AI-assisted build"],
    url: "https://rskrentals.com",
    image: "/assets/images/rsk-automotive.jpg",
    alt: "RSK Automotive website home page showing a car at dusk with the headline The right car for every drive and a rental date form",
  },
  {
    slug: "georgia-dental-foundation",
    kind: "Nonprofit website",
    client: "Georgia Dental Foundation",
    searchDescription:
      "A nonprofit website for the Georgia Dental Foundation, with its three programs, stories, volunteer and sponsor forms, and a clear path to give.",
    title: "A clear path to give for a Georgia nonprofit",
    description:
      "A website for an independent nonprofit expanding access to dental and orthodontic care in Georgia. Visitors can explore its three programs, read stories, volunteer, sponsor an event, or give. Designed, coded, and built with display options for accessibility and no ad trackers.",
    tags: ["Website design & development", "Nonprofit", "Accessibility"],
    url: "https://www.georgiadentalfoundation.org",
    image: "/assets/images/georgia-dental-foundation.jpg",
    alt: "Georgia Dental Foundation website home page showing an illustrated Atlanta skyline with the headline Giving Georgia reasons to smile",
  },
  {
    slug: "gaia",
    kind: "Website & site calculator",
    client: "Gaia",
    searchDescription:
      "A website for Gaia, maker of The Gaia Box, with product pages, pages for each type of buyer, a site calculator that compares the cost of trenching, and a site survey.",
    title: "Explaining new technology to the people who buy it",
    description:
      "A website for Gaia, maker of The Gaia Box, a planter that brings solar power and lighting to places without trenching. Product pages explain how it works, buyer pages speak to districts, properties, campuses, and cities, and a site calculator compares it with the cost of trenching. Designed, coded, and built.",
    tags: ["Website design & development", "Product storytelling", "Site calculator"],
    url: "https://thegaiabox.com",
    image: "/assets/images/gaia-website.jpg",
    alt: "Gaia website home page showing lit planters along a city sidewalk at night with the headline The grid can’t be everywhere. Gaia can.",
  },
  {
    slug: "flower-club-email-platform",
    kind: "Email platform",
    discipline: "Strategy, design, platform & systems",
    client: "Flower Club Email Platform",
    searchDescription:
      "A private email platform built instead of a costly Mailchimp or Brevo subscription, with secure login, contacts, designed emails, large sends, and live reports.",
    title: "Our own email platform, built for large lists",
    description:
      "A private email platform built instead of a costly Mailchimp or Brevo subscription. One secure login stores contacts and designed emails, sends large campaigns for multiple brands, and tracks the results live.",
    tags: ["Platform design & development", "Email infrastructure", "AI-built system"],
    image: "/assets/images/email-platform-overview.jpg",
    alt: "Flower Club Email Platform overview dashboard with live campaign results for emails sent, delivered, opens, clicks, replies, and unsubscribes",
    screens: [
      {
        src: "/assets/images/email-platform-create-campaign.jpg",
        alt: "Create campaign screen in the Flower Club Email Platform, with four steps and required brand and audience list choices",
        width: 1600,
        height: 766,
      },
    ],
  },
];

/** Public websites, shown as website work. */
export const siteProjects = websites.filter((site) => site.url);
/** Private platforms and tools, shown as apps and systems. */
export const appProjects = websites.filter((site) => !site.url);
