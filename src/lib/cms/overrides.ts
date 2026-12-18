import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { Area, Property } from "@/lib/content/types";

export type PropertyOverride = Partial<
  Pick<
    Property,
    | "title"
    | "buildingName"
    | "bedrooms"
    | "bathrooms"
    | "maxGuests"
    | "sizeSqft"
    | "nightlyPrice"
    | "weeklyPrice"
    | "monthlyPrice"
    | "currency"
    | "shortDescription"
    | "description"
    | "featured"
    | "publishedAt"
    | "amenitySlugs"
    | "seoTitle"
    | "seoDescription"
  >
> & {
  coverSrc?: string;
};

export type AreaOverride = Partial<
  Pick<Area, "shortDescription" | "description" | "featured" | "seoTitle" | "seoDescription">
>;

export type FaqEntry = { question: string; answer: string };

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  detail?: string;
  rating?: number;
  published: boolean;
  order: number;
};

export type HeroOverride = {
  eyebrow?: string;
  title?: string;
  body?: string;
  imagePropertySlug?: string;
};

export type CmsData = {
  properties?: Record<string, PropertyOverride>;
  uploadedProperties?: Property[];
  areas?: Record<string, AreaOverride>;
  faqs?: FaqEntry[];
  testimonials?: Testimonial[];
  hero?: HeroOverride;
};

const cmsFile = path.join(process.cwd(), ".data", "cms.json");

export const readCms = cache((): CmsData => {
  if (!existsSync(cmsFile)) return {};
  try {
    return JSON.parse(readFileSync(cmsFile, "utf8")) as CmsData;
  } catch {
    return {};
  }
});

export function writeCms(data: CmsData): void {
  mkdirSync(path.dirname(cmsFile), { recursive: true });
  const tempFile = `${cmsFile}.${process.pid}.tmp`;
  writeFileSync(tempFile, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  renameSync(tempFile, cmsFile);
}

export function updateCms(mutator: (current: CmsData) => CmsData): CmsData {
  const next = mutator(readCms());
  writeCms(next);
  return next;
}
