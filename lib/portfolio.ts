export const profile = {
  name: "Dushyant Dewangan",
  title: "Software Developer",
  city: "Bhopal, India",
  email: "dushyantdewangan077@gmail.com",
  phone: "+91 9179739066",
  github: "https://github.com/DushyantDewangan7",
  linkedin: "https://www.linkedin.com/in/dushyant-dewangan-951284246/",
  // Google Drive link, so the resume can be updated in Drive without redeploying.
  resume: "https://drive.google.com/file/d/1JhcK4z3WJZog0QLj37X7oMCgCV3T19Xd/view",
  pitch:
    "I build backend systems, agentic AI workflows, and full-stack products that turn high-volume operations into clear software.",
};

export const experience = [
  {
    company: "Growthbyte.ai",
    role: "Software Developer",
    range: "Mar 2026 - Present",
    focus:
      "Autonomous AI agents, agentic frameworks, automated execution, and AI-assisted product delivery.",
  },
  {
    company: "Ajjas",
    role: "Backend Developer",
    range: "Jul 2025 - Feb 2026",
    focus:
      "REST APIs, approval and notification workflows, MongoDB aggregation performance, and reliable product iteration.",
  },
];

export type Project = {
  slug: string;
  name: string;
  stack: string[];
  /** Live site, if the project is deployed. */
  href?: string;
  /** Source repository. */
  repo?: string;
  /** Screenshot of the running app, served from /public. */
  image?: string;
  summary: string;
  details: string[];
  /** Shown in the home page's project scene (keep it to four so the grid fits one screen). */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "cited",
    image: "/projects/cited.jpg",
    name: "Cited",
    stack: ["TypeScript", "Next.js", "Express", "PostgreSQL", "pgvector", "Gemini", "AWS Lambda"],
    href: "https://cited.amplify.app",
    repo: "https://github.com/DushyantDewangan7/cited",
    featured: true,
    summary:
      "Chat with your documents: every answer quotes the exact passage it came from, or says the documents don't contain the answer.",
    details: [
      "Hybrid RAG search in one SQL query: pgvector nearest passages and keyword matches merged by reciprocal rank, with a similarity gate that refuses unanswerable questions before any model is called.",
      "The server verifies every cited sentence against its passage (numbers, words, negation) and quotes the source itself, so the model never gets the last word.",
      "Postgres row-level security, versioned uploads that switch in one transaction, and a delete that removes every passage, vector and cached answer with a receipt.",
      "Serverless on AWS (Amplify, Lambda, S3) with Neon Postgres: 16 of 16 answerable eval questions correct, all 6 unanswerable ones refused, 1.7 s median answer time.",
    ],
  },
  {
    slug: "parikshahub",
    image: "/projects/parikshahub.jpg",
    name: "ParikshaHub",
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Redis", "BullMQ", "React", "Docker"],
    href: "http://ec2-13-235-19-126.ap-south-1.compute.amazonaws.com",
    repo: "https://github.com/DushyantDewangan7/candidate-portal",
    featured: true,
    summary:
      "A recruitment exam platform from application to final selection: fees, centre allocation, admit cards, answer-sheet scanning, scoring, objections and results.",
    details: [
      "Event-driven system of 9 services and 8 workers with a transactional outbox, inbox consumers and BullMQ queues, traced end to end by one trace id.",
      "Payments through Dodo Payments with idempotency keys and settle-by-status-query, so double charges and late callbacks can't move money twice.",
      "18 fault-injection scenarios and 33 invariant checks: kill the admit-card worker mid-run and 10,001 cards still come out with no gaps or duplicates.",
      "Runs from one docker compose command (Postgres, Redis, S3 store, nginx, simulators, 10,000 demo candidates) and is deployed on AWS EC2.",
    ],
  },
  {
    slug: "oauth-launch-check",
    image: "/projects/oauth-launch-check.jpg",
    name: "OAuth Launch Check",
    stack: ["TypeScript", "Next.js", "Redis", "Gemini", "Chrome Extension", "Composio"],
    href: "https://composiotakehomeassignment.vercel.app",
    repo: "https://github.com/DushyantDewangan7/Composio-take-home-assignment",
    featured: true,
    summary:
      "Tells AI-agent builders whether they can launch an app integration this week: OAuth app setup, review gates and wait times per provider, plus an agent that does the setup.",
    details: [
      "A library of 11 hand-checked provider guides where the difficulty, effort and approval wait are computed from the steps, with every claim backed by a machine-matched official quote.",
      "A live eight-step agent writes a guide for any other app, each step its own request with progress in Redis, and keeps only quotes it finds on the official pages.",
      "A Chrome side-panel Setup Agent fills the provider's OAuth console for you, with safety enforced in code: no passwords, payments, terms or final submit buttons.",
    ],
  },
  {
    slug: "high-on-revenue",
    image: "/projects/high-on-revenue.jpg",
    name: "HighOnRevenue",
    stack: ["React", "Node.js", "MongoDB"],
    href: "https://highonrevenue.com",
    featured: true,
    summary:
      "A creative analysis tool for RevOps teams tracking revenue metrics and ad performance signals.",
    details: [
      "Built backend services that ingest and analyze 50,000+ marketing data points daily.",
      "Designed an interactive revenue dashboard that cut users' reporting time by 40%.",
      "Connected frontend decisions to backend services built for marketer workflows.",
    ],
  },
  {
    slug: "fullstack-chat-app",
    name: "Fullstack Chat App",
    stack: ["React", "Node.js", "Socket.io", "TailwindCSS"],
    repo: "https://github.com/DushyantDewangan7/fullstack-chatapp",
    summary:
      "A real-time chat product with secure accounts, search, group conversations, and instant notifications.",
    details: [
      "Used WebSockets for live one-on-one and group messaging, supporting 500+ concurrent users.",
      "Implemented bcrypt and JWT based authentication paths.",
      "Balanced presence-like feedback with secure data handling.",
    ],
  },
  {
    slug: "algo-trading",
    name: "Algo Trading",
    stack: ["Vanilla JavaScript", "Node.js", "SQLite", "CoinDCX API"],
    repo: "https://github.com/DushyantDewangan7/Algo-Trading",
    summary:
      "A live crypto market and strategy dashboard for signals, paper trading, risk-aware backtests, and portfolio monitoring.",
    details: [
      "Built a live CoinDCX market dashboard in vanilla JavaScript with portfolio, movers, signal, and trading views.",
      "Developed momentum and market-regime strategies with paper and live session workflows, trailing stops, and position-level risk controls.",
      "Added walk-forward backtesting, realistic fee and TDS modelling, and SQLite persistence for candles, signals, trades, and results.",
    ],
  },
  {
    slug: "monkey-notes",
    name: "Monkey Notes",
    stack: ["React", "Express.js", "MongoDB"],
    summary:
      "A full-stack note system with CRUD flows and protected storage and retrieval.",
    details: [
      "Built secure backend logic around note lifecycle operations.",
      "Kept the note surface simple while preserving end-to-end full-stack behavior.",
      "Used MongoDB backed persistence for everyday note access.",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const stackGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
  },
  {
    label: "AI & LLM",
    items: [
      "AI Agents",
      "Agentic Workflows",
      "RAG",
      "Embeddings",
      "Vector Search (pgvector)",
      "LLM APIs",
      "Prompt Engineering",
      "LLM Evaluation",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "WebSockets (Socket.io)",
      "Message Queues (BullMQ)",
      "JWT",
      "bcrypt",
    ],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "Cloud & Tools",
    items: ["Docker", "AWS", "Git", "GitHub", "Cursor", "Claude Code", "Codex", "VS Code"],
  },
];
