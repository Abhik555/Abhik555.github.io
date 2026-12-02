import type { Metadata } from "next";
import { PROJECTS } from "@/content/projects";
import { SITE_CONFIG } from "@/content/site";
import { PROFILE_CONTENT } from "@/content/profile";
import { resolveProjectAssets } from "@/lib/project-assets";
import { isRealUrl } from "@/lib/utils";
import { HomeHero } from "@/components/sections/HomeHero";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import {
  SelectedWork,
  type ProjectWithAsset,
} from "@/components/sections/SelectedWork";
import { ExperienceTeaser } from "@/components/sections/ExperienceTeaser";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const projectsWithAssets: ProjectWithAsset[] = PROJECTS.map((project) => ({
    ...project,
    resolvedCoverImage: resolveProjectAssets(project.slug).coverImage,
  }));

  const sameAs = SITE_CONFIG.socials
    .map((s) => s.href)
    .filter((href) => isRealUrl(href));

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.handle,
    jobTitle: SITE_CONFIG.roleLine,
    email: `mailto:${SITE_CONFIG.email}`,
    url: SITE_CONFIG.domain,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE_CONTENT.education.institution,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HomeHero />
      <SkillsMarquee />
      <SelectedWork projects={projectsWithAssets} />
      <ExperienceTeaser />
      <AboutTeaser />
      <ContactCta />
    </>
  );
}
