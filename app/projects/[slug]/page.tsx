import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/content/projects";
import { resolveProjectAssets } from "@/lib/project-assets";
import { CaseStudyView } from "@/components/sections/CaseStudyView";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.shortTitle,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(slug);
  const assets = resolveProjectAssets(slug);
  const nextAssets = resolveProjectAssets(nextProject.slug);

  return (
    <CaseStudyView
      project={project}
      nextProject={nextProject}
      coverImage={assets.coverImage}
      nextCoverImage={nextAssets.coverImage}
      galleryImages={assets.galleryImages}
    />
  );
}
