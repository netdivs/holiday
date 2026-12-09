import type { Property } from "@/lib/content/types";

const numberFormatter = new Intl.NumberFormat("en-AE", {
  maximumFractionDigits: 0,
});

export function formatPrice(property: Property): string {
  if (property.nightlyPrice === null) return "Price on request";
  return `${property.currency} ${numberFormatter.format(property.nightlyPrice)} / night`;
}

export function formatPriceShort(property: Property): string {
  if (property.nightlyPrice === null) return "Price on request";
  return `${property.currency} ${numberFormatter.format(property.nightlyPrice)}`;
}

export function propertyFacts(property: Property): string[] {
  const facts: string[] = [];
  if (property.bedrooms !== null) {
    facts.push(`${property.bedrooms} ${property.bedrooms === 1 ? "bedroom" : "bedrooms"}`);
  }
  if (property.bathrooms !== null) {
    facts.push(`${property.bathrooms} ${property.bathrooms === 1 ? "bathroom" : "bathrooms"}`);
  }
  if (property.maxGuests !== null) {
    facts.push(`Up to ${property.maxGuests} guests`);
  }
  return facts;
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function countLabel(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
