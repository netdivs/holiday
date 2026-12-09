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
