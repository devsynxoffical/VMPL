import type { MetadataRoute } from "next";
import { services } from "@/services";
import { countries } from "@/locations";
import { cities } from "@/cities";
import { articles } from "@/articles";
import { SITE_URL } from "@/lib/structured-data";

export const dynamic = "force-static";

/** Date each page's content last changed. Update it when you edit a page;
 *  a build-time date would tell Google every page changes on every deploy. */
const UPDATED = {
  home: "2026-12-23",
  /** /services/ and /locations/ hub pages */
  hubs: "2026-12-16",
  services: "2026-12-17",
  locations: "2026-12-17",
  cities: "2026-12-16",
  legal: "2026-12-16",
};

/** Service pages changed after UPDATED.services */
const SERVICE_UPDATED: Record<string, string> = {
  "lead-generation": "2026-12-24",
  "meta-ads-management": "2026-12-25",
  "sales-funnels": "2026-12-25",
  "ad-creative": "2026-12-25",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(UPDATED.hubs);
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(UPDATED.home), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}/`,
      lastModified: new Date(SERVICE_UPDATED[s.slug] ?? UPDATED.services),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/locations/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...countries.map((c) => ({
      url: `${SITE_URL}/locations/${c.slug}/`,
      lastModified: new Date(UPDATED.locations),
      changeFrequency: "monthly" as const,
      priority: c.primary ? 0.8 : 0.7,
    })),
    ...cities.map((c) => ({
      url: `${SITE_URL}/locations/united-states/${c.slug}/`,
      lastModified: new Date(UPDATED.cities),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/resources/`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    ...articles.map((a) => ({
      url: `${SITE_URL}/resources/${a.slug}/`,
      lastModified: new Date(a.dateModified ?? a.datePublished),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/about/`, lastModified: new Date(UPDATED.legal), changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/contact/`, lastModified: new Date(UPDATED.legal), changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: new Date(UPDATED.legal), changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms/`, lastModified: new Date(UPDATED.legal), changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/impressum/`, lastModified: new Date(UPDATED.legal), changeFrequency: "yearly", priority: 0.2 },
  ];
}
