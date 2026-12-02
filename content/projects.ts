export type ProjectCategory = "Machine learning" | "Full-stack" | "Mobile";

export type ProceduralCoverVariant =
  | "transsketchgan"
  | "serinibot"
  | "hand-gesture"
  | "material-weather";

export interface ProjectSection {
  title: string;
  paragraphs: string[];
}

export interface ProjectEntry {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  year: string;
  dateLabel: string;
  categories: ProjectCategory[];
  stack: string[];
  role: string;
  sections: ProjectSection[];
  links: {
    github?: string;
    demo?: string;
  };
  cover:
    | { type: "procedural"; variant: ProceduralCoverVariant }
    | { type: "image"; src: string; alt: string };
  featured: boolean;
}

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Machine learning",
  "Full-stack",
  "Mobile",
];

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "transsketchgan",
    index: "001",
    title: "TransSketchGAN: A Sketch-to-Image Generator",
    shortTitle: "TransSketchGAN",
    summary:
      "Multi-modal GAN synthesizing faces from freehand sketches and text descriptions with AdaIN conditioning.",
    year: "2026",
    dateLabel: "March 2026",
    categories: ["Machine learning", "Full-stack"],
    stack: ["Python", "PyTorch", "PyTorch Lightning", "FastAPI", "React"],
    role: "ML architecture & full-stack engineering",
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "TransSketchGAN generates realistic facial images conditioned jointly on structural sketch contours and descriptive text prompts.",
          "Adaptive Instance Normalization (AdaIN) fuses text semantics directly into the generator feature maps so identity structure follows the sketch while attributes follow the prompt.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "Implemented the multi-modal GAN architecture and training loop in PyTorch and PyTorch Lightning.",
          "Built a full-stack inference application pairing a FastAPI model-serving backend with an interactive React client for sketch input and prompt-conditioned generation.",
        ],
      },
      {
        title: "Technical decisions",
        paragraphs: [
          "Used hinge adversarial loss alongside spectral normalization and Exponential Moving Average (EMA) generator weights to stabilize adversarial convergence.",
          "Combined gradient accumulation with FP16 mixed-precision training in PyTorch Lightning to maintain effective batch size and training throughput within GPU memory constraints.",
        ],
      },
    ],
    links: {},
    cover: { type: "procedural", variant: "transsketchgan" },
    featured: true,
  },
  {
    slug: "serinibot",
    index: "002",
    title: "SeriniBot",
    shortTitle: "SeriniBot",
    summary:
      "Lightweight empathetic support assistant powered by a fine-tuned transformer model behind FastAPI and Next.js.",
    year: "2025",
    dateLabel: "April 2025",
    categories: ["Machine learning", "Full-stack"],
    stack: ["Python", "PyTorch", "FastAPI", "React (Next.js)"],
    role: "Model fine-tuning & full-stack engineering",
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "SeriniBot is an AI-powered empathetic support assistant designed to deliver calm, context-aware conversational responses without heavy cloud infrastructure.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "Fine-tuned a transformer language model in PyTorch for supportive conversational tone and intent sensitivity.",
          "Built the full-stack application with a FastAPI inference service and a React (Next.js) frontend structured for responsive real-time turns.",
        ],
      },
      {
        title: "Technical decisions",
        paragraphs: [
          "Kept the backend footprint minimal with FastAPI so the full model-serving stack stays lightweight and straightforward to deploy locally.",
        ],
      },
    ],
    links: {},
    cover: { type: "procedural", variant: "serinibot" },
    featured: true,
  },
  {
    slug: "hand-gesture-recognition",
    index: "003",
    title: "Hand Gesture Recognition and Survey Application",
    shortTitle: "Hand Gesture Recognition",
    summary:
      "Real-time CNN gesture classifier trained on HaGRID paired with an on-device Flutter survey collection app.",
    year: "2024",
    dateLabel: "December 2024",
    categories: ["Machine learning", "Mobile"],
    stack: ["Python", "PyTorch", "Dart", "Flutter"],
    role: "Computer vision & mobile engineering",
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "A dual-part vision and mobile system that classifies hand gestures in real time and links recognized gestures to structured survey data collection.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "Trained convolutional neural network models in PyTorch on the HaGRID hand gesture dataset.",
          "Developed a companion Flutter mobile application in Dart to capture gesture responses and store survey submissions.",
        ],
      },
      {
        title: "Technical decisions",
        paragraphs: [
          "Designed for on-device private inference so camera frames are classified locally for real-time responsiveness without sending raw video to external servers.",
        ],
      },
    ],
    links: {},
    cover: { type: "procedural", variant: "hand-gesture" },
    featured: true,
  },
  {
    slug: "material-weather",
    index: "004",
    title: "Material Weather",
    shortTitle: "Material Weather",
    summary:
      "Material-inspired Flutter weather client built with Bloc state management and GetX dependency injection.",
    year: "2025",
    dateLabel: "July 2025",
    categories: ["Mobile"],
    stack: ["Flutter", "Dart", "Bloc"],
    role: "Mobile architecture & UI implementation",
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "Material Weather is a modern weather application built with Material Design principles, emphasizing clean hierarchy and predictable state updates.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "Implemented responsive weather views and forecast modules in Flutter and Dart.",
          "Structured application state transitions using the Bloc pattern for clear separation between UI widgets, events, and data fetching.",
        ],
      },
      {
        title: "Technical decisions",
        paragraphs: [
          "Paired Bloc state management with GetX dependency injection to keep service wiring lightweight and views decoupled from repository lifecycles.",
        ],
      },
    ],
    links: {},
    cover: { type: "procedural", variant: "material-weather" },
    featured: true,
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): ProjectEntry {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
