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
  process: string;
  decisions: Pair[];
  results: string[];
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "fire-and-ash-cigar-carts": {
    summary:
      "Fire & Ash builds custom golf carts with a built-in cigar humidor. I turned its one-page website into a connected sales system for buyers, affiliates, and the team behind it.",
    challenge:
      "A custom cart costs about as much as a car, but the old site was one page with six images. Buyers needed to understand their options and the numbers. The sales team needed more than a name and phone number. Fire & Ash also wanted affiliates to join without a call or manual setup.",
    built: [
      ["A full product website", "The cart, build process, gallery, founders, and common questions, with an experience designed for phones."],
      ["The Scorecard", "A seven-hole, golf-inspired cart builder. Buyers choose their options, see a running total, and share their location, timeline, and priorities."],
      ["An ROI calculator", "Buyers test their own numbers. Operators get a quick, event-based version, while golf clubs get more detail."],
      ["SEO and AI search optimization", "Search-focused titles and descriptions, a sitemap, and structured data for the cart and FAQs help search engines and AI search tools understand the site."],
      ["Marketing to support it", "A 14-page social playbook, email campaigns, social graphics, and branded videos."],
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
    process:
      "I coded and built the website, Scorecard, calculator, and automations using Claude and ChatGPT. AI skills I build and curate guided the design, copy, video, and testing. I used Next.js and Netlify for the site, then connected HubSpot and Resend. For video, I connected AI to DaVinci Resolve through MCP.",
    decisions: [
      ["Make golf part of the experience.", "The Scorecard, course map, and “Caddie Book” FAQ guide buyers in a way that already makes sense to them."],
      ["Keep the math simple.", "I rejected a calculator that felt like a spreadsheet and gave each type of buyer the right amount of detail."],
      ["Show the real cart.", "I used AI for supporting images, but rejected AI video of the cart. Buyers needed to trust what they were seeing."],
    ],
    results: [
      "The sales team can see what a buyer wants before the first call.",
      "For standard affiliates, founders don’t have to create codes or send welcome emails.",
      "Fire & Ash has a foundation for new products, campaigns, and sales paths.",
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
    process:
      "I coded and built the site using ChatGPT and Claude, managed the code in GitHub, and set up automatic publishing through Netlify. I used Higgsfield for supporting images and motion. AI skills I create and curate guided the design, typography, and testing. The art and portfolio are Jade’s. I built the world around them.",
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
      ["A clear handoff", "A plain-language guide shows the owner how to update the site."],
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
    process:
      "I shaped the plan with ChatGPT, then coded and built the website and approval system using Claude Code. AI skills I build and curate guided the process, design, and typography. I connected Netlify, Pages CMS, Resend, and DocuSign, then used live and automated tests to improve the approval process.",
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
