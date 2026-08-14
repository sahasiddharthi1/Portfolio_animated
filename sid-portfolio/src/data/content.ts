export const profile = {
  name: "Siddharthi Saha",
  role: "Backend & Distributed Systems Engineer",
  tagline: "I build the infrastructure underneath the interface — brokers, chains, and queues that don't fall over.",
  email: "sahasiddharthi0@gmail.com",
  phone: "+91 90518 81296",
  linkedin: "https://www.linkedin.com/in/siddharthi-saha-269280259/",
  github: "https://github.com/sahasiddharthi1",
  site: "siddharthi.dev",
  location: "Hyderabad, India · Bangalore, India",
  statusPage: "https://siddharthi-portfolio.openstatus.dev",
};

export const stats = [
  { value: "40%", label: "faster agent creation", hash: "0x01" },
  { value: "60%", label: "TTI improvement", hash: "0x02" },
  { value: "20,000+", label: "jobs / min throughput", hash: "0x03" },
  { value: "2,000+", label: "msg / sec broker rate", hash: "0x04" },
];

export const achievements = [
  { value: "500+", label: "enterprise users served", hash: "0x05" },
  { value: "30%", label: "onboarding friction cut", hash: "0x06" },
  { value: "70%", label: "fewer UI re-renders", hash: "0x07" },
  { value: "25%", label: "fewer form errors", hash: "0x08" },
  { value: "35%", label: "lower perceived latency", hash: "0x09" },
  { value: "85%+", label: "Jest coverage", hash: "0x0A" },
  { value: "90%+", label: "Go test coverage", hash: "0x0B" },
];

export const experience = {
  title: "Software Developer — Backend / Frontend",
  company: "LTIMindtree — Blueverse Platform",
  period: "Jul 2025 — Present",
  location: "Hyderabad, India",
  points: [
    "Sole UI architect on Blueverse Agentic Foundry, an enterprise platform for building, deploying, and governing autonomous AI agents — serving 500+ internal users.",
    "Built a node-based drag-and-drop agent builder with React Flow + Redux Toolkit; cut agent creation time 40% and onboarding friction 30%.",
    "Virtualised a 1,000+ item marketplace catalogue with react-window and memoised filters; improved Time-to-Interactive by 60%, cut re-renders 70%.",
    "Designed a JSON-schema-driven config engine in React Hook Form with runtime LLM-parameter validation; cut form submission errors 25%.",
    "Wired REST/GraphQL to AWS Bedrock and internal vector DBs, with optimistic UI for streaming agent responses — 35% lower perceived latency.",
    "Authored Jest suites at 85%+ coverage; ran as Sprint Lead across 3 cycles.",
  ],
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  stack: string[];
  points: string[];
  metric: string;
  color: string;
};

export const projects: Project[] = [
  {
    id: "ledgerforge",
    name: "LedgerForge",
    tagline: "Blockchain SaaS platform, built end to end",
    stack: ["Go", "ECDSA", "PoW", "WebSockets", "JWT", "MongoDB", "React", "Next.js"],
    points: [
      "Go chain engine — SHA-256 PoW, atomic persistence, ECDSA P-256 wallets, signed transactions, fee-priority mempool, auto-mining.",
      "12 REST/WebSocket endpoints across 13 packages (2,447 LOC), Argon2id/JWT auth.",
      "9-route React/TypeScript operator dashboard + SEO-optimised Next.js marketing site with SSR and JSON-LD.",
    ],
    metric: "2,447 LOC · 13 packages",
    color: "#FFB454",
  },
  {
    id: "gokafka",
    name: "GoKafka",
    tagline: "Kafka-inspired broker, zero external deps",
    stack: ["Go", "TCP", "Gin", "Goroutines", "Binary I/O", "React"],
    points: [
      "Custom TCP binary framing, append-only segment log, FNV hash partition routing, persistent consumer offsets.",
      "Async batch producer sustaining 2,000+ msg/sec; leader/follower replication with ISR tracking, at-least-once delivery.",
      "Gin REST API + Swagger UI, 90%+ test coverage, React dashboard for produce/consume/stress-test & DLQ inspection.",
    ],
    metric: "2,000+ msg/sec",
    color: "#4CE0D2",
  },
  {
    id: "shopflow",
    name: "ShopFlow",
    tagline: "Distributed e-commerce backend + custom APM",
    stack: ["Node.js", "Express", "AsyncLocalStorage", "JWT", "DLQ"],
    points: [
      "Partitioned in-memory queue (8 lanes) with autoscaling workers processing 20,000+ jobs/min.",
      "Exactly-once execution via dedup IDs, exponential backoff, and Dead Letter Queue.",
      "Custom APM built on AsyncLocalStorage — flamegraphs and p50/p95/p99 latency at <2% overhead.",
    ],
    metric: "20,000+ jobs/min",
    color: "#FF6B5E",
  },
  {
    id: "tradestream",
    name: "TradeStream",
    tagline: "High-frequency crypto dashboard, sub-second",
    stack: ["React", "WebSockets", "Tailwind", "Web Workers", "Chart.js"],
    points: [
      "Real-time dashboard for 50+ concurrent assets with sub-second WebSocket updates and Chart.js candlesticks.",
      "Fixed a stale-closure WebSocket bug via useRef; offloaded transforms to a Web Worker to keep the main thread free.",
      "Throttled UI commits to 60fps to prevent React tearing during volatility spikes.",
    ],
    metric: "50+ live assets",
    color: "#8A93A0",
  },
];

export const agentProjects = [
  {
    name: "Amazon RAG Agent",
    label: "AWS Bedrock · Vector",
    desc: "Question-answering agent on AWS Bedrock applying retrieval-augmented generation to product and order documentation. Documents are chunked, embedded, and indexed in a vector DB, hybrid keyword + semantic search selects the passages, and generation is strictly grounded on retrieved context with source citations to keep answers honest.",
  },
  {
    name: "Free Voice Agent",
    label: "Web Speech · RAG",
    desc: "Browser-native voice agent on the Web Speech API backed by a from-scratch BaseLLM abstraction that swaps mock, Ollama, and Gemini backends with zero downstream changes. Retrieval-augmented generation grounds every answer in context, and a confidence-gated handoff escalates to a human whenever the model cannot support its claim.",
  },
  {
    name: "CodeGraph Agent",
    label: "JSON-RPC · CLI",
    desc: "Python client wrapping codegraph serve over JSON-RPC for natural-language code exploration. Symbol- and edge-aware queries return verbatim, line-numbered source along with call paths and blast-radius summaries, and it ships both CLI and REPL modes for headless automation and interactive discovery.",
  },
  {
    name: "CarouDeal",
    label: "LangGraph · E-commerce",
    desc: "3-tier buy-side shopping agent — vanilla-JS UI, Go REST API, and a Python LangGraph 5-node state machine underneath. A deterministic scoring engine ranks every deal across price, condition, and seller reputation, while a rule-based scam detector flags suspicious listings before checkout. Runs both interactively and as a headless batch deal-hunter.",
  },
];

export const skills = {
  Languages: ["JavaScript (ES2022+)", "TypeScript", "Go", "Python", "C++", "HTML5", "CSS3"],
  Frontend: ["React.js", "React Flow", "Redux Toolkit", "React Hook Form", "react-window", "Tailwind CSS", "Chart.js"],
  Backend: ["Node.js", "Express", "REST", "GraphQL", "JWT", "WebSockets", "JSON-RPC", "TCP Protocol Design", "Gin", "Swagger"],
  "Cloud & AI": ["AWS Bedrock", "Azure OpenAI", "LangGraph", "RAG", "MCP", "Gemini API", "Ollama", "Docker", "Vector DBs"],
  Tools: ["Jest", "GitHub", "Linux", "Postman", "Agile/Scrum", "MySQL"],
};

export const education = {
  degree: "B.Tech in Electrical Engineering",
  school: "Indian Institute of Technology (ISM), Dhanbad",
  period: "May 2021 — May 2025",
  coursework: "Data Structures & Algorithms, Operating Systems, Database Management, Web Technologies",
};

export const certifications = [
  "Azure AI", "CSS", "Java", "C++", "Analytical Thinking",
];
