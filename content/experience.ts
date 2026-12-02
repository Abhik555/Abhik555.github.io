export interface ExperienceEntry {
  id: string;
  index: string;
  kind: "work" | "education";
  org: string;
  title: string;
  type: string;
  start: string;
  end: string | "Present";
  location: string;
  summary?: string;
  bullets: string[];
  stack: string[];
  emphasized?: boolean;
  todo?: string[];
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "appiness-interactive",
    index: "01",
    kind: "work",
    org: "Appiness Interactive",
    title: "TODO",
    type: "TODO",
    start: "TODO",
    end: "Present",
    location: "TODO",
    summary:
      "Bengaluru-based digital product, UX and marketing agency, founded 2011.",
    bullets: [],
    stack: [],
    emphasized: true,
    todo: [
      "APPINESS_ROLE_TITLE",
      "APPINESS_EMPLOYMENT_TYPE",
      "APPINESS_START",
      "APPINESS_LOCATION_MODE",
      "APPINESS_BULLETS",
      "APPINESS_STACK",
    ],
  },
  {
    id: "extion-infotech",
    index: "02",
    kind: "work",
    org: "EXTION INFOTECH",
    title: "Artificial Intelligence Intern",
    type: "Internship",
    start: "June 2024",
    end: "July 2024",
    location: "Remote",
    bullets: [
      "Developed machine learning and deep learning projects in Python using TensorFlow and PyTorch.",
    ],
    stack: ["Python", "TensorFlow", "PyTorch"],
  },
  {
    id: "bennett-university",
    index: "03",
    kind: "education",
    org: "Bennett University",
    title: "B.Tech, Computer Science and Engineering (Artificial Intelligence)",
    type: "Undergraduate",
    start: "Sep 2023",
    end: "Sep 2027 (expected)",
    location: "Greater Noida, Uttar Pradesh",
    bullets: [
      "Maintaining a 9.8 CGPA across the Computer Science (AI) curriculum.",
      "Four-time Dean's List award winner.",
    ],
    stack: ["Python", "Java", "C/C++", "PyTorch", "SQL"],
  },
];
