/**
 * Full case studies, adapted from the founder's own written case studies
 * (Nov 30, 2026). Every figure and status comes from those documents.
 * Keep the caveats next to the figures they qualify.
 */
export type Pair = [title: string, detail: string];

export interface CaseStudy {
  summary: string;
  facts: { value: string; label: string }[];
  factsNote?: string;
  problem: { heading: string; intro: string; items: Pair[]; note?: string };
  goals: Pair[];
  role: { intro: string; items: Pair[] };
  built: { intro: string; items: Pair[] };
  flows?: { label: string; steps: { title: string; detail: string; key?: boolean }[] }[];
  flowNote?: string;
  ai: {
    intro: string;
    columns: [string, string];
    rows: [stage: string, left: string, right: string][];
  };
  skills: Pair[];
  tools: Pair[];
  decisions: Pair[];
  outcomes: {
    intro: string;
    observed: string[];
    valueHeading: string;
    valueNote?: string;
    value: Pair[];
    next: string;
  };
  plain: string[];
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "fire-and-ash-cigar-carts": {
    summary:
      "From a one-page website to a connected sales system. I led the strategy, creative direction, and AI-assisted build that helps Fire & Ash explain a custom cart starting at $24,995, show buyers the math, capture detailed builds, follow up on unfinished ones, and onboard referral partners.",
    facts: [
      { value: "158", label: "Scorecard submissions" },
      { value: "266", label: "Total form submissions" },
      { value: "8 days", label: "From first project commit to the permanent domain and production forms" },
    ],
    factsNote:
      "Netlify form totals as of November 30, 2026. They count submissions, not individual people or sales, and may include tests and repeat entries. One buyer can appear in more than one form.",
    problem: {
      heading: "A major purchase needed more than a one-page site.",
      intro:
        "Fire & Ash is a family-owned company in St. Augustine, Florida. It builds custom golf carts with a built-in, illuminated cigar humidor for operators, cigar lounges, golf clubs, and resorts. Its previous site was a single page with six images. That left little room to explain a custom purchase costing about as much as a car.",
      items: [
        ["Buyers", "Needed a clear view of the cart, the options, the build process, and how it could earn money."],
        ["The sales team", "Needed the buyer’s choices, timeline, location, and readiness to talk. A name and phone number alone mean the first call starts from zero."],
        ["Buyers who stopped partway", "Needed a reason and an easy way to come back."],
        ["Referral partners", "Needed clear rules, an agreement, and their own code and link. Fire & Ash wanted standard signups to work without a call or manual onboarding."],
      ],
      note: "The first three needs are my reading of the sales process. The referral need comes from the client’s brief.",
    },
    goals: [
      ["Show the value.", "Make the cart feel premium, distinctive, and worth a serious conversation."],
      ["Make custom simple.", "Guide buyers through their options without making them learn the product first."],
      ["Separate interest from intent.", "Show who is researching and who is ready to talk."],
      ["Make the numbers personal.", "Let buyers test their own assumptions instead of relying on a sales promise."],
      ["Keep people moving.", "Connect each action to a useful next step, including a way back to an unfinished build."],
      ["Let referrals grow.", "Reduce the hands-on work needed to bring on each affiliate."],
    ],
    role: {
      intro:
        "I led the work from strategy to launch and through later rounds of improvements. Fire & Ash provided its product knowledge, business rules, feedback, and approvals. I turned them into the customer experience and working systems, directing AI through production.",
      items: [
        ["Strategist", "Framed the sales problem, defined the buyer paths, scoped new requests, and decided what belonged in each step."],
        ["Creative director", "Chose the references, set the visual direction, reviewed each version, and rejected work that missed the standard."],
        ["Writer and editor", "Directed and refined the site copy, calls to action, calculator language, form messages, and social strategy."],
        ["Implementation lead", "Directed the site, forms, calculator, CRM connections, automations, testing, and releases."],
        ["AI workflow designer", "Gave AI the right context and constraints, broke the work into parts, and corrected and approved the results."],
        ["Client lead", "Turned feedback into clear decisions, explained tradeoffs, scoped added work, and managed revisions."],
      ],
    },
    built: {
      intro: "A sales website with two connected paths: one for buyers and one for referral partners.",
      items: [
        ["A premium website built to sell", "It covers the cart, build process, gallery, founders, partnership, and common questions, with a custom phone experience, search-friendly page information, and tracking for completed forms."],
        ["The Scorecard", "The cart builder works like a golf scorecard. Buyers choose options and see a running total, while items needing a custom quote stay clearly labeled. The team gets the buyer’s choices, location, buyer type, timeline, and decision factors."],
        ["An ROI calculator that feels simple", "Buyers can change the example numbers to see possible costs, profit, and payback. Operators and lounges get a short, event-based version. Golf clubs and resorts get a more detailed version that includes cigar sales."],
        ["A way back to unfinished builds", "If a buyer stops, the system can email them after 2, 24, and 72 hours without activity. If a scheduled check is missed, buyers get only the most relevant reminder, not several at once."],
        ["Affiliate onboarding without manual code setup", "Once a partner’s record shows a signed agreement, the system creates a unique code. It emails the code and referral link before marking the partner active, so a failed email can be tried again."],
        ["A marketing system around the cart", "A 14-page social media playbook, email campaigns designed with ChatGPT and sent through Brevo and Mailchimp, social graphics, and branded videos, including a series about earning money with a cart."],
      ],
    },
    flows: [
      {
        label: "Buyer path",
        steps: [
          { title: "ROI calculator", detail: "Buyers test their own numbers" },
          { title: "Start build", detail: "Contact details go to HubSpot" },
          { title: "Scorecard", detail: "Cart choices with a running total" },
          { title: "Follow-up, if unfinished", detail: "Emails after 2, 24, and 72 idle hours", key: true },
          { title: "Submit build", detail: "Choices, total, and referral go to HubSpot" },
          { title: "Book a call", detail: "Link to the HubSpot scheduling page" },
        ],
      },
      {
        label: "Affiliate path",
        steps: [
          { title: "Apply online", detail: "Creates or updates a HubSpot record" },
          { title: "Sign agreement", detail: "DocuSign, then the record is marked signed" },
          { title: "Activate affiliate", detail: "Email the code and link, then mark active", key: true },
        ],
      },
    ],
    flowNote:
      "Red steps are scheduled automations. A standard affiliate does not need a founder to create the code or send the welcome email. The referral link carries the affiliate’s code into the cart builder.",
    ai: {
      intro:
        "AI gave me more production capacity. My job was to decide what to make, what context it needed, what was wrong, and when it was ready. I used Claude and ChatGPT across strategy, writing, coding, campaign production, and testing. I gave them client material, business rules, references, and clear limits, then reviewed the work and changed direction when needed.",
      columns: ["A one-off AI request", "How I directed this project"],
      rows: [
        ["Website", "Ask for a homepage", "Connect brand, buyer questions, product choices, lead details, and follow-up"],
        ["Calculator", "Ask for an ROI calculator", "Rethink the example for a different business, create two buyer paths, and make the assumptions clear"],
        ["Affiliates", "Ask for an affiliate page", "Plan the full path from application and signed agreement to code, email, and referral link"],
        ["Quality", "Accept a polished first draft", "Compare it with strong references, test it on phones, and keep revising until it meets the standard"],
      ],
    },
    skills: [
      ["Web Gawd", "Brought my custom and collected guidance on strategy, design, writing, and testing into the website and calculator work."],
      ["Apple Human Interface Guidelines skill", "Guided calculator decisions on clarity, controls, readability, and phone use."],
      ["Reel editing skill", "Turned chosen references and approved edits into repeatable rules for pacing, transitions, captions, and color."],
      ["Email campaign handoff", "Set rules for layout, image hosting, platform versions, and testing in Brevo and Mailchimp."],
      ["Client onboarding questionnaire", "Organized goals, services, and media requests. I later adapted it for Fire & Ash Events."],
    ],
    tools: [
      ["Next.js, GitHub, and Netlify", "Run the website, with tracked changes, automatic publishing, forms, and scheduled tasks."],
      ["HubSpot", "Receives sales leads, manages affiliate and unfinished-build records, and gives buyers a direct way to book a call."],
      ["Resend", "Sends affiliate welcome emails and unfinished-build reminders."],
      ["DocuSign", "Handles affiliate agreement signing. Activation starts when the HubSpot record is marked signed."],
      ["Google Analytics 4", "Counts a form only after it is successfully submitted, and tracks sales leads and newsletter signups separately."],
      ["DaVinci Resolve, connected through MCP", "Let AI help make and revise video edits inside professional editing software."],
      ["Brevo and Mailchimp", "Sent the email campaigns. I directed separate versions because each platform has different code and unsubscribe settings."],
      ["Higgsfield", "Created supporting textures, build-process images, and golf scenes. I rejected AI video of the cart because buyers needed to trust the product they were seeing."],
      ["Google Drive", "Kept client files and media in one shared place."],
    ],
    decisions: [
      ["I used golf to make the experience easier to remember.", "The Scorecard, course map, and “Caddie Book” FAQ belong to the buyer’s world. They give the site a clear identity while guiding people through it."],
      ["I raised the visual standard through revision.", "Early layouts missed the quality of my references, so I rejected them. I pushed for full cart photos, stronger contrast, and a phone version designed for small screens."],
      ["I made the Scorecard a serious buying step.", "I didn’t want people to submit it like a game. I directed the language so submitting meant the buyer was ready to move forward."],
      ["I kept the calculator from feeling like a spreadsheet.", "I rejected a version that felt heavy and pushed for something closer to simple napkin math."],
      ["I gave each buyer the right amount of detail.", "Operators needed a fast answer, so their version comes first. Clubs think about more costs and sales, so they got more detail. Buyers use their own numbers in both."],
      ["I asked for information when it had a purpose.", "Location, buyer type, timeline, and decision factors help the team prepare. Buying-stage questions separate research from readiness."],
      ["I let the pricing approach change with the sales process.", "Public prices came off the early site at the client’s request. When a clearer starting price became useful, the site changed to show the base price, optional upgrades, and separate shipping."],
    ],
    outcomes: {
      intro: "The system is already capturing activity.",
      observed: [
        "Forms created July 30, 2026: Scorecard 158, newsletter 27, general contact 21, homepage callback 8.",
        "Affiliate application, created October 5: 4. Build started, created October 30: 48.",
        "The first project commit was July 22. The permanent domain was set and production forms were registered by July 30, ahead of the August 1 target.",
        "By November 5, the project had 190 tracked commits, covering launch and continued improvements.",
        "A one-page site became a full product site with a cart builder, ROI calculator, lead collection, and affiliate program.",
        "Email campaigns went out through both Brevo and Mailchimp.",
      ],
      valueHeading: "The value this supports",
      valueNote: "These benefits follow from how the system works. They haven’t been measured separately.",
      value: [
        ["Better sales conversations", "Scorecard details give the team a starting point before the first call."],
        ["Less repeated admin work", "Automatic code creation and welcome emails replace those steps for each new affiliate."],
        ["Less manual follow-up", "Scheduled reminders help bring buyers back to unfinished builds."],
        ["A stronger premium presentation", "Clear product details, polished visuals, and guided choices support a purchase starting at $24,995."],
      ],
      next: "As activity grows, Fire & Ash can compare completed builds with actual sales, improve the reminders, and see which referrals lead to purchases. The calculator can also give future campaigns a useful destination.",
    },
    plain: [
      "Fire & Ash had a great product, but a custom cart takes some explaining. Buyers needed to see how it worked, what it cost, and how it could fit their business. The team needed useful details and a better way to follow up.",
      "I turned the website into a sales tool. Buyers can explore the cart, run their own numbers, build a version they want, and book a call. If they leave a build unfinished, the system can remind them to come back. Referral partners can apply online, and the system handles their code and welcome email after the agreement is marked signed.",
      "That matters because a small team can give buyers a better experience and spend less time on repeated steps.",
    ],
  },

  "jade-lilly": {
    summary:
      "Jade Lilly now has a site that presents the full scale of the work, from museum installations to brand campaigns. Jade can edit it, is booking more gigs, and is now in Art Basel.",
    facts: [
      { value: "15", label: "Projects in one shared format" },
      { value: "170", label: "Project photos, plus a 61-photo archive" },
      { value: "No code", label: "Needed for Jade to edit the site" },
    ],
    problem: {
      heading: "The work had outgrown the website.",
      intro:
        "Jade is an experiential artist, photographer, textile artist, and creative director working between Detroit and Miami. Jade was building whole environments, but the old site presented a photographer with a shop. My July 2026 audit found about 58 page addresses, including duplicates and about 10 leftover pages with names like “new-page.”",
      items: [
        ["For a museum or brand", "Installations, creative direction, and production were hard to see as one practice."],
        ["For someone booking a portrait or event", "The services and next steps needed to be clearer."],
        ["For Jade", "The site didn’t match the level of the rooms, partners, and exhibitions already in the portfolio."],
      ],
      note: "The business cost, in my assessment: when someone can’t see the scale of the work, it is harder for them to picture hiring the artist for it.",
    },
    goals: [
      ["Raise the level.", "Present Jade at the level of museums, brands, and major art events."],
      ["Show one practice.", "Bring photography, textiles, installations, and creative direction together."],
      ["Make it easy to ask.", "Make each service easy to understand and ask about."],
      ["Respect the photos.", "Let visitors see each photo whole in the portfolio and galleries."],
      ["Work everywhere.", "Feel like Jade’s world on both phones and computers."],
      ["Put Jade in control.", "Let Jade edit the site without touching code."],
    ],
    role: {
      intro:
        "I led the project from the first client calls through launch and updates, from July to November 2026. The art and the portfolio it comes from are Jade’s. My job was to give them the right setting online.",
      items: [
        ["Discovery", "I ran the client calls, worked out the real problem, and assessed the existing site."],
        ["Strategy", "I wrote the project brief and set the positioning direction, site map, and references."],
        ["Creative direction", "I directed the visual concept, motion, type, image treatment, and phone experience."],
        ["Production", "I directed ChatGPT, Claude, and the media tools to create the site and its generated visuals."],
        ["Client process", "I presented the work, gathered feedback, and turned each round into clear edits."],
        ["Quality and launch", "I reviewed the work, decided what to keep, change, or reject, and made all the updates."],
      ],
    },
    built: {
      intro: "A complete portfolio site around one idea: visitors should feel like they are stepping into Jade’s world.",
      items: [
        ["An opening you travel through", "On computers, scrolling moves visitors into a yarn island that shows the different sides of Jade’s practice. Phones have their own composition, with video of Jade among the portals."],
        ["15 projects in one shared format", "Each page can show the assignment, Jade’s role, what was created, the guest experience, credits, and results. The work shown includes MOCAD, Pérez Art Museum Miami, MOCA North Miami, AFROPUNK, Microsoft, and The Lip Bar."],
        ["Clear services", "Portraits, campaigns, and event activations each have their own way to inquire, alongside a 61-photo archive."],
        ["Textile installations as their own body of work", "They cover portals, tufted pieces, and fiber maps, with photos at their true shapes."],
        ["An exhibition page and show notice", "The page covers Jade’s first solo show, with RSVPs through Partiful. The menu, pop-up, and footer point visitors to the current exhibition."],
        ["A guided project brief", "It asks what Jade needs to know, and links from around the site can pick some choices in advance."],
        ["Film", "The site includes a film gallery and a Lip Bar campaign case study with video."],
        ["Editing for Jade", "Pages CMS gives Jade simple forms for updating projects, photos, show details, and page copy."],
      ],
    },
    flows: [
      {
        label: "How Jade updates the site",
        steps: [
          { title: "Jade edits", detail: "Simple forms in Pages CMS", key: true },
          { title: "GitHub saves it", detail: "Each change stays in the history" },
          { title: "Netlify publishes it", detail: "The site updates, with no code needed" },
        ],
      },
    ],
    ai: {
      intro:
        "I used AI as a production team under my creative direction. I turned client calls, files, and references into a clear direction, then used ChatGPT and Claude to explore ideas and build. I reviewed the work for taste, accuracy, and fit, gave specific corrections, and repeated the review until it was right. I decided when each update was ready to go live.",
      columns: ["What I saw", "What I decided"],
      rows: [
        ["Character", "The first design didn’t have Jade’s character.", "I rejected it. After more versions missed the mark, I restarted and built the site piece by piece."],
        ["Concept", "Early garden ideas felt like a few arches, not a world.", "I directed a yarn island that represents Jade’s different creative roles."],
        ["Motion", "Early motion shook, felt choppy, or showed visible seams.", "I rejected it. The final opening is one continuous, scroll-controlled move into the island."],
        ["Craft", "Generated visuals needed to respect Jade’s craft.", "I set firm rules: no generated hands, and every flower must be complete. Some blooms were removed because they felt cheesy."],
        ["Photos", "Cropping changed the impact of the photos.", "I asked for whole photos at their true shapes in the portfolio and galleries. I also had repeats removed from the homepage."],
        ["Phones", "A smaller copy of the computer layout wasn’t enough for phones.", "I directed a separate phone opening, balanced photo rows with swipe viewing, and buttons for turning project cards over."],
        ["Legibility", "Some text and the logo were hard to read.", "I called for stronger contrast and clear type sizes, so small labels, reading text, and headlines each have a distinct job."],
      ],
    },
    skills: [
      ["Web Gawd", "My working library of AI skills: written instructions that give AI a consistent way to handle a type of work. I made custom skills around what I use every day, collected relevant skills from other sources, and organized them into one set. For this project, its guidance became one design-standards document."],
      ["Copy as typography", "I directed the creation of this skill, with Claude, to solve a typography problem. It turns measurements from a reference site into clear rules for text size and placement. I used it again on another website project in September 2026."],
    ],
    tools: [
      ["ChatGPT", "Images, strategy, and coding. Connected to the site through GitHub."],
      ["Claude", "Research, coding, browser checks, and launch checks. Connected to the site through GitHub."],
      ["GitHub and Netlify", "GitHub holds the site and its full change history. Netlify builds and publishes approved changes automatically."],
      ["Pages CMS", "Jade’s editing forms, which save to GitHub."],
      ["Higgsfield", "Image and video generation, background removal, and upscaling, using models including Nano Banana Pro, Seedance, and Kling. Connected to Claude."],
      ["Google Drive", "Client files and source material. Connected to Claude."],
      ["Partiful", "Exhibition RSVPs, linked from the site."],
    ],
    decisions: [
      ["The site had to feel as handmade as the work.", "AI gave me options quickly. My judgment decided which ones belonged."],
      ["I studied how other sites work, then made the ideas fit Jade.", "The brief mapped specific references to specific jobs. The portfolio photos, color, and yarn give those ideas Jade’s identity."],
      ["Client feedback shaped the result.", "Review rounds in August and September led to clearer positioning, simpler navigation, one project format, distinct services, and a stronger place for exhibitions. Throughout, I favored Jade’s own words over invented copy."],
    ],
    outcomes: {
      intro: "Jade now has a website that matches the level of the work, and is using it to present that work at a higher level. These are the client results I have seen as project lead.",
      observed: [
        "More gigs: Jade is booking more work.",
        "Art Basel: Jade is now in Art Basel.",
        "A higher level of presentation: Jade has a professional home for museum, brand, and exhibition work.",
        "Control: Jade has access to the site and can edit it.",
      ],
      valueHeading: "What anyone can see",
      value: [
        ["A complete portfolio", "15 projects with 170 project photos, plus a 61-photo archive."],
        ["A place for each part of the practice", "Dedicated spaces for installations, experiences, exhibitions, and Jade’s story."],
      ],
      next: "The site can grow with Jade’s career. New projects use the same format, so each one adds to a clear body of work. When a new show comes up, its details can be updated in one place and shared across the site.",
    },
    plain: [
      "Jade makes rooms people can walk into, but the old website made the business look much smaller than the work. I listened to what Jade needed, worked out what was getting lost, and directed a new website that feels like stepping into that world.",
      "AI helped me explore ideas, make visuals, write code, and check the work. I chose the direction, rejected what didn’t fit, worked with the client, and took the site live.",
      "Now a museum, brand, or host can see what Jade makes, how it comes together, and how to start a project. A small creative business has a professional presence that matches its talent, and the owner has control of it.",
    ],
  },

  "rsk-automotive": {
    summary:
      "From rental request to agreement with one owner decision. I directed the creation of a rental website and approval system that lets a small business take requests, review each one, send the agreement, and manage its own site content without writing code.",
    facts: [
      { value: "1", label: "Owner decision controls whether an agreement is sent" },
      { value: "18", label: "Details passed to the agreement" },
      { value: "22 of 22", label: "Automated approval tests passed on November 30, 2026" },
    ],
    factsNote:
      "The automated tests use simulated email and DocuSign services. On November 28, 2026, a request on the live site also reached the “Agreement sent” message using DocuSign’s test account. The paid DocuSign account is being connected.",
    problem: {
      heading: "A rental request creates work well beyond the form.",
      intro:
        "RSK Automotive is a small car rental business in North Carolina. Someone has to check each request, decide whether to approve it, prepare the agreement, collect a license photo, and keep customers informed. For a small team, each manual handoff takes time and is another chance for a mistake.",
      items: [
        ["Too much information too early", "Customers must sort through policies before choosing a car. Extra effort can cost the business a request."],
        ["Manual handoffs after each request", "The owner must move booking details into the next step. Retyping takes time and can introduce errors."],
        ["Sensitive license photos", "Ordinary email or text can scatter private files. A mistake could harm customers and their trust."],
        ["Site updates that need a developer", "Cars and policies can become outdated. Small changes add cost, delay, and dependence."],
      ],
      note: "These effects are based on the rental process RSK needed to support. They aren’t measured losses.",
    },
    goals: [
      ["Easy to start.", "Customers see each detail when they need it."],
      ["Owner in control.", "No agreement goes out without the owner’s approval."],
      ["Private by design.", "License photos never pass through the website."],
      ["Easy to run.", "A non-technical owner can update cars, business details, and approval settings."],
      ["Ready to hand off.", "I can test the process before asking the owner to take it over, without adding unnecessary software costs."],
    ],
    role: {
      intro:
        "I turned RSK’s needs into requirements, coordinated with the client, and made the product and creative decisions. Claude Code wrote the code and helped with research, drafting, and testing under my direction.",
      items: [
        ["Strategy", "Focused the first phase on the request process and called for owner approval to trigger the agreement."],
        ["Creative direction", "Chose the references, rejected a generic first design, and drove the visual and mobile redesigns."],
        ["Editing and content", "Set the brand voice, email-only contact, and photo standards. Supplied the logo and real car photos."],
        ["Implementation", "Set up the domain, email service, DocuSign app, and private settings. Updated the agreement and built its DocuSign template."],
        ["Quality and release", "Reviewed local previews, gave feedback, called for security and code reviews, and ran live tests."],
        ["Client handoff", "Planned how the owner would run the site, coordinated the remaining business decisions, and directed a guide and proposal."],
      ],
    },
    built: {
      intro: "A connected workflow covering the customer website, owner approval, and everyday site updates.",
      items: [
        ["Customer website", "Browsing, vehicle pages, policies, and a request form that keeps the customer’s choices from page to page."],
        ["Mobile experience", "A fixed tab bar, swipeable galleries and car cards, and shorter screens."],
        ["Approval system", "An owner email, a private review page, a pricing step, and a saved Approve or Decline decision."],
        ["Connected agreement", "Approval sends booking details to a DocuSign template with signature, date, and two required license-photo fields."],
        ["Owner controls", "Pages CMS lets editors add, change, hide, or remove cars, update business details, and choose where requests go."],
        ["Handoff materials", "A plain-language editing guide, project notes, and a mobile-friendly proposal explaining the approval system."],
      ],
    },
    flows: [
      {
        label: "Rental workflow, as designed",
        steps: [
          { title: "Customer sends request", detail: "Car, dates, contact details, and pickup or delivery" },
          { title: "System alerts the owner", detail: "Saves the request and emails a private link" },
          { title: "Owner decides", detail: "Checks the details and price. If declined, no agreement is sent", key: true },
          { title: "DocuSign sends agreement", detail: "Uses the details from the approved request" },
          { title: "Customer signs", detail: "License photos are added inside DocuSign" },
        ],
      },
    ],
    flowNote:
      "This is the full workflow as designed, and the red step is where a person decides. The live test covered the request through “Agreement sent.” Signing and license uploads are set up in the template but weren’t part of that confirmed result.",
    ai: {
      intro:
        "I used AI as a production team with clear direction, limits, and review points. An early ChatGPT discussion helped shape the project. I then brought that plan into Claude Code to build, research, test, and troubleshoot. I carried decisions from one stage to the next, connected the pieces, and checked how they worked together.",
      columns: ["What AI contributed", "What I directed or decided"],
      rows: [
        ["Discovery", "Helped organize the scope, customer steps, and open questions", "Brought the plan into the build and kept the first phase focused"],
        ["Design", "Turned references and feedback into working pages", "Chose references, rejected weak work, and set brand and mobile standards"],
        ["Build", "Wrote the website, approval system, and content checks", "Defined the workflow, set up the services, and approved releases"],
        ["Testing", "Checked layouts, investigated failures, and ran automated tests", "Asked for deeper reviews, ran live tests, and provided evidence from failures"],
        ["Handoff", "Drafted the owner guide and proposal", "Set the non-technical audience, handoff needs, and branding"],
      ],
    },
    skills: [
      ["Web Gawd", "My Claude skill library brings together 65+ individual skills, including third-party reference material. This build used its main workflow, design-quality guidance, and typography guidance."],
      ["Project rules", "Business-first voice, email-only questions, licensed non-AI photos, local review, and my approval before publishing. They can be adapted for other clients."],
      ["Approval pattern", "Request, owner decision, then agreement. It can be adapted for other service businesses that review work before committing."],
      ["Approval tests", "22 repeatable scenarios cover problems such as double taps, failed sends, and expired links. They can be used to check future changes."],
    ],
    tools: [
      ["GitHub and Netlify", "Approved code changes publish automatically, with version history and no separate server. Netlify also receives, processes, and stores requests."],
      ["Pages CMS", "Simple editing forms for content, with a record of each change."],
      ["Resend", "Sends the automated owner emails."],
      ["DocuSign", "Combines agreements, signatures, and license-photo collection. Connected in test mode while the paid account is being connected."],
      ["Netlify connector for Claude", "Used to check releases, settings, and logs, and to trace problems using live evidence."],
      ["Claude Code’s built-in browser", "Used to review pages and test interactions, so the experience was checked as well as the code."],
      ["Namecheap", "Gave RSK a branded website and email address."],
      ["Unsplash", "Source of licensed scene photos, to meet the standard for real, non-AI images."],
    ],
    decisions: [
      ["Lead with the customer’s goal.", "The homepage starts with dates and pickup or delivery, then shares more details as customers move forward. I kept room for customers to get to know RSK without a data dump."],
      ["Reject generic design.", "When the result still felt plain, I called for a full redesign. The new direction uses midnight navy, ivory, and champagne colors, large photos, and stronger headings."],
      ["Design for phones.", "I wanted the phone version to feel like an app, not a smaller desktop site. That led to a bottom tab bar, swipeable content, and less scrolling."],
      ["Keep the owner in control.", "One owner decision triggers the agreement. Approval still requires a person to check the request and price."],
      ["Keep license photos off the website.", "Photos are collected during signing in DocuSign and never pass through the website. This avoids building another system to store sensitive files."],
      ["Make handoff part of the product.", "Editors use labeled forms, with required fields marked for complete car listings. If the main settings file is broken, publishing stops and the last working site stays online."],
      ["Improve it using real failures.", "My first live test exposed a storage error, and the log I shared helped pinpoint the fix. Later, the system blocked a double tap, but its message was unclear. The update keeps that protection and shows the final result."],
    ],
    outcomes: {
      intro:
        "RSK now has a branded website and a working approval system that has sent an agreement in a live test. The paid DocuSign connection is the next launch step.",
      observed: [
        "The website is live on RSK’s own domain.",
        "On November 28, 2026, a request went from the live site to the owner email, private review page, and “Agreement sent” message, using DocuSign’s test account.",
        "The approval code sends 18 details from the request, pricing, and business settings to the agreement, so no one needs to retype them. Missing business settings are marked “To be confirmed.”",
        "All 22 automated approval tests passed again on November 30, using simulated email and DocuSign services. In one test, eight simultaneous Approve taps sent only one agreement.",
        "A change to the approval email was made in Pages CMS and published to the live project.",
        "In a test of automatic photo resizing, one car photo shrank from 260 KB to 102 KB.",
      ],
      valueHeading: "The value this provides",
      value: [
        ["Clearer customer experience", "Customers have a focused way to choose a car and send a request. That should reduce confusion and unnecessary back-and-forth."],
        ["Less manual entry", "In the tested workflow, approval carries request details into the agreement, so there are fewer details to retype."],
        ["Stronger control", "One private process covers review, pricing, and the final decision. Safeguards help prevent duplicate agreements."],
        ["More independence", "The editing system is ready for the owner, without needing a developer for routine updates."],
      ],
      next: "Once the paid DocuSign account is connected and the final setup and agreement review are complete, the same workflow can support real rental agreements. The site currently lists three cars, and the planned fleet can grow toward 16 to 30 using the same content system. Request volume, response time, approval time, and completed agreements can then show its business impact.",
    },
    plain: [
      "Renting a car involves more than filling out a form. The business has to check the request, agree on the details, send paperwork, and protect private information.",
      "I directed a system that connects those steps. Customers send a request, the owner decides, and approval triggers the agreement. The test version has already reached the agreement-sent step, and the paid account is being connected for real rentals.",
      "The goal is less busywork for the owner and a clearer experience for customers, with a person making the final decision.",
    ],
  },
};
