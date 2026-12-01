"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FlaskConical, AlertTriangle } from "lucide-react";
import { researchWorks } from "@/data/research";

interface ResearchSectionProps {
  standalone?: boolean;
}

export const ResearchSection = ({ standalone = false }: ResearchSectionProps) => {
  const [selectedId, setSelectedId] = useState<string>(researchWorks[0].id);
  const active =
    researchWorks.find((r) => r.id === selectedId) ?? researchWorks[0];

  return (
    <section
      id="research"
      className={
        standalone
          ? "pt-28 pb-24 lg:pt-36 lg:pb-32"
          : "py-24 lg:py-32 border-b border-white/10"
      }
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
              {standalone
                ? "Research & Innovation Deep-Dive"
                : "06 / Research & Innovation"}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Methodology, Empirical Evaluation &amp; Honest Bounds
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Structured technical investigations across static/graph code
              intelligence, audio anti-spoofing, explainable phishing detection,
              and simulated bio-telemetry. All technical reports are internal
              project deliverables unless explicitly noted otherwise.
            </p>
          </div>
          {!standalone && (
            <Link
              href="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors shrink-0"
            >
              Open Full Research View
              <ArrowRight size={15} />
            </Link>
          )}
        </div>

        {/* Selector + Detail Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Selector List */}
          <div className="lg:col-span-4 space-y-2.5">
            {researchWorks.map((item, idx) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left rounded-xl p-4 border transition-all ${
                    selected
                      ? "bg-surface-elevated border-emerald-500/50 text-foreground"
                      : "bg-surface border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground"
                  }`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 mb-1">
                    0{idx + 1} {"//"} {item.domain}
                  </div>
                  <div className="font-display text-sm sm:text-base font-semibold leading-snug">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Research Specification Sheet */}
          <div className="lg:col-span-8 rounded-2xl border border-white/12 bg-surface p-6 sm:p-8 space-y-6">
            <div className="border-b border-white/10 pb-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                  <FlaskConical size={14} />
                  {active.domain}
                </span>
                <div className="flex items-center gap-3 text-xs">
                  <Link
                    href={`/projects/${active.projectSlug}`}
                    className="inline-flex items-center gap-1 font-medium text-foreground hover:text-emerald-400 transition-colors"
                  >
                    Case Study
                    <ArrowRight size={13} />
                  </Link>
                  <a
                    href={active.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    GitHub
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {active.title}
              </h3>
              <p className="font-mono text-[11px] text-brass">
                Status: {active.publicationStatus}
              </p>
            </div>

            {/* Structured 8-Part Research Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  1. Research Problem
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {active.researchProblem}
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  2. Existing Gap
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {active.existingGap}
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  3. Proposed Methodology
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {active.proposedMethodology}
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  4. System Architecture
                </h4>
                <p className="text-muted-foreground leading-relaxed font-mono text-xs bg-[#0b0c10] p-3 rounded-lg border border-white/10">
                  {active.architecture}
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  5. Experiments
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {active.experiments}
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  6. Evaluation Results
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {active.evaluation}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10 text-xs sm:text-sm">
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-2">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-brass flex items-center gap-1.5">
                  <AlertTriangle size={13} />
                  7. Known Limitations
                </h4>
                <ul className="space-y-1.5 text-muted-foreground">
                  {active.limitations.map((lim) => (
                    <li key={lim} className="flex items-start gap-2">
                      <span className="h-1 w-1 rounded-full bg-brass shrink-0 mt-2" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0b0c10] p-4 space-y-2">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  8. Future Work
                </h4>
                <ul className="space-y-1.5 text-muted-foreground">
                  {active.futureWork.map((fw) => (
                    <li key={fw} className="flex items-start gap-2">
                      <span className="h-1 w-1 rounded-full bg-emerald-400 shrink-0 mt-2" />
                      <span>{fw}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
