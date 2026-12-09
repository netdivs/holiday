import { mkdir, writeFile, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "PROPERTIES");
const OUT = path.join(ROOT, "public", "images", "properties");
const MANIFEST = path.join(ROOT, "src", "lib", "content", "generated-properties.json");

const AREAS = [
  {
    folder: "BURJ KHALIFA PROPERTIES",
    slug: "burj-khalifa-properties",
    name: "Burj Khalifa Properties",
    kind: "collection",
    properties: [
      { folder: "PROPERTY 1", slug: "burj-khalifa-residence-i", title: "Burj Khalifa Residence I" },
      { folder: "PROPERTY 2", slug: "burj-khalifa-residence-ii", title: "Burj Khalifa Residence II" },
    ],
  },
  {
    folder: "BUSINESS BAY",
    slug: "business-bay",
    name: "Business Bay",
    kind: "community",
    properties: [
      { folder: "PROPERTY 1", slug: "business-bay-residence", title: "Business Bay Residence" },
    ],
  },
  {
    folder: "CITY WALK",
    slug: "city-walk",
    name: "City Walk",
    kind: "community",
    properties: [
      { folder: ".", slug: "city-walk-residence", title: "City Walk Residence" },
    ],
  },
  {
    folder: "CREEK HARBOUR",
    slug: "creek-harbour",
    name: "Creek Harbour",
    kind: "community",
    properties: [
      { folder: "PROPERTY 1", slug: "seagate-residence", title: "Seagate Residence" },
      { folder: "PROPERTY 2", slug: "creek-harbour-residence-ii", title: "Creek Harbour Residence II" },
      { folder: "PRPERTY 3", slug: "creek-harbour-residence-iii", title: "Creek Harbour Residence III" },
    ],
  },
  {
    folder: "DOWNTOWN DUBAI",
    slug: "downtown-dubai",
    name: "Downtown Dubai",
    kind: "community",
    properties: [
      { folder: "PROPERTY 1", slug: "downtown-dubai-residence", title: "Downtown Dubai Residence" },
    ],
  },
  {
    folder: "JUMERIAH",
    slug: "jumeirah",
    name: "Jumeirah",
    kind: "community",
    properties: [
      { folder: "PROPERTY 1", slug: "la-voile-405", title: "La Voile 405" },
      { folder: "PROPERTY 2", slug: "jumeirah-residence-ii", title: "Jumeirah Residence II" },
      { folder: "PROPERTY 3", slug: "jumeirah-residence-iii", title: "Jumeirah Residence III" },
    ],
  },
  {
    folder: "MARINA",
    slug: "marina",
    name: "Marina",
    kind: "community",
    properties: [
      { folder: "PROPERTY 1", slug: "marina-residence", title: "Marina Residence" },
    ],
  },
];

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function listImages(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
}

async function blurDataUrl(input) {
  const buffer = await sharp(input)
    .rotate()
    .resize(18, 18, { fit: "inside" })
    .webp({ quality: 35 })
    .toBuffer();
  return `data:image/webp;base64,${buffer.toString("base64")}`;
}

async function processImage(input, output, alt) {
  await mkdir(path.dirname(output), { recursive: true });
  const result = await sharp(input)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82, effort: 4 })
    .toFile(output);

  return {
    src: `/images/properties/${path.relative(OUT, output).split(path.sep).join("/")}`,
    width: result.width,
    height: result.height,
    blurDataURL: await blurDataUrl(input),
    alt,
  };
}

const manifest = { generatedAt: new Date().toISOString(), areas: [] };

for (const area of AREAS) {
  const areaEntry = {
    slug: area.slug,
    name: area.name,
    kind: area.kind,
    properties: [],
  };

  for (const property of area.properties) {
    const sourceDir = path.join(SOURCE, area.folder, property.folder);
    const files = await listImages(sourceDir);
    if (files.length === 0) {
      throw new Error(`No images found in ${sourceDir}`);
    }

    const images = [];
    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      const output = path.join(
        OUT,
        area.slug,
        property.slug,
        `${String(index + 1).padStart(2, "0")}.webp`,
      );
      const alt = `${property.title}, ${area.name}, Dubai — photograph ${index + 1}`;
      const image = await processImage(path.join(sourceDir, file), output, alt);
      images.push(image);
    }

    areaEntry.properties.push({
      slug: property.slug,
      title: property.title,
      sourceFolder: path.join(area.folder, property.folder),
      images,
      cover: images[0],
    });

    console.log(`${area.name} / ${property.title}: ${images.length} images`);
  }

  areaEntry.cover = areaEntry.properties[0]?.cover ?? null;
  manifest.areas.push(areaEntry);
}

await mkdir(path.dirname(MANIFEST), { recursive: true });
await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

console.log(`\nManifest written to ${path.relative(ROOT, MANIFEST)}`);
console.log(`Total properties: ${manifest.areas.reduce((total, area) => total + area.properties.length, 0)}`);
console.log(`Total images: ${manifest.areas.reduce((total, area) => total + area.properties.reduce((count, property) => count + property.images.length, 0), 0)}`);
