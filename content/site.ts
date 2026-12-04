export interface NavItem {
  index: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: "linkedin" | "github" | "leetcode";
  label: string;
  href: string; // Set URL to enable; "TODO" suppresses rendering cleanly
}

export const SITE_CONFIG = {
  name: "Abhik Ghosh",
  handle: "Abthedev",
  monogram: "AG",
  titleTemplate: "%s — Abhik Ghosh",
  defaultTitle: "Abhik Ghosh — AI/ML Engineer & Full-Stack Developer",
  description:
    "Portfolio index of Abhik Ghosh, final-year B.Tech CSE (AI) student building machine learning systems and full-stack software.",
  roleLine: "AI/ML engineer · Full-stack developer",
  gradLine: "Final-year B.Tech CSE (AI), graduating 2027",
  availabilityLine:
    "Open to full-time roles in AI/ML and full-stack engineering.",
  email: "abhik555@hotmail.com",
  resumeHref: "/resume.pdf",
  locationLabel: "TODO", // e.g., "Bengaluru, India"
  timeZone: "Asia/Kolkata",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  personalSiteUrl: "TODO",
  contactFormEndpoint: "", // Optional Formspree/Web3Forms endpoint
  copyrightYear: 2026,
  nav: [
    { index: "01", label: "Projects", href: "/projects" },
    { index: "02", label: "Experience", href: "/experience" },
    { index: "03", label: "About", href: "/about" },
    { index: "04", label: "Certifications", href: "/certifications" },
    { index: "05", label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  socials: [
    { id: "linkedin", label: "LinkedIn", href: "TODO" },
    { id: "github", label: "GitHub", href: "TODO" },
    { id: "leetcode", label: "LeetCode", href: "TODO" },
  ] satisfies SocialLink[],
  routeTitles: {
    "/": { index: "00", label: "Home" },
    "/projects": { index: "01", label: "Projects" },
    "/experience": { index: "02", label: "Experience" },
    "/about": { index: "03", label: "About" },
    "/certifications": { index: "04", label: "Certifications" },
    "/contact": { index: "05", label: "Contact" },
  } as Record<string, { index: string; label: string }>,
} as const;
