/**
 * City landing pages (/locations/united-states/<city>/ or similar).
 *
 * Content rules (doorway-page and false-claim safeguards):
 * - Every city carries facts that are only true for that city or state:
 *   licensing body, state telemarketing and privacy rules, climate and
 *   housing drivers. No shared sentences between cities.
 * - Never claim an office, staff, clients, case studies or results in a
 *   city. Describe what each service does for businesses there.
 * - No invented statistics, prices, populations or percentages.
 * - Compliance notes are general information, not legal advice.
 */

export type CityPage = {
  slug: string;
  city: string;
  state: string;
  stateCode: string;
  timeZone: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  market: { title: string; body: string }[];
  licensing: { title: string; body: string };
  compliance: { title: string; body: string }[];
  services: { slug: string; body: string }[];
  areas: string[];
  faqs: { question: string; answer: string }[];
};

export const cities: CityPage[] = [
  {
    slug: "new-york-city",
    city: "New York City",
    state: "New York",
    stateCode: "NY",
    timeZone: "Eastern Time (ET)",
    metaTitle: "Contractor Marketing in New York City | Vaishali Media",
    metaDescription:
      "Lead generation, Meta ads, funnels and ad creative for NYC contractors, built around DCWP licensing, co-op board rules and New York's Do Not Call law.",
    h1: "Contractor Marketing And Lead Generation In New York City",
    intro: [
      "Selling home improvement work in New York City is unlike selling it anywhere else in the country. Many homeowners live in co-ops and condos where a board, a managing agent and an alteration agreement stand between the first phone call and the first day on site. Brownstone owners in Brooklyn and single-family owners in Queens and Staten Island have different problems, budgets and timelines again.",
      "Vaishali Media works with contractors and home-service companies that sell into the five boroughs. We source and verify prospects, run Facebook and Instagram campaigns aimed at the neighborhoods you actually serve, and build follow-up that keeps a slow-moving board approval from turning into a lost job. Every campaign is planned around DCWP licensing and New York's own telemarketing rules from day one.",
    ],
    market: [
      {
        title: "Old buildings, constant repair",
        body: "A large share of the city's housing is prewar: brick rowhouses, walk-ups and steam-heated apartment buildings. That stock keeps masons, roofers, plumbers and boiler technicians busy year round, and it rewards contractors who can explain older systems clearly in their ads.",
      },
      {
        title: "Local Law 97 and electrification",
        body: "Local Law 97 sets carbon limits for most large buildings, with the first compliance period starting in 2024. Owners and boards are weighing heat pumps, window replacements, insulation and controls, which creates demand for contractors who can speak to building managers, not only homeowners.",
      },
      {
        title: "Cold winters, humid summers",
        body: "Heating failures in January and air conditioning installs in late spring create two sharp demand peaks. Facade work under Local Law 11 inspections adds steady commercial demand for masonry and waterproofing crews across Manhattan and the outer boroughs.",
      },
    ],
    licensing: {
      title: "DCWP and Department of Buildings licensing",
      body: "New York State has no statewide general contractor license, but New York City does regulate home improvement work. The Department of Consumer and Worker Protection (DCWP) licenses home improvement contractors and salespeople, while the Department of Buildings licenses trades such as master plumbers and electricians. Boards and managing agents routinely ask for license and insurance proof, so we target and write ads only for the work your licenses cover, and we check with you where your license number needs to appear.",
    },
    compliance: [
      {
        title: "New York Do Not Call and telemarketing law",
        body: "New York keeps its own telemarketing rules under General Business Law section 399-z, which ties into the Do Not Call registry and sets requirements for how sales calls are made and disclosed. Those rules sit on top of the federal TCPA, so we scrub outbound lists and capture written consent before any automated call or text sequence starts.",
      },
      {
        title: "SHIELD Act and lead data security",
        body: "New York's SHIELD Act requires businesses holding New York residents' private information to keep reasonable safeguards in place and to notify people after certain breaches. Lead forms, CRMs and shared spreadsheets all hold that data, so funnels are set up with limited access and only the fields your team needs.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads finds property owners, building managers and co-op boards that match your trade and borough, verifies contact details and scores each record. Your team spends time on prospects who can approve work, not on tenants who cannot sign a contract.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds intake that asks the questions a NYC job depends on: building type, borough, board approval status and access. Automated email and SMS follow-up keeps the conversation warm during the weeks an alteration agreement can take.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads runs Facebook and Instagram campaigns targeted by borough and neighborhood, so a Staten Island roofer is not paying for clicks in Midtown. The team behind it has spent over $50M on Meta ads and brings 12+ years of testing to every account.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media produces AI-powered video and static ads that show the kind of work New Yorkers recognize: brownstone stoops, boiler rooms, tight stairwells and rooftop units. Creative is built to stop the scroll on a subway commute.",
      },
    ],
    areas: [
      "Yonkers",
      "New Rochelle",
      "Mount Vernon",
      "White Plains",
      "Hempstead",
      "Jersey City",
      "Hoboken",
      "Newark",
      "Stamford",
    ],
    faqs: [
      {
        question: "Do you have an office in New York City?",
        answer:
          "No. Vaishali Media delivers every service remotely. Campaigns are built for the boroughs and neighborhoods you serve, and calls are scheduled in Eastern Time.",
      },
      {
        question: "Can you target only co-op and condo buildings?",
        answer:
          "Yes. Lead sourcing and ad audiences can focus on building managers, boards and owners in specific neighborhoods, and the funnel can screen for board approval status before a sales call is booked.",
      },
      {
        question: "Does New York's Do Not Call law apply to texts?",
        answer:
          "Texts to cell phones are generally treated as calls under the federal TCPA, and New York adds its own telemarketing rules. We build consent capture into every funnel, but this is general information, not legal advice, so confirm your setup with your own counsel.",
      },
    ],
  },
  {
    slug: "los-angeles",
    city: "Los Angeles",
    state: "California",
    stateCode: "CA",
    timeZone: "Pacific Time (PT)",
    metaTitle: "Contractor Leads & Meta Ads in Los Angeles | Vaishali Media",
    metaDescription:
      "Verified leads, Meta ads, funnels and ad creative for Los Angeles contractors, with CSLB license rules and CCPA/CPRA privacy built into every campaign.",
    h1: "Lead Generation And Meta Ads For Los Angeles Contractors",
    intro: [
      "Los Angeles contractors work in one of the most regulated and most competitive home-service markets in the country. A homeowner in the Valley might want an ADU, a seismic retrofit and a new roof in the same year, while a landlord in Koreatown is focused on a city-mandated soft-story upgrade. The same ad cannot speak to both of them, and it should not try.",
      "Vaishali Media helps Los Angeles County contractors build pipeline that matches the work they want. We source and verify prospects, run Meta campaigns aimed at the communities you serve, and set up funnels and follow-up that collect consent the way California privacy law expects. Ads are written around what your CSLB license actually covers, so your claims hold up when a homeowner checks.",
    ],
    market: [
      {
        title: "Fire recovery and rebuilding",
        body: "The January 2025 Palisades and Eaton fires destroyed thousands of homes in Los Angeles County. Rebuilding, smoke remediation, defensible-space work and fire-resistant roofing and siding will drive demand for years, alongside close scrutiny of who is licensed to do that work.",
      },
      {
        title: "Seismic retrofits and ADUs",
        body: "Los Angeles requires retrofits of many older soft-story and non-ductile concrete buildings, and state law has made accessory dwelling units far easier to permit. Both create steady demand for general contractors, structural specialists and design-build firms that can explain the process simply.",
      },
      {
        title: "Mild climate, energy rules",
        body: "Year-round building weather means no true off season, but California's Title 24 energy standards shape what gets installed. Solar, battery storage, heat pumps, cool roofs and window upgrades are common upsells that ads can address directly.",
      },
    ],
    licensing: {
      title: "California Contractors State License Board (CSLB)",
      body: "In California, the Contractors State License Board licenses general and specialty contractors, and the state requires a license for most jobs above a small-job exemption. California law also requires the CSLB license number in contractor advertising. Homeowners and insurers look up licenses after a disaster, so we keep ad copy inside your license classifications and make sure the number appears where it should.",
    },
    compliance: [
      {
        title: "CCPA and CPRA privacy rights",
        body: "The California Consumer Privacy Act, as amended by the CPRA, gives California residents rights to know, delete and opt out of the sale or sharing of their personal information, and it applies to businesses that meet its thresholds. Funnels for Los Angeles campaigns include a clear privacy notice and an opt-out path where your business is covered.",
      },
      {
        title: "Tracking pixels and the Invasion of Privacy Act",
        body: "Plaintiffs have used the California Invasion of Privacy Act in lawsuits over website chat tools, session replay and some tracking pixels. We keep tracking on landing pages to what campaigns need, document what each tool collects and make sure it is disclosed to visitors.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads sources property owners and managers across Los Angeles County by trade, city and job type, then verifies and scores them. That matters in a market where fire-recovery and retrofit prospects are contacted by many companies at once.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds intake that screens for project type, permit status and insurance involvement, then runs automated email and SMS follow-up with consent captured up front. Long rebuild timelines need follow-up that lasts months, not days.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads targets Facebook and Instagram campaigns by city and ZIP across a county that stretches from Santa Clarita to Long Beach. The team has spent over $50M on Meta ads and brings 12+ years of experience to budget and audience decisions.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media makes AI-powered video and ad creative that fits the LA look: hillside homes, stucco, Spanish tile and modern ADUs. Creative avoids promising outcomes your license or the permit office cannot guarantee.",
      },
    ],
    areas: [
      "Santa Monica",
      "Pasadena",
      "Burbank",
      "Long Beach",
      "Torrance",
      "Santa Clarita",
      "Inglewood",
      "Pomona",
      "Culver City",
    ],
    faqs: [
      {
        question: "Can you run ads for fire rebuild work in Los Angeles?",
        answer:
          "Yes, provided your license covers the work. Ads after a disaster draw extra scrutiny, so we keep claims factual, include your CSLB number and avoid urgency tactics that could look like taking advantage of victims.",
      },
      {
        question: "Do you have staff based in Los Angeles?",
        answer:
          "No. All services are delivered remotely, with campaigns planned for Pacific Time and the specific cities and ZIP codes you serve in Los Angeles County.",
      },
      {
        question: "Does the CCPA apply to my contracting business?",
        answer:
          "It depends on thresholds such as annual revenue and how much California consumer data you buy, sell or share. Many smaller contractors fall below them, but we build privacy notices in either way. This is general information, not legal advice, so check with your counsel.",
      },
    ],
  },
  {
    slug: "chicago",
    city: "Chicago",
    state: "Illinois",
    stateCode: "IL",
    timeZone: "Central Time (CT)",
    metaTitle: "Contractor Lead Generation in Chicago | Vaishali Media",
    metaDescription:
      "Contractor lead generation, Meta ads, funnels and creative for Chicago, built around city contractor licensing, Illinois roofing rules and BIPA.",
    h1: "Contractor Lead Generation And Ads In Chicago",
    intro: [
      "Chicago contractors live by the calendar. Brutal winters stop exterior work, then spring arrives with leaking roofs, cracked tuckpointing and flooded basements all at once. The city's brick bungalows, two-flats and greystones need a specific kind of contractor, and homeowners here tend to ask neighbors and check credentials before they ever pick up the phone. Reviews, referrals and a visible license carry real weight with them.",
      "Vaishali Media helps Chicagoland contractors fill the calendar before the busy season hits. We find and verify prospects, run Meta campaigns aimed at the neighborhoods and suburbs you serve, and build follow-up that keeps winter estimates alive until the ground thaws. Messaging is built around Chicago's own contractor licensing and Illinois rules on roofing, calls and biometric data, so nothing in an ad promises work you are not licensed to do.",
    ],
    market: [
      {
        title: "Freeze-thaw and masonry",
        body: "Repeated freezing and thawing breaks down mortar joints, chimneys and concrete. Chicago's huge stock of brick bungalows and two-flats keeps tuckpointing, chimney repair, concrete and waterproofing contractors in steady demand from spring through late fall each year.",
      },
      {
        title: "Basement flooding",
        body: "Heavy summer storms can overwhelm the city's combined sewer system and back water up into basements. That drives demand for overhead sewers, backflow valves, sump pumps and basement finishing, often right after a major storm makes the news.",
      },
      {
        title: "Heating season",
        body: "Long, cold winters make furnace and boiler repair urgent from November to March, and older homes with radiators bring their own service needs. Lake-effect wind and snow also push demand for roofing, gutters and ice dam prevention.",
      },
    ],
    licensing: {
      title: "Chicago Department of Buildings and Illinois trade licenses",
      body: "Illinois has no statewide general contractor license, but the City of Chicago requires general contractors to be licensed through its Department of Buildings, with license classes tied to project size. Illinois does license roofing contractors statewide through the Department of Financial and Professional Regulation, and plumbers through the Department of Public Health. Suburbs set their own rules, so we match targeting to the municipalities where you are licensed.",
    },
    compliance: [
      {
        title: "Illinois call and auto-dialer laws",
        body: "Illinois has its own telephone solicitation and automatic dialer statutes that add to the federal TCPA. Outbound call and text campaigns for Chicago businesses are built with documented consent, clear identification of the caller and a simple way to opt out.",
      },
      {
        title: "BIPA and AI video creative",
        body: "The Illinois Biometric Information Privacy Act regulates collecting face geometry, voiceprints and similar data, and it allows private lawsuits. When AI video uses a real person's face or voice, we get written releases first and avoid collecting biometric data from Illinois leads.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads sources Chicago and suburban homeowners by trade and service area, verifies every record and scores them, so masonry or basement crews can line up spring work during the winter slowdown.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels captures storm and flood inquiries fast, books inspections automatically and runs email and SMS nurture through the winter for estimates that cannot start until spring, so a December quote is still warm when crews are free in April.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads runs Facebook and Instagram campaigns that can scale up within hours of a major storm and pull back in deep winter. The team has spent over $50M on Meta ads over 12+ years.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media creates AI-powered video and ads featuring the work Chicagoans recognize: bungalow rooflines, greystone facades, alley garages and flooded basements, with releases in place for any real faces or voices.",
      },
    ],
    areas: [
      "Evanston",
      "Oak Park",
      "Skokie",
      "Cicero",
      "Naperville",
      "Schaumburg",
      "Arlington Heights",
      "Joliet",
      "Orland Park",
    ],
    faqs: [
      {
        question: "Can you help a roofer in Chicago advertise legally?",
        answer:
          "Yes. Illinois licenses roofing contractors statewide, so ads should only promote roofing services if you hold that license, and we keep copy within the work you are licensed for.",
      },
      {
        question: "Is there a slow season for Chicago contractor ads?",
        answer:
          "For exterior trades, deep winter is usually quieter. We use that time to build lead lists and nurture estimates, then increase ad spend as spring work and storm season arrive.",
      },
      {
        question: "Does BIPA affect my marketing?",
        answer:
          "It can if your ads, funnels or tools capture biometric data such as face scans or voiceprints. We avoid that by default and get written releases for any real person in AI creative. This is general information, not legal advice.",
      },
    ],
  },
  {
    slug: "houston",
    city: "Houston",
    state: "Texas",
    stateCode: "TX",
    timeZone: "Central Time (CT)",
    metaTitle: "Contractor Marketing & Leads in Houston | Vaishali Media",
    metaDescription:
      "Lead generation, Meta ads, funnels and creative for Houston contractors, built for hurricane season, TDLR trade licensing and Texas SB 140 text rules.",
    h1: "Contractor Marketing And Lead Generation In Houston",
    intro: [
      "Houston contractors deal with heat, humidity, hurricanes and flooding, often in the same year. When a storm rolls through, phones ring off the hook and every company in the region is chasing the same homeowners. When the weather is calm, the work shifts to air conditioning, foundation repair and remodeling across a metro area that keeps spreading outward into new subdivisions every year.",
      "Vaishali Media helps Houston-area contractors build pipeline that does not depend on the next storm. We source and verify prospects across Harris County and the surrounding suburbs, run Meta campaigns by ZIP and trade, and set up funnels with automated follow-up. Every text and call sequence is built around Texas SB 140, which brought text messages under the state's telephone solicitation law.",
    ],
    market: [
      {
        title: "Hurricane and flood season",
        body: "The Atlantic hurricane season runs from June through November, and storms such as Harvey in 2017 and Beryl in 2024 left long tails of roofing, water mitigation, generator and drywall work. Demand arrives suddenly and competition for those jobs is intense.",
      },
      {
        title: "Heat, humidity and HVAC",
        body: "Long, hot, humid summers make air conditioning a necessity rather than a comfort. HVAC repair and replacement, duct cleaning, attic insulation and mold remediation run near capacity for much of the year, and a failed system in August is treated as an emergency by most households.",
      },
      {
        title: "Clay soil and fast growth",
        body: "Expansive clay soils swell and shrink with rainfall, cracking slabs and driveways and driving foundation repair. Houston also has no traditional zoning code, and fast-growing suburbs keep new-home builders, pool companies, fence crews and remodelers busy.",
      },
    ],
    licensing: {
      title: "TDLR trade licensing and no statewide GC license",
      body: "Texas does not license general contractors or roofers at the state level. The Texas Department of Licensing and Regulation (TDLR) licenses electricians and air conditioning and refrigeration contractors, and plumbers are licensed by a separate state board. Because anyone can call themselves a general contractor, we lean on verifiable proof such as insurance, warranties and trade licenses in ads, and never imply a license that does not exist.",
    },
    compliance: [
      {
        title: "Texas SB 140 and text messages",
        body: "Texas SB 140, effective in 2023, expanded the state's telephone solicitation law to cover text messages and made violations actionable under the Texas Deceptive Trade Practices Act. Some sellers must register with the Texas Secretary of State unless an exemption applies, so text campaigns start only after clear opt-in consent.",
      },
      {
        title: "Texas Data Privacy and Security Act",
        body: "The Texas Data Privacy and Security Act took effect in July 2024. It gives Texas residents rights over their personal data and requires consent before processing sensitive data, a requirement that reaches even many small businesses. Lead forms ask only for what your sales process needs.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads sources homeowners and property managers across greater Houston by trade and ZIP, then verifies and scores them. Your crews get a pipeline that keeps working between storms instead of relying on post-hurricane bursts.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds storm-ready intake that sorts emergency calls from planned projects, books inspections automatically and runs SMS follow-up only after the opt-in consent Texas SB 140 makes so important.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads manages Facebook and Instagram campaigns across a sprawling metro, shifting budget toward affected ZIP codes after a storm. The team has spent over $50M on Meta ads with 12+ years of experience.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media creates AI-powered video and ads showing Gulf Coast realities: tarped roofs, flooded garages, failing condensers and slab cracks. Creative is honest about timelines when every crew in town is booked.",
      },
    ],
    areas: [
      "Katy",
      "Sugar Land",
      "The Woodlands",
      "Pearland",
      "League City",
      "Baytown",
      "Spring",
      "Cypress",
      "Conroe",
      "Humble",
    ],
    faqs: [
      {
        question: "Do I need a state license to advertise as a general contractor in Texas?",
        answer:
          "Texas has no statewide general contractor license, though some cities have registration rules and trades like electrical, HVAC and plumbing are licensed. We help you advertise the credentials you do hold, such as insurance and trade licenses.",
      },
      {
        question: "Can you ramp up ads after a hurricane?",
        answer:
          "Yes. Campaigns can shift budget toward affected areas within hours, and funnels can sort emergency requests from longer projects so your team calls the right people first.",
      },
      {
        question: "Is texting Houston leads legal under SB 140?",
        answer:
          "Texting can be legal with proper consent and, where required, registration. We build opt-in consent into every funnel before any texts are sent. This is general information, not legal advice, so confirm your situation with a Texas attorney.",
      },
    ],
  },
  {
    slug: "phoenix",
    city: "Phoenix",
    state: "Arizona",
    stateCode: "AZ",
    timeZone: "Mountain Standard Time (MST, no daylight saving)",
    metaTitle: "HVAC & Contractor Marketing in Phoenix | Vaishali Media",
    metaDescription:
      "Verified leads, Meta ads, funnels and creative for Phoenix contractors, planned around extreme summer heat, monsoon season and Arizona ROC licensing.",
    h1: "HVAC And Contractor Marketing In Phoenix",
    intro: [
      "In Phoenix, summer heat is not a talking point, it is a safety issue. When an air conditioner fails in July, homeowners call the first company that answers, and HVAC contractors who are not ready for that surge lose the job, often to a competitor with faster follow-up. Then monsoon season brings dust storms, wind and sudden downpours that send roofers, pool companies and landscapers scrambling.",
      "Vaishali Media helps Valley contractors capture that demand and build a steadier pipeline for the cooler months. We source and verify prospects, run Meta campaigns across Maricopa County, and set up funnels with automated follow-up that answers fast. Campaigns are planned around Arizona Registrar of Contractors licensing, and scheduled in Arizona time, since most of the state does not observe daylight saving time.",
    ],
    market: [
      {
        title: "Extreme heat and cooling",
        body: "Long stretches of triple-digit summer heat make air conditioning repair and replacement the most urgent home service in the Valley. Attic insulation, duct sealing, window film, shade structures and solar installations follow the same seasonal pattern.",
      },
      {
        title: "Monsoon season",
        body: "Arizona's monsoon season runs through summer and into early fall, bringing haboobs, microbursts and flash flooding. Afterward, tile and foam roof repairs, gutter and drainage work, tree removal and pool cleanup see sharp spikes in demand.",
      },
      {
        title: "Desert homes and pools",
        body: "Much of the metro is newer stucco construction in planned communities, many with HOAs and backyard pools. Pool builders and service companies, stucco and painting contractors, and desert landscapers all compete for the same homeowners.",
      },
    ],
    licensing: {
      title: "Arizona Registrar of Contractors (ROC)",
      body: "The Arizona Registrar of Contractors licenses residential, commercial and dual contractors across many classifications, and its public lookup shows license status and complaint history. Arizona offers only a narrow handyman exemption for small jobs. We keep ad copy within your ROC classification and make sure your license number appears where Arizona requires it.",
    },
    compliance: [
      {
        title: "Arizona telephone solicitation rules",
        body: "Arizona has its own telephone solicitation statute that sits alongside the federal TCPA and Do Not Call rules. Call and text campaigns for Phoenix businesses run on documented consent, honor opt-outs quickly and keep outreach to reasonable hours in Arizona time.",
      },
      {
        title: "Data privacy without a state privacy act",
        body: "Arizona has not passed a comprehensive consumer privacy law, but its data breach notification law still applies when personal information is exposed. Lead forms collect only what your sales team uses, and CRM access is limited to the people who need it.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads finds Valley homeowners and property managers by trade and service area, verifies and scores them, and gives your team a list to work in spring and fall, when cooling and roofing demand is lower.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds intake that flags no-AC emergencies for immediate callback, books routine tune-ups automatically and sends follow-up by email and SMS with consent recorded, so no request goes unanswered on a scorching July afternoon.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads runs Facebook and Instagram campaigns across Maricopa County that scale up as summer heat arrives and after monsoon storms. The team has spent over $50M on Meta ads across 12+ years.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media creates AI-powered video and ads that reflect Valley life: rooftop units in blazing sun, dust storms rolling in, tile roofs and backyard pools. Creative highlights fast response without promising times you cannot meet.",
      },
    ],
    areas: [
      "Scottsdale",
      "Mesa",
      "Tempe",
      "Chandler",
      "Gilbert",
      "Glendale",
      "Peoria",
      "Surprise",
      "Goodyear",
    ],
    faqs: [
      {
        question: "Why does Arizona time matter for my campaigns?",
        answer:
          "Most of Arizona does not observe daylight saving time, so the gap to other states changes twice a year. We schedule ads, calls and texts in local Arizona time so outreach stays within appropriate hours.",
      },
      {
        question: "Can you handle the summer HVAC rush?",
        answer:
          "Yes. Campaigns and funnels are set up before the heat arrives so emergency requests are routed fast, and budgets can scale as call volume grows through the summer.",
      },
      {
        question: "Do I need an ROC license to run contractor ads?",
        answer:
          "In most cases, advertising contracting work in Arizona requires an ROC license for that work. We only promote services within your classification. This is general information, not legal advice, so check with the ROC or your attorney.",
      },
    ],
  },
  {
    slug: "miami",
    city: "Miami",
    state: "Florida",
    stateCode: "FL",
    timeZone: "Eastern Time (ET)",
    metaTitle: "Contractor Lead Generation in Miami, FL | Vaishali Media",
    metaDescription:
      "Contractor leads, Meta ads, funnels and creative for Miami-Dade, built around hurricane code, Florida license rules and the Telephone Solicitation Act.",
    h1: "Contractor Lead Generation And Ads In Miami",
    intro: [
      "Miami-Dade contractors build and repair under some of the strictest wind standards in the country. Impact windows, roofing systems and doors need product approval for the High-Velocity Hurricane Zone, and homeowners and condo associations know to ask about it. Add hurricane season, a huge stock of aging condo towers and a bilingual market, and generic contractor ads written for other states fall flat.",
      "Vaishali Media helps South Florida contractors build pipeline that fits this market. We source and verify property owners and associations, run Meta campaigns in English and Spanish across Miami-Dade and Broward, and set up funnels with automated follow-up. Every call and text sequence is designed around the Florida Telephone Solicitation Act, which is stricter than the federal rules in several ways.",
    ],
    market: [
      {
        title: "Hurricane season and wind code",
        body: "Hurricane season runs from June 1 to November 30. Miami-Dade and Broward fall in the Florida Building Code's High-Velocity Hurricane Zone, so impact windows, shutters, roofing and garage doors are major categories, along with post-storm repair work.",
      },
      {
        title: "Condo safety reforms",
        body: "After the 2021 Surfside collapse, Florida passed laws requiring milestone structural inspections and reserve studies for many older condo buildings. That has created demand for engineers, concrete restoration, waterproofing and roofing contractors who work with associations.",
      },
      {
        title: "Heat, humidity and water",
        body: "Year-round heat keeps air conditioning running, while humidity drives mold remediation, dehumidification and roof maintenance. King tides and heavy rain add demand for drainage, seawall and flood-proofing work in low-lying neighborhoods near Biscayne Bay and the barrier islands.",
      },
    ],
    licensing: {
      title: "Florida DBPR Construction Industry Licensing Board",
      body: "Florida's Construction Industry Licensing Board, under the Department of Business and Professional Regulation (DBPR), issues certified licenses valid statewide and registered licenses tied to local jurisdictions. Florida law requires contractors to include their license number in advertisements. We keep that number in ads and landing pages and only promote work within your license type.",
    },
    compliance: [
      {
        title: "Florida Telephone Solicitation Act (FTSA)",
        body: "The FTSA restricts automated sales calls and texts without prior express written consent, limits solicitation hours and how often a person can be called on the same subject. A 2023 amendment narrowed the autodialer definition and added a notice period for text opt-outs before suit. Funnels record consent before any outreach.",
      },
      {
        title: "Florida Digital Bill of Rights",
        body: "Florida's Digital Bill of Rights applies mainly to very large companies, so most contractors are not covered. General consumer protection rules under the Florida Deceptive and Unfair Trade Practices Act still apply to ads and lead forms, so offers and claims stay specific and verifiable.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads sources homeowners, condo associations and property managers across Miami-Dade and Broward, verifies and scores them, and helps your team reach boards facing inspection and repair deadlines before competitors do.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds bilingual intake and automated email and SMS follow-up that records the written consent the FTSA expects, with routing that separates storm emergencies from planned impact-window projects.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads runs Facebook and Instagram campaigns in English and Spanish across South Florida, adjusting budgets ahead of and after named storms. The team has spent over $50M on Meta ads in 12+ years.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media produces AI-powered video and ads in English and Spanish showing impact windows, tile and metal roofs, condo facades and storm prep. Every piece carries your license number where Florida requires it.",
      },
    ],
    areas: [
      "Miami Beach",
      "Coral Gables",
      "Hialeah",
      "Doral",
      "Kendall",
      "Homestead",
      "Aventura",
      "Fort Lauderdale",
      "Hollywood",
    ],
    faqs: [
      {
        question: "Do you make Spanish-language ads for Miami?",
        answer:
          "Yes. Ads, landing pages and follow-up messages can run in English and Spanish, with separate campaigns so you can see which language brings in better leads.",
      },
      {
        question: "Can you help us reach condo associations?",
        answer:
          "Yes. Lead sourcing can focus on associations and property managers, and funnels can collect building details such as age and inspection status before your team calls.",
      },
      {
        question: "Can I text leads in Florida?",
        answer:
          "Yes, with prior express written consent and within the FTSA's limits on timing and frequency. We build that consent into every funnel. This is general information, not legal advice, so confirm with a Florida attorney.",
      },
    ],
  },
  {
    slug: "atlanta",
    city: "Atlanta",
    state: "Georgia",
    stateCode: "GA",
    timeZone: "Eastern Time (ET)",
    metaTitle: "Home-Service Marketing in Atlanta | Vaishali Media",
    metaDescription:
      "Lead generation, Meta ads, funnels and creative for Atlanta home-service companies, planned around Georgia contractor licensing and storm season.",
    h1: "Home-Service Marketing And Lead Generation In Atlanta",
    intro: [
      "Metro Atlanta is a sprawl of fast-growing suburbs wrapped around in-town neighborhoods full of 1920s bungalows and Craftsman homes. A contractor in Decatur might spend the morning on a crawl space under a century-old house and the afternoon on a new build in Gwinnett. Homeowners across the region are busy commuters who want quick answers, clear pricing conversations and easy booking from their phones.",
      "Vaishali Media helps Atlanta-area contractors and home-service companies turn that demand into booked jobs. We find and verify prospects across the metro counties, run Meta campaigns by suburb and trade, and build funnels with automated follow-up. Ads are planned around Georgia's contractor licensing boards, so the services you promote match the credentials you hold. Follow-up is timed around commute hours, when homeowners are most likely to respond to a message.",
    ],
    market: [
      {
        title: "Trees and storms",
        body: "Atlanta's dense tree canopy is part of its character, but strong thunderstorms bring down limbs and whole trees onto roofs, fences and cars. Tree service, roofing, gutter and storm restoration work rise sharply after severe weather in spring and summer.",
      },
      {
        title: "Humidity and crawl spaces",
        body: "Hot, humid summers and many homes built over crawl spaces lead to moisture, mold and wood damage. Crawl space encapsulation, dehumidifiers, pest control and HVAC replacement are steady categories, along with drainage work on red clay soils.",
      },
      {
        title: "Suburban growth",
        body: "Rapid growth in counties such as Gwinnett, Cherokee and Forsyth means newer homes reaching the age for first roof, water heater and HVAC replacements, plus strong demand for decks, finished basements, fences and outdoor living spaces.",
      },
    ],
    licensing: {
      title: "Georgia State Licensing Board for Residential and General Contractors",
      body: "Georgia's State Licensing Board for Residential and General Contractors, part of the Secretary of State's office, licenses residential basic, residential-light commercial and general contractors above a set job value. Electricians, plumbers and conditioned air contractors are licensed by the State Construction Industry Licensing Board. Ads only promote work your Georgia license covers.",
    },
    compliance: [
      {
        title: "Georgia telemarketing and Do Not Call rules",
        body: "Georgia has its own telephone solicitation law that works alongside the national Do Not Call Registry and the federal TCPA. Outbound call and text campaigns are built on recorded consent, scrubbed lists and fast opt-out handling.",
      },
      {
        title: "Fair Business Practices Act",
        body: "Georgia has no comprehensive consumer privacy law yet, but the Georgia Fair Business Practices Act prohibits unfair and deceptive practices in consumer transactions. Offers, discounts and financing claims in ads stay clear and match what your team actually delivers.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads sources homeowners across metro Atlanta by trade, county and job type, verifies them and scores each record, so your team can plan routes efficiently across a metro where traffic eats into every workday.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds online booking and automated email and SMS follow-up for busy Atlanta commuters who would rather pick a time slot than play phone tag, with reminders that cut down on missed appointments.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads targets Facebook and Instagram campaigns by suburb and drive time, so crews are not sent across the Perimeter for small jobs. The team has spent over $50M on Meta ads and has 12+ years of experience.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media produces AI-powered video and ads featuring storm-damaged roofs under pine trees, crawl space makeovers and Craftsman porches, so ads look like the homes your customers actually live in.",
      },
    ],
    areas: [
      "Decatur",
      "Marietta",
      "Sandy Springs",
      "Roswell",
      "Alpharetta",
      "Smyrna",
      "Duluth",
      "Lawrenceville",
      "Peachtree City",
    ],
    faqs: [
      {
        question: "Can you split campaigns by Atlanta suburb?",
        answer:
          "Yes. Campaigns can be split by county, city or radius around your shop, so you can spend more where your margins and drive times are best.",
      },
      {
        question: "Which Georgia license do I need to advertise remodeling?",
        answer:
          "That depends on the job size and type. Georgia's residential and general contractor board sets the classifications, and trades like HVAC and plumbing have their own licenses. We keep ad copy within what you hold.",
      },
      {
        question: "Are there Georgia-specific rules for calling leads?",
        answer:
          "Yes. Georgia has telephone solicitation rules on top of federal law, so we use consent capture and Do Not Call scrubbing. This is general information, not legal advice, so check with your own counsel.",
      },
    ],
  },
  {
    slug: "seattle",
    city: "Seattle",
    state: "Washington",
    stateCode: "WA",
    timeZone: "Pacific Time (PT)",
    metaTitle: "Contractor Leads and Ads in Seattle | Vaishali Media",
    metaDescription:
      "Verified leads, Meta ads, funnels and creative for Seattle contractors, built around Washington L&I registration and the state's strict texting law.",
    h1: "Contractor Leads And Meta Ads In Seattle",
    intro: [
      "Seattle homes take a beating from water rather than heat. Months of drizzle feed moss on roofs, clog gutters and find every weak spot in siding and windows. At the same time, Puget Sound homeowners are replacing oil furnaces and baseboard heaters with heat pumps, and many added cooling after the 2021 heat dome showed how quickly homes here can overheat.",
      "Vaishali Media helps Seattle-area contractors build a pipeline that fits these needs. We source and verify prospects across King and Snohomish counties, run Meta campaigns by city and trade, and set up funnels with automated follow-up. Text campaigns are planned with care, because Washington has its own law against unsolicited commercial text messages and contractor ads must carry an L&I registration number.",
    ],
    market: [
      {
        title: "Rain, moss and moisture",
        body: "The long wet season drives steady demand for roof cleaning and replacement, gutters, siding repair, drainage and rot repair. Crawl spaces and basements also need moisture control, making waterproofing and ventilation contractors busy from fall through spring.",
      },
      {
        title: "Heat pumps and energy upgrades",
        body: "Washington's energy policies and utility programs encourage heat pumps and efficiency upgrades. Many older homes still run oil furnaces or electric baseboard heat, creating a long pipeline of conversions, insulation projects, duct work and window replacements.",
      },
      {
        title: "Older homes and seismic risk",
        body: "Seattle has many early 1900s Craftsman homes and some unreinforced masonry buildings. Earthquake risk drives foundation bolting and seismic retrofit work, while tight city lots and backyard cottages create steady remodeling, addition and ADU demand.",
      },
    ],
    licensing: {
      title: "Washington L&I contractor registration",
      body: "In Washington, contractors must register with the Department of Labor & Industries (L&I) as general or specialty contractors, with a bond and insurance on file. L&I also licenses electricians and certifies plumbers. State law requires the registration number in advertising, so it appears in every ad and landing page, and homeowners can check it on the L&I website.",
    },
    compliance: [
      {
        title: "Washington's commercial text and email law",
        body: "Washington's Commercial Electronic Mail Act prohibits sending unsolicited commercial text messages to Washington phone numbers and restricts misleading email subject lines, and recent court decisions have increased lawsuit risk. Text sequences only go to people who have clearly opted in, and subject lines stay accurate.",
      },
      {
        title: "Telephone solicitation rules",
        body: "Washington's telephone solicitation law requires callers to identify themselves and their purpose early in the call and limits calling hours. Outbound sales calls for Seattle campaigns follow those rules alongside the federal TCPA and national Do Not Call list.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads sources homeowners across greater Seattle by trade and service area, verifies and scores them, and helps your team fill the dry summer months when exterior work like roofing and siding is easiest to schedule.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds intake for heat pump, roofing and moisture projects, books estimates automatically and sends follow-up by email, with SMS only after documented opt-in to respect Washington's texting law.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads targets Facebook and Instagram campaigns across Seattle and the Eastside, adjusting for ferry and bridge geography. Budgets and audiences are guided by a team with over $50M in Meta ad spend and 12+ years of experience.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media produces AI-powered video and ads showing moss-covered roofs, Craftsman porches, new heat pump installs and rain-soaked gutters, with your L&I registration number built into every piece of finished creative.",
      },
    ],
    areas: [
      "Bellevue",
      "Redmond",
      "Kirkland",
      "Shoreline",
      "Bothell",
      "Renton",
      "Kent",
      "Everett",
      "Tacoma",
      "Issaquah",
    ],
    faqs: [
      {
        question: "Can I text Seattle leads?",
        answer:
          "Only with clear opt-in consent. Washington law prohibits unsolicited commercial texts, so our funnels capture consent before any SMS follow-up runs. This is general information, not legal advice, so confirm with your own counsel.",
      },
      {
        question: "Do ads need my L&I number?",
        answer:
          "Yes. Washington requires a contractor's registration number in advertising, so we include it in ads, landing pages and creative.",
      },
      {
        question: "Is there a best season for Seattle contractor ads?",
        answer:
          "Exterior trades tend to book heavily for the dry months, while heating and moisture work picks up in fall and winter. Campaign budgets follow those patterns for each trade.",
      },
    ],
  },
  {
    slug: "denver",
    city: "Denver",
    state: "Colorado",
    stateCode: "CO",
    timeZone: "Mountain Time (MT)",
    metaTitle: "Roofing & Contractor Marketing in Denver | Vaishali Media",
    metaDescription:
      "Roofing and contractor leads, Meta ads, funnels and creative in Denver, built around hail season, local licensing and the Colorado Privacy Act.",
    h1: "Roofing And Contractor Marketing In Denver",
    intro: [
      "Denver sits in one of the most hail-prone parts of the country, and the Front Range sees damaging storms most summers. One afternoon can damage thousands of roofs and cars, and within days the city fills with storm chasers from other states. Local contractors who have built trust before the storm are the ones homeowners call first, because they recognize the name and know the company will still be around next year.",
      "Vaishali Media helps Denver-area contractors build that trust and pipeline ahead of time. We source and verify homeowners across the metro, run Meta campaigns by city and trade, and set up funnels with automated follow-up. Campaigns account for Colorado's patchwork of local contractor licensing, its roofing contract rules and the Colorado Privacy Act, so offers and data collection stay on solid ground from the first click.",
    ],
    market: [
      {
        title: "Hail season",
        body: "Spring and summer hail across the Front Range drives huge demand for roof replacement, gutters, siding, windows and paint, much of it through insurance claims. Contractors compete hard for those jobs, often against out-of-state crews.",
      },
      {
        title: "Big temperature swings",
        body: "High elevation, strong sun and rapid temperature changes stress roofs, concrete and exterior paint. Freeze-thaw cycles crack driveways and sidewalks, while dry air and strong UV shorten the life of roofing, decking and window seals.",
      },
      {
        title: "Wildfire risk and growth",
        body: "Fires such as the 2021 Marshall Fire in Boulder County showed how far wildfire can reach into suburbs. That has raised interest in fire-resistant materials and defensible space, alongside steady remodeling and new-build work in growing suburbs.",
      },
    ],
    licensing: {
      title: "Local contractor licensing in Colorado",
      body: "Colorado has no statewide general contractor license. Licensing happens at the city or county level, and Denver runs its own contractor licensing program. Electricians and plumbers are licensed by state boards under the Department of Regulatory Agencies. We match targeting to the jurisdictions where you are licensed and keep ad claims within what your licenses allow.",
    },
    compliance: [
      {
        title: "Colorado Privacy Act",
        body: "The Colorado Privacy Act gives residents rights to access, correct, delete and opt out of certain uses of their data, and it requires covered businesses to honor universal opt-out signals. It applies based on data volume thresholds, so funnels include clear privacy notices and opt-out options.",
      },
      {
        title: "Roofing contracts and no-call rules",
        body: "Colorado law sets specific requirements for residential roofing contracts tied to insurance claims, and it restricts roofers from offering to cover or waive a homeowner's deductible. Colorado also keeps a state no-call list, so roofing ads avoid deductible offers and outbound lists are scrubbed.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads sources Front Range homeowners by trade and area, verifies and scores them, and helps local roofers and exterior contractors build relationships before storm chasers arrive after a hailstorm.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds intake for hail inspections and insurance-related projects, automates booking and sends email and SMS follow-up that respects consent and Colorado privacy rights, keeping claim-related jobs moving while adjusters schedule visits.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads runs Facebook and Instagram campaigns that can shift budget toward hail-hit neighborhoods within hours of a storm. The team has spent over $50M on Meta ads and brings 12+ years of experience.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media creates AI-powered video and ads showing hail-damaged shingles, dented gutters, mountain views and freshly installed roofs, highlighting local presence, workmanship and warranties without promising insurance outcomes or deductible deals.",
      },
    ],
    areas: [
      "Aurora",
      "Lakewood",
      "Arvada",
      "Westminster",
      "Thornton",
      "Littleton",
      "Englewood",
      "Centennial",
      "Boulder",
      "Castle Rock",
    ],
    faqs: [
      {
        question: "Can you help me compete with storm chasers after a hailstorm?",
        answer:
          "Yes. We help you build visibility and lead lists before storm season, then scale ads into affected areas after a storm with creative that emphasizes local licensing and accountability.",
      },
      {
        question: "Can my roofing ads mention covering the deductible?",
        answer:
          "No. Colorado restricts roofers from offering to pay or waive a homeowner's insurance deductible, so we keep those offers out of ads. This is general information, not legal advice, so confirm details with your attorney.",
      },
      {
        question: "Do I need a Denver license to advertise there?",
        answer:
          "If you do work inside Denver, you generally need a Denver contractor license for that work. Surrounding cities have their own rules, and we target only the areas where you are licensed.",
      },
    ],
  },
  {
    slug: "las-vegas",
    city: "Las Vegas",
    state: "Nevada",
    stateCode: "NV",
    timeZone: "Pacific Time (PT)",
    metaTitle: "Contractor Marketing in Las Vegas, NV | Vaishali Media",
    metaDescription:
      "Leads, Meta ads, funnels and creative for Las Vegas contractors, built around Nevada State Contractors Board rules, desert heat and turf conversion.",
    h1: "Contractor Marketing And Lead Generation In Las Vegas",
    intro: [
      "Las Vegas homeowners live with extreme heat, very little rain and some of the strictest water rules in the country. Air conditioners run hard for months, pools are common, and many yards are being converted from grass to desert landscaping. Much of the valley is built in master-planned communities with HOAs that review exterior changes, which adds a step contractors need to plan for.",
      "Vaishali Media helps Southern Nevada contractors turn that demand into booked work. We source and verify homeowners across Clark County, run Meta campaigns by community and trade, and build funnels with automated follow-up. Campaigns are planned around Nevada State Contractors Board rules, which take advertising and unlicensed work seriously. Every piece of creative is checked against your classification before it runs.",
    ],
    market: [
      {
        title: "Desert heat and cooling",
        body: "Long, very hot summers put heavy load on air conditioners, making HVAC repair and replacement a top category. Attic insulation, solar screens, shade structures and solar panels follow the same seasonal demand pattern, peaking well before the hottest weeks.",
      },
      {
        title: "Water rules and landscaping",
        body: "Nevada law requires the removal of nonfunctional turf in many non-residential settings in Southern Nevada, and the regional water authority promotes desert landscaping. That drives steady work for landscapers, irrigation specialists, drip system installers and hardscape crews.",
      },
      {
        title: "Planned communities and pools",
        body: "Large master-planned communities such as Summerlin and parts of Henderson have HOAs that approve exterior work. Pool builders and service companies, painters, roofers and remodelers often need to plan schedules and designs around those approvals.",
      },
    ],
    licensing: {
      title: "Nevada State Contractors Board (NSCB)",
      body: "The Nevada State Contractors Board licenses contractors by classification and sets a monetary limit on the size of jobs each license can take on. Nevada expects contractors to show their license number in advertising, and the NSCB actively pursues unlicensed contracting. Ads stay within your classification and limit and include your license number.",
    },
    compliance: [
      {
        title: "Nevada privacy notice and opt-out rules",
        body: "Nevada requires operators of websites that collect personal information from Nevada consumers to post a privacy notice and honor requests to opt out of the sale of covered information. Landing pages include that notice and an opt-out contact.",
      },
      {
        title: "Telemarketing and deceptive trade practices",
        body: "Nevada's Deceptive Trade Practices Act covers telephone solicitation alongside the federal TCPA and Do Not Call rules. Call and text campaigns for Las Vegas businesses use documented consent and honor opt-outs quickly.",
      },
    ],
    services: [
      {
        slug: "lead-generation",
        body: "Contractor Leads sources homeowners and HOA-managed communities across the Las Vegas Valley by trade and area, verifies and scores them, and gives your team prospects to work in the cooler months between summer peaks.",
      },
      {
        slug: "sales-funnels",
        body: "Million Dollar Funnels builds intake that flags AC emergencies for priority callback, captures HOA details for exterior projects and runs email and SMS follow-up with consent recorded, so projects waiting on HOA review stay on track.",
      },
      {
        slug: "meta-ads-management",
        body: "Scale With Ads targets Facebook and Instagram campaigns by community and ZIP across Clark County, scaling up as summer heat arrives. It is run by a team with 12+ years of experience and more than $50M spent on Meta ads.",
      },
      {
        slug: "ad-creative",
        body: "Million Dollar Media creates AI-powered video and ads showing desert landscaping makeovers, sun-baked tile roofs, backyard pools and rooftop HVAC units, with your NSCB license number included on every ad.",
      },
    ],
    areas: [
      "Henderson",
      "North Las Vegas",
      "Summerlin",
      "Spring Valley",
      "Paradise",
      "Enterprise",
      "Boulder City",
      "Centennial Hills",
    ],
    faqs: [
      {
        question: "Does my Nevada license limit the jobs I can advertise?",
        answer:
          "Yes. NSCB licenses carry a classification and a monetary limit, so we only promote work that fits both.",
      },
      {
        question: "Can you help with turf removal marketing?",
        answer:
          "Yes. Lead sourcing and ad campaigns can target homeowners and property managers interested in desert landscaping and water-saving upgrades.",
      },
      {
        question: "Do I need a privacy notice for Nevada leads?",
        answer:
          "Nevada requires many websites collecting personal information from Nevada residents to post a privacy notice. We include one on landing pages. This is general information, not legal advice, so confirm with your attorney.",
      },
    ],
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
