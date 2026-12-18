import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { ImageAsset } from "@/lib/content/types";

export const MAX_PROPERTY_IMAGES = 12;
export const MAX_IMAGE_BYTES = 12 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"] as const;

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads", "properties");
const ACCEPTED = new Set<string>(ACCEPTED_IMAGE_TYPES);

export class UploadError extends Error {}

async function blurDataUrl(buffer: Buffer): Promise<string> {
  const tiny = await sharp(buffer, { failOn: "none" })
    .rotate()
    .resize(18, 18, { fit: "inside" })
    .webp({ quality: 35 })
    .toBuffer();
  return `data:image/webp;base64,${tiny.toString("base64")}`;
}

export async function saveUploadedPropertyImages({
  slug,
  title,
  areaName,
  files,
}: {
  slug: string;
  title: string;
  areaName: string;
  files: File[];
}): Promise<ImageAsset[]> {
  if (files.length === 0) {
    throw new UploadError("Add at least one photograph.");
  }
  if (files.length > MAX_PROPERTY_IMAGES) {
    throw new UploadError(`Upload up to ${MAX_PROPERTY_IMAGES} photographs.`);
  }

  const dir = path.join(UPLOAD_ROOT, slug);
  const images: ImageAsset[] = [];

  try {
    await mkdir(dir, { recursive: true });

    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      if (!ACCEPTED.has(file.type)) {
        throw new UploadError(
          `${file.name || "That file"} is not a supported image. Use JPEG, PNG, WebP or AVIF.`,
        );
      }
      if (file.size > MAX_IMAGE_BYTES) {
        throw new UploadError(
          `${file.name || "That photograph"} is larger than ${Math.round(MAX_IMAGE_BYTES / (1024 * 1024))} MB.`,
        );
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      const metadata = await sharp(buffer, { failOn: "none" }).metadata();
      if (!metadata.width || !metadata.height) {
        throw new UploadError(`${file.name || "That photograph"} could not be read.`);
      }

      const filename = `${String(index + 1).padStart(2, "0")}.webp`;
      const result = await sharp(buffer, { failOn: "none" })
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(path.join(dir, filename));

      images.push({
        src: `/uploads/properties/${slug}/${filename}`,
        width: result.width,
        height: result.height,
        blurDataURL: await blurDataUrl(buffer),
        alt: `${title}, ${areaName}, Dubai — photograph ${index + 1}`,
      });
    }
  } catch (error) {
    await rm(dir, { recursive: true, force: true });
    if (error instanceof UploadError) throw error;
    throw new UploadError(
      "One of the photographs could not be processed. Use JPEG, PNG, WebP or AVIF images.",
    );
  }

  return images;
}

export async function deleteUploadedPropertyImages(slug: string): Promise<void> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return;
  await rm(path.join(UPLOAD_ROOT, slug), { recursive: true, force: true });
}
