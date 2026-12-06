import { faq, growthBrands, site } from "@/content";

export const SITE_URL = "https://www.vaishalimediaproductionsllc.com";

/** Schema.org JSON-LD built only from facts already published on the site. */
export function buildStructuredData() {
  const orgId = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        alternateName: ["Vaishali Media", site.shortName],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logos/vmpl-logo.png`,
        image: `${SITE_URL}/hero.png`,
        email: site.email,
        slogan: site.tagline,
        foundingDate: "2019",
        founder: {
          "@type": "Person",
          name: "Vaishali Kapoor",
          // These profiles are the founder's personal pages, not company pages.
          sameAs: Object.values(site.socials),
        },
        knowsAbout: [
          "Lead generation",
          "Sales funnels",
          "Meta ads management",
          "Paid advertising",
          "Ad creative production",
          "Growth marketing",
        ],
        subOrganization: growthBrands.map((b) => ({
          "@type": "Organization",
          name: b.name,
          url: b.href,
        })),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: site.name,
        publisher: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
