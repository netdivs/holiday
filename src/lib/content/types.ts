export type AreaKind = "community" | "collection";

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  alt: string;
};

export type Area = {
  id: string;
  name: string;
  slug: string;
  kind: AreaKind;
  shortDescription: string;
  description: string;
  cover: ImageAsset;
  propertyCount: number;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
};

export type PropertyType = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: ImageAsset | null;
  propertyCount: number;
};

export type Property = {
  id: string;
  slug: string;
  title: string;
  areaSlug: string;
  areaName: string;
  collectionSlugs: string[];
  buildingName: string | null;
  propertyTypeName: string;
  propertyTypeSlug: string;
  bedrooms: number | null;
  bathrooms: number | null;
  maxGuests: number | null;
  sizeSqft: number | null;
  nightlyPrice: number | null;
  weeklyPrice: number | null;
  monthlyPrice: number | null;
  currency: string;
  shortDescription: string;
  description: string;
  amenitySlugs: string[];
  images: ImageAsset[];
  cover: ImageAsset;
  featured: boolean;
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
};

export type Amenity = {
  name: string;
  slug: string;
  icon: string;
};

export type InquiryInput = {
  name: string;
  email: string;
  phone?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  message: string;
  propertySlug?: string;
  source: "homepage" | "property" | "contact";
  consent: boolean;
};
