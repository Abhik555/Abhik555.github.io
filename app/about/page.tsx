import type { Metadata } from "next";
import { hasPublicPortrait } from "@/lib/project-assets";
import { AboutView } from "@/components/sections/AboutView";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, technical stack across languages, frameworks, and tools, and full-time engineering availability of Abhik Ghosh.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const hasPortrait = hasPublicPortrait();
  return <AboutView hasPortrait={hasPortrait} />;
}
