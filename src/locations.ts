/**
 * Country pages (/locations/<slug>/).
 *
 * Content rules (to stay clear of Google's doorway / scaled-content policies):
 * - Every country page must say something that is only true for that market
 *   (currency, laws, language, time zones, ad rules). No find-and-replace copy.
 * - Never claim a local office, local clients or local results unless the
 *   team has confirmed it. Put real local proof in `proof` once it exists.
 * - US city pages live in src/cities.ts and render at
 *   /locations/united-states/<city>/. Each needs genuinely local substance
 *   (state licensing body, state marketing laws, local demand drivers).
 *   Cities in other countries stay listed on their country page only until
 *   there is real local content for them.
 */

export type City = {
  slug: string;
  name: string;
  /** Flip to true only once `body` holds genuinely local content. */
  publish?: boolean;
  body?: string[];
};

export type Country = {
  slug: string;
  /** ISO 3166-1 alpha-2, used in schema.org areaServed */
  code: string;
  name: string;
  /** Page language. "de" pages are written in German. */
  lang: "en" | "de";
  primary?: boolean;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  facts: { label: string; value: string }[];
  /** How each service adapts to this market (keyed by service slug) */
  services: { slug: string; title: string; body: string }[];
  compliance: { title: string; body: string }[];
  regionsHeading: string;
  regions: { name: string; cities: City[] }[];
  proof?: string;
  faqs: { question: string; answer: string }[];
  ui: {
    breadcrumbLocations: string;
    marketFacts: string;
    servicesHeading: string;
    complianceHeading: string;
    faqHeading: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
    learnMore: string;
  };
};

const EN_UI = (country: string): Country["ui"] => ({
  breadcrumbLocations: "Locations",
  marketFacts: `${country} at a glance`,
  servicesHeading: `How we run each service for ${country}`,
  complianceHeading: "Rules we build around",
  faqHeading: "Frequently asked questions",
  ctaHeading: `Growing a business in ${country}?`,
  ctaBody:
    "Tell us your market, your offer and your goals. We'll tell you honestly which part of the ecosystem fits, and what it would take.",
  ctaButton: "Find My Solution",
  learnMore: "Learn more",
});

const city = (name: string): City => ({
  name,
  slug: name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, ""),
});

export const countries: Country[] = [
  {
    slug: "united-states",
    code: "US",
    name: "United States",
    lang: "en",
    primary: true,
    metaTitle: "Meta Ads & Lead Generation Agency in the USA | Vaishali Media",
    metaDescription:
      "Lead generation, sales funnels, Facebook and Instagram ads and ad creative for US businesses, built around TCPA, CAN-SPAM and state privacy laws.",
    eyebrow: "United States",
    h1: "Meta Ads, Lead Generation And Funnels Across The United States",
    intro: [
      "The United States is our home market. Every brand in the Vaishali Media ecosystem (Contractor Leads, Million Dollar Funnels, Scale With Ads and Million Dollar Media) was built first for American businesses, and the team behind it has spent over $50M on Meta ads.",
      "Selling across the US means working with very different regions, time zones and consumer rules. A roofing company in Texas, a coach in California and an agency in New York need different offers and messaging, but they all need the same system underneath: a steady flow of prospects, creative that gets attention, ads that scale and a funnel that turns clicks into booked calls.",
    ],
    facts: [
      { label: "Currency", value: "US dollar (USD)" },
      { label: "Time zones", value: "Eastern, Central, Mountain and Pacific (plus Alaska and Hawaii)" },
      { label: "Key marketing laws", value: "TCPA, CAN-SPAM, state privacy laws such as California's CCPA/CPRA" },
      { label: "Main platforms", value: "Facebook, Instagram, Google, YouTube" },
    ],
    services: [
      {
        slug: "lead-generation",
        title: "Contractor lead generation by state and service area",
        body: "Contractor Leads targets home-service businesses by trade and service area, so a contractor licensed in one state isn't sent prospects in another.",
      },
      {
        slug: "sales-funnels",
        title: "Funnels with compliant SMS and email follow-up",
        body: "Automated follow-up is built with consent capture for texts and calls, and unsubscribe handling for email, so speed-to-lead doesn't create legal risk.",
      },
      {
        slug: "meta-ads-management",
        title: "Meta ads across regions and time zones",
        body: "Campaigns are structured so budgets, schedules and messaging can differ by region instead of treating the whole country as one audience.",
      },
      {
        slug: "ad-creative",
        title: "Creative for American audiences",
        body: "Hooks and offers are written for how US buyers talk and decide, and tested across Facebook, Instagram and Reels placements.",
      },
    ],
    compliance: [
      {
        title: "TCPA (calls and texts)",
        body: "Marketing texts and automated calls need the right consent. We capture it in the funnel before any SMS sequence runs.",
      },
      {
        title: "CAN-SPAM (email)",
        body: "Every marketing email includes a clear sender, a physical address and a working unsubscribe link.",
      },
      {
        title: "State privacy laws",
        body: "California's CCPA/CPRA and similar state laws affect how lead data is collected and used. Forms and tracking are set up with this in mind.",
      },
    ],
    regionsHeading: "States and cities we work with",
    regions: [
      { name: "Northeast", cities: ["New York City", "Boston", "Philadelphia", "Newark"].map(city) },
      { name: "Southeast", cities: ["Miami", "Atlanta", "Charlotte", "Tampa", "Orlando"].map(city) },
      { name: "Texas", cities: ["Houston", "Dallas", "Austin", "San Antonio"].map(city) },
      { name: "Midwest", cities: ["Chicago", "Detroit", "Minneapolis", "Columbus"].map(city) },
      { name: "West", cities: ["Los Angeles", "San Diego", "San Francisco", "Seattle", "Phoenix", "Denver", "Las Vegas"].map(city) },
    ],
    faqs: [
      {
        question: "Do you work with businesses in every US state?",
        answer:
          "Yes. Our services are delivered remotely, so location within the US isn't a barrier. For lead generation we target the specific service areas you cover.",
      },
      {
        question: "Can you run different campaigns for different states?",
        answer:
          "Yes. Campaigns can be split by state, region or city so budgets, offers and messaging match each market.",
      },
      {
        question: "Is SMS follow-up legal for my leads?",
        answer:
          "It can be, with the right consent. We build consent capture into the funnel before any text sequence runs. For legal advice on your specific situation, check with your own counsel.",
      },
    ],
    ui: EN_UI("the United States"),
  },
  {
    slug: "united-kingdom",
    code: "GB",
    name: "United Kingdom",
    lang: "en",
    metaTitle: "Lead Generation & Meta Ads Agency in the UK | Vaishali Media",
    metaDescription:
      "Facebook and Instagram ads, sales funnels, lead generation and ad creative for UK businesses, set up around UK GDPR, PECR and the CAP Code.",
    eyebrow: "United Kingdom",
    h1: "Lead Generation And Meta Ads For UK Businesses",
    intro: [
      "UK buyers respond to different language, proof and offers than American ones. Hype that works in a US ad can read as untrustworthy in Britain, and UK rules on consent and advertising claims are stricter.",
      "We help UK businesses build the same connected growth system we run in the US (creative, Meta ads, funnels and lead flow), adapted for British audiences, pricing in pounds and UK marketing rules.",
    ],
    facts: [
      { label: "Currency", value: "Pound sterling (GBP)" },
      { label: "Time zone", value: "GMT / BST, five hours ahead of US Eastern time" },
      { label: "Key marketing laws", value: "UK GDPR, Data Protection Act 2018, PECR" },
      { label: "Ad standards", value: "CAP Code, enforced by the Advertising Standards Authority (ASA)" },
    ],
    services: [
      {
        slug: "meta-ads-management",
        title: "Meta ads written for British audiences",
        body: "Campaigns use UK spelling, pricing in pounds and claims that hold up under the CAP Code, so ads aren't rejected or reported.",
      },
      {
        slug: "sales-funnels",
        title: "Funnels with UK-compliant consent",
        body: "Email and SMS follow-up is built on clear opt-in, as PECR requires for electronic marketing to individuals.",
      },
      {
        slug: "ad-creative",
        title: "Creative that earns trust",
        body: "Hooks and scripts lean on proof and clarity rather than hype, which tends to suit UK buyers better.",
      },
      {
        slug: "lead-generation",
        title: "Lead generation",
        body: "Our Contractor Leads data focuses on the US market. For UK lead flow, we usually build it through Meta ads and funnels instead. Ask us what fits your trade.",
      },
    ],
    compliance: [
      {
        title: "UK GDPR and the Data Protection Act 2018",
        body: "Lead forms collect only what's needed, with a clear privacy notice and a lawful basis for processing.",
      },
      {
        title: "PECR",
        body: "Marketing emails and texts to individuals generally need prior consent. Funnels are set up to capture and record it.",
      },
      {
        title: "CAP Code and the ASA",
        body: "Advertising claims must be honest and provable. We write ads that can be backed up, especially around results and earnings.",
      },
    ],
    regionsHeading: "Regions and cities across the UK",
    regions: [
      { name: "England", cities: ["London", "Manchester", "Birmingham", "Leeds", "Liverpool", "Bristol"].map(city) },
      { name: "Scotland", cities: ["Glasgow", "Edinburgh"].map(city) },
      { name: "Wales", cities: ["Cardiff"].map(city) },
      { name: "Northern Ireland", cities: ["Belfast"].map(city) },
    ],
    faqs: [
      {
        question: "Do you work with UK businesses even though you're US-based?",
        answer:
          "Yes. All of our services are delivered remotely. We adapt messaging, pricing and compliance to the UK market rather than reusing US campaigns.",
      },
      {
        question: "How do you handle the time difference?",
        answer:
          "UK mornings overlap with the start of the US working day, and campaigns run on UK time regardless of where the team is.",
      },
      {
        question: "Can you run ads in pounds?",
        answer: "Yes. Ad accounts, offers and landing pages can all use GBP pricing.",
      },
    ],
    ui: EN_UI("the UK"),
  },
  {
    slug: "australia",
    code: "AU",
    name: "Australia",
    lang: "en",
    metaTitle: "Meta Ads Agency in Australia: Leads & Funnels | Vaishali Media",
    metaDescription:
      "Facebook and Instagram ads, sales funnels and ad creative for Australian businesses, built around the Spam Act, Privacy Act and Australian Consumer Law.",
    eyebrow: "Australia",
    h1: "Meta Ads And Lead Generation For Australian Businesses",
    intro: [
      "Australian buyers are quick to spot over-the-top marketing, and Australian Consumer Law takes misleading claims seriously. What works is clear offers, real proof and fast follow-up.",
      "We build connected growth systems for Australian businesses (creative, Meta ads and funnels), with pricing in Australian dollars, Australian spelling and the Spam Act's consent rules built in from day one.",
    ],
    facts: [
      { label: "Currency", value: "Australian dollar (AUD)" },
      { label: "Time zones", value: "AEST/AEDT, ACST/ACDT and AWST" },
      { label: "Key marketing laws", value: "Spam Act 2003, Privacy Act 1988, Do Not Call Register Act 2006" },
      { label: "Consumer protection", value: "Australian Consumer Law, enforced by the ACCC" },
    ],
    services: [
      {
        slug: "meta-ads-management",
        title: "Meta ads on Australian time",
        body: "Campaigns are scheduled and reported on Australian time zones, with budgets set in AUD.",
      },
      {
        slug: "sales-funnels",
        title: "Funnels with Spam Act-compliant follow-up",
        body: "Commercial emails and texts need consent, clear identification and a working unsubscribe. Funnels handle all three automatically.",
      },
      {
        slug: "ad-creative",
        title: "Creative that sounds local",
        body: "Scripts use Australian spelling and plain, direct language that suits local audiences.",
      },
      {
        slug: "lead-generation",
        title: "Lead generation",
        body: "Our Contractor Leads data is US-focused. For Australian lead flow we typically use Meta ads and funnels. Ask us what fits your industry.",
      },
    ],
    compliance: [
      {
        title: "Spam Act 2003",
        body: "Marketing emails and SMS need consent, must identify the sender and must include a way to unsubscribe.",
      },
      {
        title: "Privacy Act 1988",
        body: "Personal information collected through lead forms is handled under a clear privacy policy.",
      },
      {
        title: "Australian Consumer Law",
        body: "Ads and landing pages avoid misleading claims about results, prices or guarantees.",
      },
    ],
    regionsHeading: "States and cities across Australia",
    regions: [
      { name: "New South Wales", cities: ["Sydney", "Newcastle"].map(city) },
      { name: "Victoria", cities: ["Melbourne"].map(city) },
      { name: "Queensland", cities: ["Brisbane", "Gold Coast"].map(city) },
      { name: "Western Australia", cities: ["Perth"].map(city) },
      { name: "South Australia", cities: ["Adelaide"].map(city) },
      { name: "Australian Capital Territory", cities: ["Canberra"].map(city) },
    ],
    faqs: [
      {
        question: "Can you manage campaigns despite the time difference?",
        answer:
          "Yes. Campaigns run on Australian time, and ad accounts are managed continuously, so the time difference doesn't affect delivery.",
      },
      {
        question: "Do you work with businesses outside Sydney and Melbourne?",
        answer:
          "Yes. Our services are remote, so we can work with businesses anywhere in Australia, and target ads by state, city or radius.",
      },
    ],
    ui: EN_UI("Australia"),
  },
  {
    slug: "canada",
    code: "CA",
    name: "Canada",
    lang: "en",
    metaTitle: "Lead Generation & Meta Ads Agency in Canada | Vaishali Media",
    metaDescription:
      "Facebook and Instagram ads, sales funnels and ad creative for Canadian businesses, built for CASL consent, PIPEDA and Quebec's French-language rules.",
    eyebrow: "Canada",
    h1: "Lead Generation And Meta Ads For Canadian Businesses",
    intro: [
      "Canada shares time zones and a lot of media with the US, but its marketing rules are very different. Canada's anti-spam law (CASL) is one of the strictest in the world, and Quebec has its own language and privacy requirements.",
      "We build connected growth systems for Canadian businesses (creative, Meta ads and funnels), with CAD pricing, CASL-ready consent and French-language creative where your market needs it.",
    ],
    facts: [
      { label: "Currency", value: "Canadian dollar (CAD)" },
      { label: "Time zones", value: "Pacific to Newfoundland, largely overlapping US time zones" },
      { label: "Key marketing laws", value: "CASL, PIPEDA, Quebec's Law 25" },
      { label: "Languages", value: "English and French (French required for many Quebec communications)" },
    ],
    services: [
      {
        slug: "sales-funnels",
        title: "CASL-ready funnels",
        body: "CASL requires consent before sending commercial electronic messages, with sender identification and an unsubscribe in every message. Funnels capture and record consent before any sequence starts.",
      },
      {
        slug: "meta-ads-management",
        title: "Meta ads by province",
        body: "Campaigns can be split by province so English and French audiences each get the right message and offer.",
      },
      {
        slug: "ad-creative",
        title: "English and French creative",
        body: "For Quebec audiences, creative and landing pages can be produced in French as well as English.",
      },
      {
        slug: "lead-generation",
        title: "Lead generation",
        body: "Our Contractor Leads data is US-focused. For Canadian lead flow we usually use Meta ads and funnels. Ask us what fits your trade.",
      },
    ],
    compliance: [
      {
        title: "CASL (Canada's anti-spam legislation)",
        body: "Commercial emails and texts need express or implied consent, clear sender details and a working unsubscribe.",
      },
      {
        title: "PIPEDA",
        body: "Personal information collected through lead forms is gathered with consent and used only for the stated purpose.",
      },
      {
        title: "Quebec Law 25 and French-language rules",
        body: "Businesses marketing in Quebec face extra privacy obligations and French-language requirements. We plan creative and forms around them.",
      },
    ],
    regionsHeading: "Provinces and cities across Canada",
    regions: [
      { name: "Ontario", cities: ["Toronto", "Ottawa", "Mississauga", "Hamilton"].map(city) },
      { name: "Quebec", cities: ["Montreal", "Quebec City"].map(city) },
      { name: "British Columbia", cities: ["Vancouver", "Surrey"].map(city) },
      { name: "Alberta", cities: ["Calgary", "Edmonton"].map(city) },
      { name: "Manitoba", cities: ["Winnipeg"].map(city) },
    ],
    faqs: [
      {
        question: "Can you produce French-language ads for Quebec?",
        answer: "Yes. Creative and landing pages can be produced in French for Quebec audiences.",
      },
      {
        question: "How is CASL different from US email rules?",
        answer:
          "US rules generally let you email until someone opts out. CASL generally requires consent before you send. Your funnel needs to capture that consent, and we build it in.",
      },
    ],
    ui: EN_UI("Canada"),
  },
  {
    slug: "deutschland",
    code: "DE",
    name: "Deutschland",
    lang: "de",
    metaTitle: "Marketing-Agentur für Meta Ads & Funnels | Vaishali Media",
    metaDescription:
      "Facebook- und Instagram-Werbung, Sales Funnels und Werbe-Creatives für Unternehmen in Deutschland, DSGVO-konform mit Double-Opt-in und Impressum.",
    eyebrow: "Deutschland",
    h1: "Meta Ads, Leads Und Sales Funnels Für Unternehmen In Deutschland",
    intro: [
      "Deutsche Kundinnen und Kunden erwarten Klarheit, Belege und Seriosität. Übertriebene Versprechen schaden mehr, als sie nützen, und die rechtlichen Anforderungen an Datenschutz und E-Mail-Marketing sind streng.",
      "Wir bauen für Unternehmen in Deutschland dasselbe vernetzte Wachstumssystem wie in den USA: Creatives, Meta-Werbung, Funnels und Lead-Generierung, angepasst an den deutschen Markt, mit Preisen in Euro, deutschsprachigen Anzeigen und DSGVO-konformen Prozessen.",
    ],
    facts: [
      { label: "Währung", value: "Euro (EUR)" },
      { label: "Zeitzone", value: "MEZ / MESZ, sechs Stunden vor der US-Ostküste" },
      { label: "Wichtige Gesetze", value: "DSGVO, BDSG, TDDDG, UWG" },
      { label: "Pflichtangaben", value: "Impressum nach § 5 DDG auf jeder geschäftlichen Website" },
    ],
    services: [
      {
        slug: "meta-ads-management",
        title: "Meta-Werbung auf Deutsch",
        body: "Kampagnen mit deutschsprachigen Anzeigen, Preisen in Euro und Aussagen, die belegbar sind.",
      },
      {
        slug: "sales-funnels",
        title: "DSGVO-konforme Funnels",
        body: "Landingpages mit Impressum und Datenschutzerklärung, Cookie-Einwilligung und Double-Opt-in für E-Mail-Marketing.",
      },
      {
        slug: "ad-creative",
        title: "Creatives für den deutschen Markt",
        body: "Hooks und Skripte, die auf Klarheit und Nachweise setzen statt auf Übertreibung.",
      },
      {
        slug: "lead-generation",
        title: "Lead-Generierung",
        body: "Unsere Contractor-Leads-Daten sind auf die USA ausgerichtet. In Deutschland gewinnen wir Leads in der Regel über Meta-Werbung und Funnels.",
      },
    ],
    compliance: [
      {
        title: "DSGVO und BDSG",
        body: "Formulare erheben nur notwendige Daten, mit klarer Datenschutzerklärung und Rechtsgrundlage für die Verarbeitung.",
      },
      {
        title: "TDDDG (Cookies und Tracking)",
        body: "Nicht notwendige Cookies und Tracking-Pixel werden erst nach Einwilligung geladen.",
      },
      {
        title: "UWG und Double-Opt-in",
        body: "Werbe-E-Mails setzen eine nachweisbare Einwilligung voraus. Deshalb arbeiten unsere Funnels mit Double-Opt-in.",
      },
    ],
    regionsHeading: "Regionen und Städte in Deutschland",
    regions: [
      { name: "Berlin & Brandenburg", cities: ["Berlin", "Potsdam"].map(city) },
      { name: "Bayern", cities: ["München", "Nürnberg"].map(city) },
      { name: "Nordrhein-Westfalen", cities: ["Köln", "Düsseldorf", "Dortmund", "Essen"].map(city) },
      { name: "Hamburg & Norddeutschland", cities: ["Hamburg", "Bremen", "Hannover"].map(city) },
      { name: "Hessen & Baden-Württemberg", cities: ["Frankfurt am Main", "Stuttgart"].map(city) },
    ],
    proof:
      "Zu unseren Kunden zählt bereits eine Social-Media-Marketing-Agentur aus Deutschland. Ihr Erfahrungsbericht ist auf unserer Startseite zu sehen.",
    faqs: [
      {
        question: "Arbeiten Sie mit Unternehmen in Deutschland?",
        answer:
          "Ja. Alle Leistungen werden remote erbracht. Anzeigen, Landingpages und Abläufe passen wir an den deutschen Markt und das deutsche Recht an.",
      },
      {
        question: "Sind die Funnels DSGVO-konform?",
        answer:
          "Wir bauen Funnels mit Einwilligungsabfrage, Double-Opt-in, Impressum und Datenschutzerklärung. Für eine rechtsverbindliche Prüfung Ihres konkreten Falls empfehlen wir Ihre eigene Rechtsberatung.",
      },
      {
        question: "Gibt es die Anzeigen auf Deutsch?",
        answer: "Ja. Creatives, Anzeigentexte und Landingpages können vollständig auf Deutsch erstellt werden.",
      },
    ],
    ui: {
      breadcrumbLocations: "Standorte",
      marketFacts: "Deutschland im Überblick",
      servicesHeading: "So setzen wir unsere Leistungen in Deutschland um",
      complianceHeading: "Rechtliche Rahmenbedingungen",
      faqHeading: "Häufige Fragen",
      ctaHeading: "Sie möchten Ihr Unternehmen in Deutschland wachsen lassen?",
      ctaBody:
        "Erzählen Sie uns von Ihrem Markt, Ihrem Angebot und Ihren Zielen. Wir sagen Ihnen ehrlich, welcher Teil unseres Ökosystems passt.",
      ctaButton: "Lösung finden",
      learnMore: "Mehr erfahren (Englisch)",
    },
  },
  {
    slug: "united-arab-emirates",
    code: "AE",
    name: "United Arab Emirates",
    lang: "en",
    metaTitle: "Meta Ads Agency in Dubai & the UAE | Vaishali Media",
    metaDescription:
      "Facebook and Instagram ads, sales funnels and bilingual Arabic and English ad creative for businesses in Dubai, Abu Dhabi and across the UAE.",
    eyebrow: "UAE · Dubai",
    h1: "Meta Ads And Lead Generation For Businesses In Dubai And The UAE",
    intro: [
      "The UAE is one of the most competitive advertising markets in the world, with a highly international, mobile-first audience. Most campaigns need to work in both English and Arabic, and buyers expect a premium look and fast responses.",
      "We build connected growth systems for UAE businesses (creative, Meta ads and funnels), with bilingual creative, AED pricing and follow-up that runs on Gulf time.",
    ],
    facts: [
      { label: "Currency", value: "UAE dirham (AED)" },
      { label: "Time zone", value: "Gulf Standard Time (UTC+4), no daylight saving" },
      { label: "Working week", value: "Monday to Friday for most businesses since 2022" },
      { label: "Key data law", value: "Federal Decree-Law No. 45 of 2021 (PDPL)" },
    ],
    services: [
      {
        slug: "ad-creative",
        title: "Bilingual Arabic and English creative",
        body: "Ads can be produced in English and Arabic, so you can reach both Emirati and expatriate audiences.",
      },
      {
        slug: "meta-ads-management",
        title: "Meta ads by emirate",
        body: "Campaigns can target Dubai, Abu Dhabi, Sharjah and other emirates separately, scheduled on Gulf time.",
      },
      {
        slug: "sales-funnels",
        title: "Funnels built for fast follow-up",
        body: "Mobile-first landing pages and instant follow-up, including WhatsApp-style messaging flows where appropriate.",
      },
      {
        slug: "lead-generation",
        title: "Lead generation",
        body: "Our Contractor Leads data is US-focused. In the UAE we usually generate leads through Meta ads and funnels.",
      },
    ],
    compliance: [
      {
        title: "Personal Data Protection Law (PDPL)",
        body: "Lead data is collected with consent and a clear privacy notice, in line with the UAE's federal data protection law.",
      },
      {
        title: "Content and cultural standards",
        body: "Creative is reviewed for UAE content standards and cultural expectations before it runs.",
      },
      {
        title: "Free zone vs mainland",
        body: "Some sectors and free zones have their own advertising rules. Tell us how your business is licensed and we'll plan around it.",
      },
    ],
    regionsHeading: "Emirates and cities we work with",
    regions: [
      { name: "Dubai", cities: [city("Dubai")] },
      { name: "Abu Dhabi", cities: ["Abu Dhabi", "Al Ain"].map(city) },
      { name: "Northern Emirates", cities: ["Sharjah", "Ajman", "Ras Al Khaimah"].map(city) },
    ],
    faqs: [
      {
        question: "Can you create ads in Arabic?",
        answer: "Yes. Creative and landing pages can be produced in English, Arabic or both.",
      },
      {
        question: "Do you work with businesses outside Dubai?",
        answer: "Yes. We work remotely and can target any emirate, or the whole UAE, with your campaigns.",
      },
    ],
    ui: EN_UI("the UAE"),
  },
];

export const getCountry = (slug: string) => countries.find((c) => c.slug === slug);

/** Only cities that have real, local content are published as their own page. */
export const publishedCities = countries.flatMap((c) =>
  c.regions.flatMap((r) =>
    r.cities.filter((ct) => ct.publish && ct.body?.length).map((ct) => ({ country: c, region: r, city: ct })),
  ),
);
