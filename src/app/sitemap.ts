import type { MetadataRoute } from "next";
import { services } from "@/services";
import { countries } from "@/locations";
import { cities } from "@/cities";
import { articles } from "@/articles";
import { SITE_URL } from "@/lib/structured-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/locations/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...countries.map((c) => ({
      url: `${SITE_URL}/locations/${c.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: c.primary ? 0.8 : 0.7,
    })),
    ...cities.map((c) => ({
      url: `${SITE_URL}/locations/united-states/${c.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/resources/`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    ...articles.map((a) => ({
      url: `${SITE_URL}/resources/${a.slug}/`,
      lastModified: new Date(a.datePublished),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
