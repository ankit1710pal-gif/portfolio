export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectNode {
  stage: string;
  tech: string;
  detail: string;
}

export interface Project {
  id: "finora" | "brick-basket" | "docsense-ai";
  name: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  accent: string;
  shortDesc: string;
  summary: string;
  stack: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  pipeline: ProjectNode[];
  workbenchNote: string;
  workbenchMeta: string;
  githubUrl: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    usedIn: ("finora" | "brick-basket" | "docsense-ai")[];
  }[];
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  metric?: string;
  location: string;
}

export interface HackathonItem {
  name: string;
  role: string;
  year?: string;
  detail: string;
  tag: string;
}

export const PROFILE = {
  name: "Ankit Pal",
  firstName: "Ankit",
  role: "Full-Stack & AI Systems Engineer",
  tagline: "B.Tech CSE @ ABV-IIITM Gwalior",
  location: "Gwalior & New Delhi, India",
  email: "ankit1710pal@gmail.com",
  phone: "+91 8726992494",
  phoneRaw: "8726992494",
  github: "https://github.com/ankit1710pal-gif",
  githubHandle: "ankit1710pal-gif",
  resumePath: "/Ankit-Pal-Resume.pdf",
  availability: "Open to Software Engineering & AI Internships",
  bio: "I'm a Computer Science undergraduate at ABV-IIITM Gwalior building full-stack web platforms and practical AI workflows — from pgvector RAG engines and hybrid document search to role-based construction systems and automated finance dashboards.",
};

export const PROJECTS: Project[] = [
  {
    id: "docsense-ai",
    name: "DocSense AI",
    subtitle: "Document Search & AI Assistant",
    category: "RAG Pipeline · Full-Stack AI",
    year: "2026",
    status: "Hybrid RAG Engine",
    accent: "#2563EB",
    shortDesc:
      "Full-stack document search and conversational AI assistant pairing a Next.js frontend with FastAPI, Cohere embeddings, and pgvector hybrid search.",
    summary:
      "Engineered a dual-service retrieval platform that ingests uploaded documents, chunks and embeds them via Cohere into PostgreSQL pgvector, and combines semantic + keyword retrieval to answer questions with grounded source citations.",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Cohere",
    ],
    highlights: [
      "Built a full-stack document search and conversational AI application connecting a Next.js frontend with FastAPI REST endpoints.",
      "Implemented a Retrieval-Augmented Generation (RAG) pipeline using document extraction, text chunking, Cohere embeddings, and pgvector similarity search.",
      "Developed semantic, keyword, and hybrid search capabilities to retrieve relevant information from uploaded documents.",
      "Integrated AI-generated document summaries and conversational responses with source citations.",
      "Implemented JWT authentication and PostgreSQL persistence for secure user sessions and document management.",
    ],
    metrics: [
      { label: "Search Modes", value: "Semantic · Keyword · Hybrid" },
      { label: "Vector Store", value: "PostgreSQL + pgvector" },
      { label: "Embeddings", value: "Cohere + Citations" },
    ],
    pipeline: [
      {
        stage: "01 · Ingest & Chunk",
        tech: "FastAPI · Python",
        detail: "Extracts document text and splits into overlapping semantic chunks.",
      },
      {
        stage: "02 · Embed & Index",
        tech: "Cohere · pgvector",
        detail: "Generates dense vectors persisted alongside full-text indexes in PostgreSQL.",
      },
      {
        stage: "03 · Hybrid Retrieval",
        tech: "Vector + Keyword",
        detail: "Ranks top passages combining cosine similarity and lexical matching.",
      },
      {
        stage: "04 · Cited Synthesis",
        tech: "Next.js · JWT",
        detail: "Streams conversational answers and summaries anchored to exact document sources.",
      },
    ],
    workbenchNote:
      "Hybrid query resolved across 4 indexed PDFs · 3 grounded citations attached",
    workbenchMeta: "Next.js + FastAPI · pgvector",
    githubUrl: "https://github.com/ankit1710pal-gif",
  },
  {
    id: "brick-basket",
    name: "Brick Basket",
    subtitle: "Construction Management Platform",
    category: "Multi-Role SaaS · RBAC",
    year: "2025",
    status: "4-Role Access Control",
    accent: "#B45309",
    shortDesc:
      "Multi-role construction operations platform built with Next.js Server Actions, Prisma ORM, PostgreSQL, and Supabase Storage for milestone & payment tracking.",
    summary:
      "Designed a structured operations platform uniting administrators, customers, site engineers, and contractors around shared project timelines, server-verified permissions, milestone payment allocations, and live progress photography.",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "Supabase",
    ],
    highlights: [
      "Developed a construction management platform using Next.js, Server Actions, Prisma ORM, and PostgreSQL to manage projects, progress updates, and payment milestones.",
      "Implemented NextAuth authentication and role-based access control for administrators, customers, engineers, and contractors.",
      "Designed server-side authorization checks to restrict project information based on user roles and permissions.",
      "Developed payment allocation logic to distribute recorded payments across outstanding construction milestones.",
      "Integrated Supabase Storage for uploading and managing construction progress photographs.",
    ],
    metrics: [
      { label: "Access Control", value: "4 Distinct User Roles" },
      { label: "Data Layer", value: "Prisma ORM + PostgreSQL" },
      { label: "Media Pipeline", value: "Supabase Storage" },
    ],
    pipeline: [
      {
        stage: "01 · Auth & RBAC",
        tech: "NextAuth · Server Checks",
        detail: "Enforces strict server-side scopes for Admin, Customer, Engineer, and Contractor.",
      },
      {
        stage: "02 · Server Actions",
        tech: "Next.js · TypeScript",
        detail: "Type-safe mutations for project progress logs and milestone state changes.",
      },
      {
        stage: "03 · Payment Engine",
        tech: "Prisma · PostgreSQL",
        detail: "Distributes recorded payments cleanly across outstanding construction milestones.",
      },
      {
        stage: "04 · Site Media",
        tech: "Supabase Storage",
        detail: "Uploads, organizes, and serves timestamped construction progress photographs.",
      },
    ],
    workbenchNote:
      "Server-side RBAC verified · Payment distributed across 3 open milestones",
    workbenchMeta: "Next.js + Prisma · Supabase",
    githubUrl: "https://github.com/ankit1710pal-gif",
  },
  {
    id: "finora",
    name: "Finora",
    subtitle: "AI Finance Management Platform",
    category: "Fintech · Analytics & Automation",
    year: "2025",
    status: "Automated Ledger",
    accent: "#15803D",
    shortDesc:
      "Full-stack personal finance dashboard featuring MongoDB aggregation analytics, AI receipt scanning, CSV imports, cron recurring jobs, and monthly email digests.",
    summary:
      "Architected an end-to-end finance application pairing a clean React & TypeScript dashboard with Express REST APIs and MongoDB pipelines to turn raw receipts, CSV statements, and recurring schedules into visual cash-flow clarity.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    highlights: [
      "Architected a full-stack finance management application connecting a React dashboard with Express.js REST APIs and MongoDB for transaction management.",
      "Implemented JWT-based authentication to secure user sessions and protect application endpoints.",
      "Developed income and expense analytics using MongoDB aggregation pipelines, interactive charts, and date-range filters to visualize spending patterns.",
      "Integrated AI-powered receipt scanning and CSV imports for streamlined transaction management.",
      "Implemented cron-based recurring transactions and automated monthly email reports.",
    ],
    metrics: [
      { label: "Analytics", value: "MongoDB Aggregations" },
      { label: "Ingestion", value: "AI Receipts + CSV" },
      { label: "Automation", value: "Cron + Email Digests" },
    ],
    pipeline: [
      {
        stage: "01 · Capture",
        tech: "AI Receipt Scan · CSV",
        detail: "Parses line items from uploaded receipts or bulk bank CSV exports automatically.",
      },
      {
        stage: "02 · Secure API",
        tech: "Express.js · JWT",
        detail: "Protected REST endpoints validate sessions and persist ledger entries in MongoDB.",
      },
      {
        stage: "03 · Aggregate",
        tech: "MongoDB Pipelines",
        detail: "Computes category totals, net cash flow, and date-filtered trend analytics.",
      },
      {
        stage: "04 · Automate",
        tech: "Node Cron · Mailer",
        detail: "Executes recurring transactions on schedule and sends monthly financial digests.",
      },
    ],
    workbenchNote:
      "Monthly report dispatched · 14 recurring rules synced · AI receipt parsed",
    workbenchMeta: "React + Express · MongoDB",
    githubUrl: "https://github.com/ankit1710pal-gif",
  },
];

export const STACK_RIBBON = [
  "Next.js",
  "TypeScript",
  "React",
  "Node.js",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "pgvector",
  "Prisma",
  "LangChain",
  "Cohere",
  "Supabase",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    description: "Systems foundations through typed web and AI backends.",
    items: [
      { name: "TypeScript", usedIn: ["docsense-ai", "brick-basket", "finora"] },
      { name: "JavaScript", usedIn: ["finora", "brick-basket", "docsense-ai"] },
      { name: "Python", usedIn: ["docsense-ai"] },
      { name: "SQL", usedIn: ["docsense-ai", "brick-basket"] },
      { name: "C++", usedIn: [] },
      { name: "Java", usedIn: [] },
      { name: "C", usedIn: [] },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    description: "Component-driven interfaces paired with resilient API servers.",
    items: [
      { name: "Next.js", usedIn: ["docsense-ai", "brick-basket"] },
      { name: "React.js", usedIn: ["finora", "brick-basket", "docsense-ai"] },
      { name: "Node.js", usedIn: ["finora"] },
      { name: "Express.js", usedIn: ["finora"] },
      { name: "FastAPI", usedIn: ["docsense-ai"] },
      { name: "Tailwind CSS", usedIn: ["docsense-ai", "brick-basket", "finora"] },
    ],
  },
  {
    id: "databases",
    label: "Databases & ORM",
    description: "Relational schemas, document aggregations, and vector indexing.",
    items: [
      { name: "PostgreSQL", usedIn: ["docsense-ai", "brick-basket"] },
      { name: "pgvector", usedIn: ["docsense-ai"] },
      { name: "MongoDB", usedIn: ["finora"] },
      { name: "Prisma", usedIn: ["brick-basket"] },
      { name: "MySQL", usedIn: [] },
    ],
  },
  {
    id: "ai-auth",
    label: "AI & Core Technologies",
    description: "Retrieval pipelines, embeddings, and server-side security.",
    items: [
      { name: "RAG", usedIn: ["docsense-ai"] },
      { name: "LangChain", usedIn: ["docsense-ai"] },
      { name: "Cohere Embeddings", usedIn: ["docsense-ai"] },
      { name: "REST APIs", usedIn: ["finora", "docsense-ai"] },
      { name: "JWT Authentication", usedIn: ["finora", "docsense-ai"] },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    description: "Design, version control, API verification, and cloud storage.",
    items: [
      { name: "Supabase", usedIn: ["brick-basket"] },
      { name: "Git", usedIn: ["docsense-ai", "brick-basket", "finora"] },
      { name: "GitHub", usedIn: ["docsense-ai", "brick-basket", "finora"] },
      { name: "Postman", usedIn: ["finora", "docsense-ai"] },
      { name: "Figma", usedIn: ["brick-basket", "finora"] },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution:
      "ABV Indian Institute of Information Technology & Management, Gwalior",
    shortName: "ABV-IIITM Gwalior",
    degree: "Bachelor of Technology in Computer Science Engineering",
    period: "04/2024 – Present",
    metric: "CGPA: 6.37 / 10",
    location: "Gwalior, India",
  },
  {
    institution: "Navyug School, Shastri Niketan, Moti Bagh",
    shortName: "Navyug School, New Delhi",
    degree: "Class XII (Higher Secondary)",
    period: "05/2023",
    location: "New Delhi, India",
  },
];

export const COURSEWORK = {
  coreCS: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Systems",
    "Operating Systems",
  ],
  systems: [
    "Computer Networks",
    "Software Engineering",
    "Theory of Computation",
    "Compiler Design",
  ],
};

export const HACKATHONS: HackathonItem[] = [
  {
    name: "WeMakeDevs Bharat Builds Tour — First Commit",
    role: "Hackathon Participant · Shipped a Project",
    year: "2026",
    detail:
      "Collaborated under tight time constraints to design, implement, and ship a working full-stack project end to end.",
    tag: "Shipped · 2026",
  },
  {
    name: "Adobe University Hackathon",
    role: "Participant",
    detail:
      "Tackled product-focused engineering challenges centered on intelligent document and creative user workflows.",
    tag: "National Challenge",
  },
  {
    name: "TVS Credit E.P.I.C 8.0 — IT Challenge",
    role: "IT Challenge Participant",
    detail:
      "Competed in algorithmic problem solving and real-world fintech / enterprise systems engineering tracks.",
    tag: "IT Track",
  },
];
