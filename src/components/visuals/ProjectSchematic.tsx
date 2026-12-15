import Image from "next/image";
import { Project, SchematicVariant } from "@/data/projects";

const schematicMeta: Record<
  SchematicVariant,
  {
    code: string;
    accent: string;
    nodes: [string, string, string];
    metricLabel: string;
  }
> = {
  codemind: {
    code: "SYS // AST-GRAPH-LLM",
    accent: "#10b981",
    nodes: ["Tree-sitter AST", "CodeGraph + Retrieval", "Grounded Ollama"],
    metricLabel: "8-Milestone Pipeline · 10 Rules",
  },
  cybershield: {
    code: "SEC // XAI-DEFENSE",
    accent: "#34d399",
    nodes: ["MV3 Tab Worker", "ML + Heuristics", "RAG & Risk Verdict"],
    metricLabel: "FastAPI · Scikit-learn · XGBoost",
  },
  voiceguard: {
    code: "DSP // AASIST-GAT",
    accent: "#10b981",
    nodes: ["16 kHz WebSocket", "SincConv + GAT-S/T", "EMA Risk Provenance"],
    metricLabel: "SIH26104 · 10/10 Pytest",
  },
  voyage: {
    code: "MLOPS // DVC-MLFLOW",
    accent: "#d9a05b",
    nodes: ["Next.js + Prisma", "RandomForest FastAPI", "PSI/KS Drift Gate"],
    metricLabel: "DVC · MLflow · Docker",
  },
  astrohealth: {
    code: "BIO // ORBITAL-HUD",
    accent: "#38bdf8",
    nodes: ["180-Day Sim CSV", "RF + IsolationForest", "EVA Go/No-Go HUD"],
    metricLabel: "Simulated Bio-Telemetry",
  },
  mecelfab: {
    code: "PROD // ENTERPRISE-CMS",
    accent: "#d9a05b",
    nodes: ["Corporate Next.js", "NextAuth RBAC Admin", "Prisma + PostgreSQL"],
    metricLabel: "Live @ mecelfabpvtltd.com",
  },
  nrityalaya: {
    code: "OPS // 5-ROLE-PORTAL",
    accent: "#d9a05b",
    nodes: ["Public Academy", "Express + SQLite", "Attendance & Fees"],
    metricLabel: "29 Automated Tests",
  },
  vedaaura: {
    code: "COMM // D2C-STACK",
    accent: "#34d399",
    nodes: ["React + Zustand", "Express + Razorpay", "PDFKit + Twilio"],
    metricLabel: "OTP · Invoices · Cloud Media",
  },
  andzee: {
    code: "RT // QUIZ-ARENA",
    accent: "#34d399",
    nodes: ["Guest PIN Lobby", "Socket.IO 4 Modes", "Fastify/Drizzle Rebuild"],
    metricLabel: "Real-Time Multiplayer",
  },
  ledgeros: {
    code: "FIN // TENANT-PORTAL",
    accent: "#d9a05b",
    nodes: ["Owner /app + Client", "Drizzle + PostgreSQL", "Decimal.js + pdf-lib"],
    metricLabel: "Freelance Ops & Billing",
  },
  orgi: {
    code: "PRIV // WORKFLOW-CMS",
    accent: "#9ca3af",
    nodes: ["Product Catalogue", "QM/CEO/MD Approvals", "GitHub Content Store"],
    metricLabel: "Private Client · In Dev",
  },
  atmosyn: {
    code: "ORG // CLIMATE-TECH",
    accent: "#10b981",
    nodes: ["Next.js 15 App", "Research Scopes", "axe-core CI Audit"],
    metricLabel: "Head of Digital Platforms",
  },
  smartcare: {
    code: "MED // QUEUE-SSE",
    accent: "#38bdf8",
    nodes: ["Queue State Machine", "SSE Live Stream", "FHIR + TV Display"],
    metricLabel: "Multi-Role Hospital Ops",
  },
  youthfest: {
    code: "EVT // YUVENZA-2026",
    accent: "#d9a05b",
    nodes: ["LazyScene Motion", "Upstash Redis", "QR Pass Scanner"],
    metricLabel: "CIT Youth Club Platform",
  },
  citportal: {
    code: "EDU // CAMPUS-PASS",
    accent: "#10b981",
    nodes: ["Three.js + Next.js", "Prisma Dual Adapter", "QR + PDF Pass"],
    metricLabel: "PostgreSQL & SQLite",
  },
  snapbooth: {
    code: "PWA // CAPTURE-UI",
    accent: "#d9a05b",
    nodes: ["Camera Stream", "Zustand + Radix UI", "next-pwa Shell"],
    metricLabel: "Client Media App",
  },
  resqverse: {
    code: "SIM // GEO-COMMAND",
    accent: "#38bdf8",
    nodes: ["Leaflet Map UI", "Supabase Schema", "Simulation Controls"],
    metricLabel: "Educational Sim Only",
  },
  aegisos: {
    code: "AGT // MISSION-FLOW",
    accent: "#10b981",
    nodes: ["React Flow Canvas", "Zustand + Zod", "Supabase Workspace"],
    metricLabel: "AI Harness Interface",
  },
  yazh: {
    code: "WEB // ARTISAN-SHOP",
    accent: "#d9a05b",
    nodes: ["Custom CSS Tokens", "Catalog Gallery", "WhatsApp Builder"],
    metricLabel: "Zero-Backend Storefront",
  },
  margin: {
    code: "NLP // ATS-ANALYZER",
    accent: "#34d399",
    nodes: ["PDF/DOCX Parser", "TF-IDF Cosine Score", "Gated Edge Rewrite"],
    metricLabel: "Honest Heuristic Mode",
  },
};

interface ProjectSchematicProps {
  project: Project;
  priority?: boolean;
  compact?: boolean;
}

export const ProjectSchematic = ({
  project,
  priority = false,
  compact = false,
}: ProjectSchematicProps) => {
  const meta = schematicMeta[project.schematic];

  if (project.image) {
    return (
      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-[#0d0f14] group">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10]/85 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-md bg-[#0b0c10]/85 border border-white/15 text-foreground/90 backdrop-blur-sm">
            {meta.code}
          </span>
          <span className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-[#0b0c10]/85 border border-white/15 text-emerald-400 backdrop-blur-sm">
            {meta.metricLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${
        compact ? "aspect-[16/10]" : "aspect-[16/10]"
      } rounded-xl overflow-hidden border border-white/10 bg-[#0d0f14] bg-architectural-grid p-5 sm:p-6 flex flex-col justify-between`}
    >
      {/* Top schematic header */}
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] sm:text-[11px] tracking-widest uppercase text-muted-foreground">
          {meta.code}
        </span>
        <span
          className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-white/10 bg-surface-elevated"
          style={{ color: meta.accent }}
        >
          {meta.metricLabel}
        </span>
      </div>

      {/* Center 3-Node System Diagram */}
      <div className="my-auto py-3">
        <div className="grid grid-cols-3 gap-2 sm:gap-3 items-center">
          {meta.nodes.map((node, idx) => (
            <div key={node} className="relative flex flex-col">
              <div className="rounded-lg border border-white/12 bg-surface/95 p-2.5 sm:p-3">
                <div
                  className="font-mono text-[9px] mb-1"
                  style={{ color: meta.accent }}
                >
                  STAGE 0{idx + 1}
                </div>
                <div className="font-display text-[11px] sm:text-xs font-medium text-foreground leading-snug">
                  {node}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom verified stack strip */}
      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/8">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-muted-foreground border border-white/8"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
