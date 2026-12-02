export interface SkillGroup {
  id: "languages" | "frameworks" | "tools";
  label: string;
  items: string[];
}

export interface AchievementStat {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  display: string;
  label: string;
  detail: string;
}

export const PROFILE_CONTENT = {
  portraitSrc: "/portrait.jpg", // Automatic fallback to monogram if absent
  homeAboutTeaser:
    "I am a final-year Computer Science (AI) undergraduate at Bennett University with a 9.8 CGPA. I train deep learning models in PyTorch and ship them behind FastAPI, React, and Flutter interfaces.",
  aboutIntro:
    "I design and build machine learning systems end to end, from model training to responsive web and mobile products.",
  aboutParagraphs: [
    "I am a final-year B.Tech Computer Science (Artificial Intelligence) student at Bennett University in Greater Noida, graduating in 2027 with a 9.8 CGPA and four Dean's List awards.",
    "My work sits between model architecture and product delivery. I train GANs, CNNs, and transformer models in PyTorch and TensorFlow, then wrap them in FastAPI backends, React interfaces, and Flutter clients with clean state management.",
    "Across internships and independent builds, I keep pipelines reproducible, interfaces direct, and inference lightweight enough to run reliably outside notebooks.",
  ],
  education: {
    degree: "B.Tech, Computer Science and Engineering (Artificial Intelligence)",
    institution: "Bennett University",
    location: "Greater Noida, Uttar Pradesh",
    period: "Sep 2023 – Sep 2027 (expected)",
    highlights: ["CGPA 9.8", "Four-time Dean's List award winner"],
  },
  skillGroups: [
    {
      id: "languages",
      label: "Languages",
      items: [
        "Java",
        "Python",
        "C/C++",
        "SQL (MySQL)",
        "JavaScript",
        "HTML/CSS",
        "Go",
        "Dart",
      ],
    },
    {
      id: "frameworks",
      label: "Frameworks",
      items: [
        "React",
        "Node.js",
        "FastAPI",
        "TensorFlow",
        "PyTorch",
        "Flutter",
        "Bloc",
      ],
    },
    {
      id: "tools",
      label: "Tools",
      items: [
        "Git",
        "VS Code",
        "PyCharm",
        "IntelliJ",
        "Eclipse",
        "Docker",
        "AWS",
      ],
    },
  ] satisfies SkillGroup[],
  achievements: [
    {
      id: "cgpa",
      value: 9.8,
      decimals: 1,
      suffix: "",
      display: "9.8",
      label: "CGPA at Bennett University",
      detail: "B.Tech CSE (Artificial Intelligence)",
    },
    {
      id: "deans-list",
      value: 4,
      decimals: 0,
      suffix: "×",
      display: "4×",
      label: "Dean's List Award Winner",
      detail: "Academic merit across four terms",
    },
    {
      id: "bug-spray",
      value: 1,
      decimals: 0,
      suffix: "st",
      display: "1st",
      label: "Place, Bug Spray",
      detail: "Bug identification and rectification contest",
    },
  ] satisfies AchievementStat[],
} as const;
