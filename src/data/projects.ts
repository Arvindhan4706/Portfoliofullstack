export type ProjectCategory =
  | "Artificial Intelligence & Machine Learning"
  | "Full-Stack Development"
  | "Web Applications"
  | "Research & Innovation"
  | "Client & Organizational Projects";

export type ProjectDeploymentStatus =
  | "Live"
  | "Source Available"
  | "In Development";

export type ProjectOriginType =
  | "Personal & Research"
  | "Academic & Hackathon"
  | "Client & Organizational"
  | "Product Prototype";

export type SchematicVariant =
  | "codemind"
  | "cybershield"
  | "voiceguard"
  | "voyage"
  | "astrohealth"
  | "mecelfab"
  | "nrityalaya"
  | "vedaaura"
  | "andzee"
  | "ledgeros"
  | "orgi"
  | "atmosyn"
  | "smartcare"
  | "youthfest"
  | "citportal"
  | "snapbooth"
  | "resqverse"
  | "aegisos"
  | "yazh"
  | "margin";

export interface ArchitectureLayer {
  layer: string;
  components: string[];
  responsibility: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  objectives: string[];
  solution: string;
  architectureSummary: string;
  architectureLayers: ArchitectureLayer[];
  coreFeatures: string[];
  roleAndContributions: string[];
  engineeringChallenges: string[];
  testingAndValidation: string[];
  resultsAndLimitations: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  featured: boolean;
  featuredRank?: number;
  categories: ProjectCategory[];
  primaryCategoryLabel: string;
  originType: ProjectOriginType;
  status: ProjectDeploymentStatus;
  shortDescription: string;
  problem: string;
  contribution: string;
  technologies: string[];
  capabilities: string[];
  githubUrl?: string;
  isPrivateRepo?: boolean;
  relatedRepos?: { label: string; url: string }[];
  liveUrl?: string;
  image?: string;
  schematic: SchematicVariant;
  caseStudy: ProjectCaseStudy;
}

export const projectCategories: readonly (
  | "All Projects"
  | ProjectCategory
)[] = [
  "All Projects",
  "Artificial Intelligence & Machine Learning",
  "Full-Stack Development",
  "Web Applications",
  "Research & Innovation",
  "Client & Organizational Projects",
] as const;

export const projects: Project[] = [
  {
    slug: "codemind",
    title: "CodeMind",
    tagline: "Compiler-Grade Codebase Intelligence & Grounded AI Reasoning",
    featured: true,
    featuredRank: 1,
    categories: [
      "Artificial Intelligence & Machine Learning",
      "Full-Stack Development",
      "Research & Innovation",
    ],
    primaryCategoryLabel: "AI Software Engineering & Code Intelligence",
    originType: "Personal & Research",
    status: "Source Available",
    shortDescription:
      "An 8-milestone codebase intelligence engine that parses TypeScript and JavaScript repositories into Tree-sitter ASTs, builds call and dependency graphs, runs hybrid retrieval, detects bugs/security flaws, and performs evidence-grounded LLM reasoning via local Ollama models.",
    problem:
      "Generic LLM coding tools hallucinate symbol relationships because they rely on naive text chunking without compiler-grade AST structure, cross-file dependency graphs, or strict evidence validation.",
    contribution:
      "Architected the full 8-milestone FastAPI backend, Tree-sitter AST/graph/retrieval/impact pipeline, grounding validator, React + Vite 6-page workspace, desktop sidecar launcher, and empirical benchmark suite.",
    technologies: [
      "Python",
      "FastAPI",
      "Tree-sitter",
      "PyTorch",
      "Ollama",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Pytest",
      "Vitest",
    ],
    capabilities: [
      "Tree-sitter AST parsing for TS/JS symbols, imports & exports",
      "Multi-signal hybrid retrieval (lexical, semantic, symbol & graph)",
      "10 deterministic bug & security detection rules with structural verification",
      "Change impact ranking enriched with Git co-change history",
      "Grounding validator enforcing file-path & line-number citations",
    ],
    githubUrl: "https://github.com/Arvindhan4706/CodeMind",
    image: "/assets/projects/codemind-icon.png",
    schematic: "codemind",
    caseStudy: {
      overview:
        "CodeMind is a local-first AI codebase intelligence system designed around the principle: 'Don't just generate code. Understand the system behind it.' It bridges deterministic program analysis with evidence-grounded LLM reasoning across an 8-milestone architecture and an interactive React workspace.",
      problemStatement:
        "Understanding unfamiliar repositories, locating security defects, and predicting the blast radius of a code change require cross-file structural reasoning. Text-only search misses call relationships, pure AST inspection misses natural-language intent, and ungrounded LLMs fabricate file paths or non-existent symbols.",
      objectives: [
        "Parse source repositories into structured AST symbols, imports, exports, and cross-file dependency/call graphs.",
        "Combine lexical, symbol, semantic, and graph proximity signals into a single hybrid retrieval engine.",
        "Enforce evidence-grounded LLM responses where every claim must reference verified retrieved code chunks.",
        "Deliver deterministic defect rules and structural change-impact ranking that work reliably even without an LLM.",
      ],
      solution:
        "Implemented a modular FastAPI pipeline (M1 Ingestion -> M2 Tree-sitter AST -> M3 CodeGraph -> M4 Knowledge Engine -> M5 Ollama Reasoning + Grounding -> M6 Defect/Security Intelligence -> M7 React UI -> M8 Change Impact & Git History) alongside a unified launcher (`run.py`) and experimental evaluation harness.",
      architectureSummary:
        "Layered pipeline separating deterministic static parsing, graph indexing, and rule verification from optional local LLM assessment via Ollama.",
      architectureLayers: [
        {
          layer: "M1–M3: Ingestion, AST & Graph Layer",
          components: ["File Scanner", "Tree-sitter TS/JS Grammars", "CodeGraph & Call Graph"],
          responsibility:
            "Extracts functions, classes, interfaces, imports/exports, and cross-file CALLS/REFERENCES/IMPORTS edges.",
        },
        {
          layer: "M4 & M8-D: Knowledge & Git Intelligence",
          components: ["Hybrid Retriever", "BM25 Lexical Scorer", "Git Co-change Analyzer"],
          responsibility:
            "Indexes code chunks across four retrieval signals and computes commit frequency and Jaccard file co-change risk.",
        },
        {
          layer: "M5, M6 & M8-C: Reasoning, Defects & Impact",
          components: ["Ollama Provider", "Grounding Validator", "10 Deterministic Rules", "Impact Ranker"],
          responsibility:
            "Produces citation-verified answers, detects 5 bug + 5 security patterns, and ranks affected entities across dependency hops.",
        },
        {
          layer: "M7: Interactive Workspace & Desktop Sidecar",
          components: ["React 19 + Vite UI", "FastAPI REST API", "Desktop Launcher"],
          responsibility:
            "Provides 6 views: Repository Loader, Overview, Explorer, AI Engineer, Issues, and Change Impact.",
        },
      ],
      coreFeatures: [
        "Single-command launch booting FastAPI (`/docs`) and Vite React UI concurrently with health checks.",
        "Line-numbered source explorer paired with symbol and dependency inspection.",
        "10 deterministic static rules (unreachable code, empty catch, constant conditionals, hardcoded secrets, eval, command injection, unsafe innerHTML, insecure HTTP).",
        "Change Impact analyzer combining target resolution, transitive graph traversal, ranking, and Git history.",
        "Graceful degradation: deterministic analysis executes independently when local Ollama is offline.",
      ],
      roleAndContributions: [
        "Designed and implemented the complete Python backend modules (`ingestion`, `parsing`, `graph`, `knowledge`, `reasoning`, `defects`, `changemodel`, `impact`, `history`, `evaluation`).",
        "Built the 6-page React + TypeScript + Tailwind frontend and Vitest component suite.",
        "Authored the controlled benchmark fixtures, historical Git evaluation scripts, and audit reports (Experiments 1B, 1C, 1D).",
      ],
      engineeringChallenges: [
        "Preventing LLM hallucinations when answering architecture questions — solved with a strict Grounding Validator checking chunk IDs, file paths, and line ranges.",
        "Avoiding benchmark leakage and invalid MRR scoring during evaluation — audited and corrected MRR calculations to report N/A on unordered impact sets.",
        "Balancing multi-signal hybrid weights so weak lexical/hash signals do not overly dilute exact symbol matches.",
      ],
      testingAndValidation: [
        "35+ backend Pytest modules covering ingestion, parsing, graph, contracts, self-healing, security boundaries, reasoning, and end-to-end flows (`1010+` documented tests in repo README).",
        "Vitest + Testing Library frontend suite and Ruff / Oxlint static checks.",
        "Evaluated on controlled TypeScript fixtures and open-source repositories (`expressjs/express`, `Automattic/mongoose`, `eslint/eslint`).",
      ],
      resultsAndLimitations: [
        "Controlled change-impact evaluation achieved F1 = 0.87 (P = 0.79, R = 0.97) with Impact Ranking MRR = 0.81.",
        "AST symbol parsing currently supports TypeScript and JavaScript only; Python files are scanned but not parsed into AST symbols.",
        "Purely static analysis with no runtime execution trace, no cross-repo indexing, and local Ollama dependency for AI mode.",
        "No live cloud deployment because CodeMind operates locally on user repositories and local models.",
      ],
    },
  },
  {
    slug: "cybershield-ai",
    title: "CyberShield AI",
    tagline: "Explainable Multi-Vector Phishing Detection & MV3 Browser Protection",
    featured: true,
    featuredRank: 2,
    categories: [
      "Artificial Intelligence & Machine Learning",
      "Full-Stack Development",
      "Web Applications",
      "Research & Innovation",
    ],
    primaryCategoryLabel: "Cybersecurity & Explainable AI",
    originType: "Academic & Hackathon",
    status: "Live",
    shortDescription:
      "Consolidated cybersecurity platform combining a FastAPI threat-scoring engine, ML URL classification, SHAP-style feature attribution, RAG security assistant, Next.js SOC web dashboard, and Manifest V3 browser extension.",
    problem:
      "Traditional signature blacklists fail against zero-day phishing domains, typosquatting, and obfuscated scripts, while black-box ML classifiers do not explain why a URL was flagged.",
    contribution:
      "Consolidated the v0.1 foundation (`AICS-PROJECT`) and expanded platform (`AICS-EXTENSION`) across the FastAPI gateway, ML URL feature extractor, Next.js web interface, Chrome MV3 extension, and Docker/CI setup.",
    technologies: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "XGBoost",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Chrome Extension (MV3)",
      "Docker",
    ],
    capabilities: [
      "Real-time URL risk scoring blending heuristics, ML models & threat-intel feeds",
      "Explainable threat verdicts with feature-level risk rationale",
      "Chrome/Edge Manifest V3 extension with active-tab trust badges & warning overlays",
      "RAG-assisted cybersecurity chat companion & scan history dashboard",
      "Extended modules for EML header checks, QR URL inspection & password k-Anonymity checks",
    ],
    githubUrl: "https://github.com/Arvindhan4706/AICS-EXTENSION",
    relatedRepos: [
      {
        label: "AICS-EXTENSION (Primary Platform & Live Web)",
        url: "https://github.com/Arvindhan4706/AICS-EXTENSION",
      },
      {
        label: "AICS-PROJECT (v0.1 Foundation Monorepo)",
        url: "https://github.com/Arvindhan4706/AICS-PROJECT",
      },
    ],
    liveUrl: "https://aics-extension.vercel.app/",
    image: "/assets/projects/cybershield.png",
    schematic: "cybershield",
    caseStudy: {
      overview:
        "CyberShield AI unites two related repositories (`AICS-PROJECT` and `AICS-EXTENSION`) into a cohesive anti-phishing architecture spanning a Python FastAPI detection engine, machine learning classifiers, a Next.js web interface, and a Manifest V3 browser extension.",
      problemStatement:
        "Modern phishing campaigns leverage short-lived domains, homograph attacks, and dynamic DOM redirects that evade static blocklists. Analysts and everyday users need real-time browser protection paired with transparent, human-readable explanations rather than opaque probability scores.",
      objectives: [
        "Extract lexical, structural, and host signals from suspicious URLs in real time.",
        "Blend deterministic transparent heuristics with trained ML classifiers into an explainable 0–100 risk score.",
        "Deliver proactive in-browser warnings via a Manifest V3 Chrome/Edge extension.",
        "Provide a web dashboard and RAG security assistant for scan history and remediation guidance.",
      ],
      solution:
        "Built a microservice architecture where a FastAPI gateway orchestrates URL feature extraction, Scikit-learn/XGBoost model inference, explainable signal breakdowns, and a RAG assistant, consumed by both a Next.js dashboard (live on Vercel) and a Manifest V3 browser extension.",
      architectureSummary:
        "Multi-surface client layer (Next.js Web + Chrome MV3 Extension) backed by a FastAPI security gateway and Python ML/XAI pipeline.",
      architectureLayers: [
        {
          layer: "Client Surfaces",
          components: ["Next.js Tactical Web UI", "Chrome/Edge Manifest V3 Extension", "Recharts Visualizers"],
          responsibility:
            "Renders live URL scan verdicts, tab risk badges, warning overlays, and scan telemetry dashboards.",
        },
        {
          layer: "Security API Gateway",
          components: ["FastAPI REST API", "JWT Auth", "RAG Security Assistant"],
          responsibility:
            "Handles `/api/v1/scan`, authentication, scan persistence, and security guidance queries.",
        },
        {
          layer: "Detection & XAI Pipeline",
          components: ["Lexical/DOM/TLS Extractors", "Scikit-learn & XGBoost Models", "Heuristic Rule Engine"],
          responsibility:
            "Extracts URL entropy, typosquatting, TLD, and structural features to output blended risk verdicts and signal attributions.",
        },
      ],
      coreFeatures: [
        "Blended URL scanner combining rule-based heuristics and ML classification.",
        "Manifest V3 extension background worker inspecting active tabs and injecting warning banners.",
        "RAG-augmented assistant explaining threats and remediation steps.",
        "Email (.eml) header and QR payload URL inspection capabilities in `AICS-EXTENSION`.",
        "Containerized setup with Docker Compose and automated CI workflows.",
      ],
      roleAndContributions: [
        "Designed and implemented the end-to-end architecture across `AICS-PROJECT` (v0.1 foundation) and `AICS-EXTENSION` (expanded monorepo and deployed interface).",
        "Developed the Python feature extraction, model training scripts, FastAPI endpoints, Next.js frontend, and MV3 extension manifest/scripts.",
        "Authored SRS, HLD/LLD architecture documentation, and an IEEE-formatted project technical report.",
      ],
      engineeringChallenges: [
        "Reconciling transparent heuristic rules with learned model probabilities so verdicts remain interpretable to users.",
        "Handling extension-to-backend latency constraints while maintaining informative warning overlays.",
        "Separating honest foundation capabilities from longer-term roadmap items (documented explicitly in `ROADMAP.md`).",
      ],
      testingAndValidation: [
        "Backend and ML unit/API test suites (`pytest`, `ruff`, and standalone `test_api.py` / `test_local.py` / `test_train.py` checks).",
        "Frontend TypeScript/ESLint/build validation and live deployment verification on `aics-extension.vercel.app`.",
      ],
      resultsAndLimitations: [
        "Working integrated platform with deployed web interface (`aics-extension.vercel.app`), FastAPI backend, and unpacked MV3 Chrome extension.",
        "Honest scope limitation (documented in `AICS-PROJECT/docs/ROADMAP.md`): baseline ML models default to synthetic/curated training corpora unless retrained on live external threat feeds (PhishTank/OpenPhish).",
        "The earlier `aics-project.vercel.app` deployment link is retired (404); the active live interface is `aics-extension.vercel.app`.",
      ],
    },
  },
  {
    slug: "voiceguard-ai",
    title: "VoiceGuard AI",
    tagline: "Real-Time Deepfake Voice & Impersonation Detection via AASIST GAT",
    featured: true,
    featuredRank: 3,
    categories: [
      "Artificial Intelligence & Machine Learning",
      "Full-Stack Development",
      "Research & Innovation",
    ],
    primaryCategoryLabel: "Audio Deepfake Detection & Signal Processing",
    originType: "Academic & Hackathon",
    status: "Source Available",
    shortDescription:
      "Real-time voice anti-spoofing platform (Smart India Hackathon 2026 — SIH26104) combining a 16 kHz DSP preprocessing pipeline, PyTorch AASIST spectro-temporal graph attention inference, WebSocket streaming, and a Next.js SOC dashboard.",
    problem:
      "Modern neural TTS, voice conversion, and diffusion vocoders enable convincing voice-cloning impersonation over calls and voice authentication channels.",
    contribution:
      "Built the FastAPI WebSocket & REST audio inference backend, DSP feature extraction module, AASIST model loader & risk/EMA engine, and Next.js 16 real-time monitoring UI.",
    technologies: [
      "Python",
      "PyTorch",
      "torchaudio",
      "FastAPI",
      "WebSockets",
      "Librosa",
      "SciPy",
      "Next.js 16",
      "TypeScript",
      "Framer Motion",
      "Pytest",
    ],
    capabilities: [
      "Live 16 kHz PCM microphone streaming over isolated WebSocket sessions",
      "PyTorch AASIST graph attention inference with SHA-256 checkpoint verification",
      "Multi-band MFCC, CQCC & YIN pitch acoustic descriptors",
      "Explicit computational provenance tags (`MODEL`, `MEASURED`, `HEURISTIC`, `EXPERIMENTAL`)",
      "Session-isolated Exponential Moving Average (EMA) risk smoothing",
    ],
    githubUrl: "https://github.com/Arvindhan4706/voiceguard",
    schematic: "voiceguard",
    caseStudy: {
      overview:
        "VoiceGuard AI is an anti-spoofing and synthetic speech detection platform created for Smart India Hackathon 2026 (Problem Statement SIH26104). It evaluates both live microphone streams and uploaded audio files using the PyTorch AASIST (Audio Anti-Spoofing using Integrated Spectro-Temporal Graph Attention Networks) architecture.",
      problemStatement:
        "Voice-cloning impersonation fraud compromises call centers, financial verification, and personal communications. Many prototype detectors rely on mocked scores or aggressive noise reduction that inadvertently strips away subtle vocoder artifacts.",
      objectives: [
        "Process raw 16 kHz audio deterministically while preserving high-frequency synthesis artifacts.",
        "Run real PyTorch AASIST graph attention inference with traceable, non-mocked risk scores.",
        "Stream continuous microphone chunks via WebSockets without cross-session state leaks.",
        "Distinguish neural model outputs from measured acoustic properties and heuristics using explicit provenance labels.",
      ],
      solution:
        "Engineered a two-tier platform: a FastAPI + PyTorch backend performing bandlimited 16 kHz resampling, 20 Hz high-pass Butterworth DC filtering, AASIST GAT inference, and auxiliary DSP extraction; paired with a Next.js 16 + Recharts + Web Audio API SOC dashboard.",
      architectureSummary:
        "Streaming WebSocket/REST audio ingestion -> deterministic DSP preprocessing -> parallel AASIST neural network + acoustic descriptors -> EMA-smoothed risk engine.",
      architectureLayers: [
        {
          layer: "Frontend Telemetry UI",
          components: ["Next.js 16", "Web Audio API", "Recharts", "WebSocket Client"],
          responsibility:
            "Captures 16 kHz Float32 PCM streams or audio uploads and renders authenticity gauges and provenance badges.",
        },
        {
          layer: "Streaming & API Layer",
          components: ["FastAPI", "WebSockets (`/ws/analyze`)", "Pydantic Schemas", "Structlog"],
          responsibility:
            "Maintains per-connection 2.5s sliding buffers (0.5s hop) and enforces isolated session state.",
        },
        {
          layer: "DSP & ML Inference Core",
          components: ["Librosa / Soundfile / SciPy", "PyTorch AASIST (SincConv + GAT-S/T)", "EMA Risk Engine"],
          responsibility:
            "Normalizes headroom without destructive denoising, computes logits, and blends 80% model score with 20% acoustic indicators.",
        },
      ],
      coreFeatures: [
        "Real-time WebSocket microphone streaming with EMA temporal smoothing (alpha = 0.3) to prevent verdict flicker.",
        "Forensic file upload analysis supporting WAV, MP3, FLAC, OGG, and M4A.",
        "Provenance tagging on every indicator (`MODEL`, `MEASURED`, `HEURISTIC`, `EXPERIMENTAL`).",
        "Training and evaluation scripts (`training/train.py`, `evaluate.py`) computing EER and min t-DCF.",
        "Production Docker, `render.yaml`, and `vercel.json` deployment blueprints.",
      ],
      roleAndContributions: [
        "Implemented the FastAPI backend, audio DSP preprocessing, PyTorch AASIST model wrapper, and EMA risk scoring engine.",
        "Built the Next.js 16 + TypeScript + Tailwind frontend components (`AudioInput`, `AuthenticityMeter`, `VerdictBanner`).",
        "Wrote the 10-test Pytest suite and mathematical architecture specification (`docs/ARCHITECTURE.md`).",
      ],
      engineeringChallenges: [
        "Preserving vocoder spoofing artifacts during preprocessing — intentionally disabled aggressive noise suppression and used a gentle 20 Hz Butterworth DC filter with 0.95 peak normalization.",
        "Preventing cross-connection state bleed during concurrent WebSocket streams via strict per-session EMA buffers.",
        "Maintaining scientific honesty around auxiliary heuristics vs. actual AASIST logits via strict provenance tags.",
      ],
      testingAndValidation: [
        "10/10 passing Pytest unit and integration tests covering duration bounds, corrupt audio rejection, MFCC/pitch/CQCC extraction, AASIST forward pass, EMA smoothing, and full pipeline execution.",
      ],
      resultsAndLimitations: [
        "Verified end-to-end local inference and streaming pipeline with 10/10 automated backend tests.",
        "Requires downloading the ASVspoof pretrained AASIST checkpoint (`scripts/download_model.py`) and sufficient compute for PyTorch inference.",
        "No public cloud backend/frontend deployment is currently live (`Source Available`).",
      ],
    },
  },
  {
    slug: "voyage-ai",
    title: "Voyage AI",
    tagline: "Full-Stack Travel Platform & Reproducible Flight-Pricing MLOps Pipeline",
    featured: true,
    featuredRank: 4,
    categories: [
      "Artificial Intelligence & Machine Learning",
      "Full-Stack Development",
      "Web Applications",
    ],
    primaryCategoryLabel: "Full-Stack AI & MLOps Platform",
    originType: "Academic & Hackathon",
    status: "Live",
    shortDescription:
      "AI-assisted travel discovery, itinerary planning, live weather integration (Open-Meteo), and flight price prediction platform backed by a complete DVC, MLflow, FastAPI, Docker, and GitHub Actions MLOps pipeline.",
    problem:
      "Travelers juggle fragmented tools for destinations, weather, hotels, and fare estimates, while student ML projects rarely implement full versioning, drift monitoring, and automated retraining gates.",
    contribution:
      "Consolidated `Voyage` and `travel-ai-dashboard` into a unified Next.js 16 + Prisma + NextAuth web app integrated with a FastAPI RandomForestRegressor MLOps service.",
    technologies: [
      "Next.js 16",
      "TypeScript",
      "Prisma",
      "SQLite",
      "NextAuth.js",
      "Three.js / R3F",
      "Python",
      "FastAPI",
      "Scikit-learn",
      "MLflow",
      "DVC",
      "Docker",
    ],
    capabilities: [
      "AI trip planning, destination explorer & live Open-Meteo weather",
      "FastAPI ML inference (`/predict`, `/health`, `/model-info`, `/metrics`)",
      "DVC pipeline versioning & MLflow experiment tracking",
      "Statistical drift detection (PSI, KS-test, Chi-square) & quality-gated retraining",
      "CI/CD MLOps workflow via GitHub Actions & multi-stage Docker",
    ],
    githubUrl: "https://github.com/Arvindhan4706/Voyage",
    relatedRepos: [
      {
        label: "Voyage (Main Repository)",
        url: "https://github.com/Arvindhan4706/Voyage",
      },
      {
        label: "travel-ai-dashboard (Earlier Sub-Repo)",
        url: "https://github.com/Arvindhan4706/travel-ai-dashboard",
      },
    ],
    liveUrl: "https://voyage-seven-eta.vercel.app/",
    image: "/assets/projects/voyage.png",
    schematic: "voyage",
    caseStudy: {
      overview:
        "Voyage AI pairs a Next.js 16 luxury travel discovery and planning web application with a full end-to-end MLOps subsystem (`ml/`) covering synthetic data generation, DVC pipeline versioning, MLflow tracking, FastAPI serving, drift detection, and automated retraining.",
      problemStatement:
        "Travel planning spans multiple disconnected interfaces, and academic ML prototypes often stop at a Jupyter notebook without reproducible pipelines, API serving, or drift checks.",
      objectives: [
        "Unify itinerary planning, destination exploration, real-time weather, and flight price estimation in one responsive Next.js application.",
        "Implement a disciplined, reproducible MLOps lifecycle using DVC, MLflow, Docker, and GitHub Actions.",
        "Document dataset assumptions and model scope transparently.",
      ],
      solution:
        "Built a Next.js 16 + Prisma + NextAuth frontend alongside a FastAPI ML microservice (`ml/app.py`) serving a 200-tree `RandomForestRegressor` tracked in MLflow and versioned via `dvc.yaml`.",
      architectureSummary:
        "Next.js App Router + Prisma/SQLite frontend communicating over `/api/price` with a containerized FastAPI ML service and DVC/MLflow lifecycle.",
      architectureLayers: [
        {
          layer: "Web Product Layer",
          components: ["Next.js 16", "NextAuth.js", "Prisma + SQLite", "Three.js / Framer Motion", "Open-Meteo API"],
          responsibility:
            "Serves itinerary tools, destination cards, weather telemetry, and flight price insight UI.",
        },
        {
          layer: "ML Serving Layer",
          components: ["FastAPI", "ColumnTransformer + RandomForestRegressor", "CSV Prediction Logger"],
          responsibility:
            "Exposes `/predict`, `/health`, `/model-info`, and `/metrics` endpoints with timestamped model metadata.",
        },
        {
          layer: "MLOps & Governance Layer",
          components: ["DVC (`dvc.yaml`)", "MLflow", "PSI/KS/Chi-Square Drift Monitor", "GitHub Actions CI"],
          responsibility:
            "Automates reproducible training, tracks metrics, monitors distribution shift, and enforces retraining quality gates.",
        },
      ],
      coreFeatures: [
        "Personalized itinerary and destination discovery with Open-Meteo weather data.",
        "Flight price estimator powered by a RandomForestRegressor (200 trees, max_depth=20).",
        "DVC pipeline and MLflow experiment logging (`mlruns/`).",
        "Automated drift monitor (`ml/monitor.py`) and quality-gated retraining (`ml/retrain.py`).",
        "ML test suite covering data generation, model evaluation, API responses, and pipeline stages.",
      ],
      roleAndContributions: [
        "Developed the Next.js frontend modules, Prisma schema/seed scripts, and API bridge (`/api/price`).",
        "Architected the complete `ml/` MLOps pipeline, Docker container, Pytest suite, and GitHub Actions workflow.",
      ],
      engineeringChallenges: [
        "Designing a reproducible MLOps pipeline with genuine quality gates (`MAE <= current`, `R² >= current`) rather than ad-hoc scripts.",
        "Separating the live Next.js frontend deployment on Vercel from the containerized FastAPI ML backend (`ML_SERVICE_URL`).",
      ],
      testingAndValidation: [
        "ML subsystem tests (`ml/tests/test_data.py`, `test_model.py`, `test_api.py`, `test_pipeline.py`).",
        "Evaluated on 4,000 held-out synthetic test samples: MAE ₹929.40, RMSE ₹1,939.80, R² 0.9697, MAPE 7.75%.",
        "Verified active Vercel frontend deployment at `https://voyage-seven-eta.vercel.app/` (replaced broken `voyage-liart-six.vercel.app` 404 URL).",
      ],
      resultsAndLimitations: [
        "Live frontend deployed at `voyage-seven-eta.vercel.app` demonstrating full UX and travel modules.",
        "Academic honesty limitation (explicitly noted in README): the fare model is trained on a 20,000-row reproducible synthetic dataset as an MLOps PBL demonstration and must NOT be interpreted as real-time airline pricing.",
      ],
    },
  },
  {
    slug: "astrohealth",
    title: "AstroHealth",
    tagline: "Simulated Orbital Bio-Telemetry, EVA Readiness & ML Health Monitoring",
    featured: true,
    featuredRank: 5,
    categories: [
      "Artificial Intelligence & Machine Learning",
      "Full-Stack Development",
      "Research & Innovation",
    ],
    primaryCategoryLabel: "Simulated Bio-Telemetry & ML Anomaly Detection",
    originType: "Academic & Hackathon",
    status: "Live",
    shortDescription:
      "Software-only orbital bio-telemetry simulator and ML health monitoring platform featuring a holographic bio-HUD, 15-biomarker tracking, EVA Go/Caution/No-Go advisor, SOS dispatch, and RandomForest + IsolationForest anomaly detection.",
    problem:
      "Long-duration orbital missions expose crew physiology to cardiovascular drift, radiation events, and multi-system EVA strain requiring clear telemetry visualization and early anomaly detection.",
    contribution:
      "Built the FastAPI + SQLAlchemy backend, RandomForestClassifier & IsolationForest telemetry pipeline on 9,720+ simulated rows, EVA intervention simulator, and live Chart.js Bio-HUD.",
    technologies: [
      "Python",
      "FastAPI",
      "Uvicorn",
      "SQLAlchemy",
      "Scikit-learn",
      "NumPy",
      "Chart.js",
      "PostgreSQL / SQLite",
      "Vercel",
    ],
    capabilities: [
      "180-day 4-astronaut mission simulation including solar particle event scenarios",
      "RandomForestClassifier (6,720 training rows) + IsolationForest (3,000 nominal baseline rows)",
      "6-axis organ strain radar, bio-suit SVG hologram & 15-biomarker limits table",
      "14-day EVA countermeasure & intervention simulator",
      "Orbital location tagging with comms delay & SOS distress beacon log",
    ],
    githubUrl: "https://github.com/Arvindhan4706/AstroHealth",
    liveUrl: "https://astrohealthmain.vercel.app/",
    schematic: "astrohealth",
    caseStudy: {
      overview:
        "AstroHealth is a simulated, software-only orbital bio-telemetry and spaceflight health monitoring application. It combines a FastAPI + SQLAlchemy API with Scikit-learn anomaly/classification models and a holographic Bio-HUD web interface.",
      problemStatement:
        "Demonstrating multi-system physiological drift, anomaly flagging, and EVA readiness decision support in spaceflight environments requires realistic multi-biomarker time series and transparent model evaluation without misrepresenting simulated software as medical hardware.",
      objectives: [
        "Simulate 180-day crew telemetry spanning nominal baselines, cardiovascular events, immune shifts, psychological decline, and solar particle events.",
        "Train both supervised (`RandomForestClassifier`) and unsupervised (`IsolationForest`) models on clearly partitioned telemetry datasets.",
        "Provide an interactive EVA readiness advisor, 14-day countermeasure simulator, and SOS dispatch workflow.",
      ],
      solution:
        "Implemented a FastAPI service backed by SQLAlchemy (SQLite/PostgreSQL), Scikit-learn models evaluated on held-out telemetry (`data/test_telemetry.csv`, 1,680 rows) via `/api/model/eval`, and a responsive Chart.js + SVG hologram dashboard.",
      architectureSummary:
        "FastAPI telemetry API + SQLAlchemy persistence + Scikit-learn supervised/anomaly models serving a Bio-HUD frontend.",
      architectureLayers: [
        {
          layer: "Bio-HUD Interface",
          components: ["SVG Bio-Suit Hologram", "Chart.js Time-Series & Radar", "EVA Intervention Controls"],
          responsibility:
            "Displays radial gauges, 15-biomarker thresholds, astronaut z-score drift, and SOS beacon logs.",
        },
        {
          layer: "FastAPI Telemetry Engine",
          components: ["FastAPI", "SQLAlchemy ORM", "Flight Surgeon Q&A (`/api/astronauts/{id}/ask`)"],
          responsibility:
            "Manages mission state, simulated interventions (`sleep_reset`, `storm_shelter`, etc.), and CSV/text exports.",
        },
        {
          layer: "ML Telemetry Pipeline",
          components: ["RandomForestClassifier", "IsolationForest", "Held-out Evaluator (`/api/model/eval`)"],
          responsibility:
            "Trains on 6,720 telemetry rows and 3,000 nominal baseline rows, evaluating against 1,680 test rows.",
        },
      ],
      coreFeatures: [
        "180-day mission simulation with injectable solar particle events and EVA strain scenarios.",
        "Dual ML pipeline: supervised classification (`RandomForestClassifier`) + anomaly detection (`IsolationForest`).",
        "Per-astronaut z-score drift monitor and threshold ETA forecasting.",
        "Interactive 14-day intervention simulator and Flight Surgeon Q&A endpoint.",
        "Clinical notes, plain-text report, and CSV telemetry export.",
      ],
      roleAndContributions: [
        "Designed and built the complete FastAPI application, telemetry CSV datasets, Scikit-learn training/evaluation scripts, and Bio-HUD frontend.",
        "Deployed the working application to Vercel (`astrohealthmain.vercel.app`).",
      ],
      engineeringChallenges: [
        "Preventing target leakage by strictly separating `train_telemetry.csv` (6,720 rows), `baseline_nominal.csv` (3,000 rows), and held-out `test_telemetry.csv` (1,680 rows).",
        "Maintaining clear software-only simulation disclaimers so telemetry visuals are never mistaken for clinical medical software.",
      ],
      testingAndValidation: [
        "Held-out ML evaluation exposed directly through `/api/model/eval`.",
        "Verified live deployment at `https://astrohealthmain.vercel.app/` returning HTTP 200.",
      ],
      resultsAndLimitations: [
        "Live interactive orbital Bio-HUD deployed on Vercel.",
        "All telemetry and physiological scenarios are explicitly simulated and software-only; AstroHealth is NOT a medical device.",
      ],
    },
  },
  {
    slug: "mecelfab",
    title: "MECELFAB Industrial Solutions",
    tagline: "Production Corporate Platform, RBAC Admin CMS & Internal CRM",
    featured: true,
    featuredRank: 6,
    categories: [
      "Full-Stack Development",
      "Web Applications",
      "Client & Organizational Projects",
    ],
    primaryCategoryLabel: "Client Full-Stack & Enterprise Platform",
    originType: "Client & Organizational",
    status: "Live",
    shortDescription:
      "Production corporate platform and internal business management system built for MECELFAB Industrial Solutions, featuring public service/project showcases, NextAuth RBAC admin CMS, Prisma database, Nodemailer quotes, jsPDF exports, and Playwright E2E tests.",
    problem:
      "An industrial fabrication, erection, and maintenance company needed both a high-trust public corporate website and a secure internal portal to manage projects, enquiries, testimonials, and CMS content.",
    contribution:
      "Engineered the complete Next.js + Prisma + NextAuth full-stack platform, consolidated from the earlier Sterling Industrial prototype, and deployed to production at `mecelfabpvtltd.com`.",
    technologies: [
      "Next.js 16",
      "React 19",
      "JavaScript",
      "Prisma",
      "PostgreSQL",
      "NextAuth.js",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
      "Nodemailer",
      "jsPDF",
      "Playwright",
    ],
    capabilities: [
      "Corporate showcase for fabrication, erection, power & maintenance services",
      "NextAuth RBAC admin portal (`SUPER_ADMIN`, `EDITOR`, `VIEWER`)",
      "Prisma ORM schema with PostgreSQL production & SQLite local support",
      "Rate-limited enquiry & quote forms with Nodemailer & jsPDF exports",
      "Security headers (CSP, HSTS, X-Frame-Options) & Playwright E2E coverage",
    ],
    githubUrl: "https://github.com/Arvindhan4706/MECELFAB",
    liveUrl: "https://www.mecelfabpvtltd.com/",
    image: "/assets/projects/sterling-industrial.png",
    schematic: "mecelfab",
    caseStudy: {
      overview:
        "MECELFAB Industrial Solutions is a live production corporate website, CRM, and internal Business Management Platform built with Next.js App Router, Prisma, and NextAuth. (This entry also consolidates the earlier `Sterling Industrial Solutions` preview at `company-two-virid.vercel.app`, which serves the same MECELFAB platform.)",
      problemStatement:
        "Industrial engineering businesses often struggle with static brochure websites that cannot capture structured RFQs, manage dynamic project portfolios, or govern internal team updates safely.",
      objectives: [
        "Present MECELFAB's fabrication, erection, power, and maintenance capabilities with executive clarity.",
        "Build a database-backed CMS and CRM (`/admin`) governed by strict Role-Based Access Control.",
        "Harden public forms and HTTP headers for production deployment on custom domain `mecelfabpvtltd.com`.",
      ],
      solution:
        "Built a unified Next.js 16 + Prisma platform with GSAP/Lenis motion on the public site, NextAuth RBAC with bcrypt password hashing in `/admin`, Nodemailer transactional alerts, jsPDF document generation, and Playwright E2E tests.",
      architectureSummary:
        "Next.js App Router public + `/admin` surfaces backed by Prisma ORM, PostgreSQL/SQLite, and NextAuth session governance.",
      architectureLayers: [
        {
          layer: "Public Corporate Surface",
          components: ["Next.js 16", "GSAP & Lenis Smooth Scroll", "Structured Service & Project Pages"],
          responsibility:
            "Presents industrial capabilities, industries served, project portfolio, and quote request workflows.",
        },
        {
          layer: "Governance & RBAC Admin Portal",
          components: ["NextAuth.js", "bcryptjs", "Role Guards (SUPER_ADMIN / EDITOR / VIEWER)", "jsPDF"],
          responsibility:
            "Controls CMS content updates, client/testimonial management, user roles, activity logs, and PDF exports.",
        },
        {
          layer: "Data & Security Layer",
          components: ["Prisma ORM", "PostgreSQL", "IP Rate Limiting (5 req/min)", "CSP & HSTS Headers"],
          responsibility:
            "Persists business records, prevents form spam, and enforces strict response security headers.",
        },
      ],
      coreFeatures: [
        "3-tier RBAC governance (`SUPER_ADMIN`, `EDITOR`, `VIEWER`) under `/admin`.",
        "CMS management for services, projects, testimonials, clients, and global site settings.",
        "Automated PDF generation using `jspdf` and `jspdf-autotable`.",
        "Activity audit logging (`/admin/activity`) and seeded admin bootstrap (`prisma/seed.js`).",
        "Playwright E2E test suite verifying core routes and workflows.",
      ],
      roleAndContributions: [
        "Full-stack architect and developer responsible for frontend UI, GSAP interactions, Prisma database modeling, NextAuth RBAC, and production Vercel/custom-domain deployment.",
      ],
      engineeringChallenges: [
        "Handling ephemeral local filesystem constraints on serverless hosting — documented migration path from local uploads to cloud object storage in `README.md`.",
        "Balancing smooth GSAP/Lenis scroll choreography with responsive performance and strict CSP headers.",
      ],
      testingAndValidation: [
        "Playwright E2E test suite (`e2e/`, `playwright.config.js`) and ESLint checks.",
        "Verified production domain `https://mecelfabpvtltd.com/` (308 -> `https://www.mecelfabpvtltd.com/`, HTTP 200) and Vercel mirror `https://company-two-virid.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live production corporate platform operating on custom domain `www.mecelfabpvtltd.com`.",
        "As noted in repository docs, serverless deployments require cloud object storage (e.g., S3) for persistent admin file uploads.",
      ],
    },
  },
  {
    slug: "nritya-laya",
    title: "Nritya Laya Academy",
    tagline: "Public Performing Arts Showcase & 5-Role Academy Operations Portal",
    featured: true,
    featuredRank: 7,
    categories: [
      "Full-Stack Development",
      "Web Applications",
      "Client & Organizational Projects",
    ],
    primaryCategoryLabel: "Client Portal & Role-Based Operations",
    originType: "Client & Organizational",
    status: "Live",
    shortDescription:
      "Unified Bharatanatyam academy website and 5-role operations portal (admin, teacher, student, parent, accounts) supporting timetables, attendance marking, fee tracking, finance dashboards, and an admin website editor.",
    problem:
      "Performing arts academies typically manage class schedules, attendance, fee payments, and public programme announcements across disconnected spreadsheets and chat groups.",
    contribution:
      "Built the public academy website, Express/SQLite API & schema, Supabase integration, 5-role permission system, and 29 automated tests.",
    technologies: [
      "Next.js",
      "React 19",
      "JavaScript",
      "Node.js",
      "Express",
      "SQLite",
      "Supabase",
      "Lucide React",
    ],
    capabilities: [
      "Public programme catalogue & academy showcase",
      "5 distinct authenticated portals: Admin, Teacher, Student, Parent & Accounts",
      "Teacher attendance marking synced to student/parent views",
      "Fee records, online payment demo flow & finance dashboard",
      "Built-in Admin Website Editor & permission manager",
    ],
    githubUrl: "https://github.com/Arvindhan4706/class",
    liveUrl: "https://class-rose-alpha.vercel.app/",
    image: "/assets/projects/nritya-laya.png",
    schematic: "nrityalaya",
    caseStudy: {
      overview:
        "Nritya Laya is an all-in-one digital platform for a Bharatanatyam academy combining a public-facing cultural showcase with a multi-role internal portal for administrators, gurus (teachers), students, parents, and accounts staff.",
      problemStatement:
        "Small and mid-sized academies need a single, easy-to-run system where prospective students can explore programmes while enrolled families, teachers, and accountants handle daily attendance, schedules, and fees.",
      objectives: [
        "Combine the public portfolio and authenticated academy portal in a single Node/Next.js project.",
        "Enforce role-scoped permissions across 5 user types without complex external dependencies.",
        "Verify login, permissions, attendance, payments, and website editing with automated tests.",
      ],
      solution:
        "Developed a clean Next.js + Express + SQLite/Supabase application with automatic first-run seeding in dev mode, clean admin bootstrap in production mode, and an inline Website Editor for admins.",
      architectureSummary:
        "Next.js frontend and Express/SQLite server (`server/app.js`, `service.js`, `security.js`) with optional Supabase client integration.",
      architectureLayers: [
        {
          layer: "Public & Portal UI",
          components: ["Next.js Pages", "Custom Runtime & Styles", "Role-Scoped Views"],
          responsibility:
            "Renders public academy programmes and authenticated dashboards for 5 user roles.",
        },
        {
          layer: "API & Security Layer",
          components: ["Express (`server/app.js`)", "Auth & Rate Limiter (`security.js`)", "Service Layer"],
          responsibility:
            "Handles role permissions, attendance mutations, fee status updates, and live site edits.",
        },
        {
          layer: "Storage Layer",
          components: ["SQLite (`data/nritya.db`)", "Schema & Seeder", "Supabase Client"],
          responsibility:
            "Stores users, timetables, attendance logs, fee records, and editable public site copy.",
        },
      ],
      coreFeatures: [
        "Teacher attendance marking reflected immediately in student and guardian portals.",
        "Accounts finance dashboard with fee status tracking and demo payment workflow.",
        "Admin Website Editor allowing non-technical staff to update public content.",
        "Per-role permission controls and admin password management.",
      ],
      roleAndContributions: [
        "Implemented the full-stack application, database schema, security controls, role dashboards, and automated test suite.",
      ],
      engineeringChallenges: [
        "Supporting seamless demo evaluation (`Demo@12345` seeded accounts in dev) while guaranteeing clean single-admin initialization in production (`npm start`).",
      ],
      testingAndValidation: [
        "29 automated tests (`test/api.test.js`) covering logins, role permissions, attendance marking, payments, and website editing.",
        "Verified live deployment at `https://class-rose-alpha.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live deployed showcase and functional multi-role portal.",
        "Online fee payment currently operates in instant-approval demo mode (needs Razorpay/Stripe before live billing); password resets are admin-managed without automated email/SMS.",
      ],
    },
  },
  {
    slug: "veda-aura",
    title: "Veda Aura",
    tagline: "Full-Stack E-Commerce Architecture with Razorpay, OTP & PDF Invoices",
    featured: true,
    featuredRank: 8,
    categories: ["Full-Stack Development", "Web Applications"],
    primaryCategoryLabel: "Full-Stack E-Commerce Platform",
    originType: "Personal & Research",
    status: "Source Available",
    shortDescription:
      "Full-stack natural skincare e-commerce platform built with React (Vite), Zustand, Express, SQLite/MongoDB, Razorpay checkout, Twilio OTP & WhatsApp alerts, Cloudinary media handling, and automated PDFKit invoices.",
    problem:
      "Modern D2C e-commerce applications require cohesive integration across passwordless auth, persistent cart state, media uploads, payment webhooks, invoice generation, and transactional notifications.",
    contribution:
      "Architected the Express backend, Sequelize/SQLite & Mongoose data models, Razorpay checkout flow, Twilio/Nodemailer notification services, PDFKit invoice generator, and admin analytics.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "Node.js",
      "Express",
      "SQLite",
      "Sequelize",
      "Razorpay",
      "Twilio",
      "Cloudinary",
      "PDFKit",
    ],
    capabilities: [
      "JWT & Twilio Verify OTP passwordless authentication",
      "Razorpay payment flow & automated PDFKit invoice generation",
      "Twilio WhatsApp/SMS & Nodemailer SMTP order confirmations",
      "Cloudinary product media uploads via Multer",
      "Admin revenue dashboard & similarity-based product recommendations",
    ],
    githubUrl: "https://github.com/Arvindhan4706/Shoping-Platform",
    schematic: "vedaaura",
    caseStudy: {
      overview:
        "Veda Aura is a full-stack e-commerce platform engineered for a botanical skincare brand, integrating third-party cloud infrastructure for payments, OTP authentication, media storage, PDF invoicing, and omnichannel order notifications.",
      problemStatement:
        "Building an end-to-end commerce product goes far beyond a shopping cart UI — it requires reliable payment verification, automated tax/order invoicing, media pipelines, and customer notifications across email and messaging.",
      objectives: [
        "Build a refined storefront with persistent state via Zustand and smooth Framer Motion transitions.",
        "Integrate real payment, OTP, media, and notification SDKs (Razorpay, Twilio, Cloudinary, Nodemailer).",
        "Provide an admin dashboard for product, order, and revenue tracking alongside automated PDF invoices.",
      ],
      solution:
        "Implemented a decoupled React (Vite) + Express REST architecture with JWT auth, Sequelize/SQLite persistence (`veda_aura.sqlite`) and Mongoose support, Multer-Cloudinary image handling, Razorpay order verification, and PDFKit invoice creation.",
      architectureSummary:
        "React + Zustand storefront communicating with an Express backend integrating Razorpay, Twilio, Cloudinary, Nodemailer, and PDFKit.",
      architectureLayers: [
        {
          layer: "Storefront & Admin UI",
          components: ["React (Vite)", "Tailwind CSS", "Zustand Persistence", "Chart.js", "Framer Motion"],
          responsibility:
            "Provides product discovery, similarity recommendations, persistent cart/checkout, and admin revenue charts.",
        },
        {
          layer: "Express Commerce API",
          components: ["Express 5", "JWT + bcryptjs", "Multer + Cloudinary", "PDFKit"],
          responsibility:
            "Handles authentication, media uploads, order lifecycle, and automated PDF invoice generation.",
        },
        {
          layer: "Database & External Integrations",
          components: ["Sequelize / SQLite", "Razorpay SDK", "Twilio Verify & WhatsApp", "Nodemailer"],
          responsibility:
            "Persists catalog/order records and dispatches OTP verification, payment checks, and multi-channel receipts.",
        },
      ],
      coreFeatures: [
        "Passwordless OTP login via Twilio Verify and JWT session tokens.",
        "Similarity-based product recommendations and curated skincare catalog.",
        "Automated PDFKit invoices generated upon successful Razorpay checkout.",
        "Email (Nodemailer) and WhatsApp/SMS (Twilio) order notifications.",
        "Admin dashboard with Chart.js revenue analytics and inventory management.",
      ],
      roleAndContributions: [
        "Built the full-stack server and client architecture, seed scripts, payment/invoice workflows, and third-party service integrations.",
      ],
      engineeringChallenges: [
        "Coordinating asynchronous payment confirmation with PDF invoice generation and multi-channel notifications without blocking checkout responses.",
      ],
      testingAndValidation: [
        "Local full-stack execution verified via `concurrently` dev server and database seed script (`seed/seed.js`).",
      ],
      resultsAndLimitations: [
        "Complete source implementation available on GitHub; requires live API keys (Razorpay, Twilio, Cloudinary, SMTP) to activate external integrations in production.",
        "Currently Source Available with no public hosted demo URL.",
      ],
    },
  },
  {
    slug: "atmosyn",
    title: "Atmosyn",
    tagline: "Climate-Tech & Research Collective Platform (Head of Digital Platforms)",
    featured: false,
    categories: [
      "Full-Stack Development",
      "Web Applications",
      "Research & Innovation",
      "Client & Organizational Projects",
    ],
    primaryCategoryLabel: "Organizational Platform & Research Architecture",
    originType: "Client & Organizational",
    status: "Live",
    shortDescription:
      "Official Next.js 15 + TypeScript platform for Atmosyn (Nature × Technology × Innovation), featuring typed research scopes, transparent scientific integrity policies, webhook-backed collaboration inquiries, and CI axe-core accessibility audits.",
    problem:
      "Student-led climate and research collectives often overclaim early-stage concepts or rely on generic landing pages without verifiable governance, accessibility, or honest inquiry handling.",
    contribution:
      "Serve as Head of Digital Platforms & Project Development; architected the Next.js 15 App Router codebase, typed content layer, Zod collaboration API, and CI quality gates.",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Zod",
      "ESLint + jsx-a11y",
      "GitHub Actions",
      "Vercel",
    ],
    capabilities: [
      "Typed data modules for pillars, exploratory projects, milestones & team",
      "Honest `/api/collaboration` Zod endpoint returning 503 when webhook is unset",
      "CI pipeline running lint, `tsc --noEmit`, build & axe-core accessibility audit",
      "Scientific Integrity & Transparency Record pages avoiding fabricated metrics",
    ],
    githubUrl: "https://github.com/Arvindhan4706/ATMOSYN",
    liveUrl: "https://atmosyn-five.vercel.app/",
    image: "/assets/projects/atmosyn.png",
    schematic: "atmosyn",
    caseStudy: {
      overview:
        "Atmosyn is a multidisciplinary initiative uniting Climate Action, People & Collaborative Growth, and Research & Innovation. As Head of Digital Platforms & Project Development, I engineered its public digital platform around editorial rigor and verifiable claims.",
      problemStatement:
        "Early-stage research organizations need a credible digital home that presents exploratory initiatives, team governance, and student collaboration pathways without implying unverified field deployments or fake metrics.",
      objectives: [
        "Build a fast, accessible Next.js 15 + TypeScript platform with clean editorial typography.",
        "Model all milestones, initiatives, FAQs, and team roles in strictly typed `src/data/` modules.",
        "Enforce automated linting, typechecking, link verification, and axe-core accessibility checks in CI.",
      ],
      solution:
        "Created an App Router platform with dedicated routes (`/work`, `/research`, `/about`, `/collaboration`, `/transparency`, `/news`), honest empty/exploratory states, and a Zod-validated collaboration inquiry handler.",
      architectureSummary:
        "Next.js 15 App Router with static typed data modules (`src/data/`), Zod API route validation, and GitHub Actions CI + axe-core checks.",
      architectureLayers: [
        {
          layer: "App Router Pages",
          components: ["Home", "Work / Exploration Areas", "Research Framework", "Transparency & About"],
          responsibility: "Presents charter-grounded milestones, pillars, and exploratory scopes.",
        },
        {
          layer: "Validation & Inquiry API",
          components: ["Zod Schemas", "`/api/collaboration`", "Webhook Forwarding"],
          responsibility:
            "Validates student/institutional inquiries and fails honestly with 503 if webhook env is unconfigured.",
        },
        {
          layer: "Quality & CI",
          components: ["ESLint jsx-a11y", "`tsc --noEmit`", "`check-links.mjs`", "axe-core CI"],
          responsibility: "Verifies accessibility, broken links, and strict types before Vercel deployment.",
        },
      ],
      coreFeatures: [
        "Three-pillar research framework and documented exploratory scopes (Microclimate Telemetry, Student Mentorship, Resource Circularity).",
        "Transparent Scientific Integrity and milestone records grounded in the organization charter.",
        "Link-checker script and GitHub Actions deployment pipeline.",
      ],
      roleAndContributions: [
        "Listed in `src/data/team.ts` as Head of Digital Platforms & Project Development.",
        "Engineered the full Next.js 15 codebase, typed content architecture, and CI/accessibility setup.",
      ],
      engineeringChallenges: [
        "Ensuring zero fake submission feedback — implemented explicit `503` handling when `COLLABORATION_WEBHOOK_URL` is not configured.",
      ],
      testingAndValidation: [
        "Automated `npm run lint`, `npm run typecheck`, `npm run test` (`scripts/check-links.mjs`), and CI axe-core audit.",
        "Verified live deployment at `https://atmosyn-five.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live organizational platform deployed on Vercel.",
        "Initiatives are explicitly labeled as Exploration, Research Design, or Active Planning with no deployed field hardware claims.",
      ],
    },
  },
  {
    slug: "tamilnadu-smartcare",
    title: "Tamil Nadu SmartCare (HospitalCare)",
    tagline: "Smart Hospital Queue State Machine, SSE Live Streams & FHIR Routes",
    featured: false,
    categories: [
      "Full-Stack Development",
      "Web Applications",
      "Research & Innovation",
    ],
    primaryCategoryLabel: "Healthcare Systems & Real-Time Operations",
    originType: "Academic & Hackathon",
    status: "Live",
    shortDescription:
      "Multi-role hospital operations and smart patient-queue platform featuring a token state machine, real-time SSE queue streams, QR thermal slip printing, TV lobby displays, FHIR API endpoints, and role portals for patients, doctors, receptionists, and government admins.",
    problem:
      "Public hospitals experience severe outpatient bottlenecks, opaque wait times, and fragmented handoffs across reception, doctors, labs, pharmacy, and bed management.",
    contribution:
      "Consolidated `tamilnadu-smartcare` and `hospitalproject` into a full-stack Next.js 16 + Prisma + NextAuth v5 application with live SSE queue updates and FHIR-compatible routes.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma",
      "SQLite / Supabase",
      "NextAuth v5",
      "Tailwind CSS 4",
      "Recharts",
      "QRCode",
      "Zod",
    ],
    capabilities: [
      "Deterministic queue state machine & live SSE (`/api/queue/stream`)",
      "Multi-role portals: Patient, Doctor, Receptionist, Admin & Govt Directorate",
      "QR-coded thermal token printing (`/print/[appointmentId]`) & TV lobby display",
      "FHIR v1 endpoints (`/api/v1/fhir/Patient`, `/Appointment`)",
      "Bed management, pharmacy inventory, lab tests & audit logs",
    ],
    githubUrl: "https://github.com/Arvindhan4706/tamilnadu-smartcare",
    relatedRepos: [
      {
        label: "tamilnadu-smartcare (Full Implementation)",
        url: "https://github.com/Arvindhan4706/tamilnadu-smartcare",
      },
      {
        label: "hospitalproject (Handoff Documentation & Archive)",
        url: "https://github.com/Arvindhan4706/hospitalproject",
      },
    ],
    liveUrl: "https://tamilnadu-smartcare.vercel.app/",
    image: "/assets/projects/tamilnadu-smartcare.png",
    schematic: "smartcare",
    caseStudy: {
      overview:
        "Tamil Nadu SmartCare (HospitalCare) is a multi-role digital hospital operations platform engineered around clinical clarity, real-time outpatient queue coordination, and structured healthcare APIs.",
      problemStatement:
        "High-volume hospitals struggle with manual paper tokens, uncoordinated walk-in triage, and lack of visibility into live queue delays across departments.",
      objectives: [
        "Model outpatient token transitions cleanly with a queue state machine and priority/delay handling.",
        "Stream live queue updates to patients and waiting-room TV displays via Server-Sent Events.",
        "Provide dedicated portals for patients, doctors, receptionists, hospital admins, and directorate oversight.",
      ],
      solution:
        "Built a Next.js 16 + Prisma + NextAuth v5 application implementing `queue-state-machine.ts`, `queue-engine.ts`, `queue-bus.ts`, SSE streaming, QR thermal print views, Recharts doctor analytics, and FHIR resource routes.",
      architectureSummary:
        "Next.js App Router multi-role frontend + Route Handler APIs + Prisma ORM + in-process SSE queue bus.",
      architectureLayers: [
        {
          layer: "Role Portals & Public Surfaces",
          components: ["Patient Portal", "Doctor Console", "Receptionist Walk-in", "TV Lobby Display", "Govt Admin"],
          responsibility: "Serves tailored clinical and operational interfaces per role.",
        },
        {
          layer: "Queue Engine & APIs",
          components: ["`queue-state-machine.ts`", "SSE `/api/queue/stream`", "FHIR v1 Routes", "NextAuth v5"],
          responsibility: "Drives token check-ins, priority jumps, no-shows, delays, and live broadcasts.",
        },
        {
          layer: "Persistence Layer",
          components: ["Prisma ORM", "SQLite (`dev.db`) / Supabase Postgres Schema"],
          responsibility: "Stores appointments, doctors, beds, lab tests, pharmacy stock, and audit entries.",
        },
      ],
      coreFeatures: [
        "Live queue controls: next patient, priority escalation, delay broadcast, no-show, walk-in registration.",
        "Thermal QR slip printing and full-screen TV waiting-room display (`/tv-display/[hospitalId]`).",
        "Discharge summary generation, family profile management, and OTP auth flow.",
        "Bed occupancy, pharmacy inventory, and compliance audit views.",
      ],
      roleAndContributions: [
        "Designed and implemented the Next.js 16 full-stack architecture, Prisma database models, queue engine, SSE stream, and multi-role UI.",
      ],
      engineeringChallenges: [
        "Coordinating state transitions safely across concurrent receptionist and doctor actions using an explicit queue state machine.",
      ],
      testingAndValidation: [
        "Verified seeded database workflows and live Vercel deployment at `https://tamilnadu-smartcare.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live interactive prototype deployed on Vercel demonstrating full patient-to-admin flows.",
        "Built as a concept/academic platform; real hospital deployment requires clinical validation, HIPAA/DISHA compliance, and persistent Redis/broker-backed pub/sub for multi-instance SSE.",
      ],
    },
  },
  {
    slug: "youthfest-2026",
    title: "YouthFest 2026 (Yuvenza)",
    tagline: "High-Traffic College Festival Platform with Redis Rate Limiting & QR Passes",
    featured: false,
    categories: [
      "Full-Stack Development",
      "Web Applications",
      "Client & Organizational Projects",
    ],
    primaryCategoryLabel: "Event Platform & Interactive Motion Web",
    originType: "Client & Organizational",
    status: "Live",
    shortDescription:
      "Official interactive web platform for Yuvenza's YouthFest 2026 at Chennai Institute of Technology, built with lazy-loaded motion scenes, Supabase, Upstash Redis rate limiting, QR ticket scanning, Razorpay, and Resend.",
    problem:
      "Large college festivals need an engaging, mobile-resilient registration and event showcase capable of handling traffic spikes without crashing low-memory mobile browsers.",
    contribution:
      "Served as Promotion Head & Technical Team Developer; contributed to the Next.js 16 + Supabase + Upstash Redis platform across `Youthfest-2026` and `yuvenza` repositories.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "Upstash Redis",
      "Framer Motion",
      "GSAP",
      "Lenis",
      "QRCode",
      "Razorpay",
      "Resend",
    ],
    capabilities: [
      "Intersection-observed lazy-mounted scenes protecting iOS/mobile memory",
      "Upstash Redis rate limiting for registration endpoints",
      "QR pass generation (`qrcode`) & browser check-in scanning (`html5-qrcode`)",
      "Email notifications via Resend/Nodemailer & Razorpay integration",
    ],
    githubUrl: "https://github.com/Arvindhan4706/Youthfest-2026",
    relatedRepos: [
      {
        label: "Youthfest-2026 (Production Branch)",
        url: "https://github.com/Arvindhan4706/Youthfest-2026",
      },
      {
        label: "yuvenza (Companion Club Build)",
        url: "https://github.com/Arvindhan4706/yuvenza",
      },
    ],
    liveUrl: "https://youthfest-2026.vercel.app/",
    image: "/assets/projects/youthfest.png",
    schematic: "youthfest",
    caseStudy: {
      overview:
        "YouthFest 2026 is the digital platform for Yuvenza (The Youth Club of Chennai Institute of Technology), combining cinematic motion scenes with Supabase persistence, Redis rate limiting, and QR pass workflows.",
      problemStatement:
        "Heavy animated festival websites frequently freeze or crash on mobile devices, while manual event check-ins and spreadsheet registrations create long queues at venue gates.",
      objectives: [
        "Deliver rich motion choreography while protecting mobile/iOS browser memory.",
        "Support event discovery, registration, digital QR passes, and on-site scanning.",
        "Protect registration endpoints under burst traffic using Upstash Redis rate limiting.",
      ],
      solution:
        "Structured the homepage into dynamically imported scenes wrapped in `LazyScene` IntersectionObserver boundaries, backed by Supabase, Upstash Redis/Ratelimit, QR pass generation, and automated email receipts.",
      architectureSummary:
        "Lazy-mounted Next.js 16 client scenes + Supabase database + Upstash Redis rate limiting + QR/payment/email APIs.",
      architectureLayers: [
        {
          layer: "Lazy Scene Frontend",
          components: ["Next.js Dynamic Imports", "`LazyScene` Wrapper", "GSAP / Framer Motion / Lenis"],
          responsibility: "Mounts heavy sections and video memories only when scrolled near the viewport.",
        },
        {
          layer: "API & Protection Layer",
          components: ["Upstash Redis + Ratelimit", "Zod", "Razorpay", "Resend / Nodemailer"],
          responsibility: "Guards registration endpoints and handles payment/pass email dispatch.",
        },
        {
          layer: "Data & On-Site Verification",
          components: ["Supabase", "`qrcode`", "`html5-qrcode`", "`pdf-lib`"],
          responsibility: "Persists event registrations and powers QR ticket verification.",
        },
      ],
      coreFeatures: [
        "Dynamic lazy scene architecture preserving above-the-fold speed and iOS stability.",
        "Event seeding scripts (`seed-events.js`) and database-backed site settings.",
        "QR code generation and camera-based gate scanning.",
        "Vercel Analytics and Zustand client state management.",
      ],
      roleAndContributions: [
        "Served as Promotion Head coordinating outreach and listed on the Technical Team in `CommitteeScene.tsx`.",
        "Co-developed frontend scenes, lazy-loading optimizations, and backend registration integrations.",
      ],
      engineeringChallenges: [
        "Preventing iOS Safari memory crashes caused by simultaneous video and animation scenes — resolved via `LazyScene` placeholder mounting.",
      ],
      testingAndValidation: [
        "Verified live site at `https://youthfest-2026.vercel.app/` returning HTTP 200.",
      ],
      resultsAndLimitations: [
        "Live festival website deployed on Vercel serving Yuvenza CIT event information.",
      ],
    },
  },
  {
    slug: "cit-portal",
    title: "CIT Portal (CampusPass)",
    tagline: "Campus Pass, QR Gate Verification & 3D Institutional Web Platform",
    featured: false,
    categories: ["Full-Stack Development", "Web Applications"],
    primaryCategoryLabel: "Institutional Portal & Campus Operations",
    originType: "Academic & Hackathon",
    status: "Live",
    shortDescription:
      "CampusPass / CIT Portal built with Next.js 16, Prisma (SQLite/PostgreSQL), Three.js / React Three Fiber, GSAP, JWT auth, QR pass generation/scanning, and PDF pass exports.",
    problem:
      "Campus visitors, students, and faculty coordination often rely on paper gate passes and scattered departmental directories.",
    contribution:
      "Built the Next.js frontend, Prisma multi-adapter database setup, 3D visuals, QR code verification, and PDF pass generation.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL / SQLite",
      "Three.js / R3F",
      "GSAP",
      "JWT",
      "QRCode",
      "pdf-lib",
    ],
    capabilities: [
      "Prisma dual-adapter support (PostgreSQL & better-sqlite3)",
      "QR code generation & browser camera scanning (`html5-qrcode`)",
      "PDF campus pass generation via `pdf-lib`",
      "Three.js / React Three Fiber interactive 3D elements",
    ],
    githubUrl: "https://github.com/Arvindhan4706/cit-portal",
    liveUrl: "https://cit-portal-xi.vercel.app/",
    image: "/assets/projects/cit-portal.png",
    schematic: "citportal",
    caseStudy: {
      overview:
        "CIT Portal (CampusPass) is a campus digital portal and pass management prototype pairing interactive Three.js visuals with Prisma-backed student/faculty/coordinator workflows and QR verification.",
      problemStatement:
        "Institutional portals often suffer from static layouts and lack integrated digital pass issuance or verification workflows.",
      objectives: [
        "Design a modern institutional portal with structured academic and campus-pass workflows.",
        "Support CSV sample seeding (`students_sample.csv`, `faculty_sample.csv`, `coordinators_sample.csv`) and QR/PDF pass generation.",
      ],
      solution:
        "Implemented a Next.js 16 + Prisma application using `@prisma/adapter-pg` and `@prisma/adapter-better-sqlite3`, JWT authentication, `pdf-lib` pass rendering, and `html5-qrcode` verification.",
      architectureSummary:
        "Next.js 16 frontend + Prisma dual SQLite/PostgreSQL layer + JWT auth + QR/PDF utilities.",
      architectureLayers: [
        {
          layer: "Frontend & 3D Layer",
          components: ["Next.js 16", "React Three Fiber", "GSAP", "Framer Motion"],
          responsibility: "Renders interactive institutional views and pass interfaces.",
        },
        {
          layer: "Pass & Auth Services",
          components: ["JWT + bcrypt", "`react-qr-code`", "`html5-qrcode`", "`pdf-lib`"],
          responsibility: "Issues, renders, exports, and verifies campus passes.",
        },
        {
          layer: "Data Layer",
          components: ["Prisma 7", "PostgreSQL / Better-SQLite3 Adapters"],
          responsibility: "Stores student, faculty, coordinator, and pass records.",
        },
      ],
      coreFeatures: [
        "Sample CSV ingestion and automated workflow test script (`test-workflow.js`).",
        "QR pass issuance, scanning, and PDF export.",
        "Dual SQLite/Postgres Prisma adapter setup.",
      ],
      roleAndContributions: [
        "Built the full-stack Next.js portal, Prisma database layer, sample generators, and Vercel deployment.",
      ],
      engineeringChallenges: [
        "Supporting both local SQLite development and hosted PostgreSQL via Prisma driver adapters cleanly.",
      ],
      testingAndValidation: [
        "Verified workflow test script (`test-workflow.js`) and live deployment (`https://cit-portal-xi.vercel.app/`, HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live prototype deployed on Vercel; built as an academic/institutional concept rather than the official CIT production portal.",
      ],
    },
  },
  {
    slug: "snap-booth",
    title: "SnapBooth",
    tagline: "Interactive Digital Photo Booth PWA with Real-Time Effects",
    featured: false,
    categories: ["Web Applications"],
    primaryCategoryLabel: "Interactive Media Web App",
    originType: "Product Prototype",
    status: "Live",
    shortDescription:
      "Installable PWA digital photo-booth web application built with Next.js 16, React 19, TypeScript, Zustand, Radix UI, and Framer Motion for real-time camera capture, filters, and strip layouts.",
    problem:
      "Browser-based photo booths often feel laggy or break across mobile viewports when handling camera streams, countdowns, and frame composition.",
    contribution:
      "Engineered the responsive Next.js PWA interface, Zustand session store, Radix UI controls, and Framer Motion transitions.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Zustand",
      "Radix UI",
      "Framer Motion",
      "next-pwa",
      "Tailwind CSS 4",
    ],
    capabilities: [
      "Browser camera capture & real-time visual filter controls",
      "Accessible Radix UI sliders, switches, tabs & dialogs",
      "Zustand state management for multi-shot booth sessions",
      "PWA offline-ready shell via `next-pwa`",
    ],
    githubUrl: "https://github.com/Arvindhan4706/SnapBooth",
    liveUrl: "https://snap-booth-eight.vercel.app/",
    image: "/assets/projects/snap-booth.png",
    schematic: "snapbooth",
    caseStudy: {
      overview:
        "SnapBooth is an interactive browser photo-booth application built with Next.js 16, Radix UI primitives, Zustand, and Framer Motion, packaged with PWA support.",
      problemStatement:
        "Delivering a tactile, instant-feedback photo-booth flow directly in the browser without native app installation.",
      objectives: [
        "Build responsive camera capture and visual customization controls accessible on desktop and mobile.",
        "Keep UI controls accessible using Radix UI primitives.",
      ],
      solution:
        "Combined Next.js 16 + Tailwind CSS 4 + Radix UI + Zustand + Framer Motion into a client-side media workflow deployed on Vercel.",
      architectureSummary:
        "Client-first Next.js 16 PWA using Zustand store and Radix UI primitives.",
      architectureLayers: [
        {
          layer: "Media & UI Layer",
          components: ["Next.js 16", "Radix UI", "Framer Motion", "Zustand"],
          responsibility: "Coordinates capture countdowns, filter sliders, and strip preview state.",
        },
      ],
      coreFeatures: [
        "Interactive capture studio with accessible filter and frame controls.",
        "PWA capability via `next-pwa`.",
      ],
      roleAndContributions: [
        "Sole developer responsible for UI architecture, state management, and Vercel deployment.",
      ],
      engineeringChallenges: [
        "Maintaining smooth responsive layouts across mobile portrait and desktop landscape camera aspect ratios.",
      ],
      testingAndValidation: [
        "Verified live deployment at `https://snap-booth-eight.vercel.app/` returning HTTP 200.",
      ],
      resultsAndLimitations: [
        "Live interactive web application deployed on Vercel; image processing runs client-side in the browser.",
      ],
    },
  },
  {
    slug: "resqverse-ai",
    title: "ResQVerse AI",
    tagline: "Disaster-Response Command & Geospatial Coordination Simulation",
    featured: false,
    categories: [
      "Artificial Intelligence & Machine Learning",
      "Web Applications",
      "Research & Innovation",
    ],
    primaryCategoryLabel: "Emergency Simulation & Geospatial UI",
    originType: "Academic & Hackathon",
    status: "Live",
    shortDescription:
      "Simulation and demonstration platform for disaster-response coordination built with React 19, TypeScript, Vite, Leaflet geospatial maps, Supabase schema, Firebase, and Vitest.",
    problem:
      "Evaluating disaster-response coordination concepts requires interactive geospatial situational awareness without risking misuse in live emergency dispatch.",
    contribution:
      "Consolidated `resqverse-ai` and `ResQVerse`, building the React + Leaflet map interface, Supabase SQL schema, Vitest suite, and Vercel deployment.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "Leaflet",
      "React-Leaflet",
      "Supabase",
      "Firebase",
      "Vitest",
    ],
    capabilities: [
      "Interactive Leaflet geospatial incident & resource mapping",
      "Supabase SQL schema for incident & coordination records",
      "Human-centered simulation UI with explicit non-operational safety notices",
      "Vitest + Testing Library automated checks",
    ],
    githubUrl: "https://github.com/Arvindhan4706/resqverse-ai",
    relatedRepos: [
      {
        label: "resqverse-ai (Primary Implementation)",
        url: "https://github.com/Arvindhan4706/resqverse-ai",
      },
      {
        label: "ResQVerse (Companion Repo)",
        url: "https://github.com/Arvindhan4706/ResQVerse",
      },
    ],
    liveUrl: "https://resqverse-ai-36xx.vercel.app/",
    image: "/assets/projects/resqverse.png",
    schematic: "resqverse",
    caseStudy: {
      overview:
        "ResQVerse AI is an educational disaster-response command and coordination simulation platform combining Leaflet geospatial maps with Supabase/Firebase data backends.",
      problemStatement:
        "Students and researchers need a sandboxed visual command environment to evaluate emergency triage and resource-routing concepts safely.",
      objectives: [
        "Provide an interactive Leaflet map dashboard for simulated incident tracking.",
        "Maintain strict safety boundaries clearly labeling the system for simulation and demonstration only.",
      ],
      solution:
        "Built a React 19 + Vite + React-Leaflet web client backed by `supabase_schema.sql` and Firebase, with Vitest component verification.",
      architectureSummary:
        "React 19 + Leaflet SPA backed by Supabase PostgreSQL schema and Firebase.",
      architectureLayers: [
        {
          layer: "Geospatial UI",
          components: ["React 19", "Leaflet / React-Leaflet", "Tailwind CSS 4"],
          responsibility: "Renders interactive incident markers, zones, and command panels.",
        },
        {
          layer: "Data & Simulation Layer",
          components: ["Supabase SQL Schema", "Firebase", "Mock Mode Auth"],
          responsibility: "Handles demo auth and simulated coordination state.",
        },
      ],
      coreFeatures: [
        "Interactive geospatial map visualization with Leaflet.",
        "Mock-mode authentication for frictionless educational demos.",
        "Automated Vitest + Testing Library checks.",
      ],
      roleAndContributions: [
        "Built the frontend application, map integration, Supabase SQL schema, and Vercel deployment.",
      ],
      engineeringChallenges: [
        "Ensuring clear safety disclaimers and non-operational boundaries across all simulated emergency views.",
      ],
      testingAndValidation: [
        "Vitest test runner (`npm test`) and Oxlint static checks.",
        "Verified live deployment at `https://resqverse-ai-36xx.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live educational simulation deployed on Vercel.",
        "Explicitly for simulation and demonstration only — must not be used for real emergency dispatch or unsupervised decisions.",
      ],
    },
  },
  {
    slug: "aegisos",
    title: "AegisOS",
    tagline: "Autonomous AI Mission Control & Workflow Graph Interface",
    featured: false,
    categories: [
      "Artificial Intelligence & Machine Learning",
      "Full-Stack Development",
      "Web Applications",
    ],
    primaryCategoryLabel: "AI Agent Orchestration Interface",
    originType: "Product Prototype",
    status: "Live",
    shortDescription:
      "Autonomous AI mission harness interface built with Next.js 16, React Flow (`@xyflow/react`), Supabase, Zustand, Recharts, Zod, and shadcn/Radix UI.",
    problem:
      "Multi-step autonomous AI workflows need structured graph visibility, state inspection, and guardrails rather than opaque single-box chat prompts.",
    contribution:
      "Designed and implemented the Next.js mission control interface integrating React Flow node graphs, Recharts telemetry, and Supabase persistence.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "React Flow (`@xyflow/react`)",
      "Supabase",
      "Zustand",
      "Recharts",
      "Zod",
      "Tailwind CSS",
    ],
    capabilities: [
      "Interactive node-graph workflow visualization via `@xyflow/react`",
      "Authenticated workspace backed by Supabase",
      "Telemetry charts with Recharts & schema validation with Zod",
      "Accessible component primitives via Radix / shadcn",
    ],
    githubUrl: "https://github.com/Arvindhan4706/AegisOS",
    liveUrl: "https://aegisos-blush.vercel.app/",
    image: "/assets/projects/aegisos.png",
    schematic: "aegisos",
    caseStudy: {
      overview:
        "AegisOS is an AI mission harness web interface designed to visualize and manage autonomous AI workflows using interactive node graphs, telemetry charts, and Supabase state.",
      problemStatement:
        "Inspecting multi-agent or multi-step AI pipelines requires node-level graph visualization and structured execution monitoring.",
      objectives: [
        "Build a visual workflow graph canvas using `@xyflow/react`.",
        "Integrate Supabase authentication, Zod validation, and Recharts monitoring.",
      ],
      solution:
        "Implemented a Next.js 16 + TypeScript web application featuring a clean mission landing page, authenticated workspace, React Flow graphs, and Zustand state management.",
      architectureSummary:
        "Next.js 16 App Router + `@xyflow/react` + Zustand + Supabase.",
      architectureLayers: [
        {
          layer: "Mission Control UI",
          components: ["Next.js 16", "`@xyflow/react`", "Recharts", "Radix / shadcn"],
          responsibility: "Displays workflow graphs, mission states, and execution metrics.",
        },
        {
          layer: "State & Data Layer",
          components: ["Zustand", "Zod", "Supabase"],
          responsibility: "Manages authenticated sessions and validated mission configurations.",
        },
      ],
      coreFeatures: [
        "Visual node-edge mission graphs with `@xyflow/react`.",
        "Supabase authentication and Recharts analytics views.",
      ],
      roleAndContributions: [
        "Architected and deployed the Next.js frontend and Supabase integration.",
      ],
      engineeringChallenges: [
        "Synchronizing interactive React Flow node state cleanly with Zustand stores.",
      ],
      testingAndValidation: [
        "Verified live deployment at `https://aegisos-blush.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live mission-harness UI prototype deployed on Vercel.",
      ],
    },
  },
  {
    slug: "yazh-creations",
    title: "Yazh Creations",
    tagline: "Artisan Resin & Crochet Storefront with Custom WhatsApp Ordering",
    featured: false,
    categories: ["Web Applications", "Client & Organizational Projects"],
    primaryCategoryLabel: "Small-Business Storefront",
    originType: "Client & Organizational",
    status: "Live",
    shortDescription:
      "Bespoke handmade resin and crochet brand storefront built with editorial typography, warm artisan design tokens, product customization options, and direct WhatsApp ordering.",
    problem:
      "Small handmade-to-order creators need an authentic digital catalog supporting color/initial customization without heavy e-commerce platform overhead.",
    contribution:
      "Designed and built the responsive storefront, custom CSS design-token system, product showcase, and WhatsApp order builder.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    capabilities: [
      "Zero-framework fast static storefront with custom CSS variable design system",
      "Editorial typography pairing Plus Jakarta Sans and Playfair Display",
      "Interactive customization & direct WhatsApp order composition",
    ],
    githubUrl: "https://github.com/Arvindhan4706/Yazh_Creations",
    liveUrl: "https://yazh-creations.vercel.app/",
    image: "/assets/projects/yazh.png",
    schematic: "yazh",
    caseStudy: {
      overview:
        "Yazh Creations is a custom-built storefront for a handmade resin and crochet creator in India, designed to convert bespoke gift enquiries directly over WhatsApp.",
      problemStatement:
        "Standard checkout carts add friction for made-to-order artisan goods where buyers discuss colors, pressed flowers, and initials directly with the maker.",
      objectives: [
        "Create a warm, tactile editorial storefront matching handmade botanical resin and crochet craft.",
        "Enable instant custom WhatsApp ordering with zero backend maintenance cost.",
      ],
      solution:
        "Crafted a lightweight semantic HTML/CSS/JS site with bespoke warm cream/amber/plum tokens, gallery imagery, and structured WhatsApp order links.",
      architectureSummary:
        "Static zero-dependency HTML5/CSS3/JS storefront hosted on Vercel.",
      architectureLayers: [
        {
          layer: "Storefront Layer",
          components: ["Semantic HTML5", "CSS Design Tokens", "Vanilla JS", "WhatsApp Deep Links"],
          responsibility: "Presents curated resin & crochet pieces and builds pre-filled custom order messages.",
        },
      ],
      coreFeatures: [
        "Custom artisan color palette and editorial serif/sans pairing.",
        "Direct WhatsApp customization flow for coasters, jewellery, bags, and amigurumi.",
      ],
      roleAndContributions: [
        "Designed, coded, and deployed the storefront to Vercel.",
      ],
      engineeringChallenges: [
        "Delivering a rich, high-craft brand feel using pure HTML/CSS/JS with fast load times.",
      ],
      testingAndValidation: [
        "Verified live deployment at `https://yazh-creations.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live small-business storefront deployed on Vercel; orders are intentionally fulfilled via WhatsApp conversation rather than automated card checkout.",
      ],
    },
  },
  {
    slug: "margin-resume-tool",
    title: "Margin (Resume & ATS Analyzer)",
    tagline: "Classical NLP Resume Gap Analysis with Honest AI Gating",
    featured: false,
    categories: [
      "Artificial Intelligence & Machine Learning",
      "Web Applications",
    ],
    primaryCategoryLabel: "NLP & Document Analysis Tool",
    originType: "Personal & Research",
    status: "Source Available",
    shortDescription:
      "Vite + React + Supabase resume analyzer that parses PDF/DOCX files client-side, computes classical NLP TF-IDF + cosine similarity ATS scores, and honestly gates LLM rewrites behind an optional Supabase Edge Function API key.",
    problem:
      "Many resume tools pretend deterministic keyword checks are AI analysis or break completely without paid LLM keys.",
    contribution:
      "Implemented PDF/DOCX extraction (`pdfjs-dist`, `mammoth`), classical NLP scoring (Stages I–IV), honest heuristic mode banners, and Supabase Edge Function integration for optional LLM rewrites (Stage V).",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Supabase",
      "PDF.js (`pdfjs-dist`)",
      "Mammoth",
      "Classical NLP (TF-IDF)",
    ],
    capabilities: [
      "Client-side PDF & DOCX resume parsing",
      "Real TF-IDF + cosine similarity & keyword-coverage ATS scoring",
      "Transparent heuristic vs. AI mode labeling",
      "Supabase Edge Function integration for optional Claude rewrite stage",
    ],
    githubUrl: "https://github.com/Arvindhan4706/Resume",
    schematic: "margin",
    caseStudy: {
      overview:
        "Margin is a deployable resume-review application separating genuine classical NLP computations (Stages I–IV) from optional generative LLM rewrites (Stage V) via Supabase Edge Functions.",
      problemStatement:
        "Users deserve honest transparency about whether a score comes from deterministic TF-IDF keyword matching or a generative language model.",
      objectives: [
        "Parse uploaded PDF and DOCX resumes reliably in the browser.",
        "Compute genuine TF-IDF + cosine similarity and section gap scores offline.",
        "Gate AI rewrites honestly when no `ANTHROPIC_API_KEY` secret is configured.",
      ],
      solution:
        "Built a React + Vite frontend with `pdfjs-dist` and `mammoth`, deterministic NLP scoring, explicit amber heuristic-mode notices, and a Supabase Edge Function hook for Stage V.",
      architectureSummary:
        "React + Vite client parser & classical NLP scorer + optional Supabase Edge Function LLM stage.",
      architectureLayers: [
        {
          layer: "Client Parser & NLP Layer",
          components: ["`pdfjs-dist`", "`mammoth`", "TF-IDF + Cosine Similarity", "Section Regex Parser"],
          responsibility: "Extracts resume text and computes genuine deterministic ATS and gap metrics.",
        },
        {
          layer: "Optional AI Rewrite Layer",
          components: ["Supabase Edge Function", "Gated `ANTHROPIC_API_KEY`"],
          responsibility: "Runs AI rewrites only when a server secret is configured; otherwise returns an honest gated notice.",
        },
      ],
      coreFeatures: [
        "Supports both PDF and DOCX documents.",
        "4-stage deterministic classical NLP pipeline with zero fabricated metrics.",
        "Zero-redeploy upgrade path by adding the Supabase secret.",
      ],
      roleAndContributions: [
        "Built the React + Vite frontend, document parsing, TF-IDF scoring pipeline, and Supabase Edge integration.",
      ],
      engineeringChallenges: [
        "Ensuring client-side PDF text extraction remains legible across varied multi-column resume layouts.",
      ],
      testingAndValidation: [
        "Tested heuristic fallback mode and Edge Function gating behavior locally.",
      ],
      resultsAndLimitations: [
        "Source available on GitHub; AI rewrite stage remains disabled unless a Supabase `ANTHROPIC_API_KEY` secret is provisioned.",
      ],
    },
  },
  {
    slug: "andzee-quiz-arena",
    title: "ANDZEE (QuizArena)",
    tagline: "Guest-First Real-Time Multiplayer Quiz Platform",
    featured: false,
    categories: ["Full-Stack Development", "Web Applications"],
    primaryCategoryLabel: "Real-Time Multiplayer Platform",
    originType: "Personal & Research",
    status: "In Development",
    shortDescription:
      "Open-source, guest-first real-time multiplayer quiz platform where hosts create quizzes, guests join via 6-character room PINs without accounts, and players compete across Speed Rush, Mystery Quest, Survival Arena, and Team Clash. (TypeScript/React 19/Fastify/Drizzle rebuild currently In Development.)",
    problem:
      "Educational quiz platforms often gate guest participation behind account creation or paywalls while lacking authoritative server-side multiplayer state.",
    contribution:
      "Built the authoritative Node.js + Socket.IO multiplayer engine, 4 game modes, guest reconnect & host-only controls, 20+ automated test suites, and ongoing TypeScript/Fastify/Drizzle rebuild.",
    technologies: [
      "Node.js",
      "Socket.IO",
      "JavaScript",
      "HTML5 & CSS3",
      "Zod",
      "PostgreSQL",
      "Supabase",
      "Vercel",
    ],
    capabilities: [
      "Host-only quiz creation, CSV import & live room management",
      "Account-free guest joining via 6-character room PIN & reconnect support",
      "4 real-time game modes: Speed Rush, Mystery Quest, Survival Arena, Team Clash",
      "20+ automated test suites covering host rules, anti-cheat & multi-room load",
      "Newer Vite + React 19 + TypeScript + Fastify + Drizzle ORM rebuild in progress",
    ],
    githubUrl: "https://github.com/Arvindhan4706/QuizArena",
    liveUrl: "https://andzee.vercel.app/",
    image: "/assets/projects/andzee.png",
    schematic: "andzee",
    caseStudy: {
      overview:
        "ANDZEE (QuizArena) is a guest-first real-time multiplayer educational quiz platform. The current live v1 implementation runs on a zero-build Node.js HTTP + Socket.IO server with static HTML/CSS/JS arena & authoring UIs, while a modern Vite + React 19 + TypeScript + Fastify + Drizzle ORM rebuild is actively In Development.",
      problemStatement:
        "Classroom and community quiz sessions need instant PIN-based joining without forcing every player to register an account, backed by authoritative server timing and anti-cheat validation.",
      objectives: [
        "Enable account-free guest participation via 6-character room PINs with reconnect support.",
        "Enforce host-only quiz management and authoritative server-side scoring across 4 game modes.",
        "Evolve the codebase toward a strict TypeScript + Fastify + PostgreSQL + Drizzle ORM architecture.",
      ],
      solution:
        "Implemented `server.mjs` with Socket.IO room state, atomic JSON persistence + PostgreSQL/Supabase migration scripts, and dual-theme UIs (Dark Arena + Light Authoring Studio), alongside an in-progress TypeScript/React 19/Fastify/Drizzle rebuild.",
      architectureSummary:
        "Current v1: Node.js + Socket.IO + Zod + static HTML/CSS/JS; In-Development Rebuild: Vite + React 19 + TypeScript + Tailwind CSS 4 + Fastify + Socket.IO + PostgreSQL + Drizzle ORM.",
      architectureLayers: [
        {
          layer: "Arena & Authoring Frontend",
          components: ["Dark Arena UI", "Light Authoring Studio (`create.html`)", "Socket.IO Client"],
          responsibility: "Handles PIN joining, live match rooms, CSV quiz import, and host controls.",
        },
        {
          layer: "Authoritative Multiplayer Engine",
          components: ["Node.js (`server.mjs`)", "Socket.IO 4.8", "Zod Validation", "Anti-Cheat Controls"],
          responsibility: "Manages room lifecycles, 4 game modes, guest identity linking, and rate limiting.",
        },
        {
          layer: "Persistence & Rebuild Target",
          components: ["Atomic JSON Store", "PostgreSQL / Supabase Scripts", "Drizzle ORM (In Development)"],
          responsibility: "Persists quizzes, classrooms, and backups with SHA-256 verification.",
        },
      ],
      coreFeatures: [
        "4 multiplayer modes: Speed Rush, Mystery Quest, Survival Arena, and Team Clash.",
        "Guest-first PIN joining with reconnect support and host-only management.",
        "CSV import, quality checks, and optional Gemini AI quiz drafts.",
      ],
      roleAndContributions: [
        "Architected and implemented the Socket.IO multiplayer server, frontend arena/studio, automated test suites, and ongoing TypeScript/Fastify rebuild.",
      ],
      engineeringChallenges: [
        "Preventing client-side score tampering and handling mid-match guest reconnects cleanly.",
      ],
      testingAndValidation: [
        "20+ automated test scripts in `tests/` covering host-only rules, anti-cheat, guest linking, streaks, rate limiting, and multi-room load.",
        "Live reference site verified at `https://andzee.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live v1 reference deployed at `andzee.vercel.app`.",
        "The Vite + React 19 + TypeScript + Fastify + Drizzle ORM + Vitest/Playwright rebuild is currently In Development and not yet the active production branch.",
      ],
    },
  },
  {
    slug: "ledgeros",
    title: "LedgerOS",
    tagline: "Private Freelance Operations & Tenant-Isolated Client Portal",
    featured: false,
    categories: ["Full-Stack Development", "Web Applications"],
    primaryCategoryLabel: "SaaS & Financial Workflow Platform",
    originType: "Personal & Research",
    status: "Live",
    shortDescription:
      "Single-owner freelance management and tenant-isolated client collaboration platform built with Next.js 15, React 19, TypeScript, PostgreSQL/PGlite, Drizzle ORM, Decimal.js, pdf-lib, and Playwright.",
    problem:
      "Independent developers juggle fragmented tools for proposals, client approvals, invoices, expenses, and file sharing without strict tenant isolation.",
    contribution:
      "Architected the two-role Next.js 15 + Drizzle ORM platform with Owner (`/app`) and Client (`/client`) portals, Decimal.js financial math, PDF invoicing, and Vitest/Playwright tests.",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "PostgreSQL",
      "Drizzle ORM",
      "Decimal.js",
      "Zod",
      "pdf-lib",
      "Nodemailer",
      "Vitest",
      "Playwright",
    ],
    capabilities: [
      "Strict two-role isolation: Owner (`/app`) vs. invited Client Portal (`/client`)",
      "Precision financial calculations using `decimal.js`",
      "Invoices (PDF, email, payment link, WhatsApp share) & 1-click Estimate conversion",
      "Project milestones, versioned file sharing, expenses & client statements",
      "PGlite local PostgreSQL & production PostgreSQL via Drizzle ORM",
    ],
    githubUrl: "https://github.com/Arvindhan4706/LedgerOS",
    liveUrl: "https://ledgeros-pi.vercel.app/",
    image: "/assets/projects/ledgeros.png",
    schematic: "ledgeros",
    caseStudy: {
      overview:
        "LedgerOS is a private, single-owner freelance management system paired with a restricted multi-client collaboration portal. Built with Next.js 15 App Router, strict TypeScript, Drizzle ORM, and Decimal.js.",
      problemStatement:
        "Freelancers need unified project, estimate, invoice, and expense workflows where invited clients can approve milestones and download their own invoices without ever accessing internal financial reports or other clients' data.",
      objectives: [
        "Enforce strict tenant isolation between the Owner workspace and invited Client portals.",
        "Use `decimal.js` for exact monetary arithmetic across invoices, estimates, payments, and expenses.",
        "Provide automated PDF generation, email dispatch, and Vitest/Playwright test coverage.",
      ],
      solution:
        "Implemented a Next.js 15 + Drizzle ORM + PostgreSQL/PGlite architecture with `jose` JWT sessions, `otplib` 2FA support, `pdf-lib` invoice rendering, `xlsx` exports, and Nodemailer integration.",
      architectureSummary:
        "Next.js 15 App Router (`/app` Owner + `/client` Portal) + Drizzle ORM + PostgreSQL/PGlite + Decimal.js.",
      architectureLayers: [
        {
          layer: "Two-Role App Router UI",
          components: ["Owner Workspace (`/app/...`)", "Client Portal (`/client/...`)", "Invite Flow (`/invite/[token]`)"],
          responsibility: "Separates owner financial/admin controls from client-scoped project and invoice views.",
        },
        {
          layer: "Auth, Math & Document Engine",
          components: ["`jose` JWT + `bcryptjs` + `otplib`", "`decimal.js`", "`pdf-lib` & `xlsx`", "Nodemailer"],
          responsibility: "Enforces session security, exact financial math, PDF/Excel exports, and email delivery.",
        },
        {
          layer: "Database Layer",
          components: ["Drizzle ORM", "PostgreSQL (`pg`)", "PGlite (`@electric-sql/pglite`)"],
          responsibility: "Provides typed schema migrations and local or hosted PostgreSQL persistence.",
        },
      ],
      coreFeatures: [
        "Invoices with PDF export, email dispatch, payment links, cloning, and WhatsApp sharing.",
        "Estimates with client approval and 1-click conversion to invoices.",
        "Client milestone approvals, versioned file sharing, and private messaging.",
      ],
      roleAndContributions: [
        "Sole architect and developer across frontend, Drizzle schema, financial logic, PDF/email workflows, and test suites.",
      ],
      engineeringChallenges: [
        "Guaranteeing zero cross-tenant data leakage between `/app` and `/client` routes and avoiding floating-point rounding errors in financial totals.",
      ],
      testingAndValidation: [
        "Configured with Vitest (`pnpm test`) and Playwright E2E (`pnpm test:e2e`) alongside `tsc --noEmit`.",
        "Live preview verified at `https://ledgeros-pi.vercel.app/` (HTTP 200).",
      ],
      resultsAndLimitations: [
        "Live preview deployed on Vercel (`ledgeros-pi.vercel.app`).",
        "Conditionally production-ready: full production deployment requires configuring external PostgreSQL backup/restore procedures, `SESSION_SECRET`, and SMTP environment variables.",
      ],
    },
  },
  {
    slug: "orgi-instruments",
    title: "ORGI Instruments & Sensors",
    tagline: "Private Corporate Catalogue & GitHub-Backed Approval Workflow Platform",
    featured: false,
    categories: [
      "Full-Stack Development",
      "Web Applications",
      "Client & Organizational Projects",
    ],
    primaryCategoryLabel: "Private Client Platform (In Development)",
    originType: "Client & Organizational",
    status: "In Development",
    isPrivateRepo: true,
    shortDescription:
      "Private client platform for an instrumentation and calibration business, featuring a corporate website, product catalogue, role-based administrative workflows (QM, CEO, MD, staff), review/approval processes, and automated GitHub-backed content publishing.",
    problem:
      "An instrumentation and calibration business needed a unified corporate presence and structured internal approval workflow for catalogue updates, documents, and images without heavy database infrastructure.",
    contribution:
      "Architecting and developing the corporate website, product catalogue, multi-role review/approval workflows, and automated GitHub-backed publishing pipeline.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "GitHub-Based Content Storage",
      "Automated Publishing Workflows",
    ],
    capabilities: [
      "Corporate website & structured instrumentation/calibration product catalogue",
      "Administrative access with QM, CEO, MD, and staff role workflows",
      "Multi-stage review and approval processes before publishing",
      "GitHub-based content storage with automated publishing & document/image management",
    ],
    schematic: "orgi",
    caseStudy: {
      overview:
        "ORGI Instruments & Sensors is a private client engagement building a corporate website, product catalogue, and internal administrative workflow platform for an instrumentation and calibration business. The project is currently In Development.",
      problemStatement:
        "Publishing technical calibration catalogues and corporate updates requires structured sign-off across Quality Management (QM), executive leadership (CEO, MD), and staff while keeping operational hosting lean.",
      objectives: [
        "Deliver a clear corporate presentation and searchable instrumentation/calibration catalogue.",
        "Implement role-scoped administrative workflows for QM, CEO, MD, and staff.",
        "Use GitHub-based content storage and automated publishing workflows for traceable, versioned updates.",
      ],
      solution:
        "Designing a Next.js + TypeScript web platform backed by GitHub-based content storage and automated publishing pipelines, with role-gated review/approval states and document/image management.",
      architectureSummary:
        "Next.js frontend & admin workflow UI backed by GitHub-based content storage and automated publishing workflows (confidential client details omitted).",
      architectureLayers: [
        {
          layer: "Public Corporate & Catalogue UI",
          components: ["Company Presentation", "Instrumentation & Calibration Catalogue"],
          responsibility: "Presents verified product specifications and calibration services to clients.",
        },
        {
          layer: "Approval & Publishing Workflow",
          components: ["QM / CEO / MD / Staff Roles", "Review & Approval States", "GitHub Content Storage"],
          responsibility: "Governs content, document, and image updates through traceable automated publishing.",
        },
      ],
      coreFeatures: [
        "Corporate catalogue and instrumentation/calibration presentation.",
        "QM, CEO, MD, and staff administrative workflows with review and approval.",
        "Document and image management backed by GitHub-based content storage.",
      ],
      roleAndContributions: [
        "Full-stack developer building the private client platform (In Development), alongside an incoming Software Development Intern role starting 21 December 2026.",
      ],
      engineeringChallenges: [
        "Designing reliable multi-role review/approval state transitions on top of GitHub-based content storage without exposing confidential client internals.",
      ],
      testingAndValidation: [
        "Active development and internal client review; confidential repository and staging details are kept private.",
      ],
      resultsAndLimitations: [
        "Currently In Development as a private client project; no public repository or public deployment URL is exposed.",
      ],
    },
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
