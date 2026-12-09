export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  heroSummary: string;
  summary: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface Profile {
  name: string;
  monogram: string;
  shortName: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    cgpaLabel: string;
  };
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  accentDetail: string;
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  flowSteps: string[];
  buildingCardTitle: string;
}

export const siteContent = {
  profile: {
    name: "Devansh Mishra",
    monogram: "D.",
    shortName: "DEVANSH MISHRA",
    headline: "Software Engineer | Machine Learning & Backend",
    intro:
      "I build agentic AI systems, reliable backend services, and practical machine learning applications. I focus on making systems measurable, useful, and dependable.",
    location: "Noida, India",
    email: "mishradev2005@gmail.com",
    githubUrl: "https://github.com/devansh519",
    linkedinUrl: "https://linkedin.com/in/devansh19",
    education: {
      degree: "B.Tech Computer Science Engineering",
      institution: "Amity University, Noida",
      period: "2024–2028",
      cgpaLabel: "Latest SGPA: 8.82",
    },
  } satisfies Profile,

  hero: {
    eyebrow: "B.Tech CSE · Amity University, Noida",
    headline: "Hi, I'm Devansh. I build AI systems that hold up.",
    accentDetail: "AI Systems · Backend Engineering",
    description:
      "I build agentic AI systems, reliable backend services, and practical machine learning applications. I focus on making systems measurable, useful, and dependable.",
    primaryCtaLabel: "Let's work together",
    secondaryCtaLabel: "Explore my work",
    flowSteps: [
      "YOUR IDEA",
      "DATA",
      "AGENTS",
      "API",
      "A WORKING PRODUCT",
    ],
    buildingCardTitle: "What I'm building",
  } satisfies HeroContent,

  navigation: [
    { id: "about", label: "About", href: "#about" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "approach", label: "Approach", href: "#approach" },
    { id: "learning", label: "Learning", href: "#learning" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  skills: [
    {
      category: "Languages",
      items: [
        "Python",
        "Java",
        "SQL",
        "Data Structures & Algorithms",
        "OOP",
      ],
    },
    {
      category: "Backend",
      items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Microservices"],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MongoDB", "Redis", "Supabase"],
    },
    {
      category: "AI / ML",
      items: [
        "LangChain",
        "LangGraph",
        "RAG",
        "Embeddings",
        "Qdrant",
        "FAISS",
        "QLoRA",
        "PEFT",
        "TRL",
        "PyTorch",
        "Transformers",
      ],
    },
    {
      category: "MLOps & Testing",
      items: [
        "Docker",
        "Git",
        "GitHub Actions",
        "Docker Compose",
        "Pytest",
        "Jest",
        "Supertest",
        "Postman",
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: "nexlytics",
      title: "Nexlytics",
      subtitle: "AI-Native Data Analytics Platform",
      heroSummary: "AI-native data analytics",
      summary:
        "End-to-end AI analytics backend combining deterministic data processing with agentic workflows and schema-validated outputs.",
      techStack: ["FastAPI", "Pandas", "LangGraph", "Groq", "Pydantic", "Plotly"],
      highlights: [
        "156 passing automated tests",
        "RAGAS Faithfulness score: 0.9722",
      ],
      githubUrl: "https://github.com/devansh519/Nextlytics.git",
      liveUrl: "https://nextlytics.onrender.com",
    },
    {
      id: "schema-align-slm",
      title: "Schema-Align SLM",
      subtitle: "QLoRA Fine-Tuning",
      heroSummary: "Structured JSON and tool calling",
      summary:
        "Parameter-efficient fine-tuning of Qwen2.5-3B-Instruct using QLoRA SFT and DPO exploration for reliable structured JSON and tool-schema generation.",
      techStack: ["Qwen2.5-3B-Instruct", "QLoRA", "PEFT", "TRL", "PyTorch"],
      highlights: [
        "99.6% valid JSON output",
        "95.2% exact-match accuracy",
        "99.35% tool-schema validity",
      ],
      githubUrl: "https://github.com/devansh519/slm-finetune",
    },
    {
      id: "orca",
      title: "ORCA",
      subtitle: "Ocean Risk & Catch Advisor",
      heroSummary: "Ocean Risk & Catch Advisor",
      summary:
        "Smart India Hackathon system delivering spatial geofencing and multilingual advisory alerts across maritime Exclusive Economic Zones.",
      techStack: ["FastAPI", "LangGraph", "PostgreSQL", "PostGIS", "Supabase"],
      highlights: [
        "285 EEZ boundary features indexed",
        "Geofencing and multilingual alerts",
      ],
      githubUrl: "https://github.com/devansh519/ORCA-SIH-26",
    },
    {
      id: "fixlens",
      title: "FixLens",
      subtitle: "Agentic RAG System",
      heroSummary: "GitHub bug-fix verification",
      summary:
        "Agentic retrieval-augmented workflow for automated GitHub issue-fix verification over code and repository context.",
      techStack: [
        "LangGraph",
        "FastAPI",
        "Groq",
        "Qdrant",
        "Sentence-Transformers",
      ],
      highlights: [
        "Accuracy: 50% vs 25% baseline",
        "Macro-F1: 0.375 vs 0.10 baseline",
        "Evaluated on a small four-case benchmark",
      ],
      githubUrl: "https://github.com/devansh519/FixLens",
    },
  ] satisfies Project[],

  achievements: [
    "Solved 160+ Java DSA problems on LeetCode.",
    "Qualified University Internal Round for Smart India Hackathon.",
  ],
};
