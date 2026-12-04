import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";
import { SITE_CONFIG } from "@/content/site";

const LAST_MODIFIED = "2026-12-02";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/projects",
    "/experience",
    "/about",
    "/certifications",
    "/contact",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route || "/"}`,
      lastModified: LAST_MODIFIED,
    })),
    ...PROJECTS.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: LAST_MODIFIED,
    })),
  ];
}
