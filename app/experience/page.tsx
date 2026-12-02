import type { Metadata } from "next";
import { ExperienceView } from "@/components/sections/ExperienceView";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work experience, AI internship, B.Tech CSE (AI) education, academic achievements, and certifications of Abhik Ghosh.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <ExperienceView />;
}
