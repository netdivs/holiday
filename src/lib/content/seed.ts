import manifest from "./generated-properties.json";
import type { Amenity, Area, ImageAsset, Property, PropertyType } from "./types";

type GeneratedImage = ImageAsset;
type GeneratedProperty = {
  slug: string;
  title: string;
  sourceFolder: string;
  images: GeneratedImage[];
  cover: GeneratedImage;
};
type GeneratedArea = {
  slug: string;
  name: string;
  kind: "community" | "collection";
  cover: GeneratedImage | null;
  properties: GeneratedProperty[];
};

const generated = manifest as { areas: GeneratedArea[] };

const generatedProperties = new Map(
  generated.areas.flatMap((area) => area.properties.map((property) => [property.slug, property] as const)),
);

function generatedProperty(slug: string): GeneratedProperty {
  const property = generatedProperties.get(slug);
  if (!property) throw new Error(`Missing generated property: ${slug}`);
  return property;
}

function image(slug: string, fileNumber: string): ImageAsset {
  const property = generatedProperty(slug);
  const suffix = `/${fileNumber.padStart(2, "0")}.webp`;
  const match = property.images.find((item) => item.src.endsWith(suffix));
  if (!match) throw new Error(`Missing image ${fileNumber} for ${slug}`);
  return match;
}

export const heroImage = image("burj-khalifa-residence-i", "04");

export const areaDefinitions = [
  {
    name: "Downtown Dubai",
    slug: "downtown-dubai",
    kind: "community" as const,
    cover: image("downtown-dubai-residence", "07"),
    shortDescription: "The centre of the city, with the Burj Khalifa and Dubai Mall on the doorstep.",
    description: `Downtown Dubai is the city at its most concentrated: the Burj Khalifa above, the Dubai Fountain below, and a walkable grid of restaurants, galleries and residences in between. Staying here puts the city's defining landmarks within a short walk of your front door.

A Downtown stay suits guests who want energy and convenience without giving up a sense of calm. The residences in our collection are chosen for their address first, then for the quiet, considered interiors that make them feel like a home rather than a hotel room.

**Good to know:** this is the most central base for a first Dubai visit. Expect evening energy, easy access to the Dubai Mall, and skyline views from many of the residences.`,
    seoTitle: "Downtown Dubai Holiday Homes | Qamar Holiday Homes",
    seoDescription:
      "Considered holiday homes in Downtown Dubai, moments from the Burj Khalifa, Dubai Mall and the Dubai Fountain. Enquire directly with Qamar.",
  },
  {
    name: "Marina",
    slug: "dubai-marina",
    kind: "community" as const,
    cover: image("marina-residence", "10"),
    shortDescription: "Waterfront living, promenade walks and the city's most relaxed evening pace.",
    description: `The marina is Dubai at water level. A seven-kilometre promenade links cafés, restaurants and residential towers, with yachts moving through the harbour and the beach a short walk away.

It is a natural base for guests who want to walk to dinner, take a morning run beside the water, or spend the day between the beach and the city. Our marina residences are selected for their outlook, their light and their connection to the promenade.

**Good to know:** the marina is lively in the evening and particularly well placed for beach access, waterfront dining and boat trips.`,
    seoTitle: "Dubai Marina Holiday Homes & Serviced Apartments | Qamar",
    seoDescription:
      "Stay in a considered Dubai Marina holiday home with waterfront views, promenade dining and easy beach access. Enquire directly with Qamar.",
  },
  {
    name: "Burj Khalifa Properties",
    slug: "burj-khalifa-properties",
    kind: "collection" as const,
    cover: image("burj-khalifa-residence-i", "05"),
    shortDescription: "A curated collection of residences with the Burj Khalifa at their centre.",
    description: `Burj Khalifa Properties is a curated Qamar collection, not an official Dubai community. It brings together residences that place the Burj Khalifa at the centre of the stay — whether through an outlook towards it, a Downtown address, or both.

The collection is intentionally small. Each residence is selected for the quality of its address and the calm of its interior, then presented with the same direct, personal service as the rest of the Qamar portfolio.

**Good to know:** for a first visit to Dubai, a residence in this collection offers the most immediate sense of the city's scale and skyline.`,
    seoTitle: "Burj Khalifa Properties | Curated Dubai Residences | Qamar",
    seoDescription:
      "A curated Qamar collection of residences centred on the Burj Khalifa and Downtown Dubai. Explore the collection and enquire directly.",
  },
  {
    name: "Creek Harbour",
    slug: "creek-harbour",
    kind: "community" as const,
    cover: image("creek-harbour-residence-iii", "09"),
    shortDescription: "A newer waterfront district with open sky, skyline views and room to breathe.",
    description: `Creek Harbour is one of Dubai's newer waterfront districts, arranged around a marina, a long promenade and uninterrupted views back towards the city skyline. It feels more open than the centre, with space for walking, cycling and slow mornings by the water.

The district suits guests who want a quieter base without leaving the city. Downtown is within easy reach, while the immediate neighbourhood is built around the water, the creek and the skyline beyond it.

**Good to know:** Creek Harbour is particularly good for families and longer stays, with a calmer pace and generous outdoor space.`,
    seoTitle: "Dubai Creek Harbour Holiday Homes | Qamar Holiday Homes",
    seoDescription:
      "Considered holiday homes in Dubai Creek Harbour with waterfront views, a calm promenade and easy access to Downtown Dubai.",
  },
  {
    name: "Jumeirah",
    slug: "jumeirah",
    kind: "community" as const,
    cover: image("la-voile-405", "11"),
    shortDescription: "Beachside neighbourhood living, low-rise streets and a slower Dubai rhythm.",
    description: `Jumeirah is the quieter, beachside side of Dubai: low-rise streets, independent cafés, the beach and a more residential rhythm. It is where the city feels less like a skyline and more like a place to live.

Our Jumeirah residences suit guests who want the beach within reach and a calmer base from which to explore. The neighbourhood is well placed for the coast, Jumeirah's dining scene and an easy drive into the centre.

**Good to know:** Jumeirah is best explored by car or taxi. It rewards guests who prefer neighbourhood life over a high-rise address.`,
    seoTitle: "Jumeirah Holiday Homes & Beachside Stays | Qamar",
    seoDescription:
      "Considered holiday homes in Jumeirah, Dubai, close to the beach and the neighbourhood's cafés and restaurants. Enquire with Qamar.",
  },
  {
    name: "Business Bay",
    slug: "business-bay",
    kind: "community" as const,
    cover: image("business-bay-residence", "07"),
    shortDescription: "A central, connected base between Downtown, the creek and the city's business district.",
    description: `Business Bay sits between Downtown and the creek, with the Dubai Water Canal running through it. It is a practical, connected base for guests who want the city within easy reach, whether for work, dining or the main sights.

The district has a growing restaurant and café scene, a waterfront promenade and quick access to Downtown, the Dubai Mall and the airport road. Our Business Bay residence is chosen for its central position and its calm interiors.

**Good to know:** Business Bay is one of the most convenient bases for a mixed work-and-leisure stay.`,
    seoTitle: "Business Bay Holiday Homes & Serviced Apartments | Qamar",
    seoDescription:
      "Stay in a considered Business Bay holiday home, centrally placed between Downtown Dubai, the Dubai Water Canal and the city's business district.",
  },
  {
    name: "City Walk",
    slug: "city-walk",
    kind: "community" as const,
    cover: image("city-walk-residence", "09"),
    shortDescription: "A walkable, design-led quarter between Downtown and the beach.",
    description: `City Walk is a compact, design-led neighbourhood of residences, cafés and boutiques, arranged around walkable streets rather than a single tower. It sits between Downtown and the coast, with the beach a short drive away.

It is a good fit for guests who want to walk to breakfast, browse independent shops and return to a calm, contemporary residence at the end of the day. The neighbourhood feels more curated than the city centre, and more urban than the beach.

**Good to know:** City Walk is particularly well suited to couples and guests who value design, dining and walkability.`,
    seoTitle: "City Walk Holiday Homes & Serviced Residences | Qamar",
    seoDescription:
      "Considered holiday homes in City Walk, Dubai, a walkable design-led quarter between Downtown and the beach. Enquire directly with Qamar.",
  },
];

const propertyMeta: Record<
  string,
  {
    areaSlug: string;
    collectionSlugs?: string[];
    buildingName?: string;
    shortDescription: string;
    description: string;
    featured?: boolean;
    publishedAt: string;
  }
> = {
  "burj-khalifa-residence-i": {
    areaSlug: "downtown-dubai",
    collectionSlugs: ["burj-khalifa-properties"],
    shortDescription: "A Burj Khalifa residence in the heart of Downtown Dubai.",
    description: `A residence within the Burj Khalifa collection, placed at the centre of Downtown Dubai. The home is part of a small, curated Qamar collection and is presented with direct, personal service from first enquiry to the end of the stay.

Full residence details, including layout, capacity and current rates, are available on request. Our team will send the residence fact sheet and advise on the best fit for your dates.

**The collection:** Burj Khalifa Properties is a curated Qamar collection, not an official Dubai community.`,
    featured: true,
    publishedAt: "2026-12-01",
  },
  "burj-khalifa-residence-ii": {
    areaSlug: "downtown-dubai",
    collectionSlugs: ["burj-khalifa-properties"],
    shortDescription: "A second Burj Khalifa residence in the Qamar collection.",
    description: `A second residence in the Burj Khalifa collection, with Downtown Dubai on the doorstep and the city's landmarks within easy reach. The home is part of a deliberately small collection, chosen for its address and its sense of calm.

Full residence details, including layout, capacity and current rates, are available on request. Our team will send the residence fact sheet and advise on the best fit for your dates.

**The collection:** Burj Khalifa Properties is a curated Qamar collection, not an official Dubai community.`,
    publishedAt: "2026-11-20",
  },
  "business-bay-residence": {
    areaSlug: "business-bay",
    shortDescription: "A central Business Bay residence with the city within easy reach.",
    description: `A central residence in Business Bay, well placed for Downtown, the Dubai Water Canal and the city's business district. It is a practical base for a work trip or a mixed work-and-leisure stay, with a calm interior to return to at the end of the day.

Full residence details, including layout, capacity and current rates, are available on request.`,
    publishedAt: "2026-11-12",
  },
  "city-walk-residence": {
    areaSlug: "city-walk",
    shortDescription: "A walkable City Walk residence in a design-led quarter.",
    description: `A residence in City Walk, one of Dubai's most walkable and design-led neighbourhoods. Cafés, boutiques and restaurants are close at hand, with Downtown and the beach a short drive away.

Full residence details, including layout, capacity and current rates, are available on request.`,
    publishedAt: "2026-11-05",
  },
  "seagate-residence": {
    areaSlug: "creek-harbour",
    buildingName: "Seagate",
    shortDescription: "A Creek Harbour residence in the Seagate building.",
    description: `A residence at Seagate in Creek Harbour, with the waterfront, promenade and skyline views that define the district. The home is a calm base for a longer stay, with Downtown Dubai within easy reach.

Full residence details, including layout, capacity and current rates, are available on request.`,
    publishedAt: "2026-10-28",
  },
  "creek-harbour-residence-ii": {
    areaSlug: "creek-harbour",
    shortDescription: "A Creek Harbour residence with open sky and a waterfront setting.",
    description: `A Creek Harbour residence arranged for slow mornings and skyline evenings. The district is built around the water, with a long promenade for walking and cycling and a calmer pace than the city centre.

Full residence details, including layout, capacity and current rates, are available on request.`,
    publishedAt: "2026-10-16",
  },
  "creek-harbour-residence-iii": {
    areaSlug: "creek-harbour",
    shortDescription: "A waterfront Creek Harbour residence with skyline views.",
    description: `A waterfront residence in Creek Harbour, with the promenade, the marina and the city skyline close by. It is a good fit for families and longer stays, with more space and a quieter rhythm than the centre.

Full residence details, including layout, capacity and current rates, are available on request.`,
    featured: true,
    publishedAt: "2026-12-03",
  },
  "downtown-dubai-residence": {
    areaSlug: "downtown-dubai",
    shortDescription: "A Downtown Dubai residence at the centre of the city.",
    description: `A Downtown Dubai residence for guests who want the city's landmarks, dining and shopping within walking distance. The Burj Khalifa, Dubai Mall and the Dubai Fountain are all part of the immediate neighbourhood.

Full residence details, including layout, capacity and current rates, are available on request.`,
    featured: true,
    publishedAt: "2026-11-28",
  },
  "la-voile-405": {
    areaSlug: "jumeirah",
    buildingName: "La Voile",
    shortDescription: "A Jumeirah residence at La Voile, close to the beach and cafés.",
    description: `A Jumeirah residence at La Voile, in one of Dubai's most established beachside neighbourhoods. The beach, independent cafés and Jumeirah's dining scene are all within easy reach, with a calmer residential rhythm than the city centre.

Full residence details, including layout, capacity and current rates, are available on request.`,
    featured: true,
    publishedAt: "2026-11-24",
  },
  "jumeirah-residence-ii": {
    areaSlug: "jumeirah",
    shortDescription: "A Jumeirah residence for a quieter, beachside stay.",
    description: `A Jumeirah residence in a low-rise, beachside part of the city. It suits guests who want the coast within reach and a more residential base from which to explore Dubai.

Full residence details, including layout, capacity and current rates, are available on request.`,
    publishedAt: "2026-10-30",
  },
  "jumeirah-residence-iii": {
    areaSlug: "jumeirah",
    shortDescription: "A Jumeirah residence with the neighbourhood on its doorstep.",
    description: `A third Jumeirah residence in the Qamar collection, close to the neighbourhood's cafés, beaches and quiet residential streets. A considered base for guests who prefer a slower Dubai rhythm.

Full residence details, including layout, capacity and current rates, are available on request.`,
    publishedAt: "2026-10-10",
  },
  "marina-residence": {
    areaSlug: "dubai-marina",
    shortDescription: "A marina-side residence with the promenade and water close at hand.",
    description: `A residence in the marina, with the promenade, waterfront dining and the beach within easy reach. It is a natural base for guests who want to walk to dinner, run beside the water or spend the day between the city and the coast.

Full residence details, including layout, capacity and current rates, are available on request.`,
    featured: true,
    publishedAt: "2026-12-05",
  },
};

const propertyCovers: Record<string, ImageAsset> = {
  "burj-khalifa-residence-i": image("burj-khalifa-residence-i", "04"),
  "burj-khalifa-residence-ii": image("burj-khalifa-residence-ii", "03"),
  "business-bay-residence": image("business-bay-residence", "07"),
  "city-walk-residence": image("city-walk-residence", "07"),
  "seagate-residence": image("seagate-residence", "01"),
  "creek-harbour-residence-ii": image("creek-harbour-residence-ii", "04"),
  "creek-harbour-residence-iii": image("creek-harbour-residence-iii", "09"),
  "downtown-dubai-residence": image("downtown-dubai-residence", "07"),
  "la-voile-405": image("la-voile-405", "11"),
  "jumeirah-residence-ii": image("jumeirah-residence-ii", "09"),
  "jumeirah-residence-iii": image("jumeirah-residence-iii", "02"),
  "marina-residence": image("marina-residence", "10"),
};

const allProperties: Property[] = generated.areas.flatMap((area) =>
  area.properties.map((property) => {
    const meta = propertyMeta[property.slug];
    if (!meta) throw new Error(`Missing property metadata: ${property.slug}`);
    const primaryArea = areaDefinitions.find((entry) => entry.slug === meta.areaSlug);
    if (!primaryArea) throw new Error(`Missing area for ${property.slug}: ${meta.areaSlug}`);
    const cover = propertyCovers[property.slug] ?? property.images[0];
    return {
      id: property.slug,
      slug: property.slug,
      title: property.title,
      areaSlug: meta.areaSlug,
      areaName: primaryArea.name,
      collectionSlugs: meta.collectionSlugs ?? [],
      buildingName: meta.buildingName ?? null,
      propertyTypeName: "Apartments",
      propertyTypeSlug: "apartments",
      bedrooms: null,
      bathrooms: null,
      maxGuests: null,
      sizeSqft: null,
      nightlyPrice: null,
      weeklyPrice: null,
      monthlyPrice: null,
      currency: "AED",
      shortDescription: meta.shortDescription,
      description: meta.description,
      amenitySlugs: [],
      images: property.images,
      cover,
      featured: meta.featured ?? false,
      publishedAt: meta.publishedAt,
      seoTitle: `${property.title}, ${primaryArea.name} | Qamar Holiday Homes`,
      seoDescription: meta.shortDescription,
    } satisfies Property;
  }),
);

const areaCovers: Record<string, ImageAsset> = {
  "downtown-dubai": image("downtown-dubai-residence", "07"),
  "dubai-marina": image("marina-residence", "10"),
  "burj-khalifa-properties": image("burj-khalifa-residence-i", "05"),
  "creek-harbour": image("creek-harbour-residence-iii", "09"),
  jumeirah: image("la-voile-405", "11"),
  "business-bay": image("business-bay-residence", "07"),
  "city-walk": image("city-walk-residence", "09"),
};

export const properties = allProperties;

export const areas: Area[] = areaDefinitions.map((definition) => {
  const propertyCount = allProperties.filter(
    (property) =>
      property.areaSlug === definition.slug || property.collectionSlugs.includes(definition.slug),
  ).length;
  const cover = areaCovers[definition.slug];
  if (!cover) throw new Error(`Missing area cover: ${definition.slug}`);
  return {
    id: definition.slug,
    name: definition.name,
    slug: definition.slug,
    kind: definition.kind,
    shortDescription: definition.shortDescription,
    description: definition.description,
    cover,
    propertyCount,
    featured: true,
    seoTitle: definition.seoTitle,
    seoDescription: definition.seoDescription,
  };
});

export const propertyTypes: PropertyType[] = [
  {
    id: "apartments",
    name: "Apartments",
    slug: "apartments",
    description:
      "City residences, waterfront homes and skyline apartments across Dubai's most considered addresses.",
    image: image("marina-residence", "04"),
    propertyCount: allProperties.length,
  },
];

export const amenities: Amenity[] = [
  { name: "Wi-Fi", slug: "wifi", icon: "Wifi" },
  { name: "Air conditioning", slug: "air-conditioning", icon: "Wind" },
  { name: "Pool", slug: "pool", icon: "Waves" },
  { name: "Gym", slug: "gym", icon: "Dumbbell" },
  { name: "Parking", slug: "parking", icon: "CircleParking" },
  { name: "Sea view", slug: "sea-view", icon: "Sailboat" },
  { name: "Balcony", slug: "balcony", icon: "Sun" },
  { name: "Kitchen", slug: "kitchen", icon: "CookingPot" },
  { name: "Washing machine", slug: "washing-machine", icon: "WashingMachine" },
  { name: "Concierge", slug: "concierge", icon: "Bell" },
  { name: "Beach access", slug: "beach-access", icon: "Umbrella" },
  { name: "Workspace", slug: "workspace", icon: "Laptop" },
  { name: "Family friendly", slug: "family-friendly", icon: "Users" },
  { name: "Pets on request", slug: "pets-on-request", icon: "PawPrint" },
];

export const faqItems = [
  {
    question: "How do I book a Qamar residence?",
    answer:
      "Send us an enquiry with your preferred dates, the number of guests and the area you have in mind. We will confirm the residence, the rate and the next steps directly. There is no online booking or payment in this first version of the site.",
  },
  {
    question: "Are the rates shown on the website final?",
    answer:
      "Where a rate is shown, it is a guide for the residence and dates indicated. Where no rate is shown, the stay is priced on request. We confirm the full rate and terms in writing before you commit.",
  },
  {
    question: "What is the minimum stay?",
    answer:
      "Minimum stays vary by residence and season. Tell us your dates and we will confirm the minimum stay and any seasonal conditions for the home you are considering.",
  },
  {
    question: "Can I see more photographs and floor plans?",
    answer:
      "Yes. Each residence has a full photograph set, and we can share additional images, the layout and the residence fact sheet on request.",
  },
  {
    question: "Do you offer airport transfers or a concierge?",
    answer:
      "We can advise on transfers, dining and things to do, and we will confirm which services are available for your chosen residence before you book.",
  },
  {
    question: "Which areas of Dubai do you cover?",
    answer:
      "Our current collection covers Downtown Dubai, Marina, Burj Khalifa Properties, Creek Harbour, Jumeirah, Business Bay and City Walk, with more areas added as the collection grows.",
  },
];
