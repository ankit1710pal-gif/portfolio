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
  frontendAngle: string;
  accent: string;
  shortDesc: string;
  summary: string;
  stack: string[];
  frontendSkills: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  pipeline: ProjectNode[];
  githubUrl: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  badge: string;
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
  role: "Frontend Developer & UI Systems Engineer",
  tagline: "B.Tech CSE @ ABV-IIITM Gwalior",
  location: "Gwalior & New Delhi, India",
  email: "ankit1710pal@gmail.com",
  phone: "+91 8726992494",
  phoneRaw: "8726992494",
  github: "https://github.com/ankit1710pal-gif",
  githubHandle: "ankit1710pal-gif",
  resumePath: "/Ankit-Pal-Resume.pdf",
  availability: "Open for Frontend Engineering Internships & Roles",
  bio: "I'm a Computer Science undergraduate at ABV-IIITM Gwalior who obsesses over crisp, fast, type-safe user interfaces — building React and Next.js applications from Figma concepts to production dashboards backed by real APIs and AI pipelines.",
};

export const PROJECTS: Project[] = [
  {
    id: "finora",
    name: "Finora",
    subtitle: "AI Finance Management Dashboard",
    category: "React Dashboard · Data Visualization",
    year: "2025",
    status: "Interactive Analytics UI",
    frontendAngle: "Interactive charts, date-range filtering & AI receipt upload UX",
    accent: "#15803D",
    shortDesc:
      "Responsive React & TypeScript financial dashboard with interactive spending charts, date-range filters, AI receipt scanning, CSV imports, and automated monthly digests.",
    summary:
      "Designed and architected a high-clarity React & TypeScript finance dashboard that transforms MongoDB aggregation pipelines, scanned receipts, and CSV imports into interactive visual analytics with zero visual clutter.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    frontendSkills: [
      "Interactive Charts",
      "Date-Range State",
      "Receipt & CSV Flows",
      "Auth Guards",
    ],
    highlights: [
      "Architected a full-stack finance management application connecting a React & TypeScript dashboard with Express.js REST APIs and MongoDB.",
      "Developed income and expense analytics using MongoDB aggregation pipelines, interactive charts, and date-range filters to visualize spending patterns.",
      "Integrated AI-powered receipt scanning and CSV imports for streamlined transaction entry and instant ledger feedback.",
      "Implemented JWT-based authentication to secure user sessions and protect client routes and API endpoints.",
      "Implemented cron-based recurring transactions and automated monthly email reports.",
    ],
    metrics: [
      { label: "UI Layer", value: "React + TypeScript" },
      { label: "Visuals", value: "Interactive Charts + Filters" },
      { label: "Data Flow", value: "REST API + MongoDB" },
    ],
    pipeline: [
      {
        stage: "01 · Capture UI",
        tech: "React · AI Scan · CSV",
        detail: "Drag-and-drop receipt parsing and bulk CSV import flows with immediate validation.",
      },
      {
        stage: "02 · Auth & State",
        tech: "TypeScript · JWT",
        detail: "Protected client sessions and typed REST API contracts across dashboard views.",
      },
      {
        stage: "03 · Visual Analytics",
        tech: "Interactive Charts",
        detail: "Date-range filters and category breakdowns fed directly by MongoDB aggregations.",
      },
      {
        stage: "04 · Scheduled Sync",
        tech: "Cron · Email Reports",
        detail: "Automated recurring rules and monthly financial summaries delivered on schedule.",
      },
    ],
    githubUrl: "https://github.com/ankit1710pal-gif",
  },
  {
    id: "docsense-ai",
    name: "DocSense AI",
    subtitle: "Conversational Document Search Interface",
    category: "Next.js · AI & Search UX",
    year: "2026",
    status: "Hybrid RAG Interface",
    frontendAngle: "Conversational Q&A, hybrid search controls & inline source citations",
    accent: "#1344B2",
    shortDesc:
      "Next.js & TypeScript conversational AI workspace pairing semantic, keyword, and hybrid search with grounded source citations powered by FastAPI and pgvector.",
    summary:
      "Built an intuitive Next.js document intelligence workspace where users upload files, toggle seamlessly between semantic, keyword, and hybrid retrieval, and inspect AI summaries anchored to verifiable source citations.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Cohere",
    ],
    frontendSkills: [
      "Conversational AI UX",
      "Citation Highlighting",
      "Search Mode Toggles",
      "Document Manager",
    ],
    highlights: [
      "Built a full-stack document search and conversational AI application connecting a Next.js frontend with FastAPI REST endpoints.",
      "Developed semantic, keyword, and hybrid search interfaces to retrieve relevant passages from uploaded documents.",
      "Integrated AI-generated document summaries and conversational responses with clear, inspectable source citations.",
      "Implemented a Retrieval-Augmented Generation (RAG) pipeline using document extraction, text chunking, Cohere embeddings, and pgvector similarity search.",
      "Implemented JWT authentication and PostgreSQL persistence for secure user sessions and document management.",
    ],
    metrics: [
      { label: "Frontend", value: "Next.js + TypeScript" },
      { label: "Search UX", value: "Semantic · Keyword · Hybrid" },
      { label: "Grounding", value: "Cited AI Summaries" },
    ],
    pipeline: [
      {
        stage: "01 · Upload & Parse",
        tech: "Next.js · FastAPI",
        detail: "Clean document management UI feeding server extraction and semantic chunking.",
      },
      {
        stage: "02 · Vector Index",
        tech: "Cohere · pgvector",
        detail: "Dense embeddings stored alongside lexical indexes inside PostgreSQL.",
      },
      {
        stage: "03 · Search Modes",
        tech: "Hybrid Retrieval UI",
        detail: "Instant mode switching between semantic similarity, exact keyword, and fused hybrid.",
      },
      {
        stage: "04 · Cited Answers",
        tech: "Conversational UI",
        detail: "Structured AI summaries and chat answers linked back to exact document snippets.",
      },
    ],
    githubUrl: "https://github.com/ankit1710pal-gif",
  },
  {
    id: "brick-basket",
    name: "Brick Basket",
    subtitle: "Multi-Role Construction Platform",
    category: "Next.js App Router · RBAC UI",
    year: "2025",
    status: "4-Role Operations App",
    frontendAngle: "Role-adaptive Next.js views, Server Actions & Supabase photo feeds",
    accent: "#B45309",
    shortDesc:
      "Role-adaptive Next.js & TypeScript operations platform for administrators, customers, engineers, and contractors with milestone payment tracking and live photo galleries.",
    summary:
      "Crafted a structured Next.js App Router workspace where four distinct user roles get tailored dashboards, type-safe Server Actions, visual milestone payment distribution, and Supabase-hosted site photography.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "Supabase",
    ],
    frontendSkills: [
      "Role-Adaptive Views",
      "Server Actions UX",
      "Media Upload Gallery",
      "Milestone Progress UI",
    ],
    highlights: [
      "Developed a construction management platform using Next.js, Server Actions, Prisma ORM, and PostgreSQL to manage projects, progress updates, and payment milestones.",
      "Implemented NextAuth authentication and role-based access control tailoring views for administrators, customers, engineers, and contractors.",
      "Designed server-side authorization checks paired with role-scoped UI controls to restrict project information cleanly.",
      "Developed payment allocation logic to distribute recorded payments across outstanding construction milestones.",
      "Integrated Supabase Storage for uploading, previewing, and managing construction progress photographs.",
    ],
    metrics: [
      { label: "UI Pattern", value: "4 Role-Adaptive Views" },
      { label: "Mutations", value: "Next.js Server Actions" },
      { label: "Media", value: "Supabase Photo Gallery" },
    ],
    pipeline: [
      {
        stage: "01 · Role Views",
        tech: "NextAuth · RBAC",
        detail: "Adaptive navigation and view guards for Admin, Customer, Engineer, and Contractor.",
      },
      {
        stage: "02 · Type-Safe Actions",
        tech: "Next.js · Server Actions",
        detail: "Zero-boilerplate mutations updating milestones and progress logs with instant revalidation.",
      },
      {
        stage: "03 · Payment Allocator",
        tech: "Prisma · PostgreSQL",
        detail: "Distributes recorded payments predictably across outstanding construction milestones.",
      },
      {
        stage: "04 · Site Gallery",
        tech: "Supabase Storage",
        detail: "Responsive image upload and visual progress timeline for field teams and clients.",
      },
    ],
    githubUrl: "https://github.com/ankit1710pal-gif",
  },
];

export const STACK_RIBBON = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "JavaScript",
  "Figma",
  "REST APIs",
  "Node.js",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend & UI Systems",
    badge: "Primary Focus",
    description:
      "Component architecture, responsive layouts, interactive data views, and design-to-code fidelity.",
    items: [
      { name: "React.js", usedIn: ["finora", "brick-basket", "docsense-ai"] },
      { name: "Next.js", usedIn: ["docsense-ai", "brick-basket"] },
      { name: "TypeScript", usedIn: ["docsense-ai", "brick-basket", "finora"] },
      { name: "Tailwind CSS", usedIn: ["docsense-ai", "brick-basket", "finora"] },
      { name: "JavaScript (ES6+)", usedIn: ["finora", "brick-basket", "docsense-ai"] },
      { name: "Figma", usedIn: ["brick-basket", "finora"] },
    ],
  },
  {
    id: "backend-apis",
    label: "APIs & Full-Stack Fluency",
    badge: "End-to-End",
    description:
      "Building and integrating typed REST endpoints, Server Actions, and secure auth flows.",
    items: [
      { name: "REST APIs", usedIn: ["finora", "docsense-ai"] },
      { name: "Node.js", usedIn: ["finora"] },
      { name: "Express.js", usedIn: ["finora"] },
      { name: "FastAPI", usedIn: ["docsense-ai"] },
      { name: "JWT Authentication", usedIn: ["finora", "docsense-ai"] },
    ],
  },
  {
    id: "data-storage",
    label: "Data & Cloud Platforms",
    badge: "Persistence",
    description:
      "Relational modeling, document aggregation pipelines, and cloud media storage.",
    items: [
      { name: "PostgreSQL", usedIn: ["docsense-ai", "brick-basket"] },
      { name: "Prisma", usedIn: ["brick-basket"] },
      { name: "MongoDB", usedIn: ["finora"] },
      { name: "Supabase", usedIn: ["brick-basket"] },
      { name: "MySQL", usedIn: [] },
      { name: "pgvector", usedIn: ["docsense-ai"] },
    ],
  },
  {
    id: "ai-workflows",
    label: "AI Product Engineering",
    badge: "Applied AI",
    description:
      "Shipping usable AI interfaces backed by RAG retrieval and grounded citations.",
    items: [
      { name: "RAG Pipelines", usedIn: ["docsense-ai"] },
      { name: "LangChain", usedIn: ["docsense-ai"] },
      { name: "Cohere Embeddings", usedIn: ["docsense-ai"] },
      { name: "Python", usedIn: ["docsense-ai"] },
    ],
  },
  {
    id: "core-languages",
    label: "Systems Languages & Tooling",
    badge: "Foundations",
    description:
      "Strong CS fundamentals paired with clean Git workflows and API verification.",
    items: [
      { name: "C++", usedIn: [] },
      { name: "Java", usedIn: [] },
      { name: "C", usedIn: [] },
      { name: "SQL", usedIn: ["docsense-ai", "brick-basket"] },
      { name: "Git & GitHub", usedIn: ["docsense-ai", "brick-basket", "finora"] },
      { name: "Postman", usedIn: ["finora", "docsense-ai"] },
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
      "Collaborated under tight time constraints to design, build, and ship a polished, working web project end to end.",
    tag: "Shipped · 2026",
  },
  {
    name: "Adobe University Hackathon",
    role: "Participant",
    detail:
      "Tackled product-focused frontend and engineering challenges centered on creative and document-first user workflows.",
    tag: "Product & UI",
  },
  {
    name: "TVS Credit E.P.I.C 8.0 — IT Challenge",
    role: "IT Challenge Participant",
    detail:
      "Competed in algorithmic problem solving and real-world fintech / enterprise engineering tracks.",
    tag: "IT Track",
  },
];
