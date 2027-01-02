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
  /** Optional in-depth sections (trade detail, buyer questions). Rendered before the FAQ. */
  sections?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    links?: { href: string; label: string }[];
  }[];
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
    metaTitle: "Lead Generation for Contractors | Vaishali Media",
    metaDescription:
      "Lead generation for contractors: verified, scored prospects for roofing, HVAC, remodeling and painting companies, ready for your team to contact.",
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
      {
        question: "How do HVAC companies get more leads?",
        answer:
          "Decide which work you want most, such as replacements, service calls or maintenance agreements, and target homeowners in the zip codes your techs can reach. Then respond to every enquiry within minutes, follow up with calls and texts, and plan campaigns before the summer and winter peaks instead of during them.",
      },
      {
        question: "What is the difference between lead generation and buying leads?",
        answer:
          "Buying leads from a marketplace usually means paying for homeowner requests that may also go to other contractors. Lead generation builds a pipeline around your own targeting: we define your ideal customer, source prospects that match, verify the contact details and score them so your team knows who to call first.",
      },
      {
        question: "What are the best lead generation websites for contractors?",
        answer:
          "There is no single best site. Marketplaces such as Angi and Thumbtack are quick to start but leads are often shared with other pros. Google Local Services Ads put you at the top of local searches and charge per lead. Your own ads bring leads only to you. Most contractors do best with a mix, judged by booked jobs per source.",
      },
    ],
    sections: [
      {
        "heading": "Lead generation for roofing, HVAC, remodeling and painting contractors",
        "paragraphs": [
          "The right prospect looks different in every trade, so we never run one generic list. Before anything is sourced we agree four things with you: the trade and job types you want more of, the zip codes or cities you actually serve, the minimum job size that is worth your crew’s time, and who makes the buying decision.",
          "That profile is what the sourcing, verification and scoring are built around. A remodeler who wants high-value kitchen and bath projects needs a different target from a painting company that wants steady commercial repaint work, and the scoring reflects that so your reps call the best-fit prospects first."
        ],
        "bullets": [
          "Roofing: service area, residential or commercial focus, and the job sizes you want.",
          "HVAC: install and replacement work versus service and maintenance, and your coverage area.",
          "Remodeling: project types (kitchen, bath, additions) and the budget range that is profitable.",
          "Painting and other trades: residential or commercial, interior or exterior, and capacity per month."
        ],
        "links": [
          {
            "href": "/locations/united-states/",
            "label": "Where we work in the US"
          },
          {
            "href": "/resources/speed-to-lead-contractors/",
            "label": "How to follow up with contractor leads"
          },
          {
            "href": "/resources/facebook-ads-for-roofing-companies/",
            "label": "Facebook ads for roofing companies"
          }
        ]
      },
      {
        heading: "HVAC lead generation: what to target by season and job type",
        paragraphs: [
          "HVAC demand follows the weather. Cooling calls rise with the first hot weeks and heating calls with the first cold snap, and a breakdown in either season is urgent for the homeowner. Planned replacements and new installs are different: the buyer compares quotes over days or weeks, and the job is worth far more than a repair.",
          "So we build HVAC targeting around the work you want, not just the trade. We agree with you whether to focus on replacement and install projects, repair and service calls, or maintenance agreements, which zip codes your techs can reach, and whether you take commercial work. Scoring then puts the prospects closest to that profile at the top of your list.",
        ],
        bullets: [
          "Replacement and install: the highest value jobs, with a longer decision, so fast follow-up and a clear quote process matter most.",
          "Repair and service: urgent, so every lead needs a call within minutes or it goes to the next company.",
          "Maintenance agreements: steady recurring work that keeps techs busy between peak seasons.",
          "Shoulder seasons: spring and autumn are the time to fill the calendar with tune-ups and planned replacements before the rush.",
        ],
        links: [
          { href: "/resources/speed-to-lead-contractors/", label: "Speed to lead: following up with HVAC leads" },
          { href: "/services/meta-ads-management/", label: "Meta ads for HVAC companies" },
          { href: "/services/sales-funnels/", label: "Follow-up sequences and CRM for service calls" },
          { href: "/resources/facebook-ads-for-hvac-companies/", label: "Facebook ads for HVAC companies" },
        ],
      },
      {
        "heading": "Exclusive vs shared contractor leads: what to check before you pay",
        "paragraphs": [
          "Many lead marketplaces sell the same homeowner request to several contractors. That is why shared leads often turn into a race: whoever calls first or quotes lowest usually wins, and the rest of the companies have paid for nothing.",
          "Whoever you buy from, ask the same questions: Is each lead sold once or several times? How is contact information checked? What happens to a lead that turns out to be invalid? Can leads go straight into your CRM? And how quickly can your team respond? Even a good lead goes cold if nobody calls back quickly.",
          "We explain how leads are sourced and allocated for your service area on the strategy call, before you commit to anything."
        ]
      },
      {
        heading: "Where should contractors get leads? Lead sites, Local Services Ads and your own campaigns compared",
        paragraphs: [
          "Most contractors get leads from a mix of four sources. Each one trades cost, control and speed differently, so the right mix depends on your trade, your service area and how much follow-up your team can handle.",
        ],
        bullets: [
          "Lead marketplaces such as Angi and Thumbtack: quick to start, and you pay for leads or contacts, but the same homeowner often reaches out to several pros, so you compete on speed and price.",
          "Google Local Services Ads: your business shows at the top of Google for local service searches and you pay per lead rather than per click. Eligibility depends on your trade and location, and Google runs background and licence checks before the ads can show.",
          "Your own Meta and Google campaigns: you own the ads, the landing page and the lead data, and the leads come to you only. They need good creative, a clear offer and fast follow-up to pay off.",
          "Referrals and reviews: usually the best leads of all, but slow to grow on their own. Asking every happy customer for a review and a referral feeds every other source.",
        ],
        links: [
          { href: "/services/meta-ads-management/", label: "Meta ads that bring leads to you only" },
          { href: "/resources/speed-to-lead-contractors/", label: "How fast to follow up with every lead" },
          { href: "/resources/facebook-ads-for-roofing-companies/", label: "Facebook ads for roofing companies" },
        ],
      },
      {
        "heading": "What happens after the leads arrive",
        "paragraphs": [
          "Lead generation only pays off if the follow-up is fast and consistent. If your team struggles to contact every lead, pair this service with our sales funnel and CRM work so new leads get an instant text or email, a reminder for your rep, and a follow-up sequence that runs even on busy days."
        ],
        "links": [
          {
            "href": "/services/sales-funnels/",
            "label": "Sales funnels and CRM follow-up"
          },
          {
            "href": "/services/meta-ads-management/",
            "label": "Facebook ads for contractors"
          }
        ]
      }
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
    metaTitle: "Sales Funnel Agency: Funnels, CRM & Follow-Up | Vaishali Media",
    metaDescription:
      "Sales funnel agency for service businesses: landing pages, CRM pipelines and automated email and SMS follow-up that turn leads into booked calls.",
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
        question: "What is a lead generation funnel?",
        answer:
          "A lead generation funnel turns ad clicks into contact details your team can follow up: an ad, a short landing page or instant form, a thank-you step and an instant text or email. It suits service businesses that quote by phone or visit, because the goal is a fast conversation, not an online purchase.",
      },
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
      {
        question: "What is a sales funnel?",
        answer:
          "A sales funnel is the series of steps a prospect goes through from first seeing your offer to buying: the ad or post, the landing page, the form or booking, the sales conversation and the follow-up. Building it on purpose lets you measure where people drop out and fix that step.",
      },
      {
        question: "How do you build a sales funnel from scratch?",
        answer:
          "Start with one offer for one type of customer and one next step, such as a quote request or a booked call. Build a single page with proof and a short form, connect it to a CRM, add instant text or email follow-up, then send traffic and improve one step at a time using the numbers from each stage.",
      },
    ],
    sections: [
      {
        "heading": "What a sales funnel includes",
        "paragraphs": [
          "A sales funnel is the path from the first click to a paying customer. For a service business that usually means a focused landing page, a short form or application, an instant confirmation, a booking step, reminders before the call, and follow-up for everyone who did not book.",
          "Most funnels leak in the gaps between those steps: a form that is too long, a confirmation that never arrives, no reminder before the call, or leads who are never contacted again. We build every step and connect it to your CRM so each lead is tracked from enquiry to sale."
        ],
        "links": [
          {
            "href": "/resources/what-is-a-high-ticket-sales-funnel/",
            "label": "What is a high-ticket sales funnel?"
          }
        ]
      },
      {
        "heading": "Sales funnels for contractors and construction companies",
        "paragraphs": [
          "Contractors rarely need a complicated funnel. They need every enquiry answered fast, a simple way to book an estimate, reminders that cut no-shows, and follow-up for quotes that have not been accepted yet. We set that up around the CRM you already use where possible."
        ],
        "links": [
          {
            "href": "/resources/speed-to-lead-contractors/",
            "label": "Speed-to-lead playbook for contractors"
          },
          {
            "href": "/services/lead-generation/",
            "label": "Lead generation for contractors"
          }
        ]
      },
      {
        heading: "How to build a sales funnel for a service business, step by step",
        paragraphs: [
          "A service business sells time and expertise, so the funnel has one job: turn interest into a booked conversation, then make sure that conversation happens. This is the order we build it in, and the order we suggest if you build one yourself.",
        ],
        bullets: [
          "Pick one offer and one buyer: a specific service for a specific customer, such as kitchen remodels for homeowners in your area, not everything you do.",
          "Choose the next step: a quote request, a phone call or a booked consultation. One clear step converts better than several.",
          "Build one page for that step: the problem you solve, proof from real jobs or clients, what happens after they enquire, and a short form or booking calendar.",
          "Ask only what you need to qualify: service, location, timeline and the best way to reach them.",
          "Connect the form to a CRM so every lead is saved, assigned and tracked from new to won or lost.",
          "Set up instant follow-up: a text or email within a minute, a reminder before any booked call and a sequence for people who do not reply.",
          "Send traffic: ads, your Google Business Profile, email to past customers or referrals.",
          "Measure and fix one step at a time: visits to enquiries, enquiries to conversations, conversations to sales.",
        ],
        links: [
          { href: "/services/lead-generation/", label: "Lead generation for contractors" },
          { href: "/resources/speed-to-lead-contractors/", label: "Fast follow-up for every lead" },
          { href: "/resources/what-is-a-high-ticket-sales-funnel/", label: "High-ticket sales funnels" },
        ],
      },
      {
        heading: "Lead generation funnel or booked call funnel: which does your business need?",
        paragraphs: [
          "Service businesses usually need one of two funnel types. A lead generation funnel collects a name, phone number and a few details, then your team calls back to quote or book a visit. A booked call funnel lets the prospect pick a time on your calendar straight away, after a short application that checks they are a fit.",
          "The right choice depends on how you sell. If every job needs a site visit or a custom quote, a lead generation funnel with fast follow-up is usually simpler. If you sell a consultation, a programme or a larger project that closes on a call, a booked call funnel saves your team from chasing people who were never going to buy.",
        ],
        bullets: [
          "Lead generation funnel: more enquiries, lower friction, needs a team that responds within minutes.",
          "Booked call funnel: fewer but better prepared prospects, reminders to cut no-shows, works well when calls are your main sales step.",
          "Both: every contact lands in your CRM with an owner and a follow-up sequence for people who do not book.",
        ],
        links: [
          { href: "/services/meta-ads-management/", label: "Meta ads that feed your funnel" },
          { href: "/resources/what-is-a-high-ticket-sales-funnel/", label: "How a booked call funnel works" },
          { href: "/resources/sms-email-marketing-consent-by-country/", label: "SMS and email consent for funnel forms" },
        ],
      }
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
    metaTitle: "Meta Ads Management Services | Vaishali Media",
    metaDescription:
      "Meta ads management services for Facebook and Instagram: strategy, creative, testing and scaling from a team that has spent $50M+ on Meta ads.",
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
        question: "What is the Meta Conversions API and do I need it?",
        answer:
          "The Conversions API sends events such as leads and purchases from your server or CRM to Meta, alongside the browser Pixel. It still reports conversions when a browser blocks the Pixel, which gives Meta better data to optimise your ads. For most accounts spending regularly on lead or sales campaigns, we recommend setting it up.",
      },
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
      {
        question: "Do Facebook ads work for contractors?",
        answer:
          "They can, when the targeting is local, the creative shows real projects, the enquiry step is simple and leads are followed up fast. When contractor campaigns fail, the cause is often the offer or slow follow-up rather than the platform itself.",
      },
      {
        question: "Do you run Meta ads for remodeling and painting contractors?",
        answer:
          "Yes. For remodelers we build campaigns around finished projects and longer follow-up, because kitchen and bathroom jobs are planned over weeks or months. For painters we split exterior, interior and commercial work and time exterior campaigns to your local weather. Both use your own job photos and target only your service area.",
      },
    ],
    sections: [
      {
        "heading": "Facebook ads for contractors and home-service companies",
        "paragraphs": [
          "Facebook and Instagram ads can work very well for roofers, HVAC companies, remodelers and painters, because you can reach homeowners in your exact service area before they start comparing quotes on search. They work when four things line up: tight local targeting, creative that shows real work, an easy way to enquire, and a team that responds fast.",
          "For most home-service companies we start with Meta lead form ads or a short landing page, targeted by radius or zip code around the areas you serve. Creative leads with before-and-after work, a clear offer and a reason to act now. Budgets are planned around your seasons, such as storm and hail season for roofers or peak summer and winter for HVAC, so spend rises when demand does."
        ],
        "bullets": [
          "Roofing: storm-response and inspection offers, with service-area targeting.",
          "HVAC: seasonal tune-up and replacement campaigns timed to the weather.",
          "Remodeling: project showcases for kitchens, baths and additions, aimed at homeowners planning work.",
          "Painting: before-and-after creative and seasonal exterior campaigns."
        ],
        "links": [
          {
            "href": "/resources/meta-ads-creative-fatigue/",
            "label": "Why Meta ads stop working (creative fatigue)"
          },
          {
            "href": "/resources/facebook-ads-for-roofing-companies/",
            "label": "Facebook ads for roofing companies"
          },
          {
            "href": "/resources/facebook-ads-for-hvac-companies/",
            "label": "Facebook ads for HVAC companies"
          },
          {
            "href": "/resources/speed-to-lead-contractors/",
            "label": "Speed to lead for contractors"
          }
        ]
      },
      {
        heading: "Instant forms or a landing page: how should Meta ads capture leads?",
        paragraphs: [
          "Meta lets people send their details in two main ways. Instant forms open inside Facebook or Instagram and fill in the name, email and phone number from the person's profile, so they are quick to complete. A landing page takes people to your own website, where you control the whole message and can ask more questions before they book.",
          "Neither is better for everyone. We choose based on how much qualifying your sales team needs and how fast they can respond, and we often test both against each other with the same creative.",
        ],
        bullets: [
          "Instant forms: more leads at a lower cost per lead, but more of them need checking, so fast follow-up matters. Meta's higher intent form type adds a review step that can cut accidental submissions.",
          "Landing page: fewer, better qualified leads, room for reviews and photos of your work, and tracking you own. Needs a page that loads fast on mobile.",
          "Either way: every lead goes straight into your CRM with an instant text or email, so nobody waits for a call back.",
        ],
        links: [
          { href: "/services/sales-funnels/", label: "Landing pages and CRM follow-up" },
          { href: "/services/ad-creative/", label: "Ad creative for lead ads" },
          { href: "/resources/what-is-a-high-ticket-sales-funnel/", label: "How an application funnel qualifies leads" },
        ],
      },
      {
        heading: "Meta ads for remodeling and painting contractors",
        paragraphs: [
          "Remodeling and painting jobs sell on what the finished room or house looks like, so Meta's visual feeds suit them well. The two trades still need different campaigns.",
          "Kitchen and bathroom remodels are large, planned projects. Homeowners often save ideas for months before they ask for quotes, so we run ads that show your finished projects, walkthroughs of real jobs and the steps of your process, and we keep retargeting people who watched or visited. The lead form asks about the project type, the timeline and the property, so your estimator knows which calls to take first.",
          "Painting is faster to decide and more seasonal. Exterior work depends on the weather in your area, while interior and cabinet painting can run all year. Before and after clips, colour reveals and a simple estimate offer tend to suit painting, and separate campaigns for exterior, interior and commercial repaints keep the budget on the work you want most.",
        ],
        bullets: [
          "Target only the zip codes your crews cover, and exclude areas you do not serve.",
          "Use your own job photos and videos, never stock images of someone else's work.",
          "Ask for project type and timeline in the form so small jobs do not crowd out large ones.",
          "Follow up within minutes: remodeling and painting leads usually request several quotes.",
        ],
        links: [
          { href: "/services/ad-creative/", label: "Before and after ad creative" },
          { href: "/services/lead-generation/", label: "Lead generation for contractors" },
          { href: "/resources/speed-to-lead-contractors/", label: "Speed to lead for contractors" },
        ],
      },
      {
        "heading": "What does Meta ads management cost?",
        "paragraphs": [
          "There are always two separate costs. Ad spend is what you pay Meta for the ads to run. The management fee pays for strategy, campaign setup, testing, optimisation and reporting, and creative production may be included or priced separately depending on scope.",
          "We do not publish a one-size price because the right setup depends on your offer, the markets you target and how much creative you need. Choose your monthly budget range in the enquiry form and we will tell you on the strategy call what is realistic at that level, and whether managed ads make sense for you yet."
        ]
      }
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
    metaTitle: "Facebook Ad Creative Agency: Video & Static Ads | Vaishali Media",
    metaDescription:
      "Facebook and Instagram ad creative agency: scroll-stopping video, UGC-style and static ads built for testing, with fast turnaround and fresh angles.",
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
        question: "How can I see what Facebook ads my competitors are running?",
        answer:
          "Use the Meta Ad Library. It is free and shows the active ads of any Facebook or Instagram page, with the images, videos and copy they are running. Look for ads that have stayed live for weeks, because advertisers usually keep spending on ads that work, then test your own angle rather than copying them.",
      },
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
      {
        question: "What sizes do Facebook and Instagram ad creatives need?",
        answer:
          "Plan for vertical 9:16 for Reels and Stories and 4:5 or 1:1 for feed placements, at 1080 pixels wide. We deliver each ad in the formats your placements need so nothing is cropped awkwardly.",
      },
      {
        question: "What are UGC ads?",
        answer:
          "UGC ads are ads made to look like user-generated content: short, phone-filmed videos of a customer or team member talking naturally about a product or service. They often feel more trustworthy than polished ads. If you use real customers, get their written permission, and never present paid actors as genuine customers.",
      },
    ],
    sections: [
      {
        "heading": "Facebook ad creative best practices we build into every ad",
        "paragraphs": [
          "Creative is the biggest lever in paid social, because Meta’s delivery system uses the ad itself to decide who sees it. Every ad we produce is built to a few rules that hold up across industries."
        ],
        "bullets": [
          "Hook in the first seconds: the opening frame and line decide whether anyone keeps watching.",
          "Made for sound off: captions and on-screen text carry the message without audio.",
          "Vertical first: 9:16 for Reels and Stories and 4:5 or 1:1 for feeds, so the ad fills the screen.",
          "One message and one action per ad, so the viewer knows exactly what to do next.",
          "Several angles per offer, so you can test which reason to buy works best."
        ],
        "links": [
          {
            "href": "/resources/meta-ads-creative-fatigue/",
            "label": "How to spot creative fatigue"
          }
        ]
      },
      {
        heading: "Facebook ad creative examples and ideas for service businesses",
        paragraphs: [
          "Most strong ads for service businesses fall into a handful of formats. These are the ones we test first, because each one answers a question the buyer already has. They are examples of formats, not client results.",
        ],
        bullets: [
          "Before and after: the finished job next to the starting point, with one line on what changed.",
          "Owner to camera: the founder or a lead tech explains in 20 to 30 seconds who the service is for and what happens next.",
          "Customer review: a real review shown on screen or read aloud, with the customer's permission.",
          "Process walkthrough: a short timelapse or step by step clip of the job, so the buyer knows what to expect.",
          "Common question or myth: one question buyers ask on every call, answered plainly.",
          "Seasonal reminder: a timely prompt, such as a tune-up before summer or a roof check after storm season, with a clear offer.",
        ],
        links: [
          { href: "/services/meta-ads-management/", label: "How we test creative in Meta ads" },
          { href: "/resources/meta-ads-creative-fatigue/", label: "When to replace a winning ad" },
          { href: "/resources/facebook-ads-for-roofing-companies/", label: "Roofing ad examples" },
          { href: "/resources/facebook-ads-for-hvac-companies/", label: "HVAC ad examples" },
          { href: "/services/sales-funnels/", label: "Landing pages that match the ad" },
        ],
      },
      {
        heading: "UGC ads for service businesses: what they are and what works",
        paragraphs: [
          "UGC ads, short for user-generated content, are ads that look and sound like a real customer or team member filmed them on a phone. They tend to blend into the Facebook and Instagram feed better than polished brand ads, which is why many advertisers test them alongside studio creative.",
          "For a service business, the most believable UGC usually comes from your own people and customers, with their permission:",
        ],
        bullets: [
          "A customer explaining the problem they had and how it was solved, in their own words.",
          "A technician or owner walking through a real job on site.",
          "A short reaction from a customer on the day the work is finished.",
          "A team member answering one common question in under 30 seconds.",
        ],
        links: [
          { href: "/services/meta-ads-management/", label: "Running UGC ads on Meta" },
          { href: "/resources/meta-ads-creative-fatigue/", label: "Keeping creative fresh" },
          { href: "/resources/facebook-ads-for-hvac-companies/", label: "HVAC ad examples" },
        ],
      },
      {
        "heading": "Why ads need fresh creative on a schedule",
        "paragraphs": [
          "Even a winning ad wears out as the same people see it again and again. Results slip, costs climb, and it is easy to blame targeting or budget instead. A steady pipeline of new hooks, angles and formats keeps performance stable, which is why we plan creative in rounds rather than one-off batches."
        ],
        "links": [
          {
            "href": "/services/meta-ads-management/",
            "label": "Meta ads management"
          }
        ]
      }
    ],
    related: ["meta-ads-management", "sales-funnels"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
