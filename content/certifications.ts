export interface CertificationEntry {
  id: string;
  index: string;
  title: string;
  issuer: string;
  date: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "aws-ccp",
    index: "01",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Apr 2026",
  },
  {
    id: "docker-containers",
    index: "02",
    title: "Introduction to Docker and Containers",
    issuer: "Coursera / Pearson",
    date: "Jan 2026",
  },
  {
    id: "genai-llms",
    index: "03",
    title: "Generative AI Engineering with LLMs Specialization",
    issuer: "Coursera / IBM",
    date: "Jul 2025",
  },
  {
    id: "ml-spec",
    index: "04",
    title: "Machine Learning Specialization",
    issuer: "Coursera",
    date: "Dec 2024",
  },
  {
    id: "cpp-spec",
    index: "05",
    title: "Programming in C++ Specialization",
    issuer: "Coursera",
    date: "Sep 2024",
  },
  {
    id: "ai-az-pytorch",
    index: "06",
    title: "Artificial Intelligence A-Z (PyTorch)",
    issuer: "Udemy",
    date: "Jul 2024",
  },
];
