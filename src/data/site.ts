export interface SkillItem {
  name: string;
  usedIn: string[];
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  category:
    | "Incoming"
    | "Independent Practice"
    | "Leadership"
    | "Client & Freelance"
    | "Academic & Hackathon"
    | "Personal & Research";
  period: string;
  location: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  projectSlug?: string;
  externalUrl?: string;
  repoUrl?: string;
}

export const siteConfig = {
  name: "Arvindhan SM",
  shortName: "Arvindhan",
  positioning: [
    "AI & ML Engineer",
    "Full-Stack Developer",
    "Software Engineer",
    "Product Builder",
  ] as const,
  headline: "Building Intelligent Systems. Engineering Real Products.",
  heroDescription:
    "I'm Arvindhan SM — an AI & Data Science engineer and full-stack developer helping founders, industrial teams, and startups turn complex ideas into fast, reliable, production-ready web platforms and AI systems.",
  philosophy:
    "Don't just build interfaces. Understand the problem, engineer the system, and deliver the product.",
  education: {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Chennai Institute of Technology",
    location: "Chennai, India",
    graduation: "November 2027",
    status: "B.Tech AI & Data Science · Expected Graduation: November 2027",
  },
  location: "Chennai, India",
  email: "arvindhan476@gmail.com",
  whatsapp: "+917339524706",
  whatsappLink:
    "https://wa.me/917339524706?text=Hi%20Arvindhan,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.",
  linkedin: "https://www.linkedin.com/in/arvindhansm/",
  github: "https://github.com/Arvindhan4706",
  siteUrl: "https://portfoliofullstack-weld.vercel.app",
  availabilityNote:
    "Booking select client web platforms, AI workflow integrations, and full-stack product builds.",
  about: {
    intro:
      "I am Arvindhan SM, a B.Tech Artificial Intelligence and Data Science student at Chennai Institute of Technology (expected graduation: November 2027). Alongside my academic work, I run Teseract Creative Studios, an independent digital development practice building production websites, full-stack systems, and applied AI tools for real businesses and teams.",
    engineeringApproach:
      "My work starts from the underlying system rather than just the surface UI: parsing code into Tree-sitter ASTs and dependency graphs in CodeMind, processing 16 kHz audio waveforms through PyTorch graph attention networks in VoiceGuard AI, or architecting tenant-isolated portals with Drizzle ORM, PostgreSQL, and Decimal.js in LedgerOS.",
    researchInterests:
      "My technical and research interests center on multi-representation code intelligence, explainable threat detection, real-time audio anti-spoofing, and reproducible MLOps pipelines that remain honest about dataset scope, evaluation bounds, and failure modes.",
    productApproach:
      "Whether shipping an industrial B2B platform like MECELFAB, a real-time multiplayer quiz engine like ANDZEE, or a private calibration workflow platform for ORGI Instruments & Sensors, I focus on end-to-end architecture — from data schemas and API contracts to accessible, responsive interfaces.",
  },
  navLinks: [
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/projects" },
    { name: "Skills", href: "/#skills" },
    { name: "Experience", href: "/#experience" },
    { name: "Research", href: "/research" },
    { name: "Contact", href: "/#contact" },
  ],
  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      summary:
        "Core languages used across ML inference services, AST tooling, and full-stack web applications.",
      skills: [
        {
          name: "Python",
          usedIn: ["CodeMind", "VoiceGuard AI", "CyberShield AI", "AstroHealth", "Voyage AI"],
        },
        {
          name: "TypeScript",
          usedIn: ["LedgerOS", "Atmosyn", "Tamil Nadu SmartCare", "YouthFest 2026", "AegisOS"],
        },
        {
          name: "JavaScript",
          usedIn: ["ANDZEE (QuizArena)", "MECELFAB", "Nritya Laya", "Veda Aura"],
        },
        {
          name: "SQL",
          usedIn: ["LedgerOS", "MECELFAB", "Tamil Nadu SmartCare", "AstroHealth"],
        },
        {
          name: "HTML5 & CSS3",
          usedIn: ["ANDZEE (QuizArena)", "Yazh Creations", "Nritya Laya", "Portfolio"],
        },
      ],
    },
    {
      id: "frontend",
      title: "Frontend Development",
      summary:
        "Production UI architecture, state management, data visualization, and motion systems.",
      skills: [
        {
          name: "Next.js (App Router)",
          usedIn: ["LedgerOS", "MECELFAB", "Tamil Nadu SmartCare", "Atmosyn", "Voyage AI"],
        },
        {
          name: "React 19",
          usedIn: ["LedgerOS", "CodeMind", "MECELFAB", "ResQVerse AI", "SnapBooth"],
        },
        {
          name: "Tailwind CSS",
          usedIn: ["LedgerOS", "CodeMind", "CyberShield AI", "Voyage AI", "Atmosyn"],
        },
        {
          name: "Framer Motion & GSAP",
          usedIn: ["VoiceGuard AI", "MECELFAB", "YouthFest 2026", "CIT Portal", "SnapBooth"],
        },
        {
          name: "Recharts & Chart.js",
          usedIn: ["CyberShield AI", "Tamil Nadu SmartCare", "AstroHealth", "Veda Aura", "AegisOS"],
        },
        {
          name: "Zustand & Radix UI",
          usedIn: ["Veda Aura", "SnapBooth", "AegisOS", "YouthFest 2026"],
        },
      ],
    },
    {
      id: "backend",
      title: "Backend Development",
      summary:
        "API gateways, real-time WebSocket/Socket.IO/SSE streams, authentication, and server workflows.",
      skills: [
        {
          name: "FastAPI & Uvicorn",
          usedIn: ["CodeMind", "VoiceGuard AI", "CyberShield AI", "Voyage AI", "AstroHealth"],
        },
        {
          name: "Node.js & Express",
          usedIn: ["ANDZEE (QuizArena)", "Veda Aura", "Nritya Laya"],
        },
        {
          name: "Fastify (In Development)",
          usedIn: ["ANDZEE Rebuild"],
          note: "Target backend framework for QuizArena TypeScript rebuild",
        },
        {
          name: "Socket.IO, WebSockets & SSE",
          usedIn: ["ANDZEE (QuizArena)", "VoiceGuard AI", "Tamil Nadu SmartCare"],
        },
        {
          name: "NextAuth.js, JWT & RBAC",
          usedIn: ["LedgerOS", "MECELFAB", "CyberShield AI", "Tamil Nadu SmartCare", "Voyage AI"],
        },
      ],
    },
    {
      id: "aiml",
      title: "AI / Machine Learning",
      summary:
        "Deep neural architectures, classical ensembles, AST-grounded LLM reasoning, NLP, and XAI.",
      skills: [
        {
          name: "PyTorch & torchaudio",
          usedIn: ["VoiceGuard AI", "CodeMind"],
        },
        {
          name: "Scikit-learn & XGBoost",
          usedIn: ["CyberShield AI", "Voyage AI", "AstroHealth"],
        },
        {
          name: "TensorFlow",
          usedIn: ["GEN-ai", "ML Experiments"],
        },
        {
          name: "NLP & TF-IDF",
          usedIn: ["NLP-LAB", "Margin (Resume Tool)", "CodeMind"],
        },
        {
          name: "Tree-sitter AST & Ollama Grounding",
          usedIn: ["CodeMind"],
        },
        {
          name: "SHAP & RAG",
          usedIn: ["CyberShield AI"],
        },
      ],
    },
    {
      id: "databases",
      title: "Databases and Storage",
      summary:
        "Relational, embedded, document, and Git-backed content storage architectures.",
      skills: [
        {
          name: "PostgreSQL & PGlite",
          usedIn: ["LedgerOS", "MECELFAB", "CyberShield AI", "AstroHealth", "CIT Portal"],
        },
        {
          name: "Drizzle ORM",
          usedIn: ["LedgerOS", "ANDZEE Rebuild"],
        },
        {
          name: "Prisma ORM",
          usedIn: ["MECELFAB", "Tamil Nadu SmartCare", "Voyage AI", "CIT Portal"],
        },
        {
          name: "Supabase",
          usedIn: ["ANDZEE (QuizArena)", "Tamil Nadu SmartCare", "YouthFest 2026", "AegisOS"],
        },
        {
          name: "SQLite & SQLAlchemy",
          usedIn: ["Voyage AI", "Nritya Laya", "Veda Aura", "AstroHealth"],
        },
        {
          name: "GitHub-Based Content Storage",
          usedIn: ["ORGI Instruments & Sensors"],
        },
      ],
    },
    {
      id: "tools",
      title: "Tools and Platforms",
      summary:
        "Version control, experiment tracking, precision math, and schema validation.",
      skills: [
        {
          name: "Git & GitHub",
          usedIn: ["All Repositories"],
        },
        {
          name: "Zod",
          usedIn: ["LedgerOS", "ANDZEE (QuizArena)", "Atmosyn", "Tamil Nadu SmartCare", "Portfolio"],
        },
        {
          name: "Decimal.js",
          usedIn: ["LedgerOS"],
          note: "Precision financial arithmetic",
        },
        {
          name: "MLflow & DVC",
          usedIn: ["Voyage AI"],
        },
        {
          name: "Librosa, NumPy & Pandas",
          usedIn: ["VoiceGuard AI", "CyberShield AI", "AstroHealth"],
        },
      ],
    },
    {
      id: "testing",
      title: "Testing and Deployment",
      summary:
        "Unit, integration, and end-to-end testing alongside containerization and CI/CD.",
      skills: [
        {
          name: "Playwright",
          usedIn: ["LedgerOS", "MECELFAB"],
        },
        {
          name: "Vitest",
          usedIn: ["LedgerOS", "CodeMind", "ResQVerse AI"],
        },
        {
          name: "Pytest",
          usedIn: ["CodeMind", "VoiceGuard AI", "CyberShield AI", "Voyage AI"],
        },
        {
          name: "Vercel",
          usedIn: ["LedgerOS", "ANDZEE", "CyberShield AI", "Voyage AI", "MECELFAB"],
        },
        {
          name: "Docker & GitHub Actions",
          usedIn: ["CodeMind", "VoiceGuard AI", "CyberShield AI", "Voyage AI", "Atmosyn"],
        },
      ],
    },
    {
      id: "automation",
      title: "Automation and Integrations",
      summary:
        "Transactional messaging, PDF generation, payments, and automated publishing workflows.",
      skills: [
        {
          name: "Nodemailer & Resend",
          usedIn: ["LedgerOS", "MECELFAB", "YouthFest 2026", "Veda Aura", "Portfolio"],
        },
        {
          name: "PDFKit & pdf-lib",
          usedIn: ["LedgerOS", "Veda Aura", "CIT Portal", "YouthFest 2026"],
        },
        {
          name: "Razorpay & Twilio",
          usedIn: ["Veda Aura", "YouthFest 2026"],
        },
        {
          name: "QRCode & GitHub Workflows",
          usedIn: ["LedgerOS", "Tamil Nadu SmartCare", "YouthFest 2026", "ORGI Instruments"],
        },
      ],
    },
  ] satisfies SkillCategory[],
  experiences: [
    {
      id: "orgi-intern",
      title: "Software Development Intern (Incoming)",
      organization: "ORGI Instruments & Sensors",
      category: "Incoming",
      period: "Offer: 14 Dec 2026 · Starts: 21 Dec 2026",
      location: "Chennai, India",
      summary:
        "Incoming Software Development Intern (stipend: ₹15,000), following ongoing work on ORGI's private corporate website, product catalogue, and GitHub-backed administrative publishing platform.",
      contributions: [
        "Internship offer received on 14 December 2026 with scheduled start date on 21 December 2026 (not yet started as of 15 December 2026).",
        "Separately building ORGI's private corporate & calibration catalogue platform with QM, CEO, MD, and staff review/approval workflows (In Development).",
      ],
      technologies: ["Next.js", "TypeScript", "GitHub Content Storage", "Automated Workflows"],
      projectSlug: "orgi-instruments",
    },
    {
      id: "nexora-digital",
      title: "Founder & Independent Developer",
      organization: "Teseract Creative Studios",
      category: "Independent Practice",
      period: "2025 — Present",
      location: "Chennai, India",
      summary:
        "Independent digital development practice delivering custom websites, full-stack web applications, AI-powered applications, automation systems, chatbots, UI/UX, and Python/ML solutions.",
      contributions: [
        "Designed and delivered production web platforms for real businesses and organizations including MECELFAB Industrial Solutions, Nritya Laya Academy, and Yazh Creations.",
        "Built internal full-stack tooling such as LedgerOS for freelance invoicing, client collaboration, and financial workflows.",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
      projectSlug: "ledgeros",
    },
    {
      id: "mecelfab-dev",
      title: "Full-Stack Web Developer (Client Project)",
      organization: "MECELFAB Industrial Solutions",
      category: "Client & Freelance",
      period: "2026",
      location: "Remote / India",
      summary:
        "Designed, architected, and shipped the production corporate website, client enquiry workflow, and internal RBAC CRM/CMS platform for MECELFAB Industrial Solutions.",
      contributions: [
        "Built a full-stack Next.js + Prisma application backed by PostgreSQL/SQLite with NextAuth role-based access control (SUPER_ADMIN, EDITOR, VIEWER).",
        "Implemented rate-limited contact and service quote APIs, Nodemailer notifications, automated jsPDF report exports, and CSP/HSTS security headers.",
        "Added Playwright end-to-end verification covering key public and administrative flows.",
      ],
      technologies: ["Next.js 16", "React 19", "Prisma", "PostgreSQL", "NextAuth", "Playwright", "GSAP"],
      projectSlug: "mecelfab",
      externalUrl: "https://www.mecelfabpvtltd.com/",
      repoUrl: "https://github.com/Arvindhan4706/MECELFAB",
    },
    {
      id: "atmosyn-lead",
      title: "Head of Digital Platforms & Project Development",
      organization: "Atmosyn",
      category: "Leadership",
      period: "2026 — Present",
      location: "Chennai, India",
      summary:
        "Leading digital platform architecture, project development workflows, and exploratory research infrastructure for Atmosyn (Nature × Technology × Innovation).",
      contributions: [
        "Engineered and deployed the official Atmosyn Next.js 15 / React 19 / TypeScript platform with CI/CD checks (ESLint, typecheck, production build, and axe-core accessibility audits).",
        "Authored typed data architectures for exploratory initiatives, governance milestones, and honest webhook-backed collaboration workflows.",
      ],
      technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Zod", "GitHub Actions"],
      projectSlug: "atmosyn",
      externalUrl: "https://atmosyn-five.vercel.app/",
      repoUrl: "https://github.com/Arvindhan4706/ATMOSYN",
    },
    {
      id: "yuvenza-lead",
      title: "Promotion Head & Technical Team Developer",
      organization: "Yuvenza — The Youth Club of CIT (YouthFest 2026)",
      category: "Leadership",
      period: "2026",
      location: "Chennai Institute of Technology",
      summary:
        "Led promotional strategy and co-engineered the interactive YouthFest 2026 digital platform for Chennai Institute of Technology's youth festival.",
      contributions: [
        "Directed digital outreach and promotional coordination for YouthFest 2026 events and student participation.",
        "Contributed to the Next.js 16 + Supabase web platform featuring dynamic lazy-loaded scenes, Upstash Redis rate limiting, QR code workflows, and Razorpay/Resend integrations.",
      ],
      technologies: ["Next.js 16", "TypeScript", "Supabase", "Upstash Redis", "Framer Motion", "GSAP"],
      projectSlug: "youthfest-2026",
      externalUrl: "https://youthfest-2026.vercel.app/",
      repoUrl: "https://github.com/Arvindhan4706/Youthfest-2026",
    },
    {
      id: "sih-voiceguard",
      title: "AI & Full-Stack Systems Builder (SIH26104)",
      organization: "Smart India Hackathon 2026 — VoiceGuard AI",
      category: "Academic & Hackathon",
      period: "2026",
      location: "Chennai Institute of Technology",
      summary:
        "Architected a real-time deepfake voice and impersonation detection platform built around the AASIST spectro-temporal graph attention architecture.",
      contributions: [
        "Engineered a 16 kHz DSP audio pipeline (Librosa, SciPy Butterworth filtering, MFCC/CQCC/YIN pitch descriptors) feeding a PyTorch AASIST model.",
        "Built FastAPI WebSocket streaming with session-isolated EMA smoothing and a Next.js 16 SOC monitoring dashboard with explicit signal provenance labels.",
      ],
      technologies: ["Python", "PyTorch", "FastAPI", "WebSockets", "Librosa", "Next.js 16", "TypeScript"],
      projectSlug: "voiceguard-ai",
      repoUrl: "https://github.com/Arvindhan4706/voiceguard",
    },
    {
      id: "independent-rd",
      title: "Independent AI Systems & Product Builder",
      organization: "Open-Source & Research Engineering (CodeMind, CyberShield AI, AstroHealth, Voyage AI)",
      category: "Personal & Research",
      period: "2025 — Present",
      location: "Chennai, India",
      summary:
        "Designing and evaluating multi-layer AI software products spanning static/AST code intelligence, browser threat detection, simulated bio-telemetry, and MLOps pipelines.",
      contributions: [
        "Built CodeMind's 8-milestone codebase intelligence engine with Tree-sitter AST parsing, dependency graphs, hybrid retrieval, and controlled empirical benchmarks.",
        "Consolidated CyberShield AI across a FastAPI/XGBoost/Scikit-learn detection backend, Next.js dashboard, and Manifest V3 Chrome extension.",
        "Engineered Voyage AI's DVC + MLflow flight pricing pipeline and AstroHealth's orbital bio-telemetry ML simulator.",
      ],
      technologies: ["Python", "FastAPI", "Tree-sitter", "PyTorch", "Scikit-learn", "MLflow", "DVC", "Docker"],
      projectSlug: "codemind",
      repoUrl: "https://github.com/Arvindhan4706",
    },
  ] satisfies ExperienceEntry[],
};
