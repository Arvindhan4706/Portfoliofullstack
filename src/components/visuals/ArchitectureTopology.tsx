"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Cpu,
  Database,
  GitBranch,
  Layers,
  Shield,
  ArrowUpRight,
  Radio,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface SystemNode {
  id: string;
  layer: string;
  title: string;
  stack: string;
  summary: string;
  slug: string;
  icon: "ast" | "audio" | "shield" | "mlops" | "fullstack";
}

const systemNodes: SystemNode[] = [
  {
    id: "codemind",
    layer: "01 / CODE INTELLIGENCE",
    title: "CodeMind Engine",
    stack: "Tree-sitter · FastAPI · CodeGraph · Ollama",
    summary:
      "Parses TS/JS repositories into ASTs, dependency graphs, hybrid retrieval chunks, and citation-verified LLM answers.",
    slug: "codemind",
    icon: "ast",
  },
  {
    id: "voiceguard",
    layer: "02 / REAL-TIME DSP & ML",
    title: "VoiceGuard AI",
    stack: "PyTorch AASIST · WebSockets · 16 kHz DSP",
    summary:
      "Streams live PCM audio through SincConv + spectral/temporal graph attention with session-isolated EMA smoothing.",
    slug: "voiceguard-ai",
    icon: "audio",
  },
  {
    id: "cybershield",
    layer: "03 / THREAT DEFENSE",
    title: "CyberShield AI",
    stack: "XGBoost · FastAPI · MV3 Extension · Next.js",
    summary:
      "Blends URL lexical heuristics, ML classification, and RAG security guidance across browser and SOC web surfaces.",
    slug: "cybershield-ai",
    icon: "shield",
  },
  {
    id: "voyage",
    layer: "04 / REPRODUCIBLE MLOPS",
    title: "Voyage AI Pipeline",
    stack: "DVC · MLflow · FastAPI · Next.js · Prisma",
    summary:
      "Pairs a full-stack travel planner with versioned training, PSI/KS drift checks, and quality-gated retraining.",
    slug: "voyage-ai",
    icon: "mlops",
  },
  {
    id: "mecelfab",
    layer: "05 / PRODUCTION SYSTEMS",
    title: "MECELFAB Platform",
    stack: "Next.js 16 · Prisma · PostgreSQL · NextAuth",
    summary:
      "Ships a live industrial B2B platform with RBAC governance, PDF reporting, rate-limited APIs, and E2E tests.",
    slug: "mecelfab",
    icon: "fullstack",
  },
];

const nodeIcons = {
  ast: <GitBranch size={15} />,
  audio: <Radio size={15} />,
  shield: <Shield size={15} />,
  mlops: <Cpu size={15} />,
  fullstack: <Database size={15} />,
};

export const ArchitectureTopology = () => {
  const [activeId, setActiveId] = useState<string>("codemind");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const prefersReduced = usePrefersReducedMotion();

  const activeNode =
    systemNodes.find((n) => n.id === activeId) ?? systemNodes[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -5, y: px * 5 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { rotateX: tilt.x, rotateY: tilt.y }
        }
        transition={{ type: "spring", stiffness: 180, damping: 24 }}
        className="rounded-2xl border border-white/12 bg-surface/95 p-5 sm:p-6 shadow-2xl shadow-black/50"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <Layers size={15} className="text-emerald-400" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              System Architecture Blueprint
            </span>
          </div>
          <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Interactive Nodes
          </span>
        </div>

        {/* SVG Signal Flow Header */}
        <div className="mb-5 rounded-xl border border-white/10 bg-[#0b0c10] p-3.5 overflow-hidden">
          <svg
            viewBox="0 0 480 94"
            className="w-full h-auto"
            role="img"
            aria-label="System pipeline connecting ingestion, ML inference, API orchestration, and product interface"
          >
            {/* Connecting lines */}
            <line
              x1="60"
              y1="47"
              x2="420"
              y2="47"
              stroke="rgba(243,242,238,0.16)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {[
              { x: 60, label: "INPUT / AST", sub: "Signals", color: "#10b981" },
              { x: 180, label: "MODELS / GRAPH", sub: "Inference", color: "#34d399" },
              { x: 300, label: "API / GATEWAY", sub: "Validation", color: "#d9a05b" },
              { x: 420, label: "PRODUCT UI", sub: "Deployed", color: "#f3f2ee" },
            ].map((stage, i) => (
              <g key={stage.label}>
                <circle
                  cx={stage.x}
                  cy="47"
                  r="15"
                  fill="#13161e"
                  stroke={stage.color}
                  strokeWidth="1.5"
                />
                <text
                  x={stage.x}
                  y="51"
                  textAnchor="middle"
                  fill={stage.color}
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  0{i + 1}
                </text>
                <text
                  x={stage.x}
                  y="18"
                  textAnchor="middle"
                  fill="#9ca3af"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {stage.label}
                </text>
                <text
                  x={stage.x}
                  y="81"
                  textAnchor="middle"
                  fill="#6b7280"
                  fontSize="8.5"
                  fontFamily="sans-serif"
                >
                  {stage.sub}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Selectable Architecture Nodes */}
        <div className="space-y-2 mb-5">
          {systemNodes.map((node) => {
            const selected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`w-full text-left rounded-xl px-3.5 py-3 border transition-all flex items-center justify-between gap-3 ${
                  selected
                    ? "bg-surface-elevated border-emerald-500/50 text-foreground"
                    : "bg-[#0e1015] border-white/8 text-muted-foreground hover:border-white/20 hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      selected
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                        : "bg-white/5 border-white/10 text-muted-foreground"
                    }`}
                  >
                    {nodeIcons[node.icon]}
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-wider text-muted-foreground">
                      {node.layer}
                    </div>
                    <div className="font-display text-sm font-semibold truncate">
                      {node.title}
                    </div>
                  </div>
                </div>
                <span className="hidden sm:inline font-mono text-[11px] text-muted-foreground shrink-0">
                  {selected ? "Active" : "Inspect"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Node Inspection Panel */}
        <div className="rounded-xl border border-white/10 bg-[#0b0c10] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[11px] text-emerald-400">
              {activeNode.stack}
            </span>
            <Link
              href={`/projects/${activeNode.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-emerald-400 transition-colors"
            >
              Case Study
              <ArrowUpRight size={13} />
            </Link>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {activeNode.summary}
          </p>
        </div>
      </motion.div>
    </div>
  );
};
