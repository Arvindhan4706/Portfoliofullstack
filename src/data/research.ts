export interface ResearchWork {
  id: string;
  projectSlug: string;
  title: string;
  domain: string;
  publicationStatus: string;
  researchProblem: string;
  existingGap: string;
  proposedMethodology: string;
  architecture: string;
  experiments: string;
  evaluation: string;
  limitations: string[];
  futureWork: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const researchWorks: ResearchWork[] = [
  {
    id: "codemind-research",
    projectSlug: "codemind",
    title: "Multi-Representation Code Intelligence & Evidence-Grounded Reasoning",
    domain: "AI Software Engineering & Static Program Analysis",
    publicationStatus:
      "Internal technical dissertation & empirical benchmark archive (not peer-reviewed or published).",
    researchProblem:
      "Can combining Tree-sitter AST symbols, dependency/call graphs, hybrid retrieval, Git history, and evidence-grounded LLM reasoning improve repository-level understanding, defect verification, and change-impact analysis over single-representation baselines?",
    existingGap:
      "Lexical search misses cross-file call semantics; pure AST rules lack natural-language synthesis; and ungrounded LLM coding assistants frequently hallucinate file paths, symbols, or non-existent behavior.",
    proposedMethodology:
      "An 8-milestone layered pipeline (M1–M8) pairing deterministic static parsing and graph traversal with a Grounding Validator that rejects LLM claims lacking valid chunk IDs, file paths, and line ranges, alongside a strictly deterministic evaluation mode (`use_ai=False`).",
    architecture:
      "Tree-sitter TS/JS AST Parser -> CodeGraph (CALLS / REFERENCES / IMPORTS edges) -> 4-Signal Hybrid Retriever (Lexical, Semantic, Symbol, Graph) -> Deterministic Defect & Verification Engine (10 rules) -> Change Impact Ranker + Git Co-change History -> Local Ollama Reasoning + Grounding Validator.",
    experiments:
      "Three frozen-architecture experiments documented in `research/experiments/`: Experiment 1B (30-query retrieval benchmark across `expressjs/express`, `Automattic/mongoose`, and `eslint/eslint`), Experiment 1C (33-entry defect benchmark across real repos and controlled TS fixtures), and Experiment 1D (8 controlled change cases + historical Git leakage-free evaluation on Mongoose and ESLint).",
    evaluation:
      "Retrieval (Exp 1B): Symbol mode led with MRR 0.1444 and P@1 0.1000 while hashing pseudo-embeddings limited semantic/hybrid recall. Impact Analysis (Exp 1D): Controlled fixture reached F1 = 0.87 (P = 0.79, R = 0.97) with Impact Ranking MRR = 0.81 (unordered Configs A/B audited and corrected to N/A). Defect & Impact Configs with Ollama fell back to deterministic mode when local LLM was unavailable.",
    limitations: [
      "AST parsing is currently scoped to TypeScript and JavaScript; Python files are scanned only.",
      "Deterministic `HashingEmbeddingProvider` used in Exp 1B does not capture true semantic similarity.",
      "Purely static analysis: runtime execution, cross-repository dependencies, and dynamic race conditions are out of scope.",
      "AI reasoning requires a local Ollama instance and was unavailable during the frozen benchmark run.",
    ],
    futureWork: [
      "Expand Tree-sitter grammars to Python, Go, Rust, and Java.",
      "Benchmark true sentence-transformer embeddings (`LocalEmbeddingProvider`) against lexical/symbol signals.",
      "Add incremental file-watcher indexing and cross-repository dependency graphs.",
    ],
    repoUrl: "https://github.com/Arvindhan4706/CodeMind",
  },
  {
    id: "voiceguard-research",
    projectSlug: "voiceguard-ai",
    title: "Real-Time Spectro-Temporal Graph Attention for Voice Anti-Spoofing",
    domain: "Speech Forensics & Audio Deepfake Detection",
    publicationStatus:
      "Smart India Hackathon 2026 (SIH26104) technical architecture & implementation (not a published paper).",
    researchProblem:
      "How to detect synthetic TTS, voice conversion, and replay impersonation attacks in real-time microphone streams while preserving fine-grained vocoder artifacts and preventing misleading heuristic claims.",
    existingGap:
      "Aggressive denoising front-ends strip high-frequency synthesis cues, stateless frame scoring flickers wildly during live speech, and many demos blend heuristics silently without exposing computational provenance.",
    proposedMethodology:
      "Deterministic 16 kHz DSP preprocessing (bandlimited resampling, 20 Hz Butterworth DC high-pass filter, 0.95 headroom normalization with noise suppression disabled) feeding a PyTorch AASIST (SincConv + Spectral/Temporal Graph Attention + Heterogeneous Cross-Attention) network and per-session EMA risk smoother (alpha = 0.3).",
    architecture:
      "Web Audio 16 kHz PCM Stream -> FastAPI WebSocket (`/ws/analyze`, 2.5s window / 0.5s hop) -> Deterministic DSP -> Parallel AASIST GAT (`MODEL`, 80% weight) + Acoustic Descriptors (`MEASURED`/`HEURISTIC`/`EXPERIMENTAL`, 20% weight) -> Session-Isolated EMA Smoother -> SOC Telemetry UI.",
    experiments:
      "Evaluated via `backend/tests/` (10/10 passing unit & integration tests) validating empty/corrupt rejection, multi-band MFCC/YIN/CQCC extraction, AASIST forward pass bounds, EMA smoothing stability, and end-to-end pipeline execution; training pipeline supports ASVspoof EER and min t-DCF metrics.",
    evaluation:
      "10/10 automated backend pipeline tests passing; live ASVspoof benchmark scores require downloading the checkpoint (`scripts/download_model.py`) and running `training/evaluate.py` against the dataset.",
    limitations: [
      "Full ASVspoof EER/min t-DCF evaluation numbers depend on external dataset and checkpoint availability.",
      "Currently packaged as source code (`Source Available`) without an always-on GPU/CPU cloud backend deployment.",
      "High-noise telephony codecs may still shift auxiliary acoustic descriptors.",
    ],
    futureWork: [
      "Run full cross-corpus evaluation across ASVspoof 2019/2021 and modern diffusion-vocoder datasets.",
      "Quantize or ONNX-export AASIST weights for lower-latency edge and CPU deployment.",
    ],
    repoUrl: "https://github.com/Arvindhan4706/voiceguard",
  },
  {
    id: "cybershield-research",
    projectSlug: "cybershield-ai",
    title: "Explainable Multi-Signal Phishing Detection & Browser Enforcement",
    domain: "Applied Cybersecurity & Explainable AI (XAI)",
    publicationStatus:
      "Internal project technical report (`docs/IEEE_Research_Paper.md`) & monorepo implementation (not peer-reviewed or published).",
    researchProblem:
      "How to detect zero-day phishing, homograph, and typosquatting URLs in real time inside the browser while providing transparent, human-readable explanations for every risk verdict.",
    existingGap:
      "Signature blacklists lag behind ephemeral phishing domains, while standalone ML classifiers act as black boxes that analysts and end users struggle to trust.",
    proposedMethodology:
      "Blend deterministic lexical/structural heuristics, learned ML URL classification (Scikit-learn / XGBoost), optional threat-intelligence lookups, and feature-attribution explanations surfaced through a FastAPI gateway, Next.js dashboard, and Manifest V3 extension.",
    architecture:
      "Chrome MV3 Extension & Next.js Dashboard -> FastAPI Gateway -> Lexical/DOM/TLS Feature Extractor + ML Classifier + Heuristic Engine -> Blended Risk Score (0–100) + Attribution Signals + RAG Security Assistant.",
    experiments:
      "Implemented training/evaluation scripts across `AICS-PROJECT` (`ml/` 28-feature pipeline) and `AICS-EXTENSION` (`apps/ml_engine`, `test_api.py`, `test_local.py`, `test_train.py`), alongside live web UI deployment.",
    evaluation:
      "Repository tests verify feature extraction, classifier training, and `/api/v1/scan` verdicts. As explicitly noted in `AICS-PROJECT/docs/ROADMAP.md`, default offline metrics reflect synthetic/curated training splits rather than live production traffic.",
    limitations: [
      "Default training pipeline uses synthetic/curated corpora unless retrained on live labelled datasets (PhishTank, OpenPhish, Tranco).",
      "Visual clone detection via screenshot computer vision and live DNS/WHOIS enrichment remain roadmap items.",
    ],
    futureWork: [
      "Retrain and benchmark ensemble models on continuous live PhishTank/OpenPhish + Tranco feeds with temporal splits.",
      "Add real-time DNS/TLS certificate inspection and visual page-similarity checks.",
    ],
    repoUrl: "https://github.com/Arvindhan4706/AICS-EXTENSION",
    liveUrl: "https://aics-extension.vercel.app/",
  },
  {
    id: "astrohealth-research",
    projectSlug: "astrohealth",
    title: "Simulated Orbital Bio-Telemetry Drift & Anomaly Monitoring",
    domain: "Anomaly Detection & Physiological Telemetry Simulation",
    publicationStatus:
      "Software-only educational & hackathon research prototype (not a medical device or published study).",
    researchProblem:
      "How to model multi-system physiological drift across simulated 180-day spaceflight missions and surface interpretable anomaly alerts and EVA readiness guidance.",
    existingGap:
      "Single-threshold vital alerts miss correlated multi-biomarker drift (cardiovascular, immune, radiation, and circadian/psychological decline) over long missions.",
    proposedMethodology:
      "Generate a partitioned 180-day 4-astronaut simulation (`train_telemetry.csv` 6,720 rows, `baseline_nominal.csv` 3,000 rows, held-out `test_telemetry.csv` 1,680 rows) and combine supervised `RandomForestClassifier` scoring, unsupervised `IsolationForest` anomaly detection, and per-astronaut z-score baseline drift tracking.",
    architecture:
      "Telemetry Simulator -> SQLAlchemy Storage -> RandomForestClassifier + IsolationForest + Z-Score Drift Engine -> EVA Readiness Advisor & 14-Day Intervention Simulator -> Chart.js Bio-HUD.",
    experiments:
      "Simulated 4 crew profiles plus injected solar particle events (days 120–122) and multi-system EVA strain, exposing live held-out test metrics via `/api/model/eval`.",
    evaluation:
      "Held-out evaluation runs dynamically on the 1,680-row test split (`data/test_telemetry.csv`) through `/api/model/eval`; live Bio-HUD accessible at `astrohealthmain.vercel.app`.",
    limitations: [
      "100% simulated telemetry data — not validated against real astronaut flight data or clinical trials.",
      "Explicitly software-only and not a medical or flight-certified diagnostic device.",
    ],
    futureWork: [
      "Evaluate against open physiological time-series benchmarks (e.g., MIMIC/PhysioNet subsets) for domain transfer validation.",
      "Add uncertainty calibration and conformal prediction intervals for threshold ETA forecasts.",
    ],
    repoUrl: "https://github.com/Arvindhan4706/AstroHealth",
    liveUrl: "https://astrohealthmain.vercel.app/",
  },
  {
    id: "atmosyn-research",
    projectSlug: "atmosyn",
    title: "Exploratory Microclimate Telemetry & Institutional Resource Benchmarking",
    domain: "Climate-Tech Research Design & Digital Infrastructure",
    publicationStatus:
      "Active organizational research design at Atmosyn (no peer-reviewed publications or field datasets claimed yet).",
    researchProblem:
      "How to design low-power edge microclimate sensing topologies and transparent institutional resource-efficiency auditing protocols before field deployment.",
    existingGap:
      "Coarse regional weather stations miss localized canopy microclimates, while institutions lack accessible open templates to track resource leakage.",
    proposedMethodology:
      "Structured three-pillar charter separating Exploration, Research Design, and Active Planning scopes with strict scientific integrity disclosures.",
    architecture:
      "Proposed low-power edge sensor topology (temperature, RH, barometric pressure, soil moisture) paired with standardized observation schemas and student mentorship sprint modules.",
    experiments:
      "Currently in hardware selection, power-budget modeling, and curriculum/literature review stages.",
    evaluation:
      "No empirical field deployments or datasets claimed yet; verified organization charter, live collaboration portal, and CI-audited web infrastructure.",
    limitations: [
      "No field hardware deployed yet; no published empirical datasets at this stage.",
    ],
    futureWork: [
      "Build and bench-test the first edge sensor node prototype.",
      "Launch pilot student climate mentorship cohort and publish open-access baseline audit datasets.",
    ],
    repoUrl: "https://github.com/Arvindhan4706/ATMOSYN",
    liveUrl: "https://atmosyn-five.vercel.app/",
  },
];
