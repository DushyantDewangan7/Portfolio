export const profile = {
  name: "Dushyant Dewangan",
  title: "Software Developer",
  city: "Bhopal, India",
  email: "dushyantdewangan077@gmail.com",
  phone: "+91 9179739066",
  github: "https://github.com/DushyantDewangan7",
  linkedin: "https://www.linkedin.com/in/dushyant-dewangan-951284246/",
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

export const projects = [
  {
    slug: "high-on-revenue",
    name: "HighOnRevenue",
    stack: ["React", "Node.js", "MongoDB"],
    href: "https://highonrevenue.com",
    summary:
      "A creative analysis tool for RevOps teams tracking revenue metrics and ad performance signals.",
    details: [
      "Ingested and analyzed marketing data for actionable creative insights.",
      "Designed a dashboard surface for revenue and performance trend scanning.",
      "Connected frontend decisions to backend services built for marketer workflows.",
    ],
  },
  {
    slug: "fullstack-chat-app",
    name: "Fullstack Chat App",
    stack: ["React", "Node.js", "Socket.io", "TailwindCSS"],
    summary:
      "A real-time chat product with secure accounts, search, group conversations, and instant notifications.",
    details: [
      "Used WebSockets for live one-on-one and group messaging.",
      "Implemented bcrypt and JWT based authentication paths.",
      "Balanced presence-like feedback with secure data handling.",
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
  {
    slug: "algo-trading",
    name: "Algo Trading",
    stack: ["Vanilla JavaScript", "Node.js", "SQLite", "CoinDCX API"],
    href: "https://github.com/DushyantDewangan7/Algo-Trading",
    summary:
      "A live crypto market and strategy dashboard for signals, paper trading, risk-aware backtests, and portfolio monitoring.",
    details: [
      "Built a live CoinDCX market dashboard in vanilla JavaScript with portfolio, movers, signal, and trading views.",
      "Developed momentum and market-regime strategies with paper and live session workflows, trailing stops, and position-level risk controls.",
      "Added walk-forward backtesting, realistic fee and TDS modelling, and SQLite persistence for candles, signals, trades, and results.",
    ],
  },
] as const;

export const stackGroups = [
  {
    label: "Languages",
    items: ["Java", "JavaScript", "SQL"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "REST APIs", "JWT", "bcrypt"],
  },
  {
    label: "Data",
    items: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    label: "Frontend",
    items: ["React", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "AI",
    items: ["AI Agents", "Agentic workflows", "Automation", "AI analytics"],
  },
];
