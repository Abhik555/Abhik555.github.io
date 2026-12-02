import { PROJECTS } from "@/content/projects";
import { resolveProjectAssets } from "@/lib/project-assets";
import { HomeHero } from "@/components/sections/HomeHero";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import {
  SelectedWork,
  type ProjectWithAsset,
} from "@/components/sections/SelectedWork";
import { ExperienceTeaser } from "@/components/sections/ExperienceTeaser";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ContactCta } from "@/components/sections/ContactCta";

export default function HomePage() {
  const projectsWithAssets: ProjectWithAsset[] = PROJECTS.map((project) => ({
    ...project,
    resolvedCoverImage: resolveProjectAssets(project.slug).coverImage,
  }));

  return (
    <>
      <HomeHero />
      <SkillsMarquee />
      <SelectedWork projects={projectsWithAssets} />
      <ExperienceTeaser />
      <AboutTeaser />
      <ContactCta />
    </>
  );
}
