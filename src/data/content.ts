export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ApproachItem {
  number: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  tone: "teal" | "indigo" | "amber" | "emerald";
}

export interface SkillGroup {
  number: string;
  category: string;
  items: string[];
}

export type ProjectFilter = "All work" | "Agents & RAG" | "Fine-Tuning" | "Backend";

export interface Project {
  id: string;
  number: string;
  category: string;
  filterGroups: Exclude<ProjectFilter, "All work">[];
  title: string;
  subtitle: string;
  summary: string;
  metrics: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface HighlightItem {
  label: string;
  detail: string;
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
    sgpa: string;
  };
}

export const siteContent = {
  profile: {
    name: "Devansh Mishra",
    monogram: "D.",
    shortName: "DEVANSH MISHRA",
    headline: "Software Engineer | Machine Learning & Backend",
    intro:
      "Computer Science undergraduate building production-oriented AI systems, RAG pipelines, fine-tuned language models, and reliable backend services.",
    location: "Noida, India",
    email: "mishradevansh2005@gmail.com",
    githubUrl: "https://github.com/devansh519",
    linkedinUrl: "https://linkedin.com/in/devansh19",
    education: {
      degree: "B.Tech Computer Science and Engineering",
      institution: "Amity University, Noida",
      period: "2024–2028",
      sgpa: "Latest SGPA: 8.82",
    },
  } satisfies Profile,

  navigation: [
    { id: "about", label: "About", href: "#about" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "approach", label: "Approach", href: "#approach" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "education", label: "Education", href: "#education" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  hero: {
    eyebrow: "AI SYSTEMS · MACHINE LEARNING & BACKEND",
    flowSteps: {
      start: "YOUR IDEA",
      core: "Data · Agents · API",
      end: "A WORKING PRODUCT",
    },
    statementEyebrow: "THE WHY BEHIND THE WORK",
    statementTitle:
      "Make intelligence useful. Build systems people can actually depend on.",
    statementBody:
      "I connect retrieval pipelines, structured model outputs, and dependable APIs to turn applied machine learning into working software.",
    statementStack: ["Python", "LangGraph", "FastAPI", "PyTorch"],
    highlights: [
      { label: "B.Tech CSE", detail: "Amity University, Noida (2024–2028)" },
      { label: "8.82", detail: "Latest SGPA in Computer Science" },
      { label: "160+", detail: "Java DSA problems solved on LeetCode" },
      { label: "SIH", detail: "University Internal Round Qualifier" },
    ] satisfies HighlightItem[],
  },

  approach: {
    eyebrow: "02 / THE APPROACH",
    heading: "Built for the whole journey.",
    subtitle: "From raw data to reliable AI. Every layer, thoughtfully engineered.",
    footerNote: "One connected approach. Built to work in the real world.",
    items: [
      {
        number: "01 / 04",
        category: "LLM ENGINEERING",
        title: "AI Applications",
        description:
          "Structured LLM applications and fine-tuned small language models designed for schema reliability and deterministic outputs.",
        technologies: ["PyTorch", "Transformers", "QLoRA", "PEFT", "TRL"],
        tone: "teal",
      },
      {
        number: "02 / 04",
        category: "KNOWLEDGE SYSTEMS",
        title: "RAG & Knowledge Retrieval",
        description:
          "Semantic indexing and retrieval pipelines using dense embeddings and vector databases for grounded answers over real repositories and datasets.",
        technologies: ["RAG", "Embeddings", "Qdrant", "FAISS"],
        tone: "indigo",
      },
      {
        number: "03 / 04",
        category: "ORCHESTRATION",
        title: "Agentic Workflows",
        description:
          "Stateful multi-step agent graphs with tool invocation, verification loops, and clear evaluation benchmarks.",
        technologies: ["LangGraph", "LangChain", "Groq", "Pydantic"],
        tone: "amber",
      },
      {
        number: "04 / 04",
        category: "PRODUCTION APIS",
        title: "Backend Engineering",
        description:
          "Typed REST APIs, spatial data workflows, containerized deployments, and automated test suites built for maintainability.",
        technologies: ["FastAPI", "PostgreSQL", "Docker", "Pytest"],
        tone: "emerald",
      },
    ] satisfies ApproachItem[],
  },

  projectsSection: {
    eyebrow: "01 / SELECTED WORK",
    heading: "Ideas into working systems.",
    subtitle: "A selection of AI, fine-tuning, and backend engineering projects.",
    filters: [
      "All work",
      "Agents & RAG",
      "Fine-Tuning",
      "Backend",
    ] satisfies ProjectFilter[],
  },

  projects: [
    {
      id: "nexlytics",
      number: "01",
      category: "AI DATA ANALYTICS",
      filterGroups: ["Agents & RAG", "Backend"],
      title: "Nexlytics",
      subtitle: "AI-Native Data Analytics Platform",
      summary:
        "Built an end-to-end analytics backend combining Pandas data processing, LangGraph agent workflows, and Pydantic schema validation to deliver reliable natural-language insights and interactive charts.",
      metrics: ["156 passing tests", "RAGAS Faithfulness: 0.9722"],
      techStack: ["FastAPI", "Pandas", "LangGraph", "Groq", "Pydantic", "Plotly"],
      githubUrl: "https://github.com/devansh519/Nextlytics.git",
      liveUrl: "https://nextlytics.onrender.com",
    },
    {
      id: "schema-align-slm",
      number: "02",
      category: "QLORA FINE-TUNING",
      filterGroups: ["Fine-Tuning"],
      title: "Schema-Align SLM",
      subtitle: "QLoRA Fine-Tuning for Structured JSON & Tool Calling",
      summary:
        "Fine-tuned Qwen2.5-3B-Instruct with QLoRA SFT and explored DPO alignment to eliminate malformed outputs and enforce strict JSON and tool-calling schemas.",
      metrics: [
        "99.6% valid JSON",
        "95.2% exact-match accuracy",
        "99.35% tool-schema validity",
      ],
      techStack: ["Qwen2.5-3B-Instruct", "QLoRA", "PEFT", "TRL", "PyTorch"],
      githubUrl: "https://github.com/devansh519/slm-finetune.git",
    },
    {
      id: "orca",
      number: "03",
      category: "SPATIAL AI · SIH",
      filterGroups: ["Agents & RAG", "Backend"],
      title: "ORCA",
      subtitle: "Ocean Risk & Catch Advisor",
      summary:
        "Developed for Smart India Hackathon to help prevent maritime boundary violations using PostGIS geofencing, LangGraph orchestration, and multilingual advisory alerts.",
      metrics: [
        "285 EEZ boundary features",
        "Geofencing & multilingual alerts",
      ],
      techStack: ["FastAPI", "LangGraph", "PostgreSQL", "PostGIS", "Supabase"],
      githubUrl: "https://github.com/devansh519/ORCA-SIH-26.git",
    },
    {
      id: "fixlens",
      number: "04",
      category: "AGENTIC RAG",
      filterGroups: ["Agents & RAG", "Backend"],
      title: "FixLens",
      subtitle: "Agentic RAG for GitHub Bug-Fix Verification",
      summary:
        "Engineered an agentic retrieval pipeline with Qdrant and Sentence-Transformers to verify whether proposed fixes resolve GitHub issues against repository context.",
      metrics: [
        "50% accuracy vs 25% baseline",
        "0.375 Macro-F1 vs 0.10 baseline",
        "Evaluated on a 4-case benchmark",
      ],
      techStack: [
        "LangGraph",
        "FastAPI",
        "Groq",
        "Qdrant",
        "Sentence-Transformers",
      ],
      githubUrl: "https://github.com/devansh519/FixLens.git",
    },
  ] as Project[],

  skillsSection: {
    eyebrow: "03 / CAPABILITIES",
    heading: "The tools behind the work.",
    subtitle: "Core frameworks, databases, and engineering tools from my projects.",
    groups: [
      {
        number: "01",
        category: "AI & LLM Engineering",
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
        number: "02",
        category: "Backend Engineering",
        items: [
          "Python",
          "FastAPI",
          "Node.js",
          "Express.js",
          "REST APIs",
          "Microservices",
        ],
      },
      {
        number: "03",
        category: "Databases",
        items: ["PostgreSQL", "MongoDB", "Redis", "Supabase"],
      },
      {
        number: "04",
        category: "Developer Tools",
        items: [
          "Docker",
          "Git",
          "GitHub Actions",
          "Pytest",
          "Jest",
          "Supertest",
          "Postman",
        ],
      },
    ] satisfies SkillGroup[],
  },

  educationSection: {
    eyebrow: "04 / BACKGROUND",
    heading: "Education & Achievements.",
    periodLabel: "2024 — 2028",
    achievements: [
      {
        label: "LEETCODE",
        title: "Solved 160+ Java DSA problems on LeetCode",
        subtitle: "Consistent algorithmic problem solving across data structures and algorithms.",
      },
      {
        label: "HACKATHON",
        title: "Qualified for the University Internal Round of Smart India Hackathon",
        subtitle: "Built ORCA (Ocean Risk & Catch Advisor) with spatial geofencing and multilingual alerts.",
      },
    ],
  },

  contactSection: {
    eyebrow: "05 / CONTACT",
    heading: "Let's build something meaningful.",
    description:
      "Open to software engineering internships, AI systems discussions, and backend engineering collaboration. Reach out directly via email.",
    ctaLabel: "Send an email",
  },
};
