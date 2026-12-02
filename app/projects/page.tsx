import type { Metadata } from "next";
import { PROJECTS } from "@/content/projects";
import { resolveProjectAssets } from "@/lib/project-assets";
import { ProjectsIndexClient } from "@/components/sections/ProjectsIndexClient";
import type { ProjectWithAsset } from "@/components/sections/SelectedWork";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Indexed case studies by Abhik Ghosh covering multi-modal GANs, fine-tuned transformers, computer vision, and Flutter applications.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projectsWithAssets: ProjectWithAsset[] = PROJECTS.map((project) => ({
    ...project,
    resolvedCoverImage: resolveProjectAssets(project.slug).coverImage,
  }));

  return (
    <section className="surface-ink py-16 sm:py-24">
      <div className="container-grid">
        <div className="pb-12 sm:pb-16">
          <div className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            01 · PROJECTS INDEX
          </div>
          <h1
            tabIndex={-1}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight focus:outline-none"
          >
            Projects
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[var(--ink-muted)] max-w-[60ch] leading-relaxed">
            Four machine learning, full-stack, and mobile systems built from
            model training through production interfaces.
          </p>
        </div>

        <ProjectsIndexClient projects={projectsWithAssets} />
      </div>
    </section>
  );
}
