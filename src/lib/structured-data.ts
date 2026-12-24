import { faq, growthBrands, site, testimonials } from "@/content";
import { testimonialTranscripts } from "@/testimonial-transcripts";
import type { Service } from "@/services";

export const SITE_URL = "https://www.vaishalimediaproductionsllc.com";
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Serialize JSON-LD safely for a <script> tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

const hasAddress = Boolean(site.address.city);
const postalAddress = {
  "@type": "PostalAddress",
  ...(site.address.street || site.address.locality
    ? { streetAddress: [site.address.street, site.address.locality].filter(Boolean).join(", ") }
    : {}),
  addressLocality: site.address.city,
  ...(site.address.region ? { addressRegion: site.address.region } : {}),
  ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
  addressCountry: site.address.country,
};

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: site.name,
  legalName: site.name,
  alternateName: ["Vaishali Media", site.shortName],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logos/vmpl-logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  email: site.email,
  ...(site.phone ? { telephone: `+${site.phone}` } : {}),
  ...(hasAddress
    ? {
        address: postalAddress,
        location: {
          "@type": "Place",
          name: `${site.name}, ${site.address.locality || site.address.city}`,
          address: postalAddress,
          ...(site.googleBusinessProfile ? { hasMap: site.googleBusinessProfile } : {}),
        },
      }
    : {}),
  ...(site.companyProfiles.length ? { sameAs: site.companyProfiles } : {}),
  slogan: site.tagline,
  foundingDate: "2019",
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/about/#founder`,
    name: "Vaishali Kapoor",
    jobTitle: "Founder",
    url: `${SITE_URL}/about/`,
  },
  areaServed: ["United States", "United Kingdom", "Canada", "Australia", "Germany", "United Arab Emirates"],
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
    ...(site.phone || site.whatsapp ? { telephone: `+${site.phone || site.whatsapp}` } : {}),
    url: `${SITE_URL}/contact/`,
    availableLanguage: ["English", "German"],
  },
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: site.name,
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

const faqPage = (id: string, items: readonly { question: string; answer: string }[]) => ({
  "@type": "FAQPage",
  "@id": id,
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: `${SITE_URL}${t.path}`,
  })),
});

/** Client testimonial videos on the homepage, so search engines can read what each one is about. */
const testimonialVideos = testimonials.items.map((t) => {
  const transcript = testimonialTranscripts[t.id];
  return {
    "@type": "VideoObject",
    "@id": `${SITE_URL}/#video-${t.id}`,
    name: `${t.name}, ${t.role}: ${t.headline}`,
    description: `Client testimonial from ${t.name} (${t.role}) about working with ${site.name}: ${t.headline}.`,
    thumbnailUrl: `${SITE_URL}${t.poster}`,
    contentUrl: `${SITE_URL}${t.src}`,
    uploadDate: testimonials.uploadDate,
    duration: t.duration,
    width: t.width,
    height: t.height,
    publisher: { "@id": ORG_ID },
    ...(transcript ? { transcript } : {}),
  };
});

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      website,
      faqPage(`${SITE_URL}/#faq`, faq.items),
      ...testimonialVideos,
    ],
  };
}

export function servicesHubStructuredData(list: Service[]) {
  const url = `${SITE_URL}/services/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: "Growth Marketing Services",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: list.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/services/${s.slug}/`,
            name: s.name,
          })),
        },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services/" },
      ]),
    ],
  };
}

export function serviceStructuredData(s: Service) {
  const url = `${SITE_URL}/services/${s.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: s.metaTitle,
        description: s.metaDescription,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.metaDescription,
        url,
        provider: { "@id": ORG_ID },
        brand: { "@type": "Brand", name: s.brand, url: s.brandHref },
      },
      faqPage(`${url}#faq`, s.faqs),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services/" },
        { name: s.name, path: `/services/${s.slug}/` },
      ]),
    ],
  };
}

export function locationsHubStructuredData(list: { slug: string; name: string }[]) {
  const url = `${SITE_URL}/locations/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: "Locations",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: list.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/locations/${c.slug}/`,
            name: c.name,
          })),
        },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations/" },
      ]),
    ],
  };
}

export function countryStructuredData(c: {
  slug: string;
  code: string;
  name: string;
  lang: string;
  metaTitle: string;
  metaDescription: string;
  faqs: { question: string; answer: string }[];
  ui: { breadcrumbLocations: string };
}) {
  const url = `${SITE_URL}/locations/${c.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: c.metaTitle,
        description: c.metaDescription,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
        inLanguage: c.lang,
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.metaTitle.split(" | ")[0],
        serviceType: "Growth marketing",
        description: c.metaDescription,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: c.name, identifier: c.code },
      },
      faqPage(`${url}#faq`, c.faqs),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: c.ui.breadcrumbLocations, path: "/locations/" },
        { name: c.name, path: `/locations/${c.slug}/` },
      ]),
    ],
  };
}

export function cityStructuredData(c: {
  slug: string;
  city: string;
  state: string;
  metaTitle: string;
  metaDescription: string;
  faqs: { question: string; answer: string }[];
}) {
  const url = `${SITE_URL}/locations/united-states/${c.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: c.metaTitle,
        description: c.metaDescription,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Growth marketing in ${c.city}`,
        serviceType: "Growth marketing",
        description: c.metaDescription,
        provider: { "@id": ORG_ID },
        areaServed: {
          "@type": "City",
          name: c.city,
          containedInPlace: { "@type": "State", name: c.state },
        },
      },
      faqPage(`${url}#faq`, c.faqs),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations/" },
        { name: "United States", path: "/locations/united-states/" },
        { name: c.city, path: `/locations/united-states/${c.slug}/` },
      ]),
    ],
  };
}

export function resourcesHubStructuredData(list: { slug: string; title: string }[]) {
  const url = `${SITE_URL}/resources/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "Blog",
        "@id": url,
        url,
        name: "Vaishali Media Resources",
        publisher: { "@id": ORG_ID },
        blogPost: list.map((a) => ({
          "@type": "BlogPosting",
          headline: a.title,
          url: `${SITE_URL}/resources/${a.slug}/`,
        })),
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Resources", path: "/resources/" },
      ]),
    ],
  };
}

export function articleStructuredData(a: {
  slug: string;
  title: string;
  metaDescription: string;
  datePublished: string;
  dateModified?: string;
  category: string;
  faqs: { question: string; answer: string }[];
}) {
  const url = `${SITE_URL}/resources/${a.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: a.title,
        description: a.metaDescription,
        datePublished: a.datePublished,
        dateModified: a.dateModified ?? a.datePublished,
        articleSection: a.category,
        inLanguage: "en",
        image: `${SITE_URL}/og-image.jpg`,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      faqPage(`${url}#faq`, a.faqs),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Resources", path: "/resources/" },
        { name: a.title, path: `/resources/${a.slug}/` },
      ]),
    ],
  };
}

/** About, Contact and legal pages: WebPage of the given type with breadcrumbs. */
export function simplePageStructuredData(p: {
  type: "AboutPage" | "ContactPage" | "WebPage";
  path: string;
  name: string;
  description: string;
  inLanguage?: string;
}) {
  const url = `${SITE_URL}${p.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": p.type,
        "@id": url,
        url,
        name: p.name,
        description: p.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: p.inLanguage ?? "en",
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: p.name, path: p.path },
      ]),
    ],
  };
}

/** Title, description, canonical, Open Graph and Twitter tags for one page. */
export function pageMetadata(p: { title: string; description: string; path: string; locale?: string }) {
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: {
      type: "website" as const,
      url: p.path,
      siteName: "Vaishali Media Productions LLC",
      locale: p.locale ?? "en_US",
      title: p.title,
      description: p.description,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
    },
    twitter: { card: "summary_large_image" as const, title: p.title, description: p.description, images: ["/og-image.jpg"] },
  };
}
