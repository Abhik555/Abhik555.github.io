export type CertificationCategory = "ai" | "cloud" | "software";

export interface CertificationEntry {
  id: string;
  index: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificationCategory;
  categoryLabel: string;
  credentialUrl?: string;
}

export const CERTIFICATION_CATEGORIES: {
  id: "all" | CertificationCategory;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "cloud", label: "Cloud & Systems" },
  { id: "software", label: "Software & Mobile" },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "aws-ccp",
    index: "01",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Apr 2026",
    category: "cloud",
    categoryLabel: "Cloud & Systems",
    credentialUrl:
      "https://cp.certmetrics.com/amazon/en/public/verify/credential/70a0761290754ee3b6609230d0271b0d",
  },
  {
    id: "docker-containers",
    index: "02",
    title: "Introduction to Docker and Containers",
    issuer: "Pearson · Coursera",
    date: "Jan 2026",
    category: "cloud",
    categoryLabel: "Cloud & Systems",
  },
  {
    id: "genai-llms",
    index: "03",
    title: "Generative AI Engineering with LLMs Specialization",
    issuer: "IBM · Coursera",
    date: "Jul 2025",
    category: "ai",
    categoryLabel: "AI & ML",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/2B274ZWUVJRD",
  },
  {
    id: "go-complete-guide",
    index: "04",
    title: "Go - The Complete Guide",
    issuer: "Udemy",
    date: "Jun 2025",
    category: "software",
    categoryLabel: "Software & Mobile",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-8db9454a-cd3c-476f-b972-cacaacc325bf/",
  },
  {
    id: "intro-os-spec",
    index: "05",
    title: "Introduction to Operating Systems Specialization",
    issuer: "Coursera",
    date: "Feb 2025",
    category: "cloud",
    categoryLabel: "Cloud & Systems",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/VGWSCTWX2CV6",
  },
  {
    id: "ml-spec",
    index: "06",
    title: "Machine Learning Specialization",
    issuer: "Coursera",
    date: "Dec 2024",
    category: "ai",
    categoryLabel: "AI & ML",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/BJFO1YC10XU0",
  },
  {
    id: "cpp-spec",
    index: "07",
    title: "Programming in C++: A Hands-on Introduction",
    issuer: "Coursera",
    date: "Sep 2024",
    category: "software",
    categoryLabel: "Software & Mobile",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/EJYB6DUNI7BE",
  },
  {
    id: "data-structures",
    index: "08",
    title: "Data Structures",
    issuer: "UC San Diego · Coursera",
    date: "Sep 2024",
    category: "software",
    categoryLabel: "Software & Mobile",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/VMNG8RSPNQVM",
  },
  {
    id: "ai-workflow",
    index: "09",
    title: "AI Workflow: Data Analysis and Hypothesis Testing",
    issuer: "IBM · Coursera",
    date: "Aug 2024",
    category: "ai",
    categoryLabel: "AI & ML",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/C9Z0GNTL1BVK",
  },
  {
    id: "ai-az-pytorch",
    index: "10",
    title: "Artificial Intelligence A-Z (PyTorch)",
    issuer: "Udemy",
    date: "Jul 2024",
    category: "ai",
    categoryLabel: "AI & ML",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-3149a37f-83e6-4a41-a011-4dc5d44cb6a2/",
  },
  {
    id: "flutter-dart",
    index: "11",
    title: "Flutter and Dart Fundamentals",
    issuer: "Udemy",
    date: "Jan 2024",
    category: "software",
    categoryLabel: "Software & Mobile",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-9dfc697d-157e-497e-9324-623c50001898/",
  },
];
