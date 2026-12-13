export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "gateway" | "service" | "data" | "ai";
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  featured: boolean;
  ongoing?: boolean;
  period: string;
  liveUrl?: string;
  repoUrl: string;
  tech: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  architecture: {
    nodes: ArchitectureNode[];
    flowNote: string;
  };
  caseStudy: {
    problem: string;
    solution: string;
    engineeringDecisions: {
      title: string;
      detail: string;
    }[];
    outcomes: string[];
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
  tech: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface AchievementItem {
  platform: string;
  handle: string;
  metric: string;
  detail: string;
  url: string;
}

export const PERSONAL_INFO = {
  name: "Sandipan Nayek",
  role: "Full Stack & AI Systems Engineer",
  headline: "Engineering scalable backends & stateful multi-agent AI systems.",
  subheadline:
    "B.Tech IT undergraduate focused on distributed microservices, low-latency REST & event-driven APIs, and production LLM orchestration.",
  location: "West Bengal, India",
  email: "sandipannayek568@gmail.com",
  availability: "Open to Full Stack & AI Engineering Roles",
  avatarUrl: "/profile.png",
  resumeUrl:
    "https://drive.google.com/file/d/1uLAPMmceul9Oj9uAut_1vsv9yynpx9aB/view?usp=sharing",
  socials: {
    github: "https://github.com/SandipanNayek",
    linkedin: "https://www.linkedin.com/in/sandipan-nayek-519b59321/",
    codeforces: "https://codeforces.com/profile/Smasher187",
    leetcode: "https://leetcode.com/u/sandipan_nayek-08",
    codechef: "https://www.codechef.com/users/smasher_187",
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "asr-tech-solution",
    role: "Full Stack Developer Intern",
    company: "ASR Tech Solution",
    location: "Remote",
    period: "Jun 2026 — Aug 2026",
    type: "Internship",
    highlights: [
      "Engineered and shipped 10+ production REST APIs across 3 client platforms using React.js, Node.js, and Express.",
      "Reduced average API query latency by 25% through targeted MongoDB compound indexing and schema normalization.",
      "Implemented end-to-end authentication and authorization using JWT access/refresh tokens, bcrypt password hashing, and Role-Based Access Control (RBAC).",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "RBAC"],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "lumina-ai-orchestrator",
    title: "Lumina — Multi-Agent AI Platform",
    tagline:
      "Stateful multi-agent orchestration with Redis session & credit metering",
    description:
      "A full-stack multi-agent AI execution platform built with LangGraph, Node.js microservices, Redis state management, and Dockerized deployment pipelines.",
    highlights: [
      "Orchestrates multi-step AI agent workflows using directed LangGraph state loops and Gemini API.",
      "Enforces atomic Redis credit locking and persistent session memory across concurrent user runs.",
      "Streams real-time agent transitions to a React UI backed by Firebase auth and Dockerized services.",
    ],
    image: "/projects/lumina.png",
    featured: true,
    period: "2026",
    liveUrl: "https://lumina-8918.vercel.app/",
    repoUrl: "https://github.com/SandipanNayek/Lumina",
    tech: [
      "React.js",
      "Node.js",
      "LangGraph",
      "LangChain",
      "Google Gemini API",
      "Redis",
      "MongoDB",
      "Docker",
      "AWS",
    ],
    metrics: [
      { label: "Architecture", value: "Multi-Agent Graph" },
      { label: "State & Metering", value: "Sub-5ms Redis" },
      { label: "Deployment", value: "Docker + AWS/Vercel" },
    ],
    architecture: {
      nodes: [
        {
          id: "client",
          label: "React Client",
          sublabel: "Firebase Auth + Streaming UI",
          layer: "client",
        },
        {
          id: "gateway",
          label: "API & Auth Gateway",
          sublabel: "JWT Verify + Redis Rate Limit",
          layer: "gateway",
        },
        {
          id: "orchestrator",
          label: "LangGraph Engine",
          sublabel: "Stateful Directed Agent Loops",
          layer: "ai",
        },
        {
          id: "cache",
          label: "Redis Store",
          sublabel: "Session Memory & Credit Locks",
          layer: "data",
        },
        {
          id: "persistence",
          label: "MongoDB Cluster",
          sublabel: "Execution Logs & Audit Trails",
          layer: "data",
        },
      ],
      flowNote:
        "Requests authenticate via Firebase, acquire an atomic Redis credit lock, stream LangGraph state transitions back to the client, and persist execution traces asynchronously.",
    },
    caseStudy: {
      problem:
        "Single-prompt LLM wrappers lose context across multi-step reasoning tasks and lack atomic token/credit accounting under concurrent user requests.",
      solution:
        "Built a stateful directed-graph orchestration layer using LangGraph backed by Redis session checkpoints and atomic credit deduction.",
      engineeringDecisions: [
        {
          title: "Atomic Redis Credit & Session Locking",
          detail:
            "Used Redis to store active conversation state and enforce pre-execution quota checks, preventing race conditions when users trigger parallel agent runs.",
        },
        {
          title: "Containerized Service Isolation",
          detail:
            "Packaged backend orchestration workers with Docker and Docker Compose to keep local environments identical to cloud deployments.",
        },
        {
          title: "Deterministic Fallback Routing",
          detail:
            "Added structured output validation and retry edges inside LangGraph nodes to recover cleanly from malformed tool calls.",
        },
      ],
      outcomes: [
        "Deployed live production instance serving multi-step AI workflows with persistent session recall.",
        "Prevented duplicate quota deductions during concurrent requests via Redis-backed atomic checks.",
      ],
    },
  },
  {
    slug: "true-feedback",
    title: "True Feedback — Anonymous Messaging",
    tagline:
      "Next.js & TypeScript anonymous Q&A platform with AI prompt suggestions",
    description:
      "Full-stack anonymous messaging app built with Next.js App Router, TypeScript, NextAuth, MongoDB, Resend email verification, and Gemini-generated message prompts.",
    highlights: [
      "Lets creators share public profile links to receive verified anonymous Q&A messages in real time.",
      "Generates AI-curated icebreaker questions via Google Gemini to reduce sender blank-page friction.",
      "Secures accounts with NextAuth, Resend OTP email verification, and end-to-end Zod validation.",
    ],
    image: "/projects/true-feedback.png",
    featured: true,
    period: "2026",
    liveUrl: "https://true-feedback-fullstack-unnz.vercel.app/",
    repoUrl: "https://github.com/SandipanNayek/True_feedback-_fullstack",
    tech: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "NextAuth",
      "Google Gemini API",
      "Resend",
      "Tailwind CSS",
      "Shadcn/UI",
    ],
    metrics: [
      { label: "Type Safety", value: "End-to-End TS + Zod" },
      { label: "Auth Flow", value: "NextAuth + OTP Email" },
      { label: "Deployment", value: "Vercel Edge" },
    ],
    architecture: {
      nodes: [
        {
          id: "next-ui",
          label: "Next.js App Router",
          sublabel: "Shadcn/UI + Zod Forms",
          layer: "client",
        },
        {
          id: "nextauth",
          label: "NextAuth Session Layer",
          sublabel: "Credentials + Verification Guard",
          layer: "gateway",
        },
        {
          id: "gemini-suggest",
          label: "Gemini Prompt Stream",
          sublabel: "Curated Question Generator",
          layer: "ai",
        },
        {
          id: "db-resend",
          label: "MongoDB + Resend",
          sublabel: "Inbox Storage & OTP Delivery",
          layer: "data",
        },
      ],
      flowNote:
        "Public senders submit validated messages or stream AI-generated icebreakers, while dashboard owners toggle message acceptance and manage inbox state in real time.",
    },
    caseStudy: {
      problem:
        "Anonymous feedback links often suffer from blank-page friction for senders and unverified spam accounts for recipients.",
      solution:
        "Combined OTP-verified creator onboarding via Resend with real-time Gemini question suggestions and instant inbox toggle controls.",
      engineeringDecisions: [
        {
          title: "Shared Zod Validation Schemas",
          detail:
            "Reused identical TypeScript Zod schemas across client forms and Next.js Route Handlers to enforce strict payload contracts.",
        },
        {
          title: "Transactional Verification via Resend",
          detail:
            "Built timed OTP email verification flows before activating public creator profile URLs.",
        },
      ],
      outcomes: [
        "Shipped a responsive, dark-mode-ready TypeScript web application deployed on Vercel.",
      ],
    },
  },
  {
    slug: "optriva-event-driven-platform",
    title: "Optriva — Event-Driven Microservices",
    tagline:
      "Asynchronous microservice orchestration powered by Apache Kafka & Redis",
    description:
      "An ongoing event-driven distributed backend built with TypeScript, Node.js, Apache Kafka, and Redis—decoupling high-throughput service workflows through partitioned topic streaming, consumer groups, and idempotent event processing.",
    highlights: [
      "Decouples microservice communication through partitioned Apache Kafka topics and consumer groups.",
      "Prevents duplicate event side effects using Redis TTL deduplication and idempotent consumers.",
      "Isolates poison payloads with dedicated retry topics and Dead-Letter Queue (DLQ) routing.",
    ],
    image: "/projects/optriva.png",
    featured: true,
    ongoing: true,
    period: "2026 — Ongoing",
    repoUrl: "https://github.com/SandipanNayek/Optriva",
    tech: [
      "TypeScript",
      "Node.js",
      "Apache Kafka",
      "KafkaJS",
      "Redis",
      "PostgreSQL",
      "Docker",
    ],
    metrics: [
      { label: "Status", value: "Ongoing Build" },
      { label: "Event Backbone", value: "Apache Kafka Topics" },
      { label: "State & Caching", value: "Redis + TypeScript" },
    ],
    architecture: {
      nodes: [
        {
          id: "api-producer",
          label: "API Producer Service",
          sublabel: "TypeScript Gateway + Event Publisher",
          layer: "gateway",
        },
        {
          id: "kafka-broker",
          label: "Apache Kafka Broker",
          sublabel: "Partitioned Topics & Consumer Groups",
          layer: "service",
        },
        {
          id: "redis-layer",
          label: "Redis Cache & Locks",
          sublabel: "Event Deduplication & Hot Reads",
          layer: "data",
        },
        {
          id: "worker-consumers",
          label: "Async Consumer Workers",
          sublabel: "Retry & Dead-Letter Queues",
          layer: "service",
        },
        {
          id: "primary-db",
          label: "Persistent Store",
          sublabel: "Materialized Service State",
          layer: "data",
        },
      ],
      flowNote:
        "Incoming requests validate at the TypeScript service boundary, publish domain events to partitioned Apache Kafka topics, and fan out across independent consumer groups with Redis-backed deduplication and retry handling.",
    },
    caseStudy: {
      problem:
        "Tightly coupled synchronous HTTP calls across microservices create cascading latency and brittle failure modes when downstream services experience load spikes.",
      solution:
        "Architecting Optriva around an asynchronous event-driven backbone using Apache Kafka and TypeScript so services communicate through durable, partitioned event streams rather than blocking request chains.",
      engineeringDecisions: [
        {
          title: "Partitioned Topic & Consumer Group Topology",
          detail:
            "Structured Kafka topics by domain aggregate with deterministic partition keys to preserve per-entity ordering while scaling horizontal consumer throughput.",
        },
        {
          title: "Idempotent Consumers via Redis Deduplication",
          detail:
            "Tracked processed event identifiers in Redis with TTL windows to protect against duplicate side effects under at-least-once Kafka redeliveries.",
        },
        {
          title: "Dead-Letter Queue (DLQ) & Backoff Isolation",
          detail:
            "Routed malformed or repeatedly failing messages into dedicated retry and DLQ topics so poison payloads do not stall partition offset commits.",
        },
      ],
      outcomes: [
        "Ongoing build: core TypeScript Kafka producer/consumer pipelines, topic partitioning, and Redis caching layers implemented.",
        "Active roadmap: expanding observability metrics, containerized multi-broker testing, and downstream service modules.",
      ],
    },
  },
  {
    slug: "quickshop-ecommerce",
    title: "QuickShop — AI Commerce Engine",
    tagline:
      "Full-stack e-commerce platform with Razorpay webhooks & AI assistant",
    description:
      "End-to-end commerce system featuring 20+ REST endpoints, OAuth/Firebase authentication, automated PDF/email invoicing, an admin analytics suite, and a Gemini-powered product advisor.",
    highlights: [
      "Powers full storefront, cart, order lifecycle, and admin analytics across 20+ modular REST APIs.",
      "Verifies Razorpay HMAC-SHA256 payment webhooks server-side before capturing orders and emailing receipts.",
      "Recommends in-stock catalog items using a budget- and context-aware Gemini shopping assistant.",
    ],
    image: "/projects/quickshop.png",
    featured: true,
    period: "2026",
    liveUrl: "https://quick-shop-website.vercel.app/",
    repoUrl: "https://github.com/SandipanNayek/QuickShop_Website",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay API",
      "Firebase Auth",
      "Google Gemini API",
      "Nodemailer",
    ],
    metrics: [
      { label: "REST Endpoints", value: "20+ Modular APIs" },
      { label: "Payments", value: "HMAC Webhook Verified" },
      { label: "AI Discovery", value: "Context-Aware Gemini" },
    ],
    architecture: {
      nodes: [
        {
          id: "storefront",
          label: "Storefront & Admin UI",
          sublabel: "React + Role-Protected Views",
          layer: "client",
        },
        {
          id: "api",
          label: "Express REST Core",
          sublabel: "20+ Versioned Endpoints",
          layer: "service",
        },
        {
          id: "payments",
          label: "Razorpay Webhook",
          sublabel: "Signature Verify + Inventory Lock",
          layer: "gateway",
        },
        {
          id: "ai-assistant",
          label: "Gemini Shopping Agent",
          sublabel: "Catalog-Grounded Recommendations",
          layer: "ai",
        },
        {
          id: "db",
          label: "MongoDB + Mailer",
          sublabel: "Orders, Stock & Nodemailer Invoices",
          layer: "data",
        },
      ],
      flowNote:
        "Order creation reserves inventory, verifies cryptographic Razorpay webhook signatures before capturing payment state, and triggers asynchronous Nodemailer receipts.",
    },
    caseStudy: {
      problem:
        "E-commerce checkouts fail silently or oversell inventory when payment gateway callbacks arrive out of order or duplicate under network retries.",
      solution:
        "Designed an event-verified checkout pipeline with server-side HMAC signature verification, atomic stock decrements, and automated invoice dispatch.",
      engineeringDecisions: [
        {
          title: "Cryptographic Webhook Verification",
          detail:
            "Verified Razorpay HMAC-SHA256 signatures on the server before mutating order payment states, blocking spoofed client confirmations.",
        },
        {
          title: "Catalog-Grounded AI Shopping Assistant",
          detail:
            "Injected live product metadata and user budget constraints into Gemini prompts so recommendations map directly to in-stock SKUs.",
        },
        {
          title: "Admin Telemetry & Inventory Controls",
          detail:
            "Built role-gated aggregation pipelines for revenue tracking, order fulfillment status, and low-stock alerts.",
        },
      ],
      outcomes: [
        "Delivered 20+ documented REST APIs covering auth, cart, checkout, webhooks, and admin analytics.",
        "Automated transactional email invoicing immediately upon verified payment capture.",
      ],
    },
  },
  {
    slug: "ai-banking-ledger",
    title: "Idempotent Banking Ledger Backend",
    tagline:
      "Double-entry financial ledger with AI fraud screening & JWT blacklisting",
    description:
      "Security-first banking backend engineered with MVC architecture, idempotent money transfers, JWT token blacklisting, RBAC, and real-time Gemini fraud scoring.",
    highlights: [
      "Prevents double-debits during network retries using unique Idempotency-Key deduplication and ACID transactions.",
      "Revokes compromised sessions immediately via server-side JWT blacklisting and Role-Based Access Control.",
      "Screens anomalous transfer velocity and amounts in real time using Gemini fraud risk scoring.",
    ],
    image: "/projects/banking-ledger.png",
    featured: true,
    period: "2025",
    repoUrl: "https://github.com/SandipanNayek/Bank-Transiction-System",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Bcrypt",
      "Google Gemini API",
      "Nodemailer",
    ],
    metrics: [
      { label: "Transfer Safety", value: "Idempotent Keys" },
      { label: "Auth Security", value: "JWT Blacklist + RBAC" },
      { label: "Risk Engine", value: "AI Fraud Screening" },
    ],
    architecture: {
      nodes: [
        {
          id: "client-req",
          label: "Authenticated Client",
          sublabel: "Idempotency-Key Header",
          layer: "client",
        },
        {
          id: "security",
          label: "Auth & Blacklist Guard",
          sublabel: "JWT Verify + Revocation Check",
          layer: "gateway",
        },
        {
          id: "fraud",
          label: "AI Fraud Evaluator",
          sublabel: "Velocity & Pattern Scoring",
          layer: "ai",
        },
        {
          id: "ledger",
          label: "ACID Ledger Service",
          sublabel: "Atomic Debit/Credit Session",
          layer: "service",
        },
        {
          id: "mongo",
          label: "MongoDB Replica Store",
          sublabel: "Immutable Audit & Ledger Logs",
          layer: "data",
        },
      ],
      flowNote:
        "Every transfer validates the caller's token against a revocation blacklist, deduplicates via an Idempotency-Key, runs AI risk scoring, and executes inside an atomic database transaction.",
    },
    caseStudy: {
      problem:
        "Network timeouts during fund transfers can cause clients to retry requests, risking double-debits without strict idempotency and transactional isolation.",
      solution:
        "Implemented client-generated idempotency keys paired with MongoDB ACID transactions and immutable ledger entries.",
      engineeringDecisions: [
        {
          title: "Idempotency Key Deduplication",
          detail:
            "Persisted transaction keys with unique indexes so retried transfer requests return the original committed receipt instead of re-executing.",
        },
        {
          title: "Immediate JWT Revocation via Blacklisting",
          detail:
            "Added a server-side token blacklist checked on protected routes to invalidate compromised or logged-out tokens prior to expiry.",
        },
        {
          title: "AI-Assisted Anomaly Flagging",
          detail:
            "Evaluated transaction velocity and amount deviations through Gemini before settlement, triggering email alerts on suspicious transfers.",
        },
      ],
      outcomes: [
        "Prevented duplicate transfer execution across simulated network retry bursts.",
        "Maintained complete auditability with append-only transaction records.",
      ],
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["C++", "C", "Python", "TypeScript", "JavaScript (ES6+)", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Shadcn/UI", "HTML5 / CSS3"],
  },
  {
    category: "Backend & Databases",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
      "REST & Webhooks",
    ],
  },
  {
    category: "AI & Orchestration",
    skills: [
      "LangGraph",
      "LangChain",
      "Google Gemini API",
      "Qdrant Vector DB",
      "Playwright Automation",
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      "Docker",
      "Docker Compose",
      "AWS (EC2, ECS, ECR, S3)",
      "Git & GitHub",
      "Vercel",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    platform: "Codeforces",
    handle: "Smasher187",
    metric: "Expert · Max 1630",
    detail: "Achieved Global Ranks 1018 & 1222 in Div. 2 contests",
    url: "https://codeforces.com/profile/Smasher187",
  },
  {
    platform: "LeetCode",
    handle: "sandipan_nayek-08",
    metric: "1,100+ Solved",
    detail: "365+ consecutive days problem-solving streak",
    url: "https://leetcode.com/u/sandipan_nayek-08",
  },
  {
    platform: "CodeChef",
    handle: "smasher_187",
    metric: "2-Star Rated",
    detail: "Consistent rated contest performance in C++",
    url: "https://www.codechef.com/users/smasher_187",
  },
  {
    platform: "Algorithmic & Academic",
    handle: "2,000+ DSA Problems",
    metric: "IIT JEE Adv. AIR 17,257",
    detail: "B.Tech IT @ JGEC · 9.4 / 10 CGPA",
    url: "https://github.com/SandipanNayek",
  },
];

export const EDUCATION = {
  degree: "B.Tech in Information Technology",
  institution: "Jalpaiguri Government Engineering College",
  period: "2024 — 2028",
  score: "CGPA: 9.4 / 10",
};