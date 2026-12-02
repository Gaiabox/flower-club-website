/**
 * Short case studies, adapted from the founder's written case studies.
 * Keep them evergreen: no running totals, launch timelines, or dated stats.
 * Each idea appears once. If a step is in `flows`, don't repeat it in `built`.
 */
export type Pair = [title: string, detail: string];

export interface CaseStudy {
  summary: string;
  challenge: string;
  /** Heading for `built`. Defaults to "What I built." */
  builtHeading?: string;
  built: Pair[];
  /** The infrastructure behind a platform, shown after `built`. */
  system?: Pair[];
  flows?: {
    label: string;
    steps: { title: string; detail: string; key?: boolean }[];
  }[];
  flowNote?: string;
  /** How AI and hands-on work came together, start to finish. */
  ai: Pair[];
  decisions: Pair[];
  results: string[];
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "fire-and-ash-cigar-carts": {
    summary:
      "Fire & Ash builds custom golf carts with a built-in cigar humidor. I used AI across the whole job: strategy, social media, weekly video, email, SEO, AI search, the website, and the sales systems behind it.",
    challenge:
      "A custom cart costs about as much as a car, but the old site was one page with six images. Fire & Ash needed a way to get found, earn attention, and explain the cart. Buyers needed to understand their options and the numbers. The sales team needed more than a name and phone number. Fire & Ash also wanted affiliates to join without a call or manual setup.",
    built: [
      ["A full product website", "The cart, build process, gallery, founders, and common questions, with an experience designed for phones."],
      ["The Scorecard", "A seven-hole, golf-inspired cart builder. Buyers choose their options, see a running total, and share their location, timeline, and priorities."],
      ["An ROI calculator", "Buyers test their own numbers. Operators get a quick, event-based version, while golf clubs get more detail."],
      ["SEO and AI search optimization", "Search-focused titles and descriptions, a sitemap, and structured data for the cart and FAQs help search engines and AI search tools understand the site."],
      ["Social media marketing", "A 14-page playbook sets each platform’s role, audience, themes, schedule, and scripts. Graphics and weekly videos bring it to life."],
      ["Email marketing", "Campaigns and custom templates for both Brevo and Mailchimp, with a separate version built for each platform."],
    ],
    flows: [
      {
        label: "For buyers",
        steps: [
          { title: "Start a build", detail: "Contact details go to HubSpot." },
          { title: "Pick up where they left off", detail: "Unfinished builds get emails after 2, 24, and 72 idle hours.", key: true },
          { title: "Submit the build", detail: "Their choices, total, and any referral code go to HubSpot." },
          { title: "Book a call", detail: "Buyers go straight to the scheduling page." },
        ],
      },
      {
        label: "For affiliates",
        steps: [
          { title: "Apply online", detail: "Their details go to HubSpot." },
          { title: "Sign the agreement", detail: "They sign through DocuSign, and the record is marked signed." },
          { title: "Start referring", detail: "The system creates a code and emails it with their referral link.", key: true },
        ],
      },
    ],
    flowNote: "Highlighted steps run automatically.",
    ai: [
      ["Strategy", "I used Claude and ChatGPT to turn client goals, buyer needs, and strong references into a plan. Then I shaped the message, offer, and path for each buyer."],
      ["Video and creative", "I start with Fire & Ash’s real footage, then use AI to edit it, improve the lighting and color, and add animation. Text and music help finish each video. I connected AI to DaVinci Resolve through MCP for video edits. My reel-editing skill sets the pacing, transitions, captions, and color. I study reference videos frame by frame, then compare fonts, colors, and looks side by side before choosing. I used Higgsfield for supporting images and textures."],
      ["Code", "I built with AI and worked directly in the code, refining the details and connecting Next.js, Netlify, HubSpot, and Resend."],
      ["Campaigns and search", "I used AI to develop scripts and campaigns, and to improve how the site appears in search engines and AI search. I refined the work until it fit the brand."],
      ["Testing", "I tested each buyer path, checked the phone experience, and kept refining after launch. A failed affiliate email can be sent again."],
      ["Training", "I teach the team how to use the lead, follow-up, and affiliate systems, work with the tools behind them, and troubleshoot."],
    ],
    decisions: [
      ["Make golf part of the experience.", "The Scorecard, course map, and “Caddie Book” FAQ guide buyers in a way that already makes sense to them."],
      ["Keep the math simple.", "I rejected a calculator that felt like a spreadsheet and gave each type of buyer the right amount of detail."],
      ["Show the real cart.", "I used AI for supporting images, but rejected AI video of the cart. Buyers needed to trust what they were seeing."],
    ],
    results: [
      "The sales team can see what a buyer wants before the first call.",
      "For standard affiliates, founders don’t have to create codes or send welcome emails.",
      "Strategy, weekly marketing, search, and sales now work together, with room for new products and campaigns.",
    ],
  },

  "jade-lilly": {
    summary:
      "Jade Lilly creates immersive art for museums, brands, and festivals. I designed, coded, and built a website that matches the scale of the work.",
    challenge:
      "Jade was building whole environments, but the old site presented a photographer with a shop. It was hard to see photography, textiles, installations, and creative direction as one practice. Visitors also needed a clearer way to find the right service.",
    built: [
      ["A world to step into", "On computers, scrolling takes visitors into a yarn island that represents Jade’s creative roles. Phones open with video of Jade among the portals."],
      ["One connected portfolio", "Photography, installations, campaigns, and film come together, with a dedicated place for Strings Attached."],
      ["Clear ways to work together", "Portraits, campaigns, and event activations each have their own path, along with a guided project brief."],
      ["A home for exhibitions", "Visitors can learn about a show and RSVP, with notices across the site pointing them there."],
      ["A site Jade can update", "Simple forms let Jade update projects, photos, shows, and page copy without touching code."],
    ],
    ai: [
      ["Strategy", "I led the client calls and reviewed the old site. I used AI to develop the plan and turn Jade’s goals, files, and feedback into a clear direction. I storyboarded the homepage scene by scene, planning what people would see, what would move, and what each moment needed."],
      ["Images and motion", "I used ChatGPT and Higgsfield to create supporting images and motion. The art and portfolio are Jade’s. I built the world around them."],
      ["Code", "I built with ChatGPT and Claude, then worked directly in the code to refine the details. GitHub tracks each change, and Netlify publishes it."],
      ["A skill I can reuse", "To solve a typography problem, I created an AI skill with Claude. It turns measurements from a reference site into clear rules for text size and placement. I’ve since used it on another website."],
      ["Testing", "I used AI to check the site in a browser, then reviewed the phone and computer layouts myself. I reworked motion that felt shaky and text that was hard to read."],
      ["Training", "I teach Jade how to update and manage the site, work with the tools behind it, and troubleshoot."],
    ],
    decisions: [
      ["Start over when it isn’t right.", "The first designs didn’t feel like Jade, so I started over and rebuilt the site piece by piece."],
      ["Protect the artist’s craft.", "I didn’t allow generated hands or incomplete flowers. Portfolio and gallery photos stay whole."],
      ["Give phones their own design.", "A smaller desktop layout wasn’t enough, so I gave phones their own opening, photo rows, and swipe controls."],
    ],
    results: [
      "Jade is booking more gigs.",
      "Jade’s work has reached Art Basel.",
      "Museums, brands, and hosts can see the full practice and know how to start a project.",
    ],
  },

  "rsk-automotive": {
    summary:
      "RSK Automotive needed more than a car rental website. I designed, coded, and built a connected path from the rental request to the owner’s decision to the agreement.",
    challenge:
      "Every rental means checking the request, making a decision, preparing an agreement, and collecting a license photo. Each handoff takes time and leaves room for mistakes. RSK needed one clear process that a small team could manage.",
    built: [
      ["A website built around the request", "Customers can browse cars, choose dates, and select pickup or delivery. Their choices carry through to the request form."],
      ["A phone experience that feels like an app", "A bottom tab bar, swipeable cars and photos, and shorter screens keep the next step close."],
      ["A site the owner can run", "Simple forms make it easy to update cars, business details, and where requests go, without code."],
    ],
    flows: [
      {
        label: "From request to agreement",
        steps: [
          { title: "Request a car", detail: "The owner gets an email with a private link to the request." },
          { title: "Owner decides", detail: "The owner checks the details and price, then approves or declines.", key: true },
          { title: "Send the agreement", detail: "Approval sends the booking details to DocuSign." },
          { title: "Sign and add a license", detail: "The agreement includes fields for both." },
        ],
      },
    ],
    flowNote: "The highlighted step always needs a person.",
    ai: [
      ["Strategy", "I shaped the plan with ChatGPT, then used Claude Code to build on it. I focused the first version on the steps the owner needed most."],
      ["Design", "I used AI to turn references and feedback into working pages. When an early design felt generic, I pushed for a full redesign. The site uses real and licensed photos."],
      ["Code", "I built the website and approval system with Claude Code and worked directly in the code to refine the details. I connected Netlify, Pages CMS, Resend, and DocuSign."],
      ["Security", "I used AI for a full code review. The owner must enter a passcode to approve a request, so opening the email link can’t approve it by accident."],
      ["Testing", "I used live tests, browser checks, and system logs to find problems. They uncovered a storage error and a setting that blocked the approval buttons, and I fixed both."],
      ["Training", "A plain-language guide explains the site. I teach the owner how to use the system and its tools, make updates, and troubleshoot."],
    ],
    decisions: [
      ["Start with what the customer needs.", "The homepage starts with dates and pickup or delivery. More details appear as customers need them."],
      ["Protect private information.", "License photos are handled in DocuSign, so they never pass through the website."],
      ["Plan for real life.", "People tap buttons twice. The approval system is designed to send only one agreement."],
    ],
    results: [
      "Customers can browse and request a car in one place, under RSK’s own brand.",
      "Booking details move into the agreement without being typed again.",
      "The same system can support RSK as its fleet grows.",
    ],
  },
  "flower-club-email-platform": {
    summary:
      "A private email platform owned by The Flower Club, built instead of paying for a costly Mailchimp or Brevo subscription. I designed and built it with AI. It gives one secure place to log in, store contacts and designed emails, send large campaigns for several brands, and track results as they come in.",
    challenge:
      "Large email campaigns usually mean a Mailchimp or Brevo subscription, and the price rises as the list grows. The business wanted its own setup: a secure place to log in, store contacts and designed emails, and send to large lists for more than one brand. It also had to keep each brand’s lists separate, respect every unsubscribe, and keep sending after the browser was closed.",
    builtHeading: "Inside the platform.",
    built: [
      ["Secure login", "Only approved admins can sign in."],
      ["Live dashboard", "See results for the last 30 days, all time, or a custom range. It updates automatically."],
      ["Contacts", "Import a spreadsheet or paste contacts, then review them before saving. You can search, filter, export, and sort them into brand lists. Each contact shows how they signed up."],
      ["Saved emails", "Drafts, designs, and send history are stored. If you try to leave with unsaved changes, it warns you first. The platform also hosts email images so they appear in the inbox."],
      ["Brand settings", "Each brand has its own sender name, reply address, mailing address, and privacy policy. The settings also show how many emails your plan has left, and one switch pauses all sending."],
    ],
    system: [
      ["Private database", "Contacts, lists, designs, and history are stored in a private Supabase database, not in the browser."],
      ["Background sending", "Emails send through Resend in batches, even after the browser is closed. Each campaign checks the remaining sending limit first. If a batch fails, the system retries that same batch to help prevent duplicate emails."],
      ["Delivery tracking", "Resend sends verified delivery updates to the reports. Addresses that bounce or complain are permanently left out of future campaigns, even if someone imports them again."],
      ["Unsubscribe", "Every email includes the required footer and a one-click unsubscribe link that works with major inboxes."],
      ["Replies", "Replies go to a separate inbox, are matched to their campaign, and automatic replies are left out."],
      ["Domain setup", "I configured the domain so campaign emails and replies work without affecting the company’s regular email."],
    ],
    flows: [
      {
        label: "Send a campaign",
        steps: [
          { title: "Pick the brand and list", detail: "They must match, and you type the brand name to confirm before anything sends.", key: true },
          { title: "Add the design", detail: "Start from a template or upload your own HTML, then preview it on desktop and mobile. The brand’s sender details fill in automatically." },
          { title: "Send a test", detail: "Choose who receives it. Test results stay separate from the campaign report." },
          { title: "Send now or schedule it", detail: "Choose any time zone. Large lists go out in timed releases." },
          { title: "Track the results", detail: "Deliveries, opens, clicks, replies, and unsubscribes appear in the campaign report." },
        ],
      },
    ],
    ai: [
      ["Planning", "I wrote the product plan, set what had to work before launch, and decided what to build first."],
      ["Building", "I built with ChatGPT and Codex in the code, then reviewed and revised each part. AI helped write the code, database updates, documentation, and tests."],
      ["Connecting services", "I set up GitHub, Netlify, Supabase, Resend, and the domain settings myself."],
      ["Testing and improvement", "Automated tests use a large practice list to check the app, database, sending, and reports. Live campaigns showed what to improve next."],
    ],
    decisions: [
      ["Own the system instead of renting it.", "The business owns the platform and its data instead of paying for another subscription. It can also add features as its needs change."],
      ["Use the brand as a safety check.", "Requiring a matching brand and list makes sending to the wrong list much harder."],
      ["Load the dashboard first.", "When large lists slowed the app, I made the dashboard open first. Each email design now loads only when you open it."],
      ["Speed up the send instead of restarting it.", "When sending slowed, I kept the original send running and made it faster and easier to follow. Restarting could have sent emails twice."],
    ],
    results: [
      "The business owns its email platform instead of paying for a marketing subscription.",
      "One login to store contacts and designed emails, send campaigns, and track results.",
      "Built for large lists and large campaigns.",
      "Unsubscribes and bounces stay excluded across every import.",
      "Each new campaign and brand follows the same process.",
    ],
  },
};
