"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  adminPassword,
  clearAdminSession,
  createAdminSession,
  isAdmin,
} from "@/lib/cms/auth";
import { updateCms, type CmsData, type FaqEntry, type Testimonial } from "@/lib/cms/overrides";
import {
  deleteUploadedPropertyImages,
  MAX_IMAGE_BYTES,
  MAX_PROPERTY_IMAGES,
  saveUploadedPropertyImages,
  UploadError,
} from "@/lib/cms/uploads";
import {
  getAmenities,
  getAreas,
  getProperties,
  getPropertyTypes,
} from "@/lib/content/queries";
import type { ImageAsset, Property } from "@/lib/content/types";

async function guard() {
  if (!(await isAdmin())) redirect("/admin/login");
}

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function optionalNumber(formData: FormData, key: string): number | null {
  const value = text(formData, key);
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function checked(formData: FormData, key: string): boolean {
  return formData.get(key) === "on";
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function fileEntries(formData: FormData, key: string): File[] {
  return formData
    .getAll(key)
    .filter(
      (value): value is File =>
        typeof value === "object" &&
        value !== null &&
        "arrayBuffer" in value &&
        "size" in value &&
        (value as File).size > 0,
    );
}

function revalidateAll() {
  revalidatePath("/", "layout");
}

export async function signInAction(formData: FormData): Promise<void> {
  const password = text(formData, "password");
  if (password !== adminPassword()) {
    redirect("/admin/login?error=1");
  }
  await createAdminSession();
  redirect("/admin");
}

export async function signOutAction(): Promise<void> {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function savePropertyAction(formData: FormData): Promise<void> {
  await guard();
  const slug = text(formData, "slug");
  if (!slug) redirect("/admin/properties");

  const amenitySlugs = formData
    .getAll("amenitySlugs")
    .filter((value): value is string => typeof value === "string");

  updateCms((current: CmsData) => ({
    ...current,
    properties: {
      ...current.properties,
      [slug]: {
        title: text(formData, "title") || undefined,
        buildingName: text(formData, "buildingName") || null,
        bedrooms: optionalNumber(formData, "bedrooms"),
        bathrooms: optionalNumber(formData, "bathrooms"),
        maxGuests: optionalNumber(formData, "maxGuests"),
        sizeSqft: optionalNumber(formData, "sizeSqft"),
        nightlyPrice: optionalNumber(formData, "nightlyPrice"),
        weeklyPrice: optionalNumber(formData, "weeklyPrice"),
        monthlyPrice: optionalNumber(formData, "monthlyPrice"),
        currency: text(formData, "currency") || "AED",
        shortDescription: text(formData, "shortDescription") || undefined,
        description: text(formData, "description") || undefined,
        featured: checked(formData, "featured"),
        publishedAt: text(formData, "publishedAt") || undefined,
        amenitySlugs,
        seoTitle: text(formData, "seoTitle") || undefined,
        seoDescription: text(formData, "seoDescription") || undefined,
        coverSrc: text(formData, "coverSrc") || undefined,
      },
    },
  }));

  revalidateAll();
  redirect(`/admin/properties/${slug}?saved=1`);
}

export async function createPropertyAction(formData: FormData): Promise<void> {
  await guard();

  function fail(code: string): never {
    return redirect(`/admin/properties/new?error=${code}`);
  }

  const title = text(formData, "title");
  if (title.length < 2) fail("title");

  const areaSlug = text(formData, "areaSlug");
  const area = getAreas().find((entry) => entry.slug === areaSlug);
  if (!area) fail("area");

  const propertyTypeSlug = text(formData, "propertyTypeSlug") || "apartments";
  const propertyType = getPropertyTypes().find((entry) => entry.slug === propertyTypeSlug);
  if (!propertyType) fail("type");

  const shortDescription = text(formData, "shortDescription");
  if (shortDescription.length < 2) fail("details");

  const files = fileEntries(formData, "images");
  if (files.length === 0 || files.length > MAX_PROPERTY_IMAGES) fail("images");
  if (files.some((file) => file.size > MAX_IMAGE_BYTES)) fail("images");

  const baseSlug = slugify(text(formData, "slug") || title);
  if (!baseSlug) fail("slug");

  const existingSlugs = new Set(getProperties().map((property) => property.slug));
  let slug = baseSlug;
  let suffix = 2;
  while (existingSlugs.has(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const validAmenities = new Set(getAmenities().map((amenity) => amenity.slug));
  const amenitySlugs = Array.from(
    new Set(
      formData
        .getAll("amenitySlugs")
        .filter((value): value is string => typeof value === "string")
        .filter((value) => validAmenities.has(value)),
    ),
  );

  const validCollections = new Set(
    getAreas()
      .filter((entry) => entry.kind === "collection" && entry.slug !== area.slug)
      .map((entry) => entry.slug),
  );
  const collectionSlugs = Array.from(
    new Set(
      formData
        .getAll("collectionSlugs")
        .filter((value): value is string => typeof value === "string")
        .filter((value) => validCollections.has(value)),
    ),
  );

  const rawPublishedAt = text(formData, "publishedAt");
  const publishedAt = /^\d{4}-\d{2}-\d{2}$/.test(rawPublishedAt)
    ? rawPublishedAt
    : new Date().toISOString().slice(0, 10);

  const seoTitle = text(formData, "seoTitle") || `${title}, ${area.name} | Qamar Holiday Homes`;
  const seoDescription = text(formData, "seoDescription") || shortDescription;

  let images: ImageAsset[] = [];
  try {
    images = await saveUploadedPropertyImages({
      slug,
      title,
      areaName: area.name,
      files,
    });
  } catch (error) {
    if (error instanceof UploadError) fail("upload");
    throw error;
  }

  const property: Property = {
    id: slug,
    slug,
    title,
    areaSlug: area.slug,
    areaName: area.name,
    collectionSlugs,
    buildingName: text(formData, "buildingName") || null,
    propertyTypeName: propertyType.name,
    propertyTypeSlug: propertyType.slug,
    bedrooms: optionalNumber(formData, "bedrooms"),
    bathrooms: optionalNumber(formData, "bathrooms"),
    maxGuests: optionalNumber(formData, "maxGuests"),
    sizeSqft: optionalNumber(formData, "sizeSqft"),
    nightlyPrice: optionalNumber(formData, "nightlyPrice"),
    weeklyPrice: optionalNumber(formData, "weeklyPrice"),
    monthlyPrice: optionalNumber(formData, "monthlyPrice"),
    currency: text(formData, "currency") || "AED",
    shortDescription,
    description: text(formData, "description") || shortDescription,
    amenitySlugs,
    images,
    cover: images[0],
    featured: checked(formData, "featured"),
    publishedAt,
    seoTitle,
    seoDescription,
  };

  updateCms((current: CmsData) => ({
    ...current,
    uploadedProperties: [...(current.uploadedProperties ?? []), property],
  }));

  revalidateAll();
  redirect(`/admin/properties/${slug}?created=1`);
}

export async function deleteUploadedPropertyAction(formData: FormData): Promise<void> {
  await guard();
  const slug = text(formData, "slug");
  if (!slug) redirect("/admin/properties");

  let removed = false;
  updateCms((current: CmsData) => {
    const uploaded = current.uploadedProperties ?? [];
    removed = uploaded.some((property) => property.slug === slug);
    if (!removed) return current;

    let properties = current.properties;
    if (properties && slug in properties) {
      const nextProperties = { ...properties };
      delete nextProperties[slug];
      properties = nextProperties;
    }

    return {
      ...current,
      properties,
      uploadedProperties: uploaded.filter((property) => property.slug !== slug),
    };
  });

  if (removed) await deleteUploadedPropertyImages(slug);
  revalidateAll();
  redirect("/admin/properties?deleted=1");
}

export async function saveAreaAction(formData: FormData): Promise<void> {
  await guard();
  const slug = text(formData, "slug");
  if (!slug) redirect("/admin/areas");

  updateCms((current: CmsData) => ({
    ...current,
    areas: {
      ...current.areas,
      [slug]: {
        shortDescription: text(formData, "shortDescription") || undefined,
        description: text(formData, "description") || undefined,
        featured: checked(formData, "featured"),
        seoTitle: text(formData, "seoTitle") || undefined,
        seoDescription: text(formData, "seoDescription") || undefined,
      },
    },
  }));

  revalidateAll();
  redirect(`/admin/areas/${slug}?saved=1`);
}

export async function saveHeroAction(formData: FormData): Promise<void> {
  await guard();

  updateCms((current: CmsData) => ({
    ...current,
    hero: {
      eyebrow: text(formData, "eyebrow"),
      title: text(formData, "title"),
      body: text(formData, "body"),
      imagePropertySlug: text(formData, "imagePropertySlug"),
    },
  }));

  revalidateAll();
  redirect("/admin/content?saved=1");
}

export async function saveFaqsAction(formData: FormData): Promise<void> {
  await guard();

  let faqs: FaqEntry[] = [];
  try {
    const parsed = JSON.parse(text(formData, "payload"));
    if (Array.isArray(parsed)) {
      faqs = parsed
        .map((entry) => ({
          question: String(entry?.question ?? "").trim(),
          answer: String(entry?.answer ?? "").trim(),
        }))
        .filter((entry) => entry.question && entry.answer);
    }
  } catch {
    redirect("/admin/faqs?error=1");
  }

  updateCms((current: CmsData) => ({ ...current, faqs }));
  revalidateAll();
  redirect("/admin/faqs?saved=1");
}

export async function saveTestimonialsAction(formData: FormData): Promise<void> {
  await guard();

  let testimonials: Testimonial[] = [];
  try {
    const parsed = JSON.parse(text(formData, "payload"));
    if (Array.isArray(parsed)) {
      testimonials = parsed
        .map((entry, index) => ({
          id: String(entry?.id ?? `testimonial-${index + 1}`),
          quote: String(entry?.quote ?? "").trim(),
          name: String(entry?.name ?? "").trim(),
          detail: String(entry?.detail ?? "").trim() || undefined,
          rating: Number(entry?.rating) || undefined,
          published: Boolean(entry?.published),
          order: Number(entry?.order) || index + 1,
        }))
        .filter((entry) => entry.quote && entry.name);
    }
  } catch {
    redirect("/admin/testimonials?error=1");
  }

  updateCms((current: CmsData) => ({ ...current, testimonials }));
  revalidateAll();
  redirect("/admin/testimonials?saved=1");
}
