/**
 * Short case studies, adapted from the founder's written case studies.
 * Keep them evergreen: no running totals, launch timelines, or dated stats.
 * Each idea appears once. If a step is in `flows`, don't repeat it in `built`.
 */
export type Pair = [title: string, detail: string];

export interface CaseStudy {
  summary: string;
  challenge: string;
  built: Pair[];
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
};
