import type { MetadataRoute } from "next";
import { getAreas, getProperties, getPropertyTypes } from "@/lib/content/queries";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/properties`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/areas`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const areaRoutes: MetadataRoute.Sitemap = getAreas().map((area) => ({
    url: `${base}/areas/${area.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const typeRoutes: MetadataRoute.Sitemap = getPropertyTypes().map((type) => ({
    url: `${base}/property-type/${type.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const propertyRoutes: MetadataRoute.Sitemap = getProperties().map((property) => ({
    url: `${base}/property/${property.slug}`,
    lastModified: new Date(property.publishedAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...areaRoutes, ...typeRoutes, ...propertyRoutes];
}
