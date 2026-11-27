export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "codepen" | "instagram" | "goodreads";
};

export type Experience = {
  date: string;
  role: string;
  company: string;
  companyUrl?: string;
  highlights: string[];
};

export type Education = {
  stage: string;
  degree: string;
  institution: string;
  highlights: string[];
};

export type FeaturedProject = {
  name: string;
  description: string;
  technologies: string[];
  github: string;
  liveDemo: string;
  imageVariant: "course" | "music" | "editor" | "portfolio";
  imageAlt: string;
};

export type Writing = {
  year: string;
  title: string;
  description: string;
  href: string;
  imageVariant: "ideas" | "accessibility" | "search" | "mobile";
  imageAlt: string;
};

export const portfolio = {
  name: "JANAKIRAM BADDULA",
  role: "AI/ML Engineer (RAG & LLM Systems) | Full-Stack Developer",
  introduction: "I build considered, accessible interfaces and useful digital experiences for the web.",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/JANAKIRAM218", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/baddula-janakiram-7b436b321", icon: "linkedin" },
  { label: "CodePen", href: "https://codepen.io/", icon: "codepen" },
  { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
  { label: "Goodreads", href: "https://www.goodreads.com/", icon: "goodreads" },
];

export const about = [
  "I'm a Computer Science undergraduate at Chaitanya Deemed to be University, focused on building practical AI/ML systems and full-stack applications. My recent work includes Zyro HR Assistant, a RAG-based system that uses hybrid retrieval, reranking, and LLM inference to deliver answers grounded in source documents.",
  "I also work across the full stack, building responsive applications with React, Next.js, Node.js, Express, and MongoDB. As a freelance web developer at Sharvex, I've delivered 8 client projects end-to-end, working directly with clients to turn requirements into production-ready websites and applications.",
  "I'm particularly interested in AI engineering, LLM applications, retrieval systems, and building software that solves real problems. I enjoy exploring new technologies, strengthening my engineering fundamentals, and turning ideas into working products.",
];

export const experiences: Experience[] = [
  {
    date: "February 2026 – Present",
    role: "Freelance Web Developer",
    company: "Sharvex",
    highlights: [
      "Delivered 8 client web projects end-to-end, from requirements gathering to deployment.",
      "Built websites and web applications using React.js, Node.js, Express.js, and MongoDB.",
      "Worked directly with clients to scope requirements and deliver production-ready applications under real deadlines.",
    ],
  },
];

export const education: Education = {
  stage: "3rd Year",
  degree: "B.Tech in Computer Science Engineering",
  institution: "Chaitanya Deemed to be University",
  highlights: [
    "CGPA: 9.47/10 (through 4th semester)",
    "Expected Graduation: 2028",
  ],
};

export const featuredProjects: FeaturedProject[] = [
  {
    name: "Zyro HR Assistant — Production-Style RAG System for Enterprise Policy Q&A",
    description:
      "Built a RAG system for answering HR policy questions using source documents. Indexed 11 HR policy PDFs into FAISS using MMR retrieval, BM25 keyword search, and cross-encoder reranking. Used BGE embeddings and Llama 3.3 70B via Groq to generate answers with policy name and page citations. Added out-of-scope detection and LangSmith tracing.",
    technologies: ["Python", "LangChain", "LangSmith", "FAISS", "BM25", "Sentence-Transformers", "Cross-Encoder", "Groq", "Llama 3.3 70B", "Streamlit"],
    github: "https://github.com/JANAKIRAM218/Production_rag_assistant01",
    liveDemo: "https://zyro-hr-rag-assistant002.streamlit.app/",
    imageVariant: "course",
    imageAlt: "Abstract original project artwork for Zyro HR Assistant",
  },
  {
    name: "Sharvex TaskFlow — MERN Task Management Platform",
    description:
      "Developed a responsive task management application with task creation, tracking, and status management. Built reusable React components and optimized rendering for desktop and mobile.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Vercel"],
    github: "https://github.com/JANAKIRAM218/sharvex_teskflow",
    liveDemo: "https://sharvex-taskflow.vercel.app/",
    imageVariant: "music",
    imageAlt: "Abstract original project artwork for Sharvex TaskFlow",
  },
  {
    name: "Scissors Edge — Responsive Business Web Application",
    description:
      "Built a professional, responsive business website in React.js with modern, accessible UI components optimized across screen sizes.",
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Vercel"],
    github: "https://github.com/JANAKIRAM218/scissors-edge",
    liveDemo: "https://scissors-edge.vercel.app/",
    imageVariant: "portfolio",
    imageAlt: "Abstract original project artwork for Scissors Edge",
  },
];


