/**
 * Service pages (/services/<slug>/). Each page maps to one brand in the
 * VMPL ecosystem. Keep claims factual: only use numbers already published
 * elsewhere on the site.
 */

export type Service = {
  slug: string;
  /** Short name used in nav and cards */
  name: string;
  brand: string;
  brandHref: string;
  /** Must match a PLATFORMS label in ContactModal so the form preselects it */
  platform: string;
  logo: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  problems: { title: string; body: string }[];
  included: { title: string; body: string }[];
  process: { title: string; body: string }[];
  fit: string[];
  notFit: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "lead-generation",
    name: "Lead Generation",
    brand: "Contractor Leads",
    brandHref: "https://www.contractorleads.us/",
    platform: "Contractor Leads",
    logo: "/projects-logo/contractorleads.webp",
    image: "/projects/contractorleads.webp",
    metaTitle: "Lead Generation for Contractors & Home Services | VMPL",
    metaDescription:
      "Verified, scored and outreach-ready leads for contractors and home-service businesses, so your team spends its time on conversations instead of cold lists.",
    eyebrow: "Lead Generation",
    h1: "Lead Generation For Contractors And Home-Service Businesses",
    intro: [
      "Most contractors don't have a demand problem. They have a list problem: bought lists full of wrong numbers, shared leads that five competitors call in the same hour, and sales reps who burn their day dialing people who were never a fit.",
      "Through Contractor Leads, our lead generation brand, we find the right prospects before your competitors do, verify them, score them, and hand them to your team ready to contact. You get a pipeline you can actually work, not a spreadsheet you have to clean.",
    ],
    problems: [
      {
        title: "Cold lists that waste the day",
        body: "Unverified data means disconnected numbers, bounced emails and owners who sold the business years ago. Every bad record costs your team time.",
      },
      {
        title: "Shared leads and price wars",
        body: "When the same lead is sold to several companies, the job goes to whoever calls first or quotes lowest. That is a race to the bottom on margin.",
      },
      {
        title: "No way to prioritise",
        body: "Without scoring, a rep treats a hot opportunity the same as a long shot. The best prospects go cold while the team works the list top to bottom.",
      },
    ],
    included: [
      {
        title: "Prospect research",
        body: "We define who your ideal customer is by trade, service area and job type, then source opportunities that match that profile.",
      },
      {
        title: "Verification",
        body: "Contact details are checked before they reach you, so your team spends its time talking to real decision makers.",
      },
      {
        title: "Lead scoring",
        body: "Each lead is ranked so your reps know who to contact first and where the strongest opportunities sit in the pipeline.",
      },
      {
        title: "Outreach-ready delivery",
        body: "Leads arrive in a format your team can dial or email straight away, and can be pushed into your CRM so nothing slips.",
      },
    ],
    process: [
      {
        title: "Define the target",
        body: "We agree on trades, locations, job sizes and the kind of customer that is profitable for you.",
      },
      {
        title: "Source and verify",
        body: "We build the prospect list and check the data before anything is delivered.",
      },
      {
        title: "Score and deliver",
        body: "Leads are prioritised and handed over ready for outreach, in batches your team can handle.",
      },
      {
        title: "Review and refine",
        body: "We look at which leads turned into conversations and jobs, and tighten the targeting each round.",
      },
    ],
    fit: [
      "Contractors and home-service companies with a team that can follow up quickly",
      "Businesses tired of paying for shared or recycled leads",
      "Owners who want a steady, predictable pipeline instead of feast-or-famine months",
    ],
    notFit: [
      "Businesses with no one available to contact leads within a reasonable time",
      "Anyone looking for a one-off list with no follow-up process behind it",
    ],
    faqs: [
      {
        question: "Are the leads exclusive?",
        answer:
          "Talk to us about your market and we will explain exactly how leads are sourced and allocated for your service area before you commit.",
      },
      {
        question: "Which trades do you generate leads for?",
        answer:
          "Contractor Leads focuses on contractors and home-service businesses. Tell us your trade and service area in the form and we will confirm whether it is a fit.",
      },
      {
        question: "Can the leads go straight into my CRM?",
        answer:
          "Yes. Leads are delivered outreach-ready and can be connected to your CRM. If you also need the follow-up system built, our funnels team handles CRM and automation.",
      },
      {
        question: "What happens after I get the leads?",
        answer:
          "Your team makes contact. We review results with you and refine the targeting so each batch is better than the last. If you want help converting leads into booked calls, pair this with our sales funnel service.",
      },
    ],
    related: ["sales-funnels", "meta-ads-management"],
  },
  {
    slug: "sales-funnels",
    name: "Sales Funnels",
    brand: "Million Dollar Funnels",
    brandHref: "https://milliondollarfunnels.us/",
    platform: "Million Dollar Funnels",
    logo: "/projects-logo/milliondollarfunnel.webp",
    image: "/projects/milliondollarfunnel.webp",
    metaTitle: "High-Ticket Sales Funnels, CRM & Automation | VMPL",
    metaDescription:
      "Sales funnels, CRM and automated follow-up that turn ad clicks and leads into booked calls and paying clients. Built by Million Dollar Funnels, part of VMPL.",
    eyebrow: "Sales Funnels",
    h1: "Sales Funnels That Turn Attention Into Booked Calls",
    intro: [
      "Traffic is expensive. If the page people land on doesn't explain the offer clearly, and nobody follows up when they don't book straight away, most of that spend disappears.",
      "Million Dollar Funnels, our funnel brand, builds the system between the click and the sale: landing pages, booking flows, CRM pipelines and automated follow-up. It exists because we kept running ads that worked, only to watch leads leak out of funnels that didn't.",
    ],
    problems: [
      {
        title: "Clicks that don't convert",
        body: "A slow page, a vague headline or a long form can lose most visitors before they ever see your offer.",
      },
      {
        title: "Leads that never hear back",
        body: "Without automated follow-up, anyone who doesn't book on the first visit is usually lost, even if they were interested.",
      },
      {
        title: "No view of the pipeline",
        body: "When leads live in inboxes and spreadsheets, you can't see where deals stall or which campaign actually produced revenue.",
      },
    ],
    included: [
      {
        title: "Funnel strategy and copy",
        body: "We map the offer, the audience and the steps from first click to booked call, then write the pages around it.",
      },
      {
        title: "Landing pages and booking flows",
        body: "Fast, mobile-first pages with one clear action: book a call, request a quote or buy.",
      },
      {
        title: "CRM and pipeline setup",
        body: "Every lead lands in a pipeline with stages, so your team knows who to call and you can see what's working.",
      },
      {
        title: "Automated follow-up",
        body: "Email and SMS sequences, reminders and no-show recovery that keep prospects moving without manual chasing.",
      },
    ],
    process: [
      {
        title: "Audit the journey",
        body: "We review your current pages, offer and follow-up to find where people drop off.",
      },
      {
        title: "Build the system",
        body: "Pages, booking, CRM and automations are built and connected end to end.",
      },
      {
        title: "Launch and track",
        body: "We connect tracking so every lead and booked call can be traced back to its source.",
      },
      {
        title: "Optimise",
        body: "We test headlines, offers and steps based on real conversion data, not opinions.",
      },
    ],
    fit: [
      "High-ticket service businesses, coaches and agencies that sell through calls",
      "Businesses already running ads or getting leads that aren't converting",
      "Teams who want one connected system instead of five disconnected tools",
    ],
    notFit: [
      "Businesses without a clear offer yet (we'll help you shape it first)",
      "Anyone looking only for a pretty website with no conversion goal",
    ],
    faqs: [
      {
        question: "What is a high-ticket funnel?",
        answer:
          "A funnel designed for offers where the sale usually happens on a call. Instead of a checkout, the goal is a qualified, booked appointment, followed by reminders and follow-up that make sure the prospect shows up.",
      },
      {
        question: "Do you build the CRM and automations too?",
        answer:
          "Yes. Pages, CRM pipelines, booking and email and SMS follow-up are built together, so nothing breaks between steps.",
      },
      {
        question: "Can you improve my existing funnel instead of rebuilding it?",
        answer:
          "Often, yes. We start with an audit of your current journey and only rebuild the parts that are costing you conversions.",
      },
      {
        question: "Do I need ads to use a funnel?",
        answer:
          "No, a funnel works with any traffic source, including referrals, organic and email. If you want paid traffic as well, our ads team at Scale With Ads runs it alongside the funnel.",
      },
    ],
    related: ["meta-ads-management", "ad-creative"],
  },
  {
    slug: "meta-ads-management",
    name: "Meta Ads Management",
    brand: "Scale With Ads",
    brandHref: "https://scalewithads.us/",
    platform: "Scale With Ads™",
    logo: "/projects-logo/scalewithads.webp",
    image: "/projects/scalewithads.webp",
    metaTitle: "Meta Ads Management Agency (Facebook & Instagram) | VMPL",
    metaDescription:
      "Done-for-you Facebook and Instagram ads management from a team that has spent $50M+ on Meta ads. Strategy, creative testing and media buying in one place.",
    eyebrow: "Meta Ads Management",
    h1: "Done-For-You Meta Ads Management For Facebook And Instagram",
    intro: [
      "Most ad accounts don't fail because of the buttons in Ads Manager. They fail because the creative, the targeting and the landing page are handled by different people who never talk to each other.",
      "Scale With Ads, our paid media brand, runs Facebook and Instagram campaigns with creative and buying in sync. The team behind it has spent over $50M on Meta ads and has more than 12 years of experience, and the focus is simple: find what works, then scale it without breaking it.",
    ],
    problems: [
      {
        title: "Rising costs, flat results",
        body: "When the same few ads run for months, costs climb as the audience gets tired of them, and results stall.",
      },
      {
        title: "Agencies that only push buttons",
        body: "Many agencies only manage the ads. Creative isn't included and funnels aren't their job, so problems fall between the cracks.",
      },
      {
        title: "Scaling that kills performance",
        body: "Doubling a budget overnight often resets learning and wrecks results. Scaling needs structure and fresh creative behind it.",
      },
    ],
    included: [
      {
        title: "Account strategy",
        body: "Campaign structure, audiences and budgets planned around your offer, margins and goals.",
      },
      {
        title: "Creative testing",
        body: "A steady pipeline of new hooks, angles and formats, tested so winners are found by data, not guesswork.",
      },
      {
        title: "Media buying and scaling",
        body: "Daily management, budget pacing and structured scaling of what is already profitable.",
      },
      {
        title: "Tracking and reporting",
        body: "Pixel and conversion tracking set up properly, with reporting on what matters: cost per lead, cost per acquisition and revenue.",
      },
    ],
    process: [
      {
        title: "Account audit",
        body: "We review your account, tracking, creative and funnel to see what's working and what's leaking.",
      },
      {
        title: "Plan and produce",
        body: "We build the campaign structure and the first round of creative to test.",
      },
      {
        title: "Launch and learn",
        body: "Campaigns go live and we find the winning combinations of audience, creative and offer.",
      },
      {
        title: "Scale",
        body: "We increase spend behind the winners and keep fresh creative flowing so performance holds.",
      },
    ],
    fit: [
      "Businesses with a proven offer that want to grow it with paid traffic",
      "Brands already spending on Meta that have hit a plateau",
      "Owners who want ads, creative and funnel handled by one connected team",
    ],
    notFit: [
      "Businesses without a budget to test properly",
      "Offers that haven't sold yet through any channel (start with the offer and funnel first)",
    ],
    faqs: [
      {
        question: "Do you create the ads as well as run them?",
        answer:
          "Yes. Creative and buying run together. Our creative brand, Million Dollar Media, produces the ads, and Scale With Ads tests and scales them.",
      },
      {
        question: "Which platforms do you manage?",
        answer:
          "Our core focus is Meta: Facebook and Instagram. If you need other channels, mention it in the form and we'll tell you honestly whether we're the right team.",
      },
      {
        question: "What budget do I need?",
        answer:
          "It depends on your offer and goals. Choose your monthly budget range in the form and we'll tell you what is realistic at that level.",
      },
      {
        question: "How do you report results?",
        answer:
          "We track what matters for the business: lead volume and quality, cost per acquisition, booked calls and revenue, not just clicks and impressions.",
      },
    ],
    related: ["ad-creative", "sales-funnels"],
  },
  {
    slug: "ad-creative",
    name: "Ad Creative",
    brand: "Million Dollar Media",
    brandHref: "https://milliondollarmedia.us/",
    platform: "Million Dollar Media",
    logo: "/projects-logo/milliondollarmedia.webp",
    image: "/projects/milliondollarmedia.webp",
    metaTitle: "Ad Creative & AI Video Production for Paid Social | VMPL",
    metaDescription:
      "Scroll-stopping video ads and ad creatives for Facebook, Instagram and paid social, with fast turnaround. Produced by Million Dollar Media, part of VMPL.",
    eyebrow: "Ad Creative",
    h1: "Ad Creative And Video That Stops The Scroll",
    intro: [
      "On paid social, the creative is the targeting. The algorithm decides who sees your ad based largely on how people react to it, so the hook, the angle and the format decide whether a campaign works.",
      "Million Dollar Media was the first brand we built, after years of hearing agencies say \"creatives aren't included\". Today it produces AI-powered video and ad creative built specifically for performance, made to get attention and drive action.",
    ],
    problems: [
      {
        title: "Creative fatigue",
        body: "Ads wear out. Without a regular supply of new creative, costs rise and results drop.",
      },
      {
        title: "Pretty, but not performing",
        body: "Brand-style videos often look great and convert poorly. Performance creative is built around a hook and a clear action.",
      },
      {
        title: "Slow production",
        body: "Traditional shoots take weeks. Paid social needs new angles every week to keep testing.",
      },
    ],
    included: [
      {
        title: "Hooks and angles",
        body: "Scripts and concepts built around what your buyers care about, with several hooks per idea to test.",
      },
      {
        title: "AI-powered video",
        body: "Video ads produced with modern AI tools for speed and volume, edited for each placement.",
      },
      {
        title: "Static and carousel ads",
        body: "Image ads, carousels and variations sized for Facebook, Instagram, Reels and Stories.",
      },
      {
        title: "Fast turnaround",
        body: "New creative delivered quickly so your ad account always has something fresh to test.",
      },
    ],
    process: [
      {
        title: "Research",
        body: "We study your offer, audience, competitors and past ads to find the angles worth testing.",
      },
      {
        title: "Script and concept",
        body: "Hooks, scripts and concepts are written and agreed before production starts.",
      },
      {
        title: "Produce",
        body: "Video and static creatives are produced in the formats and sizes each placement needs.",
      },
      {
        title: "Learn and iterate",
        body: "Performance data shows which hooks win, and the next round is built on those learnings.",
      },
    ],
    fit: [
      "Brands running paid social that need a steady flow of new creative",
      "High-ticket offers that need to explain value quickly in a short video",
      "Ad accounts where results have dropped as old creative wore out",
    ],
    notFit: [
      "Anyone looking for a single brand film with no performance goal",
    ],
    faqs: [
      {
        question: "What kinds of creative do you produce?",
        answer:
          "Performance-focused video ads, including AI-powered video, plus static images and carousels for Facebook, Instagram, Reels and Stories.",
      },
      {
        question: "How fast is turnaround?",
        answer:
          "Fast turnaround is a core part of the service, because paid social needs regular new creative. Exact timing depends on volume and is agreed when we scope the work.",
      },
      {
        question: "Can you run the ads too?",
        answer:
          "Yes. Scale With Ads, our paid media brand, can test and scale the creative we produce, so creative and media buying stay in sync.",
      },
      {
        question: "Do you use AI for the videos?",
        answer:
          "We use AI tools where they make production faster and better, alongside human scripting, editing and strategy.",
      },
    ],
    related: ["meta-ads-management", "sales-funnels"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
