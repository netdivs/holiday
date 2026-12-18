import { amenities, areas as seedAreas, faqItems as seedFaqItems, heroImage as seedHeroImage, properties as seedProperties, propertyTypes as seedPropertyTypes } from "./seed";
import type { Amenity, Area, ImageAsset, Property, PropertyType } from "./types";
import { readCms, type FaqEntry, type Testimonial } from "@/lib/cms/overrides";

export const PAGE_SIZE = 9;

function mergedProperties(): Property[] {
  const cms = readCms();
  const overrides = cms.properties ?? {};
  const uploaded = cms.uploadedProperties ?? [];
  return [...uploaded, ...seedProperties].map((property) => {
    const override = overrides[property.slug];
    if (!override) return property;
    const { coverSrc, ...fields } = override;
    const cover = coverSrc
      ? property.images.find((image) => image.src === coverSrc) ?? property.cover
      : property.cover;
    return { ...property, ...fields, cover };
  });
}

function mergedAreas(properties: Property[]): Area[] {
  const cms = readCms();
  const overrides = cms.areas ?? {};
  return seedAreas.map((area) => {
    const override = overrides[area.slug];
    const merged = override ? { ...area, ...override } : area;
    const propertyCount = properties.filter(
      (property) =>
        property.areaSlug === area.slug || property.collectionSlugs.includes(area.slug),
    ).length;
    return { ...merged, propertyCount };
  });
}

function mergedPropertyTypes(properties: Property[]): PropertyType[] {
  return seedPropertyTypes.map((type) => ({
    ...type,
    propertyCount: properties.filter((property) => property.propertyTypeSlug === type.slug).length,
  }));
}

export function getProperties(): Property[] {
  return mergedProperties();
}

export function isUploadedProperty(slug: string): boolean {
  return (readCms().uploadedProperties ?? []).some((property) => property.slug === slug);
}

export function getAreas(): Area[] {
  return mergedAreas(mergedProperties());
}

export function getFeaturedAreas(): Area[] {
  return getAreas().filter((area) => area.featured);
}

export function getAreaBySlug(slug: string): Area | undefined {
  return getAreas().find((area) => area.slug === slug);
}

export function getPropertyTypes(): PropertyType[] {
  return mergedPropertyTypes(mergedProperties());
}

export function getAmenities(): Amenity[] {
  return amenities;
}

export function getPropertyTypeBySlug(slug: string): PropertyType | undefined {
  return getPropertyTypes().find((type) => type.slug === slug);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return mergedProperties().find((property) => property.slug === slug);
}

export function getFeaturedProperties(limit = 4): Property[] {
  return mergedProperties()
    .filter((property) => property.featured)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getLatestProperties(limit = 3): Property[] {
  return [...mergedProperties()]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getPropertiesForArea(areaSlug: string): Property[] {
  return mergedProperties()
    .filter(
      (property) =>
        property.areaSlug === areaSlug || property.collectionSlugs.includes(areaSlug),
    )
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPropertiesForType(typeSlug: string): Property[] {
  return mergedProperties()
    .filter((property) => property.propertyTypeSlug === typeSlug)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getSimilarProperties(property: Property, limit = 3): Property[] {
  const all = mergedProperties();
  const sameArea = all.filter(
    (candidate) =>
      candidate.slug !== property.slug &&
      (candidate.areaSlug === property.areaSlug ||
        candidate.collectionSlugs.some((slug) => property.collectionSlugs.includes(slug))),
  );
  const sameType = all.filter(
    (candidate) =>
      candidate.slug !== property.slug &&
      candidate.propertyTypeSlug === property.propertyTypeSlug &&
      !sameArea.includes(candidate),
  );
  return [...sameArea, ...sameType].slice(0, limit);
}

export function getCollectionProperties(collectionSlug: string, limit = 3): Property[] {
  return mergedProperties()
    .filter((property) => property.collectionSlugs.includes(collectionSlug))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getFaqItems(): FaqEntry[] {
  const cms = readCms();
  return cms.faqs ?? seedFaqItems;
}

export function getTestimonials(): Testimonial[] {
  const cms = readCms();
  return [...(cms.testimonials ?? [])]
    .filter((testimonial) => testimonial.published)
    .sort((a, b) => a.order - b.order);
}

export function getHeroContent(): {
  eyebrow: string;
  title: string;
  body: string;
  image: ImageAsset;
} {
  const cms = readCms();
  const hero = cms.hero ?? {};
  const properties = mergedProperties();
  const imageProperty = hero.imagePropertySlug
    ? properties.find((property) => property.slug === hero.imagePropertySlug)
    : undefined;

  return {
    eyebrow: hero.eyebrow?.trim() || "Dubai · Holiday homes",
    title: hero.title?.trim() || "Stay where the city feels still.",
    body:
      hero.body?.trim() ||
      "A considered collection of holiday homes across Dubai's most desired addresses, personally managed from first enquiry to final morning.",
    image: imageProperty?.cover ?? seedHeroImage,
  };
}

export type PropertySearch = {
  area?: string | string[];
  type?: string | string[];
  beds?: string;
  baths?: string;
  guests?: string;
  minPrice?: string;
  maxPrice?: string;
  amenity?: string | string[];
  sort?: string;
  page?: string;
};

export type SortedSearch = {
  items: Property[];
  total: number;
  page: number;
  pageCount: number;
  sort: string;
};

function asArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function parsePositiveNumber(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function matchesArea(property: Property, areaSlugs: string[]): boolean {
  if (areaSlugs.length === 0) return true;
  return (
    areaSlugs.includes(property.areaSlug) ||
    property.collectionSlugs.some((slug) => areaSlugs.includes(slug))
  );
}

export function getFilterCapabilities() {
  const properties = mergedProperties();
  return {
    bedrooms: properties.some((property) => property.bedrooms !== null),
    bathrooms: properties.some((property) => property.bathrooms !== null),
    guests: properties.some((property) => property.maxGuests !== null),
    price: properties.some((property) => property.nightlyPrice !== null),
    amenities: properties.some((property) => property.amenitySlugs.length > 0),
  };
}

export function searchProperties(params: PropertySearch): SortedSearch {
  const properties = mergedProperties();
  const hasBedroomFacts = properties.some((property) => property.bedrooms !== null);
  const hasBathroomFacts = properties.some((property) => property.bathrooms !== null);
  const hasGuestFacts = properties.some((property) => property.maxGuests !== null);
  const hasPriceFacts = properties.some((property) => property.nightlyPrice !== null);
  const hasAmenityFacts = properties.some((property) => property.amenitySlugs.length > 0);

  const areaSlugs = asArray(params.area);
  const typeSlugs = asArray(params.type);
  const amenitySlugs = asArray(params.amenity);
  const minBedrooms = parsePositiveNumber(params.beds);
  const minBathrooms = parsePositiveNumber(params.baths);
  const minGuests = parsePositiveNumber(params.guests);
  const minPrice = parsePositiveNumber(params.minPrice);
  const maxPrice = parsePositiveNumber(params.maxPrice);
  const requestedPage = parsePositiveNumber(params.page) ?? 1;
  const sort = params.sort ?? "featured";

  const filtered = properties.filter((property) => {
    if (!matchesArea(property, areaSlugs)) return false;
    if (typeSlugs.length > 0 && !typeSlugs.includes(property.propertyTypeSlug)) return false;
    if (
      minBedrooms !== undefined &&
      hasBedroomFacts &&
      (property.bedrooms === null || property.bedrooms < minBedrooms)
    ) {
      return false;
    }
    if (
      minBathrooms !== undefined &&
      hasBathroomFacts &&
      (property.bathrooms === null || property.bathrooms < minBathrooms)
    ) {
      return false;
    }
    if (
      minGuests !== undefined &&
      hasGuestFacts &&
      (property.maxGuests === null || property.maxGuests < minGuests)
    ) {
      return false;
    }
    if (hasPriceFacts && (minPrice !== undefined || maxPrice !== undefined) && property.nightlyPrice === null) {
      return false;
    }
    if (hasPriceFacts && minPrice !== undefined && property.nightlyPrice !== null && property.nightlyPrice < minPrice) {
      return false;
    }
    if (hasPriceFacts && maxPrice !== undefined && property.nightlyPrice !== null && property.nightlyPrice > maxPrice) {
      return false;
    }
    if (hasAmenityFacts && amenitySlugs.length > 0) {
      return amenitySlugs.every((slug) => property.amenitySlugs.includes(slug));
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "newest") return b.publishedAt.localeCompare(a.publishedAt);
    if (sort === "price-asc") {
      if (a.nightlyPrice === null && b.nightlyPrice === null) return b.publishedAt.localeCompare(a.publishedAt);
      if (a.nightlyPrice === null) return 1;
      if (b.nightlyPrice === null) return -1;
      return a.nightlyPrice - b.nightlyPrice;
    }
    if (sort === "price-desc") {
      if (a.nightlyPrice === null && b.nightlyPrice === null) return b.publishedAt.localeCompare(a.publishedAt);
      if (a.nightlyPrice === null) return 1;
      if (b.nightlyPrice === null) return -1;
      return b.nightlyPrice - a.nightlyPrice;
    }
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.publishedAt.localeCompare(a.publishedAt);
  });

  const total = sorted.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, Math.floor(requestedPage)), pageCount);
  const start = (page - 1) * PAGE_SIZE;

  return {
    items: sorted.slice(start, start + PAGE_SIZE),
    total,
    page,
    pageCount,
    sort,
  };
}
