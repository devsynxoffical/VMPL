# VMPL SEO plan (vaishalimediaproductionsllc.com)

Full report: https://claude.ai/artifact/U7VTukGNUr1Kp2cmmVPFBr

## Rules
- White hat only. Real facts only. No em or en dashes in new copy.
- One main keyword per page. No page edited twice in 7 days, except bug fixes and internal links.
- No links to or from other clients' sites. No templated location pages. No Google Indexing API.
- Ask before any redirect, noindex, deletion, URL change, or robots.txt, theme, DNS or Search Console setting.

## Keyword map (one main keyword per URL)
| URL | Main keyword |
| --- | --- |
| / | performance marketing agency (New Delhi) |
| /services/lead-generation/ | lead generation for contractors |
| /services/meta-ads-management/ | meta ads management services |
| /services/sales-funnels/ | sales funnel agency |
| /services/ad-creative/ | facebook ad creative agency |
| /resources/speed-to-lead-contractors/ | speed to lead |
| /resources/meta-ads-creative-fatigue/ | creative fatigue meta ads |
| /resources/what-is-a-high-ticket-sales-funnel/ | high ticket sales funnel |
| /resources/sms-email-marketing-consent-by-country/ | sms marketing consent |
| /resources/facebook-ads-for-roofing-companies/ | facebook ads for roofing companies |
| /resources/facebook-ads-for-hvac-companies/ | facebook ads for hvac companies |

## Open actions
- [ ] NAP: owner to confirm the full street address and phone, then add to site and Organization + LocalBusiness schema.
- [ ] "Crawled, currently not indexed" page: need the URL from Search Console.
- [ ] Search Console access for this property (not in Windsor; Windsor reads paused on free plan).
- [ ] 2027-01-01: /services/meta-ads-management/ section for "meta ads agency for remodeling / painting contractors" (Autocomplete, 2026-12-25).
- [x] HVAC lead generation section on /services/lead-generation/ (2026-12-24). Page locked until 2026-12-31.

## Day 0 audit (recovery prompt v2, 2027-01-02)

Data: no Search Console exports in seo-ops/data/ (folder missing). No keyword volumes (Semrush API units used up, OpenSEO credits at 6). Competitor top-5 check (4.5) not run: no SERP credits left. Everything below is from the code, the build and the live site.

### Technical findings
- robots.txt: allows all user agents (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended included by "*"), blocks only /api/, references the sitemap. OK.
- Sitemap: 35 URLs, all 200, all indexable, self-canonical, real lastmod dates; every built page is listed. OK.
- Status: all internal links 200, no redirect chains inside the site. Trailing-slash redirect is one 301.
- Host redirect chain: http://vaishalimediaproductionsllc.com/ > https://vaishalimediaproductionsllc.com/ > https://www. (2 hops). Hosting setting: owner decision, not changed.
- Canonicals: self-referencing absolute on all 35 pages. Meta robots: all index,follow. No utility pages to noindex.
- Titles: 0 duplicates. Over 60 chars: /services/ad-creative/ (64), /services/sales-funnels/ (62): locked until 2027-01-09 (edited 2027-01-02). /services/, /locations/united-states/, /locations/australia/ fixed on Day 0.
- H1: exactly one on every page.
- Rendering: static export (Next.js output export). Full HTML for every route, including nav and footer links. OK.
- Core Web Vitals (Lighthouse mobile, live, analytics hosts blocked in the test): home perf 90 (LCP 2.1 s, CLS 0, TBT 240 ms); 4 service pages 97 to 98 (LCP 1.9 to 2.0 s); contact 99. SEO 100 everywhere. Home: about 750 KiB image savings, mostly /projects/*.webp screenshots served larger than displayed, plus testimonial poster JPGs.
- Images: missing alt only on decorative images (alt="") and the Meta pixel noscript image: fine. Home client logos have no width/height (inside a fixed-height marquee, CLS measured 0).
- Internal links: no orphans. Guides get 9 to 20 links in; all service pages 34.
- Structured data: Organization site-wide; WebSite, FAQPage, VideoObject on home; Service, FAQPage, BreadcrumbList on service and location pages; BlogPosting, FAQPage, BreadcrumbList on guides; AboutPage, ContactPage, CollectionPage, Blog on hubs. All valid JSON.
- Thin content: 5 country pages (UK, Canada, Australia, Deutschland, UAE) have about 380 to 440 unique words, under the 600-word bar, though they share little text (0 to 10%). US city pages: 880 to 1,030 words, 13 to 16% shared. OK.
- Cannibalisation: cannot be measured without Queries.csv. By design each URL has its own main keyword (seo-ops/keywords.csv).
- NAP: name and email identical everywhere. Street address and phone not published (waiting for owner approval). WhatsApp +1 (331) 284-3670 site-wide.
- llms.txt: existed; now lists all 6 guides, about, contact and WhatsApp (Day 0).
- Section 7.6 check: all 6 guides are in the sitemap, linked from the home page and /resources/, and have BlogPosting (Article type) and FAQPage schema. OK.

### Keep and improve (priority)
1. Home: performance marketing agency New Delhi. Add proof (results, reviews) once owner supplies real numbers.
2. 4 service pages (lead generation, Meta ads, sales funnels, ad creative).
3. 6 guides.
4. US hub and 10 US city pages.

### Merge / Redirect / Return 410
- None proposed. No duplicate or junk URLs found.

### Noindex (needs owner approval)
- Proposal: do NOT noindex the 5 country pages. Instead expand each to 600+ unique words with real, country-specific content (local rules already covered in the consent guide can be linked). If the owner prefers, noindex UK, Canada, Australia, Deutschland and UAE until expanded.

### Missing pages to create (topic list, needs owner approval; no volumes available)
- Candidates from Google Autocomplete only: "a2p 10dlc registration" guide (currently a section of the consent guide), "facebook ads for remodeling companies" guide. Hold until Search Console data shows demand.

### Technical fixes
- [x] llms.txt: add guides, about, contact, WhatsApp (2027-01-02).
- [x] Titles over 60 chars on /services/, /locations/united-states/, /locations/australia/ (2027-01-02).
- [ ] Titles on /services/ad-creative/ and /services/sales-funnels/: on or after 2027-01-09.
- [ ] Resize /projects/*.webp and testimonial posters to their displayed size (about 750 KiB saved on the home page). Keeps the look.
- [ ] Owner decision: make http://apex redirect straight to https://www in one hop (hosting setting).
- [ ] Owner decision: ContactModal shows success when sending fails.
