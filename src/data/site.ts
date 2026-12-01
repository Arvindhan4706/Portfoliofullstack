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
    "AI Engineer",
    "Full-Stack Developer",
    "Product Builder",
  ] as const,
  headline: "Building Intelligent Systems. Engineering Real Products.",
  heroDescription:
    "I'm Arvindhan SM — an AI & Data Science engineering student and full-stack developer focused on building intelligent applications, scalable software systems, and meaningful digital products.",
  philosophy:
    "Don't just build interfaces. Understand the problem, engineer the system, and deliver the product.",
  education: {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    institution: "Chennai Institute of Technology",
    location: "Chennai, India",
    status: "Undergraduate Engineering Student",
  },
  location: "Chennai, India",
  email: "arvindhan476@gmail.com",
  whatsapp: "+917339524706",
  whatsappLink:
    "https://wa.me/917339524706?text=Hi%20Arvindhan,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.",
  linkedin: "https://www.linkedin.com/in/arvindhansm",
  github: "https://github.com/Arvindhan4706",
  siteUrl: "https://portfoliofullstack-weld.vercel.app",
  availabilityNote:
    "Open to AI Engineering internships, Full-Stack product roles, research collaborations, and select client builds.",
  about: {
    intro:
      "I am a B.Tech Artificial Intelligence and Data Science student at Chennai Institute of Technology, Chennai, India, working across the intersection of applied machine learning, static/graph program analysis, and full-stack product engineering.",
    engineeringApproach:
      "My work starts from the underlying system rather than just the surface UI: parsing code into Tree-sitter ASTs and dependency graphs in CodeMind, processing raw 16 kHz audio waveforms through PyTorch graph attention networks in VoiceGuard AI, or shipping role-based portals and transactional platforms with Prisma, FastAPI, and Next.js.",
    researchInterests:
      "My technical and research interests center on multi-representation code intelligence, explainable threat detection, real-time audio anti-spoofing, and reproducible MLOps pipelines that remain honest about dataset scope, evaluation bounds, and failure modes.",
    productApproach:
      "Whether building an industrial B2B platform with NextAuth RBAC and automated PDF generation or prototyping an orbital telemetry simulator, I focus on end-to-end architecture — from data schemas, model evaluation, and API contracts to accessible, responsive interfaces.",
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
          usedIn: ["Atmosyn", "Tamil Nadu SmartCare", "YouthFest 2026", "AegisOS", "ResQVerse AI"],
        },
        {
          name: "JavaScript",
          usedIn: ["MECELFAB", "Nritya Laya", "Veda Aura", "Yazh Creations"],
        },
        {
          name: "SQL",
          usedIn: ["MECELFAB", "Tamil Nadu SmartCare", "AstroHealth", "Nritya Laya"],
        },
        {
          name: "HTML5 & CSS3",
          usedIn: ["Yazh Creations", "Nritya Laya", "Portfolio"],
        },
      ],
    },
    {
      id: "frontend",
      title: "Frontend Engineering",
      summary:
        "Production UI architecture, state management, data visualization, and motion systems.",
      skills: [
        {
          name: "Next.js (App Router)",
          usedIn: ["MECELFAB", "Tamil Nadu SmartCare", "Atmosyn", "Voyage AI", "VoiceGuard AI"],
        },
        {
          name: "React 19",
          usedIn: ["CodeMind", "MECELFAB", "ResQVerse AI", "SnapBooth", "Veda Aura"],
        },
        {
          name: "Tailwind CSS",
          usedIn: ["CodeMind", "CyberShield AI", "Voyage AI", "Atmosyn", "Tamil Nadu SmartCare"],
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
        {
          name: "Three.js / React Three Fiber",
          usedIn: ["Voyage AI", "CIT Portal"],
        },
      ],
    },
    {
      id: "backend",
      title: "Backend Engineering",
      summary:
        "API gateways, real-time WebSocket/SSE streams, authentication, and server workflows.",
      skills: [
        {
          name: "FastAPI & Uvicorn",
          usedIn: ["CodeMind", "VoiceGuard AI", "CyberShield AI", "Voyage AI", "AstroHealth"],
        },
        {
          name: "Node.js & Express",
          usedIn: ["Veda Aura", "Nritya Laya"],
        },
        {
          name: "Next.js Route Handlers",
          usedIn: ["MECELFAB", "Tamil Nadu SmartCare", "Atmosyn", "YouthFest 2026"],
        },
        {
          name: "WebSockets & SSE",
          usedIn: ["VoiceGuard AI", "Tamil Nadu SmartCare"],
        },
        {
          name: "NextAuth.js & JWT",
          usedIn: ["MECELFAB", "CyberShield AI", "Tamil Nadu SmartCare", "Voyage AI", "Veda Aura"],
        },
        {
          name: "Nodemailer & Payment APIs",
          usedIn: ["MECELFAB", "Veda Aura", "YouthFest 2026", "Portfolio"],
          note: "Razorpay, Resend, Twilio integrations",
        },
      ],
    },
    {
      id: "aiml",
      title: "AI & Machine Learning",
      summary:
        "Deep neural architectures, classical ensembles, AST-grounded LLM reasoning, and XAI.",
      skills: [
        {
          name: "PyTorch & torchaudio",
          usedIn: ["VoiceGuard AI", "CodeMind"],
        },
        {
          name: "Scikit-learn",
          usedIn: ["CyberShield AI", "Voyage AI", "AstroHealth"],
        },
        {
          name: "XGBoost",
          usedIn: ["CyberShield AI"],
        },
        {
          name: "Tree-sitter AST Parsing",
          usedIn: ["CodeMind"],
          note: "TypeScript & JavaScript symbol and call-graph extraction",
        },
        {
          name: "Ollama & Local LLM Grounding",
          usedIn: ["CodeMind"],
        },
        {
          name: "RAG & Heuristic NLP",
          usedIn: ["CyberShield AI", "Margin (Resume Tool)"],
        },
      ],
    },
    {
      id: "datascience",
      title: "Data Science & Signal Processing",
      summary:
        "Numerical computation, acoustic DSP, experiment tracking, and statistical drift monitoring.",
      skills: [
        {
          name: "NumPy, Pandas & SciPy",
          usedIn: ["CyberShield AI", "VoiceGuard AI", "AstroHealth"],
        },
        {
          name: "Librosa & Soundfile DSP",
          usedIn: ["VoiceGuard AI"],
          note: "16 kHz resampling, MFCC, CQCC, YIN pitch tracking",
        },
        {
          name: "MLflow & DVC",
          usedIn: ["Voyage AI"],
        },
        {
          name: "SHAP & Feature Attribution",
          usedIn: ["CyberShield AI"],
        },
        {
          name: "TF-IDF & Cosine Similarity",
          usedIn: ["Margin (Resume Tool)", "CodeMind"],
        },
      ],
    },
    {
      id: "databases",
      title: "Databases & ORMs",
      summary:
        "Relational, document, and BaaS persistence layers across full-stack systems.",
      skills: [
        {
          name: "PostgreSQL",
          usedIn: ["MECELFAB", "CyberShield AI", "AstroHealth", "CIT Portal"],
        },
        {
          name: "SQLite",
          usedIn: ["Voyage AI", "Tamil Nadu SmartCare", "Nritya Laya", "Veda Aura"],
        },
        {
          name: "Supabase",
          usedIn: ["Tamil Nadu SmartCare", "YouthFest 2026", "AegisOS", "ResQVerse AI", "Margin"],
        },
        {
          name: "Prisma ORM",
          usedIn: ["MECELFAB", "Tamil Nadu SmartCare", "Voyage AI", "CIT Portal"],
        },
        {
          name: "SQLAlchemy & Sequelize / Mongoose",
          usedIn: ["CyberShield AI", "AstroHealth", "Veda Aura"],
        },
      ],
    },
    {
      id: "devtools",
      title: "Developer Tools & Testing",
      summary:
        "Static validation, unit/E2E testing, schema enforcement, and code quality tooling.",
      skills: [
        {
          name: "Git & GitHub",
          usedIn: ["All Repositories"],
        },
        {
          name: "Pytest",
          usedIn: ["CodeMind", "VoiceGuard AI", "CyberShield AI", "Voyage AI"],
        },
        {
          name: "Vitest & Playwright",
          usedIn: ["CodeMind", "MECELFAB", "ResQVerse AI"],
        },
        {
          name: "Zod",
          usedIn: ["Atmosyn", "Tamil Nadu SmartCare", "AegisOS", "YouthFest 2026", "Portfolio"],
        },
        {
          name: "ESLint, Ruff & Oxlint",
          usedIn: ["CodeMind", "CyberShield AI", "Atmosyn", "ResQVerse AI"],
        },
      ],
    },
    {
      id: "infra",
      title: "Deployment & Infrastructure",
      summary:
        "Containerization, CI/CD pipelines, edge hosting, and rate-limited production environments.",
      skills: [
        {
          name: "Vercel",
          usedIn: ["CyberShield AI", "Voyage AI", "MECELFAB", "Atmosyn", "AstroHealth"],
        },
        {
          name: "Docker & Docker Compose",
          usedIn: ["CodeMind", "VoiceGuard AI", "CyberShield AI", "Voyage AI"],
        },
        {
          name: "GitHub Actions CI/CD",
          usedIn: ["Atmosyn", "CyberShield AI", "Voyage AI"],
        },
        {
          name: "Render & Upstash Redis",
          usedIn: ["VoiceGuard AI", "YouthFest 2026"],
        },
      ],
    },
  ] satisfies SkillCategory[],
  experiences: [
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
        "Coordinated multidisciplinary student engineering and research workflows across climate telemetry and institutional benchmarking scopes.",
      ],
      technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Zod", "GitHub Actions"],
      projectSlug: "atmosyn",
      externalUrl: "https://atmosyn-five.vercel.app/",
      repoUrl: "https://github.com/Arvindhan4706/ATMOSYN",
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
      id: "nritya-laya-dev",
      title: "Full-Stack Developer (Academy Platform)",
      organization: "Nritya Laya Bharatanatyam Academy",
      category: "Client & Freelance",
      period: "2026",
      location: "Remote / India",
      summary:
        "Built a unified academy showcase and 5-role operations portal (admin, teacher, student, parent, accounts) for a classical dance institution.",
      contributions: [
        "Implemented public programme pages alongside authenticated workflows for timetable tracking, teacher attendance marking, fee dashboards, and live website editing.",
        "Backed APIs with Node/Express, SQLite, and Supabase integration with automated test coverage across logins, permissions, and attendance flows.",
      ],
      technologies: ["Next.js", "React 19", "Node.js", "Express", "SQLite", "Supabase"],
      projectSlug: "nritya-laya",
      externalUrl: "https://class-rose-alpha.vercel.app/",
      repoUrl: "https://github.com/Arvindhan4706/class",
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
