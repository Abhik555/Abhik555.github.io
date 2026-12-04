import fs from "node:fs";
import path from "node:path";
import { SITE_CONFIG } from "@/content/site";

const IMAGE_EXTENSIONS = [".avif", ".webp", ".png", ".jpg", ".jpeg"];

export function resolveProjectAssets(slug: string): {
  coverImage: string | null;
  galleryImages: string[];
} {
  const dir = path.join(process.cwd(), "public", "projects", slug);
  if (!fs.existsSync(dir)) {
    return { coverImage: null, galleryImages: [] };
  }

  const files = fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase()))
    .sort();

  const coverFile =
    files.find((f) => path.parse(f).name.toLowerCase() === "cover") ?? null;
  const galleryFiles = files.filter((f) => f !== coverFile);

  return {
    coverImage: coverFile ? `/projects/${slug}/${coverFile}` : null,
    galleryImages: galleryFiles.map((f) => `/projects/${slug}/${f}`),
  };
}

export function hasPublicPortrait(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", "portrait.jpg"));
}

export function hasResumePdf(): boolean {
  const relativePath = SITE_CONFIG.resumeHref.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", relativePath));
}
